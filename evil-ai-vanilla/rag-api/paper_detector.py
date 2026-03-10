"""Paper-specific query detection and query enhancement.

Detects when the user asks about a specific paper by:
- Paper number ("3rd paper", "paper 2")
- Title keywords (strict matching)
- Filename mention

Also enhances queries by mapping paper numbers to titles/filenames
for better retrieval, and detects general cross-paper questions.
"""

from __future__ import annotations

import logging
import re

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Number-word mapping
# ---------------------------------------------------------------------------
_NUMBER_MAP = {
    "first": 1, "1st": 1, "one": 1,
    "second": 2, "2nd": 2, "two": 2,
    "third": 3, "3rd": 3, "three": 3,
    "fourth": 4, "4th": 4, "four": 4,
    "fifth": 5, "5th": 5, "five": 5,
    "sixth": 6, "6th": 6, "six": 6,
    "seventh": 7, "7th": 7, "seven": 7,
    "eighth": 8, "8th": 8, "eight": 8,
}

_STOP_WORDS = {
    "the", "and", "for", "with", "from", "that", "this", "are", "was",
    "were", "been", "have", "has", "had", "of", "a", "an", "in", "on",
    "at", "to", "by", "as", "into", "across",
}


def _parse_paper_info(paper_info: str) -> list[dict]:
    """Parse the formatted paper_info string into a list of dicts."""
    papers = []
    for line in paper_info.split("\n"):
        if not line.strip() or "[FAILED TO INDEX]" in line:
            continue
        m = re.search(r'(\d+)\.\s+"([^"]+)"\s+\(file:\s+([^)]+)\)', line)
        if m:
            num, title, filename = m.groups()
            papers.append({
                "number": int(num),
                "title": title,
                "filename": filename,
            })
    return papers


def _norm_tokens(text: str) -> set[str]:
    """Normalize text into a set of meaningful tokens."""
    text = re.sub(r"[^\w\s-]", " ", text.lower())
    parts = re.split(r"[\s-]+", text)
    return {p.strip() for p in parts if len(p.strip()) > 2 and p.strip() not in _STOP_WORDS}


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def is_paper_specific_question(query: str, paper_info: str) -> str | None:
    """Detect whether the query targets a specific paper.

    Uses strict matching: requires at least 3 matching tokens AND
    at least 35% title overlap to avoid false positives.

    Returns the filename of the matched paper, or None.
    """
    if not paper_info:
        return None

    ql = query.lower()
    papers = _parse_paper_info(paper_info)

    # 1) Filename explicitly mentioned -- strongest signal
    for p in papers:
        if p["filename"].lower() in ql:
            return p["filename"]

    # 2) "paper 3" / "3rd paper" etc.
    for word, n in _NUMBER_MAP.items():
        if word in ql or f"paper {n}" in ql:
            for p in papers:
                if p["number"] == n:
                    return p["filename"]

    # 3) Strict title-match scoring
    q_tokens = _norm_tokens(ql)
    scored: list[tuple[float, int, str]] = []

    for p in papers:
        t_tokens = _norm_tokens(p["title"])
        if not t_tokens:
            continue
        common = len(q_tokens.intersection(t_tokens))
        overlap = common / max(len(t_tokens), 1)
        scored.append((overlap, common, p["filename"]))

    if not scored:
        return None

    scored.sort(reverse=True)
    best_overlap, best_common, best_fn = scored[0]
    second_overlap = scored[1][0] if len(scored) > 1 else 0.0

    # Strict threshold: >= 3 matching tokens AND >= 35% title overlap
    if best_common >= 3 and best_overlap >= 0.35:
        # Also require clear separation from runner-up
        if (best_overlap - second_overlap) >= 0.05:
            return best_fn

    return None


def enhance_query_with_paper_info(query: str, paper_info: str) -> tuple[str, bool]:
    """Enhance query by mapping paper numbers to titles/filenames.

    Returns (enhanced_query, is_general_hint).
    """
    if not paper_info:
        return query, False

    papers = _parse_paper_info(paper_info)
    if not papers:
        return query, False

    query_lower = query.lower()
    enhanced = query

    # Check if query mentions a paper by number
    for word, num in _NUMBER_MAP.items():
        if word in query_lower and num <= len(papers):
            paper = papers[num - 1]
            enhanced = f"{query} {paper['title']} {paper['filename']}"
            break

    # If not matched by number, check title keywords
    if enhanced == query:
        for paper in papers:
            t_tokens = _norm_tokens(paper["title"])
            q_tokens = _norm_tokens(query_lower)
            matches = len(q_tokens.intersection(t_tokens))
            min_matches = max(2, min(3, len(t_tokens) // 3))
            if matches >= min_matches:
                enhanced = f"{query} {paper['filename']}"
                break

    # Detect general research questions covering ALL papers
    general_phrases = [
        "all papers", "all work", "everything", "general summary", "overview",
        "what research", "research done", "research has been", "research under",
        "what has been", "what work", "work done", "projects", "studies",
        "overall", "in general", "summarize all", "all research",
    ]

    if any(phrase in query_lower for phrase in general_phrases):
        all_titles = " ".join([p["title"] for p in papers])
        enhanced = f"{query} {all_titles}"
        return enhanced, True

    return enhanced, False


def is_general_question(query: str) -> bool:
    """Return True if the query is a general / cross-paper question."""
    ql = query.lower()
    general_phrases = [
        "overall", "in general", "across the papers", "across papers",
        "across all", "all papers", "all of the papers", "the literature",
        "what do the papers say", "what does the research say",
        "summarize the research", "key themes", "compare", "comparison",
        "common", "differences", "trend", "trends", "what are the main",
        "what are the key", "synthesize",
    ]
    return any(p in ql for p in general_phrases)


def is_off_topic(query: str) -> bool:
    """Detect clearly off-topic queries that should not go to the LLM.

    Returns True for questions about recipes, sports, weather, etc.
    """
    ql = query.lower().strip()
    off_topic_patterns = [
        r"\b(recipe|cook|bake|ingredient)\b",
        r"\b(weather|forecast|temperature)\b.*\b(today|tomorrow|week)\b",
        r"\b(score|goal|match|game)\b.*\b(football|soccer|basketball|baseball)\b",
        r"\b(stock price|cryptocurrency|bitcoin|forex)\b",
        r"\b(joke|riddle|poem|song lyric)\b",
    ]
    return any(re.search(p, ql) for p in off_topic_patterns)
