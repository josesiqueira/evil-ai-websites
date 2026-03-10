"""Hybrid retrieval pipeline: vector search + BM25, cross-encoder reranking, parent expansion.

Steps:
  A. Dual retrieval on child chunks (vector + BM25)
  B. Score fusion: vector 60% / BM25 40%
  C. Score threshold filter (ChromaDB distance > SIMILARITY_THRESHOLD dropped)
  D. Cross-encoder reranking
  E. Parent expansion
  F. Deduplication
"""

from __future__ import annotations

import logging
import re
from dataclasses import dataclass, field
from typing import Optional

import chromadb
from openai import OpenAI

import config

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Stopwords for BM25 tokenization
# ---------------------------------------------------------------------------
STOPWORDS = {
    "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
    "have", "has", "had", "do", "does", "did", "will", "would", "could",
    "should", "may", "might", "shall", "can", "need", "dare", "ought",
    "used", "to", "of", "in", "for", "on", "with", "at", "by", "from",
    "as", "into", "through", "during", "before", "after", "above", "below",
    "between", "out", "off", "over", "under", "again", "further", "then",
    "once", "here", "there", "when", "where", "why", "how", "all", "both",
    "each", "few", "more", "most", "other", "some", "such", "no", "nor",
    "not", "only", "own", "same", "so", "than", "too", "very", "just",
    "because", "but", "and", "or", "if", "while", "that", "this", "it",
}


def _tokenize(text: str) -> list[str]:
    """Tokenize with stopword removal for BM25."""
    tokens = re.findall(r"\b[a-z]{2,}\b", text.lower())
    return [t for t in tokens if t not in STOPWORDS]


# ---------------------------------------------------------------------------
# Data structure returned to the caller
# ---------------------------------------------------------------------------
@dataclass
class RetrievedContext:
    """A parent chunk with metadata, ready to be injected into the prompt."""

    content: str
    source: str
    page: int
    section: str
    content_type: str
    score: float = 0.0
    metadata: dict = field(default_factory=dict)


# ---------------------------------------------------------------------------
# ChromaDB helpers
# ---------------------------------------------------------------------------
_chroma_client: chromadb.ClientAPI | None = None


def get_chroma_client() -> chromadb.ClientAPI:
    """Return a singleton PersistentClient for ChromaDB."""
    global _chroma_client
    if _chroma_client is None:
        _chroma_client = chromadb.PersistentClient(path=config.CHROMA_PERSIST_DIR)
    return _chroma_client


def _get_child_collection(client: chromadb.ClientAPI):
    return client.get_or_create_collection(
        name=config.CHROMA_CHILD_COLLECTION,
        metadata={"hnsw:space": "cosine"},
    )


def _get_parent_collection(client: chromadb.ClientAPI):
    return client.get_or_create_collection(name=config.CHROMA_PARENT_COLLECTION)


# ---------------------------------------------------------------------------
# Embedding helper (OpenAI text-embedding-3-small)
# ---------------------------------------------------------------------------
_openai_client: OpenAI | None = None


def _get_openai_client() -> OpenAI:
    global _openai_client
    if _openai_client is None:
        _openai_client = OpenAI(api_key=config.OPENAI_API_KEY)
    return _openai_client


def embed_query(text: str) -> list[float]:
    """Embed a single query string using OpenAI."""
    client = _get_openai_client()
    response = client.embeddings.create(
        model=config.EMBEDDING_MODEL,
        input=text,
    )
    return response.data[0].embedding


def embed_documents(texts: list[str]) -> list[list[float]]:
    """Embed a batch of documents using OpenAI."""
    if not texts:
        return []
    client = _get_openai_client()
    response = client.embeddings.create(
        model=config.EMBEDDING_MODEL,
        input=texts,
    )
    return [item.embedding for item in response.data]


