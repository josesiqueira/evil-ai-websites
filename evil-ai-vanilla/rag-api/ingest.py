"""PDF ingestion pipeline.

Parses PDFs with PyMuPDF (pymupdf4llm), applies parent-child chunking,
embeds child chunks with OpenAI text-embedding-3-small, and stores
everything in ChromaDB.

Also ingests project_knowledge.md as a priority document.

Usage:
    python ingest.py                     # ingest all PDFs + project_knowledge.md
    python ingest.py --clear             # wipe vectorstore first
    python ingest.py --dir /path/to/pdfs # custom directory
"""

from __future__ import annotations

import argparse
import hashlib
import logging
import re
from concurrent.futures import ThreadPoolExecutor, as_completed
from dataclasses import dataclass, field
from pathlib import Path
from typing import Optional

import fitz  # PyMuPDF

import config
from retrieval import embed_documents, get_chroma_client

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

# Try to import pymupdf4llm for layout-aware extraction
try:
    import pymupdf4llm

    _HAS_LAYOUT = True
    logger.info("pymupdf4llm available -- using layout-aware extraction")
except ImportError:
    _HAS_LAYOUT = False
    logger.info("pymupdf4llm not installed -- using basic PyMuPDF extraction")


# ---------------------------------------------------------------------------
# Data structures
# ---------------------------------------------------------------------------
@dataclass
class ParsedElement:
    """A single extracted element from a PDF page."""

    content: str
    content_type: str  # "text" | "table"
    source: str  # filename
    page: int  # 1-indexed
    metadata: dict = field(default_factory=dict)


@dataclass
class ParentChunk:
    """A parent chunk stored for context expansion (text only, no embeddings)."""

    parent_id: str
    content: str
    source: str
    page: int
    section: str
    content_type: str
    metadata: dict = field(default_factory=dict)


@dataclass
class ChildChunk:
    """A child chunk that gets embedded and indexed."""

    child_id: str
    parent_id: str
    content: str
    source: str
    page: int
    section: str
    content_type: str
    chunk_index: int
    metadata: dict = field(default_factory=dict)


# ---------------------------------------------------------------------------
# ID generation
# ---------------------------------------------------------------------------
def _make_id(prefix: str, source: str, page: int, section: str, idx: int, content: str = "") -> str:
    """Create a deterministic ID for deduplication."""
    raw = f"{prefix}:{source}:{page}:{section}:{idx}:{content}"
    return hashlib.sha256(raw.encode()).hexdigest()[:32]


# ---------------------------------------------------------------------------
# Section splitting
# ---------------------------------------------------------------------------
_SECTION_PATTERN = re.compile(
    r"(?:^|\n)"
    r"("
    r"(?:Abstract|ABSTRACT)"
    r"|(?:References|REFERENCES|Bibliography|BIBLIOGRAPHY)"
    r"|(?:\d+\.?\d*\.?\d*\.?\s+[A-Z][^\n]{2,80})"
    r"|(?:[IVXLC]+\.\s+[A-Z][^\n]{2,80})"
    r")"
)

_REFERENCES_PATTERN = re.compile(
    r"(?:^|\n)\s*(?:References|REFERENCES|Bibliography|BIBLIOGRAPHY)\s*\n",
    re.IGNORECASE,
)


def _split_into_sections(full_text: str) -> list[tuple[str, str]]:
    """Split paper text into (section_name, section_text) tuples."""
    matches = list(_SECTION_PATTERN.finditer(full_text))

    if not matches:
        return [("Body", full_text.strip())]

    sections: list[tuple[str, str]] = []

    pre_text = full_text[: matches[0].start()].strip()
    if pre_text:
        sections.append(("Preamble", pre_text))

    for i, match in enumerate(matches):
        header = match.group(1).strip()
        start = match.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(full_text)
        body = full_text[start:end].strip()
        if body:
            sections.append((header, body))

    return sections


def _should_exclude_section(section_name: str) -> bool:
    """Return True for sections that add noise (References, Bibliography)."""
    return bool(_REFERENCES_PATTERN.match(f"\n{section_name}\n"))


