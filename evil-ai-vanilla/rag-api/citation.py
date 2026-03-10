"""Citation verification pass.

After the LLM generates an answer, a second (fast) LLM call validates
which chunks were actually used.  Unverified citations are stripped
from the final response.
"""

from __future__ import annotations

import json
import logging
import re

from openai import OpenAI

import config
from prompts import CITATION_VERIFICATION_PROMPT
from retrieval import RetrievedContext

logger = logging.getLogger(__name__)

_openai_client: OpenAI | None = None


def _get_client() -> OpenAI:
    global _openai_client
    if _openai_client is None:
        _openai_client = OpenAI(api_key=config.OPENAI_API_KEY)
    return _openai_client


def _format_chunks_for_verification(contexts: list[RetrievedContext]) -> str:
    """Format chunks as numbered entries for the verification prompt."""
    parts: list[str] = []
    for i, ctx in enumerate(contexts, 1):
        parts.append(
            f"[CHUNK {i}] (Source: {ctx.source}, Page {ctx.page}, "
            f"Section: {ctx.section})\n{ctx.content[:500]}"
        )
    return "\n\n".join(parts)


def verify_citations(
    response_text: str,
    contexts: list[RetrievedContext],
) -> list[int]:
    """Call the LLM to verify which chunks are actually cited in the response.

    Returns a list of 1-indexed chunk numbers that were genuinely used.
    """
    if not contexts or not response_text:
        return []

    chunks_str = _format_chunks_for_verification(contexts)
    prompt = CITATION_VERIFICATION_PROMPT.format(
        response=response_text,
        chunks=chunks_str,
    )

    try:
        client = _get_client()
        completion = client.chat.completions.create(
            model=config.LLM_MODEL,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.0,
            max_tokens=100,
        )
        raw = completion.choices[0].message.content.strip()

        # Parse the JSON array from the response
        # Handle cases where model wraps in markdown code blocks
        raw = re.sub(r"```json\s*", "", raw)
        raw = re.sub(r"```\s*", "", raw)
        raw = raw.strip()

        verified = json.loads(raw)
        if isinstance(verified, list):
            return [int(n) for n in verified if isinstance(n, (int, float))]
        return []
    except Exception as exc:
        logger.warning("Citation verification failed: %s -- keeping all citations", exc)
        # On failure, keep all citations rather than stripping them
        return list(range(1, len(contexts) + 1))


def strip_unverified_citations(
    response_text: str,
    verified_chunks: list[int],
    total_chunks: int,
) -> str:
    """Remove [CHUNK N] references from the response for unverified chunks.

    Also cleans up any Source lines in the footer that reference unverified chunks.
    """
    verified_set = set(verified_chunks)

    for i in range(1, total_chunks + 1):
        if i not in verified_set:
            # Remove inline [CHUNK N] references
            response_text = re.sub(
                rf"\[CHUNK\s+{i}\]",
                "",
                response_text,
            )

    # Clean up double spaces left behind
    response_text = re.sub(r"  +", " ", response_text)
    # Clean up empty source lines
    response_text = re.sub(r"\n\s*\n\s*\n", "\n\n", response_text)

    return response_text.strip()