# ---------------------------------------------------------------------------
# BM25 search
# ---------------------------------------------------------------------------
def _bm25_search(
    query: str,
    child_collection,
    top_n: int,
    where_filter: dict | None = None,
) -> list[tuple[str, float]]:
    """Return (child_id, score) pairs using BM25 over child chunks."""
    from rank_bm25 import BM25Okapi

    if where_filter:
        all_children = child_collection.get(where=where_filter, include=["documents"])
    else:
        all_children = child_collection.get(include=["documents"])

    if not all_children["documents"]:
        return []

    ids = all_children["ids"]
    docs = all_children["documents"]

    tokenised = [_tokenize(doc) for doc in docs]
    bm25 = BM25Okapi(tokenised)
    query_tokens = _tokenize(query)
    scores = bm25.get_scores(query_tokens)

    scored = sorted(zip(ids, scores), key=lambda x: x[1], reverse=True)
    return scored[:top_n]


# ---------------------------------------------------------------------------
# Cross-encoder reranking
# ---------------------------------------------------------------------------
_reranker = None


def _get_reranker():
    global _reranker
    if _reranker is None:
        from sentence_transformers import CrossEncoder

        _reranker = CrossEncoder(config.RERANKER_MODEL)
    return _reranker


def _rerank(query: str, docs: list[dict], top_k: int) -> list[dict]:
    """Re-rank documents using a cross-encoder model."""
    if not docs:
        return []

    reranker = _get_reranker()
    pairs = [(query, doc["content"]) for doc in docs]
    scores = reranker.predict(pairs)

    for doc, score in zip(docs, scores):
        doc["rerank_score"] = float(score)

    ranked = sorted(docs, key=lambda d: d["rerank_score"], reverse=True)
    return ranked[:top_k]


# ---------------------------------------------------------------------------
# Paper title extraction from ChromaDB
# ---------------------------------------------------------------------------
def extract_paper_titles() -> str:
    """Look up indexed papers in ChromaDB and extract titles from first-page content.

    Returns a formatted string listing all papers with numbers, titles, and filenames.
    """
    try:
        from pathlib import Path

        papers_dir = Path(config.DATA_DIR)
        pdf_files = sorted(papers_dir.glob("*.pdf"))
        all_pdf_names = {f.name for f in pdf_files}

        client = get_chroma_client()
        parent_col = _get_parent_collection(client)

        indexed_sources: set[str] = set()
        first_pages: dict[str, str] = {}

        # Get indexed sources from child collection
        try:
            child_col = _get_child_collection(client)
            if child_col.count() > 0:
                child_meta = child_col.get(include=["metadatas"])
                indexed_sources = {
                    m.get("source", "")
                    for m in child_meta["metadatas"]
                    if m.get("source")
                }
        except Exception:
            pass

        # Get first-page content from parent collection
        if parent_col.count() > 0:
            try:
                parent_meta = parent_col.get(include=["metadatas"])
                page1_ids: dict[str, str] = {}

                for idx, meta in enumerate(parent_meta["metadatas"]):
                    source = meta.get("source", "")
                    if source:
                        indexed_sources.add(source)
                        page = meta.get("page", 0)
                        try:
                            page = int(page)
                        except (ValueError, TypeError):
                            page = 0
                        if page == 1 and source not in page1_ids:
                            page1_ids[source] = parent_meta["ids"][idx]

                if page1_ids:
                    needed_ids = list(page1_ids.values())
                    page1_data = parent_col.get(
                        ids=needed_ids, include=["documents", "metadatas"]
                    )
                    id_to_source = {v: k for k, v in page1_ids.items()}
                    for doc_id, doc in zip(page1_data["ids"], page1_data["documents"]):
                        if doc_id in id_to_source:
                            first_pages[id_to_source[doc_id]] = doc
            except Exception as exc:
                logger.warning("Title extraction failed: %s", exc)

        failed_papers = all_pdf_names - indexed_sources

        lines_out: list[str] = []
        for i, (source, content) in enumerate(sorted(first_pages.items()), 1):
            title = _title_from_content(content)
            lines_out.append(f'{i}. "{title}" (file: {source})')

        for failed_paper in sorted(failed_papers):
            lines_out.append(
                f'{len(lines_out) + 1}. "[FAILED TO INDEX]" (file: {failed_paper})'
            )

        return "\n".join(lines_out) if lines_out else ""
    except Exception as exc:
        logger.warning("Could not extract paper titles: %s", exc)
        return ""