# ---------------------------------------------------------------------------
# PDF parser
# ---------------------------------------------------------------------------
def parse_pdf(pdf_path: str | Path) -> list[ParsedElement]:
    """Parse a single PDF and return a list of ParsedElement objects.

    Uses pymupdf4llm for layout-aware markdown extraction when available.
    EXTRACT_IMAGES=false, USE_IMAGE_OCR=false by default.
    """
    pdf_path = Path(pdf_path)
    filename = pdf_path.name
    elements: list[ParsedElement] = []

    try:
        doc = fitz.open(str(pdf_path))
    except Exception as exc:
        logger.error("Failed to open PDF %s: %s", filename, exc)
        return elements

    # Layout-aware text extraction (whole document, per page)
    layout_texts: dict[int, str] = {}
    if _HAS_LAYOUT:
        try:
            md_pages = pymupdf4llm.to_markdown(str(pdf_path), pages=None, page_chunks=True)
            for page_data in md_pages:
                pnum = page_data.get("metadata", {}).get("page", 0)
                layout_texts[pnum + 1] = page_data.get("text", "")
        except Exception as exc:
            logger.debug("pymupdf4llm failed for %s, falling back: %s", filename, exc)

    try:
        for page_idx in range(len(doc)):
            page_num = page_idx + 1
            try:
                page = doc[page_idx]
            except Exception:
                continue

            # Text extraction
            try:
                if page_num in layout_texts and layout_texts[page_num].strip():
                    text = layout_texts[page_num].strip()
                else:
                    text = page.get_text("text")
            except Exception:
                try:
                    raw = page.get_text("dict")
                    text_blocks = []
                    for block in raw.get("blocks", []):
                        if "lines" in block:
                            for line in block["lines"]:
                                for span in line.get("spans", []):
                                    text_blocks.append(span.get("text", ""))
                    text = " ".join(text_blocks).strip()
                except Exception:
                    continue

            if text.strip():
                elements.append(
                    ParsedElement(
                        content=text.strip(),
                        content_type="text",
                        source=filename,
                        page=page_num,
                    )
                )

            # Table extraction (if enabled)
            if config.EXTRACT_TABLES:
                try:
                    tables = page.find_tables()
                    if tables is None:
                        tables = []
                    elif not isinstance(tables, (list, tuple)):
                        tables = []

                    for tbl_idx, table in enumerate(tables):
                        try:
                            df = table.to_pandas()
                            md = df.to_markdown(index=False)
                            if md and md.strip():
                                elements.append(
                                    ParsedElement(
                                        content=f"Table (page {page_num}):\n{md}",
                                        content_type="table",
                                        source=filename,
                                        page=page_num,
                                        metadata={"table_index": tbl_idx},
                                    )
                                )
                        except Exception:
                            continue
                except Exception:
                    pass
    finally:
        doc.close()

    logger.info("Parsed %s: %d elements extracted", filename, len(elements))
    return elements


