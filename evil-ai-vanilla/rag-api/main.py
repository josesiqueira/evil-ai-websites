"""FastAPI backend for the EVIL-AI RAG chatbot.

Endpoints
---------
    POST /chat   -- SSE streaming chat
    GET  /health -- health check
"""

from __future__ import annotations

import asyncio
import json
import logging
import os
import sys
import uuid
from collections import OrderedDict
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sse_starlette.sse import EventSourceResponse

import config
from citation import strip_unverified_citations, verify_citations
from ingest import ingest_directory
from paper_detector import (
    enhance_query_with_paper_info,
    is_general_question,
    is_off_topic,
    is_paper_specific_question,
)
from prompts import build_rag_system_prompt, build_user_prompt
from rate_limiter import check_rate_limit
from retrieval import RetrievedContext, extract_paper_titles, get_chroma_client, retrieve

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Session store with bounded size (FIX 5: prevent memory leak)
# ---------------------------------------------------------------------------
_MAX_SESSIONS = 1000
_sessions: OrderedDict[str, list[dict]] = OrderedDict()


def _get_or_create_session(session_id: str) -> list[dict]:
    """Retrieve a session's history, creating it if needed.

    Enforces the maximum session count by evicting the oldest sessions.
    """
    if session_id in _sessions:
        # Move to end (most recently used)
        _sessions.move_to_end(session_id)
        return _sessions[session_id]

    # Evict oldest sessions if at capacity
    while len(_sessions) >= _MAX_SESSIONS:
        evicted_id, _ = _sessions.popitem(last=False)
        logger.debug("Evicted oldest session %s (limit %d)", evicted_id, _MAX_SESSIONS)

    _sessions[session_id] = []
    return _sessions[session_id]


# ---------------------------------------------------------------------------
# Lifespan context manager (FIX 4: replaces deprecated @app.on_event)
# ---------------------------------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan: startup and shutdown logic."""
    # --- Startup ---
    # Validate OPENAI_API_KEY (FIX 4)
    if not config.OPENAI_API_KEY or not config.OPENAI_API_KEY.strip():
        logger.error(
            "OPENAI_API_KEY is not set or is empty. "
            "Please set the OPENAI_API_KEY environment variable and restart."
        )
        sys.exit(1)

    # Run ingestion if vectorstore is empty
    try:
        client = get_chroma_client()
        child_col = client.get_or_create_collection(
            name=config.CHROMA_CHILD_COLLECTION,
            metadata={"hnsw:space": "cosine"},
        )
        if child_col.count() == 0:
            logger.info("Vectorstore empty -- running initial ingestion...")
            await asyncio.to_thread(ingest_directory)
            logger.info("Initial ingestion complete.")
        else:
            logger.info("Vectorstore already populated (%d child chunks).", child_col.count())
    except Exception as exc:
        logger.error("Startup ingestion failed: %s", exc)

    yield  # Application runs here

    # --- Shutdown (if any cleanup needed) ---
    logger.info("Shutting down EVIL-AI RAG API.")


# ---------------------------------------------------------------------------
# FastAPI app
# ---------------------------------------------------------------------------
app = FastAPI(title="EVIL-AI RAG API", version="1.0.0", lifespan=lifespan)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.ALLOWED_ORIGINS,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
    allow_credentials=True,
)


# ---------------------------------------------------------------------------
# Request / response models
# ---------------------------------------------------------------------------
class ChatRequest(BaseModel):
    message: str
    session_id: str = ""


# ---------------------------------------------------------------------------
# Context formatting
# ---------------------------------------------------------------------------
def _format_context(contexts: list[RetrievedContext]) -> str:
    """Format retrieved parent chunks as numbered [CHUNK N] blocks."""
    parts: list[str] = []
    for i, ctx in enumerate(contexts, 1):
        header = f"[CHUNK {i}] (Source: {ctx.source}, Page {ctx.page}, Section: {ctx.section})"
        parts.append(f"{header}\n{ctx.content}")
    return "\n\n---\n\n".join(parts)


def _format_history(history: list[dict], max_turns: int = 5) -> str:
    """Format the last N turns of conversation history."""
    recent = history[-(max_turns * 2):]
    lines: list[str] = []
    for msg in recent:
        role = "User" if msg.get("role") == "user" else "Assistant"
        lines.append(f"{role}: {msg.get('content', '')}")
    return "\n".join(lines) if lines else "No prior conversation."


# ---------------------------------------------------------------------------
# OpenAI streaming helper
# ---------------------------------------------------------------------------
def _stream_openai_chat(
    system_prompt: str,
    user_message: str,
    max_tokens: int = 1024,
):
    """Call OpenAI chat completion with streaming and yield tokens."""
    from openai import OpenAI

    client = OpenAI(api_key=config.OPENAI_API_KEY)
    stream = client.chat.completions.create(
        model=config.LLM_MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_message},
        ],
        temperature=0.3,
        max_tokens=max_tokens,
        stream=True,
    )
    for chunk in stream:
        delta = chunk.choices[0].delta
        if delta.content:
            yield delta.content