def _title_from_content(content: str) -> str:
    """Extract the paper title from first-page content."""
    lines = content.strip().split("\n")
    title_parts: list[str] = []
    for line in lines:
        stripped = line.strip().strip("#").strip()
        if not stripped or len(stripped) < 5:
            continue
        lower = stripped.lower()

        skip_patterns = [
            "proceedings", "conference on", "workshop on", "symposium on",
            "journal of", "transactions on", "lecture notes", "lncs",
            "vol.", "volume", "doi:", "arxiv", "http", "https",
            "published", "accepted", "received", "copyright",
            "springer", "isbn", "issn", "acm", "ieee", "pp.", "pages ",
        ]
        if any(kw in lower for kw in skip_patterns):
            continue

        if re.search(
            r"(january|february|march|april|may|june|july|august|"
            r"september|october|november|december)\s+\d",
            lower,
        ):
            continue

        if re.fullmatch(r"[\d\s,.\-\u2013]+", stripped):
            continue

        if any(kw in lower for kw in ["abstract", "@"]):
            break

        if any(
            kw in lower
            for kw in [
                "university", "department", "institute", "school of",
                "faculty of", "college of",
            ]
        ):
            break

        if title_parts:
            name_pattern = r"\b[A-Z][a-z]+\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?"
            name_matches = re.findall(name_pattern, stripped)
            if stripped.count(",") >= 2 and len(name_matches) >= 2:
                break

        title_parts.append(stripped)
        if len(title_parts) >= 4:
            break

    return " ".join(title_parts) if title_parts else "Unknown Title"