# ---------------------------------------------------------------------------
# Chunking pipeline
# ---------------------------------------------------------------------------
def chunk_elements(
    elements: list[ParsedElement],
    parent_chunk_size: Optional[int] = None,
    child_chunk_size: Optional[int] = None,
    child_chunk_overlap: Optional[int] = None,
) -> tuple[list[ParentChunk], list[ChildChunk]]:
    """Run parent-child chunking on parsed elements.

    Uses langchain RecursiveCharacterTextSplitter for both parent and child levels.

    Returns (parent_chunks, child_chunks).
    """
    from langchain_text_splitters import RecursiveCharacterTextSplitter

    parent_chunk_size = parent_chunk_size or config.PARENT_CHUNK_SIZE
    child_chunk_size = child_chunk_size or config.CHILD_CHUNK_SIZE
    child_chunk_overlap = child_chunk_overlap or config.CHILD_CHUNK_OVERLAP

    parent_splitter = RecursiveCharacterTextSplitter(
        chunk_size=parent_chunk_size,
        chunk_overlap=800,
        separators=["\n\n", "\n", ". ", " ", ""],
    )
    child_splitter = RecursiveCharacterTextSplitter(
        chunk_size=child_chunk_size,
        chunk_overlap=child_chunk_overlap,
        separators=["\n\n", "\n", ". ", " ", ""],
    )

    parents: list[ParentChunk] = []
    children: list[ChildChunk] = []
    child_index = 0

    for element in elements:
        source = element.source
        page = element.page
        content_type = element.content_type

        # Tables: single parent + single child
        if content_type == "table":
            pid = _make_id("parent", source, page, content_type, child_index, element.content)
            parent = ParentChunk(
                parent_id=pid,
                content=element.content,
                source=source,
                page=page,
                section=content_type,
                content_type=content_type,
                metadata=element.metadata,
            )
            parents.append(parent)

            cid = _make_id("child", source, page, content_type, child_index, element.content)
            child = ChildChunk(
                child_id=cid,
                parent_id=pid,
                content=element.content,
                source=source,
                page=page,
                section=content_type,
                content_type=content_type,
                chunk_index=child_index,
                metadata=element.metadata,
            )
            children.append(child)
            child_index += 1
            continue

        # Text: section-aware -> parent -> child
        sections = _split_into_sections(element.content)

        for section_name, section_text in sections:
            if _should_exclude_section(section_name):
                continue

            parent_texts = parent_splitter.split_text(section_text)

            for p_idx, p_text in enumerate(parent_texts):
                pid = _make_id("parent", source, page, section_name, p_idx, p_text)
                parent = ParentChunk(
                    parent_id=pid,
                    content=p_text,
                    source=source,
                    page=page,
                    section=section_name,
                    content_type="text",
                )
                parents.append(parent)

                child_texts = child_splitter.split_text(p_text)

                for c_text in child_texts:
                    cid = _make_id("child", source, page, section_name, child_index, c_text)
                    child = ChildChunk(
                        child_id=cid,
                        parent_id=pid,
                        content=c_text,
                        source=source,
                        page=page,
                        section=section_name,
                        content_type="text",
                        chunk_index=child_index,
                    )
                    children.append(child)
                    child_index += 1

    logger.info(
        "Chunking complete: %d parents, %d children from %d elements",
        len(parents), len(children), len(elements),
    )
    return parents, children


# ---------------------------------------------------------------------------
# Process a single PDF (designed for parallel execution)
# ---------------------------------------------------------------------------
def _process_single_pdf(pdf_path: Path) -> tuple[str, list[ParentChunk], list[ChildChunk]] | None:
    """Parse and chunk a single PDF. Returns (filename, parents, children) or None."""
    filename = pdf_path.name
    try:
        elements = parse_pdf(pdf_path)
        if not elements:
            logger.warning("No content extracted from %s", filename)
            return None

        parents, children = chunk_elements(elements)
        return (filename, parents, children)
    except Exception as exc:
        logger.error("Failed to process %s: %s", filename, exc)
        return None


