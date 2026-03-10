"""Centralized configuration for the RAG API.

Loads environment variables with sensible defaults for the
EVIL-AI research platform deployment.
"""

import os
from pathlib import Path

from dotenv import load_dotenv

_project_root = Path(__file__).resolve().parent

# Load .env if present (for local development)
load_dotenv(_project_root / ".env", override=False)

# ---------------------------------------------------------------------------
# API Keys
# ---------------------------------------------------------------------------
OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")

# ---------------------------------------------------------------------------
# LLM & Embedding Models
# ---------------------------------------------------------------------------
LLM_MODEL: str = os.getenv("LLM_MODEL", "gpt-5.2-instant")
EMBEDDING_MODEL: str = os.getenv("EMBEDDING_MODEL", "text-embedding-3-small")

# ---------------------------------------------------------------------------
# ChromaDB
# ---------------------------------------------------------------------------
CHROMA_PERSIST_DIR: str = os.getenv("CHROMA_PERSIST_DIR", str(_project_root / "vectorstore"))
CHROMA_COLLECTION: str = os.getenv("CHROMA_COLLECTION", "research_papers")

# Derived collection names for parent-child pattern
CHROMA_CHILD_COLLECTION: str = f"{CHROMA_COLLECTION}_children"
CHROMA_PARENT_COLLECTION: str = f"{CHROMA_COLLECTION}_parents"

# ---------------------------------------------------------------------------
# Parent-Child Chunking
# ---------------------------------------------------------------------------
USE_PARENT_CHILD_CHUNKING: bool = os.getenv("USE_PARENT_CHILD_CHUNKING", "true").lower() == "true"
PARENT_CHUNK_SIZE: int = int(os.getenv("PARENT_CHUNK_SIZE", "4000"))
CHILD_CHUNK_SIZE: int = int(os.getenv("CHILD_CHUNK_SIZE", "1000"))
CHILD_CHUNK_OVERLAP: int = int(os.getenv("CHILD_CHUNK_OVERLAP", "200"))

# Images / OCR (disabled for speed in production)
EXTRACT_IMAGES: bool = os.getenv("EXTRACT_IMAGES", "false").lower() == "true"
USE_IMAGE_OCR: bool = os.getenv("USE_IMAGE_OCR", "false").lower() == "true"
EXTRACT_TABLES: bool = os.getenv("EXTRACT_TABLES", "true").lower() == "true"

# ---------------------------------------------------------------------------
# Retrieval
# ---------------------------------------------------------------------------
TOP_K: int = int(os.getenv("TOP_K", "3"))
SIMILARITY_THRESHOLD: float = float(os.getenv("SIMILARITY_THRESHOLD", "0.35"))
USE_HYBRID_SEARCH: bool = os.getenv("USE_HYBRID_SEARCH", "true").lower() == "true"
BM25_WEIGHT: float = float(os.getenv("BM25_WEIGHT", "0.4"))
USE_RERANKING: bool = os.getenv("USE_RERANKING", "true").lower() == "true"
RERANKER_MODEL: str = os.getenv("RERANKER_MODEL", "cross-encoder/ms-marco-MiniLM-L-6-v2")

# ---------------------------------------------------------------------------
# Citation Verification
# ---------------------------------------------------------------------------
CITATION_VERIFY: bool = os.getenv("CITATION_VERIFY", "true").lower() == "true"

# ---------------------------------------------------------------------------
# Rate Limiting (Redis)
# ---------------------------------------------------------------------------
RATE_LIMIT_MESSAGES: int = int(os.getenv("RATE_LIMIT_MESSAGES", "20"))
RATE_LIMIT_WINDOW_SECONDS: int = int(os.getenv("RATE_LIMIT_WINDOW_SECONDS", "600"))
REDIS_URL: str = os.getenv("REDIS_URL", "redis://redis:6379")

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
DATA_DIR: str = os.getenv("DATA_DIR", str(_project_root / "data" / "papers"))
PROJECT_KNOWLEDGE_PATH: str = os.getenv(
    "PROJECT_KNOWLEDGE_PATH",
    str(_project_root / "project_knowledge.md"),
)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------
ALLOWED_ORIGINS: list[str] = os.getenv(
    "ALLOWED_ORIGINS",
    "https://evil-ai.eu,https://www.evil-ai.eu,http://localhost:3000,http://localhost:5173,http://localhost:8080",
).split(",")