# ---------------------------------------------------------------------------
# GET /health
# ---------------------------------------------------------------------------
@app.get("/health")
async def health():
    status = {"api": "healthy"}
    try:
        client = get_chroma_client()
        child_col = client.get_or_create_collection(
            name=config.CHROMA_CHILD_COLLECTION,
            metadata={"hnsw:space": "cosine"},
        )
        status["chromadb"] = "healthy"
        status["indexed_chunks"] = child_col.count()
    except Exception:
        status["chromadb"] = "unhealthy"
    return status


# ---------------------------------------------------------------------------
# POST /chat  (SSE streaming)
# ---------------------------------------------------------------------------
@app.post("/chat")
async def chat(body: ChatRequest, request: Request):
    # Validate input
    if not body.message or not body.message.strip():
        raise HTTPException(400, "Message cannot be empty")
    if len(body.message) > 10000:
        raise HTTPException(400, "Message too long (max 10000 characters)")

    # Rate limiting
    client_ip = request.client.host if request.client else "unknown"
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        client_ip = forwarded.split(",")[0].strip()

    allowed, remaining = check_rate_limit(client_ip)
    if not allowed:
        raise HTTPException(429, "Rate limit exceeded. Please wait before sending more messages.")

    # Session management (FIX 5: bounded session store)
    session_id = body.session_id or str(uuid.uuid4())
    history = _get_or_create_session(session_id)

    question = body.message.strip()

    # Off-topic detection (no LLM call needed)
    if is_off_topic(question):
        off_topic_msg = (
            "I can only answer questions related to the EVIL-AI research papers. "
            "Please ask about our published research."
        )

        async def off_topic_stream():
            yield {"data": json.dumps({"type": "session_id", "session_id": session_id})}
            yield {"data": json.dumps({"type": "token", "content": off_topic_msg})}
            yield {"data": json.dumps({"type": "sources", "data": []})}
            yield {"data": json.dumps({"type": "done"})}

        return EventSourceResponse(off_topic_stream())

    # Paper-aware query enhancement
    paper_info = extract_paper_titles()
    system_prompt = build_rag_system_prompt(paper_info)

    # 1. Detect specific paper
    target_source = is_paper_specific_question(question, paper_info)

    # 2. Enhance query
    enhanced_query, general_hint = enhance_query_with_paper_info(question, paper_info)

    # 3. Append filename if needed
    if target_source and target_source not in enhanced_query:
        enhanced_query = f"{enhanced_query} {target_source}"

    # 4. Determine general vs specific
    is_general = general_hint or is_general_question(question) or target_source is None

    # 5. Filter & retrieval params
    filter_source = None if is_general else target_source
    top_k = max(12, config.TOP_K * 3) if is_general else config.TOP_K
    max_tokens = 2048 if is_general else 1024

    # Run retrieval (offloaded to thread)
    contexts = await asyncio.to_thread(
        retrieve,
        query=enhanced_query,
        top_k=top_k,
        filter_source=filter_source,
    )

    # Build prompt
    context_str = _format_context(contexts) if contexts else "No relevant context found."
    history_str = _format_history(history)
    user_message = build_user_prompt(context_str, history_str, question)

    source_data = [
        {
            "source": s.source,
            "page": s.page,
            "section": s.section,
            "content_type": s.content_type,
            "content": s.content[:300],
        }
        for s in contexts
    ]

    async def event_stream():
        """FIX 1: Buffer LLM response, verify citations, THEN stream to client."""
        try:
            # Send session_id first
            yield {"data": json.dumps({"type": "session_id", "session_id": session_id})}

            # ----- Step 1: Collect full LLM response into a buffer -----
            full_answer_parts: list[str] = []
            token_gen = _stream_openai_chat(system_prompt, user_message, max_tokens)
            loop = asyncio.get_event_loop()

            def _next_token(gen):
                try:
                    return next(gen)
                except StopIteration:
                    return None

            while True:
                token = await loop.run_in_executor(None, _next_token, token_gen)
                if token is None:
                    break
                full_answer_parts.append(token)

            answer_text = "".join(full_answer_parts)

            # ----- Step 2: Run citation verification on the buffered text -----
            if config.CITATION_VERIFY and contexts:
                try:
                    verified = await asyncio.to_thread(
                        verify_citations, answer_text, contexts
                    )
                    answer_text = strip_unverified_citations(
                        answer_text, verified, len(contexts)
                    )
                except Exception as exc:
                    logger.warning("Citation verification failed: %s", exc)

            # ----- Step 3: Stream the verified response token-by-token -----
            # Re-tokenize the (possibly modified) answer into small chunks
            # to preserve the streaming UX for the client.
            chunk_size = 4  # characters per SSE token event
            for i in range(0, len(answer_text), chunk_size):
                yield {
                    "data": json.dumps({
                        "type": "token",
                        "content": answer_text[i : i + chunk_size],
                    })
                }

            # Send sources
            yield {"data": json.dumps({"type": "sources", "data": source_data})}
            yield {"data": json.dumps({"type": "done"})}

            # Update session history (FIX 5: uses bounded OrderedDict)
            history.append({"role": "user", "content": question})
            history.append({"role": "assistant", "content": answer_text})
            _sessions[session_id] = history[-20:]  # Keep last 10 turns

        except Exception as exc:
            logger.exception("Streaming error: %s", exc)
            yield {"data": json.dumps({"type": "error", "message": "An internal error occurred"})}

    return EventSourceResponse(event_stream())