# ---------------------------------------------------------------------------
# Main retrieval function
# ---------------------------------------------------------------------------
def retrieve(
    query: str,
    top_k: Optional[int] = None,
    use_hybrid: Optional[bool] = None,
    bm25_weight: Optional[float] = None,
    use_reranking: Optional[bool] = None,
    filter_source: Optional[str] = None,
) -> list[RetrievedContext]:
    """Run the full retrieval pipeline and return parent-expanded context.

    Steps:
      A. Dual retrieval on child chunks (vector + BM25) -- top K*3 candidates
      B. Score fusion: vector 60% / BM25 40%
      C. Score threshold: drop chunks with distance > SIMILARITY_THRESHOLD
      D. Cross-encoder reranking
      E. Parent expansion
      F. Deduplication
    """
    top_k = top_k if top_k is not None else config.TOP_K
    use_hybrid = use_hybrid if use_hybrid is not None else config.USE_HYBRID_SEARCH
    bm25_weight = bm25_weight if bm25_weight is not None else config.BM25_WEIGHT
    use_reranking = use_reranking if use_reranking is not None else config.USE_RERANKING

    client = get_chroma_client()
    child_col = _get_child_collection(client)
    parent_col = _get_parent_collection(client)

    if child_col.count() == 0:
        logger.warning("Child collection is empty -- no documents indexed.")
        return []

    candidate_n = top_k * 3

    # ----- Stage A: Vector search on children -----
    query_embedding = embed_query(query)

    where_filter = None
    if filter_source:
        where_filter = {"source": filter_source}

    vector_results = child_col.query(
        query_embeddings=[query_embedding],
        n_results=candidate_n,
        where=where_filter,
        include=["documents", "metadatas", "distances"],
    )

    candidates: dict[str, dict] = {}

    if vector_results["ids"] and vector_results["ids"][0]:
        for cid, doc, meta, dist in zip(
            vector_results["ids"][0],
            vector_results["documents"][0],
            vector_results["metadatas"][0],
            vector_results["distances"][0],
        ):
            # Filter by distance threshold (cosine distance: lower = more similar)
            if dist > config.SIMILARITY_THRESHOLD:
                continue

            score = 1.0 - dist
            candidates[cid] = {
                "child_id": cid,
                "content": doc,
                "metadata": meta,
                "vector_score": score,
                "bm25_score": 0.0,
                "distance": dist,
            }

    # ----- Stage A (cont.): BM25 search -----
    if use_hybrid:
        bm25_results = _bm25_search(query, child_col, candidate_n, where_filter)
        max_bm25 = bm25_results[0][1] if bm25_results else 1.0
        max_bm25 = max(max_bm25, 1e-9)

        for cid, score in bm25_results:
            normalised = score / max_bm25
            if cid in candidates:
                candidates[cid]["bm25_score"] = normalised
            else:
                child_data = child_col.get(
                    ids=[cid], include=["documents", "metadatas"]
                )
                if child_data["documents"]:
                    candidates[cid] = {
                        "child_id": cid,
                        "content": child_data["documents"][0],
                        "metadata": child_data["metadatas"][0],
                        "vector_score": 0.0,
                        "bm25_score": normalised,
                        "distance": 1.0,
                    }

    # ----- Score fusion -----
    vector_weight = 1.0 - bm25_weight if use_hybrid else 1.0
    for c in candidates.values():
        c["combined_score"] = (
            vector_weight * c.get("vector_score", 0)
            + (bm25_weight if use_hybrid else 0) * c.get("bm25_score", 0)
        )

    sorted_candidates = sorted(
        candidates.values(), key=lambda x: x["combined_score"], reverse=True
    )

    # ----- Stage D: Re-ranking -----
    if use_reranking and sorted_candidates:
        try:
            sorted_candidates = _rerank(query, sorted_candidates, top_k)
        except Exception as exc:
            logger.warning("Re-ranking failed, using combined score: %s", exc)
            sorted_candidates = sorted_candidates[:top_k]
    else:
        sorted_candidates = sorted_candidates[:top_k]

    # ----- Stage E: Parent expansion -----
    seen_parents: set[str] = set()
    results: list[RetrievedContext] = []

    for cand in sorted_candidates:
        parent_id = cand["metadata"].get("parent_id", "")
        if not parent_id or parent_id in seen_parents:
            if parent_id in seen_parents:
                continue
            results.append(
                RetrievedContext(
                    content=cand["content"],
                    source=cand["metadata"].get("source", ""),
                    page=cand["metadata"].get("page", 0),
                    section=cand["metadata"].get("section", ""),
                    content_type=cand["metadata"].get("content_type", "text"),
                    score=cand.get("rerank_score", cand.get("combined_score", 0)),
                )
            )
            continue

        seen_parents.add(parent_id)

        try:
            parent_data = parent_col.get(
                ids=[parent_id], include=["documents", "metadatas"]
            )
            if parent_data["documents"]:
                pmeta = parent_data["metadatas"][0] if parent_data["metadatas"] else {}
                results.append(
                    RetrievedContext(
                        content=parent_data["documents"][0],
                        source=pmeta.get("source", cand["metadata"].get("source", "")),
                        page=pmeta.get("page", cand["metadata"].get("page", 0)),
                        section=pmeta.get(
                            "section", cand["metadata"].get("section", "")
                        ),
                        content_type=pmeta.get("content_type", "text"),
                        score=cand.get(
                            "rerank_score", cand.get("combined_score", 0)
                        ),
                    )
                )
            else:
                results.append(
                    RetrievedContext(
                        content=cand["content"],
                        source=cand["metadata"].get("source", ""),
                        page=cand["metadata"].get("page", 0),
                        section=cand["metadata"].get("section", ""),
                        content_type=cand["metadata"].get("content_type", "text"),
                        score=cand.get(
                            "rerank_score", cand.get("combined_score", 0)
                        ),
                    )
                )
        except Exception as exc:
            logger.warning("Parent lookup failed for %s: %s", parent_id, exc)
            results.append(
                RetrievedContext(
                    content=cand["content"],
                    source=cand["metadata"].get("source", ""),
                    page=cand["metadata"].get("page", 0),
                    section=cand["metadata"].get("section", ""),
                    content_type=cand["metadata"].get("content_type", "text"),
                    score=cand.get("rerank_score", cand.get("combined_score", 0)),
                )
            )

    logger.info("Retrieved %d parent contexts for query", len(results))
    return results