# ---------------------------------------------------------------------------
# Ingest project_knowledge.md
# ---------------------------------------------------------------------------
def _ingest_project_knowledge(
    parent_col,
    child_col,
) -> tuple[int, int]:
    """Ingest project_knowledge.md as a priority document.

    Returns (parent_count, child_count).
    """
    from langchain_text_splitters import RecursiveCharacterTextSplitter

    knowledge_path = Path(config.PROJECT_KNOWLEDGE_PATH)
    if not knowledge_path.exists():
        logger.info("No project_knowledge.md found at %s", knowledge_path)
        return 0, 0

    content = knowledge_path.read_text(encoding="utf-8").strip()
    if not content:
        return 0, 0

    source = "project_knowledge.md"
    logger.info("Ingesting project knowledge from %s", knowledge_path)

    # Check if already ingested
    try:
        existing = child_col.get(where={"source": source}, include=["metadatas"])
        if existing["ids"]:
            logger.info("project_knowledge.md already indexed (%d chunks)", len(existing["ids"]))
            return 0, 0
    except Exception:
        pass

    # Create parent chunk (the whole document)
    pid = _make_id("parent", source, 1, "project_knowledge", 0, content[:200])
    parent = ParentChunk(
        parent_id=pid,
        content=content,
        source=source,
        page=1,
        section="project_knowledge",
        content_type="text",
    )

    # Create child chunks
    child_splitter = RecursiveCharacterTextSplitter(
        chunk_size=config.CHILD_CHUNK_SIZE,
        chunk_overlap=config.CHILD_CHUNK_OVERLAP,
        separators=["\n\n", "\n", ". ", " ", ""],
    )

    child_texts = child_splitter.split_text(content)
    child_chunks: list[ChildChunk] = []
    for idx, c_text in enumerate(child_texts):
        cid = _make_id("child", source, 1, "project_knowledge", idx, c_text)
        child_chunks.append(
            ChildChunk(
                child_id=cid,
                parent_id=pid,
                content=c_text,
                source=source,
                page=1,
                section="project_knowledge",
                content_type="text",
                chunk_index=idx,
            )
        )

    # Store parent
    parent_col.upsert(
        ids=[parent.parent_id],
        documents=[parent.content],
        metadatas=[{
            "source": parent.source,
            "page": parent.page,
            "section": parent.section,
            "content_type": parent.content_type,
        }],
    )

    # Embed and store children
    if child_chunks:
        texts = [c.content for c in child_chunks]
        embeddings = embed_documents(texts)
        child_col.upsert(
            ids=[c.child_id for c in child_chunks],
            embeddings=embeddings,
            documents=texts,
            metadatas=[{
                "parent_id": c.parent_id,
                "source": c.source,
                "page": c.page,
                "section": c.section,
                "content_type": c.content_type,
                "chunk_index": c.chunk_index,
            } for c in child_chunks],
        )

    logger.info("Ingested project_knowledge.md: 1 parent, %d children", len(child_chunks))
    return 1, len(child_chunks)


# ---------------------------------------------------------------------------
# Main ingestion function
# ---------------------------------------------------------------------------
def ingest_directory(
    pdf_dir: str | Path | None = None,
    clear: bool = False,
) -> dict:
    """Ingest all PDFs from a directory into ChromaDB.

    Also ingests project_knowledge.md as a priority document.

    Returns a summary dict with counts.
    """
    pdf_dir = Path(pdf_dir or config.DATA_DIR)
    if not pdf_dir.exists():
        raise FileNotFoundError(f"Directory does not exist: {pdf_dir}")

    pdf_files = sorted(pdf_dir.glob("*.pdf"))
    if not pdf_files:
        logger.warning("No PDF files found in %s", pdf_dir)

    logger.info("Found %d PDF file(s) in %s", len(pdf_files), pdf_dir)

    client = get_chroma_client()

    if clear:
        clear_collections(client)

    child_col = client.get_or_create_collection(
        name=config.CHROMA_CHILD_COLLECTION,
        metadata={"hnsw:space": "cosine"},
    )
    parent_col = client.get_or_create_collection(
        name=config.CHROMA_PARENT_COLLECTION,
    )

    total_parents = 0
    total_children = 0

    # 1) Ingest project_knowledge.md first (priority document)
    pk_parents, pk_children = _ingest_project_knowledge(parent_col, child_col)
    total_parents += pk_parents
    total_children += pk_children

    # 2) Skip PDFs already indexed
    existing_sources: set[str] = set()
    try:
        existing_meta = child_col.get(include=["metadatas"])
        existing_sources = {m.get("source", "") for m in existing_meta["metadatas"]}
    except Exception:
        pass

    pdfs_to_process = [
        pdf_path
        for pdf_path in pdf_files
        if clear or pdf_path.name not in existing_sources
    ]

    if not pdfs_to_process:
        logger.info("All files already indexed. Use --clear to re-index.")
        return {
            "files": 0,
            "parents": total_parents,
            "children": total_children,
        }

    logger.info("Processing %d PDF file(s) with parallel parsing", len(pdfs_to_process))

    # 3) Parse and chunk PDFs in parallel
    import os
    cpu_count = os.cpu_count() or 4
    max_workers = min(max(2, cpu_count - 1), len(pdfs_to_process))
    processed_results: list[tuple[str, list[ParentChunk], list[ChildChunk]]] = []

    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        future_to_pdf = {
            executor.submit(_process_single_pdf, pdf_path): pdf_path
            for pdf_path in pdfs_to_process
        }

        for future in as_completed(future_to_pdf):
            pdf_path = future_to_pdf[future]
            try:
                result = future.result()
                if result:
                    filename, parents, children = result
                    processed_results.append((filename, parents, children))
                    logger.info(
                        "Parsed %s: %d parent chunks, %d child chunks",
                        filename, len(parents), len(children),
                    )
            except Exception as exc:
                logger.error("Error processing %s: %s", pdf_path.name, exc)

    # 4) Store all results
    all_parents: list[ParentChunk] = []
    all_children: list[ChildChunk] = []
    files_processed = 0

    for filename, parents, children in processed_results:
        all_parents.extend(parents)
        all_children.extend(children)
        files_processed += 1

    # Store parents (no embeddings)
    if all_parents:
        parent_col.upsert(
            ids=[p.parent_id for p in all_parents],
            documents=[p.content for p in all_parents],
            metadatas=[{
                "source": p.source,
                "page": p.page,
                "section": p.section,
                "content_type": p.content_type,
            } for p in all_parents],
        )
        total_parents += len(all_parents)

    # Embed and store children in batches
    if all_children:
        batch_size = 200
        child_texts = [c.content for c in all_children]
        child_metas = [{
            "parent_id": c.parent_id,
            "source": c.source,
            "page": c.page,
            "section": c.section,
            "content_type": c.content_type,
            "chunk_index": c.chunk_index,
        } for c in all_children]
        child_ids = [c.child_id for c in all_children]

        logger.info(
            "Generating embeddings for %d child chunks in batches of %d...",
            len(all_children), batch_size,
        )
        for i in range(0, len(all_children), batch_size):
            batch_texts = child_texts[i: i + batch_size]
            batch_ids = child_ids[i: i + batch_size]
            batch_metas = child_metas[i: i + batch_size]

            batch_embeddings = embed_documents(batch_texts)

            child_col.upsert(
                ids=batch_ids,
                embeddings=batch_embeddings,
                documents=batch_texts,
                metadatas=batch_metas,
            )
            logger.info(
                "  Embedded batch %d/%d",
                (i // batch_size) + 1,
                (len(all_children) + batch_size - 1) // batch_size,
            )

        total_children += len(all_children)

    summary = {
        "files": files_processed,
        "parents": total_parents,
        "children": total_children,
    }

    logger.info(
        "Ingestion complete: %d files, %d parents, %d children",
        summary["files"], summary["parents"], summary["children"],
    )
    return summary


def clear_collections(client=None) -> None:
    """Delete both parent and child collections."""
    if client is None:
        client = get_chroma_client()
    for name in (config.CHROMA_CHILD_COLLECTION, config.CHROMA_PARENT_COLLECTION):
        try:
            client.delete_collection(name)
            logger.info("Deleted collection: %s", name)
        except Exception as exc:
            logger.warning("Could not delete collection %s: %s", name, exc)


# ---------------------------------------------------------------------------
# CLI entry point
# ---------------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(description="Ingest PDF research papers into ChromaDB")
    parser.add_argument(
        "--dir",
        type=str,
        default=config.DATA_DIR,
        help=f"Directory containing PDF files (default: {config.DATA_DIR})",
    )
    parser.add_argument(
        "--clear",
        action="store_true",
        help="Clear existing collections before ingesting",
    )
    args = parser.parse_args()

    ingest_directory(pdf_dir=args.dir, clear=args.clear)


if __name__ == "__main__":
    main()
