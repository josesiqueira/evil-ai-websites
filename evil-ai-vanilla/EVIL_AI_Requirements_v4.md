# EVIL-AI Research Platform — Requirements Specification v4.0

> **Vanilla Build · Single Platform · CSC Rahti Deployment**
> Tampere University · Jane and Aatos Erkko Foundation · CSC Project 2017976 (evil-ai-chatbot) · March 2026

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Verified Content Inventory](#2-verified-content-inventory)
3. [Information Architecture](#3-information-architecture)
4. [Functional Requirements](#4-functional-requirements)
5. [Technical Requirements](#5-technical-requirements)
6. [Development Milestones](#6-development-milestones)
7. [Open Questions](#7-open-questions)
8. [Appendix — Git Worktree Workflow & Design Variants](#appendix--git-worktree-workflow--design-variants)

---

## 1. Executive Summary

This document is the functional and technical specification for the **EVIL-AI Research Platform** — a modern, custom-built web platform for the EVIL-AI project at Tampere University, replacing the existing WordPress site at evil-ai.eu.

The platform is conceived as a **digital manifesto** — a bold, mission-driven experience that communicates the urgency of AI risk research, rather than a conventional academic website. It features a RAG-powered AI research assistant, a modern information architecture, and is deployed entirely within CSC (Finnish IT Center for Science) infrastructure to comply with Tampere University institutional and research ethics requirements.

### 1.1 Scope of This Document

This specification covers the **vanilla build** — the base platform produced by Claude Code from these requirements. The vanilla build is the foundation from which two design variants will be derived using git worktrees on the developer's local machine. Those variants are outside the scope of this document and are described in the [Appendix](#appendix--git-worktree-workflow--design-variants).

### 1.2 Project Background

**EVIL-AI** — officially the *Identification and Mitigation of the Negative Effects of Artificial Intelligence Agents*, also known as "evil eye" — is a four-year multidisciplinary research initiative funded by the Jane and Aatos Erkko Foundation (JAES) with a **€1.4 million grant**, the largest awarded in JAES's second 2024 funding round.

The project is led by **Prof. Henri Pirkkalainen (PI)**, **Prof. Pekka Abrahamsson**, and **Assoc. Prof. Johanna Virkki** at Tampere University. Their combined expertise spans Information and Knowledge Management, Software Engineering, and Gamification. The project investigates malicious AI agents — chatbots, service robots, and metaverse avatars — that can perform unethical or harmful tasks without human oversight.

### 1.3 The Manifesto Principle

The stakeholders have explicitly requested that the new platform function as a **manifesto**, not a standard website. This means:

- The platform opens with a strong, memorable statement about why AI risks matter today.
- Every design decision reinforces the urgency and relevance of the research.
- Visitors leave with a clear understanding of what EVIL-AI is, why it matters, and how to engage with it.
- The structure does **not** mirror the old WordPress site — it reimagines how the information should be experienced.

---

## 2. Verified Content Inventory

All content below was extracted directly from the live evil-ai.eu site. This is the authoritative source for all content in the new platform.

### 2.1 Core Text Content

**Hero tagline:**
> "Where we investigate the dark side of AI to understand and mitigate its risks for responsible use."

**Mission statement:**
> "This initiative is focused on addressing the dark side of artificial intelligence, where advanced AI systems pose risks such as bias, lack of transparency, and potential threats to privacy and security. Our work aims to anticipate and manage these challenges, ensuring that the development and application of AI technology remain aligned with ethical standards and societal needs."

> "This project is dedicated to advancing expertise in identifying and mitigating the negative impacts of AI, helping to shape a future where AI systems serve the broader public good while minimizing harmful consequences."

**Funding statement:** "This project is funded by the Jane and Aatos Erkko Foundation, with a grant of €1.4 million."

**About page note:** "EVIL-AI ('evil eye'). Photo: Henri Pirkkalainen/MidJourney AI" — caption on the About page hero image.

### 2.2 Full About Page Text

The full verified about text to be used verbatim in the Research/About section:

- "The Jane and Aatos Erkko Foundation (JAES) has awarded €1.4 million to Tampere University's EVIL-AI project, which investigates and mitigates the potential negative impacts of AI agents."
- "Receiving the largest grant in JAES's second 2024 funding round, the project is led by Professor Henri Pirkkalainen, Professor Pekka Abrahamsson, and Associate Professor Johanna Virkki. Their expertise spans Information and Knowledge Management, Software Engineering, and Gamification."
- "The four-year EVIL-AI project focuses on AI agents, autonomous software systems that can perform tasks without human oversight. The project seeks to pinpoint potential dangers associated with AI agents, particularly unethical or harmful behavior. The goal is to explore how AI systems can be responsibly managed to prevent misuse, laying the groundwork for stronger safeguards and ethical guidelines."

### 2.3 Team — All 15 Members Confirmed

> **Note:** Each member links to their TUNI profile: `https://www.tuni.fi/en/people/[firstname]-[lastname]`

| Name | Role | Faculty |
|------|------|---------|
| **Prof. Henri Pirkkalainen** | PI | Faculty of Management and Business |
| **Prof. Pekka Abrahamsson** | Co-lead | Faculty of Information Technology and Communication Sciences |
| **Assoc. Prof. Johanna Virkki** | Co-lead | Faculty of Information Technology and Communication Sciences |
| Dr. Henri Jalo | Researcher | Faculty of Management and Business |
| Dr. Kai-Kristian Kemell | Researcher | Faculty of Information Technology and Communication Sciences |
| Dr. Asif Shaikh | Researcher | Faculty of Information Technology and Communication Sciences |
| Dr. Givemore Muchenje | Researcher | Faculty of Management and Business |
| Dr. Muhammad Waseem | Researcher | Faculty of Information Technology and Communication Sciences |
| Miiko Siivonen | Researcher | Faculty of Management and Business |
| Aygun Varol | Researcher | Faculty of Information Technology and Communication Sciences |
| Mahade Hasan | Researcher | Faculty of Information Technology and Communication Sciences |
| José Siqueira de Cerqueira | Researcher | Faculty of Information Technology and Communication Sciences |
| Toufique Hasan | Researcher | Faculty of Information Technology and Communication Sciences |
| Pratik Sapkota | Researcher | Faculty of Management and Business |
| Ayman Khan | Researcher | Faculty of Information Technology and Communication Sciences |

### 2.4 Contact Information

- Prof. Henri Pirkkalainen — henri.pirkkalainen@tuni.fi
- Prof. Pekka Abrahamsson — pekka.abrahamsson@tuni.fi
- Assoc. Prof. Johanna Virkki — johanna.virkki@tuni.fi

### 2.5 News Items

| Date | Title / Notes | Status |
|------|--------------|--------|
| June 4, 2025 | EVIL-AI is alive and well. But how can we mitigate it? — Full text not yet available. | 📋 Placeholder |
| December 11, 2024 | Evil-AI PI, Prof. Pirkkalainen, Featured on Yle — Yle Areena interview covering AI mechanics, hallucinations, and environmental impact. Link to be confirmed. | 📋 Placeholder |

### 2.6 Existing RAG Chat — Key Observations

The current site already has a working RAG chat widget. Critical observations to inform the new build:

- The bot is grounded in uploaded research PDFs only — it cannot answer general project questions not in the PDFs.
- **Current failure:** bot cannot answer "What does EVIL-AI stand for?" — must be fixed with a project knowledge base.
- Current bot opening prompt exposes the system internals — replace with a friendly greeting.
- Citation style already established and must be preserved: `[Source: filename.pdf, Page X, Section: Y]`
- Label "Powered by EVIL-AI RAG" must appear on the widget.
- The PDF corpus is already available in the active Claude Code project folder.

---

## 3. Information Architecture

The new platform does **not** follow the old WordPress navigation. It is structured as a narrative journey — a manifesto — where each section builds on the previous one.

### 3.1 Navigation Structure

| Nav Item | Old Equivalent | Purpose | Status |
|----------|---------------|---------|--------|
| Home | Home | Full-screen manifesto hero. Mission, tagline, key stats, CTA to explore. | 🔄 Redesign |
| Research | About | Project overview, 4-year timeline, research focus areas (chatbots, robots, avatars), funding. | 🔄 Redesign |
| Team | Team Members | All 15 researcher profiles with faculty attribution and TUNI profile links. | ✅ Keep |
| Publications | Blogs and Publications | Research papers and blog posts. Empty placeholder at launch. | 📋 Placeholder |
| Videos | (New — not in old site) | Video content from team. Yle Areena interview + future videos. Placeholder at launch. | 📋 Placeholder |
| News & Events | News + Events | 2 existing news items displayed. Events empty. Both placeholder for future content. | 📋 Placeholder |
| Contact | Contact | 3 PI email addresses + contact form. | ✅ Keep |

### 3.2 Landing Page Scroll Flow

The landing page tells the complete story of EVIL-AI in a single scroll. No navigation required to understand the project.

1. **HERO** — Full-screen. Project name, tagline, visceral visual. Immediate impact.
2. **THE PROBLEM** — Why malicious AI agents are a real and urgent threat. Hard-hitting, concise.
3. **WHAT WE DO** — EVIL-AI mission in 3–4 key points. JAE Foundation funding (€1.4M).
4. **THE TEAM** — Condensed grid: 3 PIs prominent, others listed. Link to full Team page.
5. **RESEARCH CHAT** — RAG chat widget embedded inline. Introduced as: *"Ask our AI research assistant anything about the project's publications."*
6. **VIDEOS** — Placeholder section for Yle interview and future video content.
7. **NEWS** — Latest 2 news cards. Link to full News & Events page.
8. **FOOTER** — PI email addresses. Tampere University + JAE Foundation acknowledgement. Privacy Policy. Copyright.

---

## 4. Functional Requirements

### Priority Legend

| Priority | Definition |
|----------|-----------|
| **P1 – Critical** | Platform cannot launch without this. |
| **P2 – High** | Include in first release. |
| **P3 – Medium** | Second sprint or post-launch. |
| **P4 – Low** | Document and defer. |

---

### 4.1 Core Content Pages

- [ ] **FR-001 — Manifesto Hero** `P1 – Critical`
  Full-screen landing section with tagline, mission statement, and visual identity. Communicates the EVIL-AI mission within 5 seconds. Key stats banner: €1.4M grant, 15 researchers, 4 years, Tampere University.

- [ ] **FR-002 — Research / About** `P1 – Critical`
  Full about text from Section 2.2. JAE Foundation funding acknowledgement. 4-year project timeline. Research focus areas: AI agents, chatbots, service robots, metaverse avatars.

- [ ] **FR-003 — Team Section** `P1 – Critical`
  Grid of all 15 confirmed team members. Name, role, faculty on each card. PIs (Pirkkalainen, Abrahamsson, Virkki) visually distinct as leads. Each card links to `https://www.tuni.fi/en/people/[name]`.

- [ ] **FR-004 — Contact Section** `P1 – Critical`
  Display all 3 PI email addresses. Contact form (name, email, message) routing to PI inboxes via SMTP. Footer with Privacy Policy link and copyright.

- [ ] **FR-005 — Publications [PLACEHOLDER]** `P2 – High`
  Section exists at launch with a coming-soon state. Architecture supports: paper cards with title, authors, abstract, PDF link, year, tags. Content populated post-launch.

- [ ] **FR-006 — Blog [PLACEHOLDER]** `P2 – High`
  Same placeholder state. CMS-driven with rich text editor, tags, scheduled publishing. Content populated post-launch.

- [ ] **FR-007 — News Section** `P2 – High`
  Two existing news items (June 2025, December 2024) displayed as cards. Yle Areena interview link in December 2024 card (link TBC). Placeholder for future items.

- [ ] **FR-008 — Events [PLACEHOLDER]** `P3 – Medium`
  "Upcoming events will be published soon." No past events. Architecture supports: title, date, location, description, registration link.

- [ ] **FR-009 — Video Section [PLACEHOLDER]** `P1 – Critical`
  New section not in old site. Placeholder tiles at launch with coming-soon message. Must support: YouTube embed, Vimeo embed, and Yle Areena link (external, not embeddable). Videos provided by team post-launch.

---

### 4.2 RAG Chat — EVIL-AI Research Assistant

> **Note:** The existing implementation at [github.com/sohapervez/EVIL-AI-RAG](https://github.com/sohapervez/EVIL-AI-RAG) is the **reference codebase**. Claude Code should clone it, adapt the Streamlit UI to FastAPI endpoints, and swap the LLM provider to GPT-5.2-Instant. All chunking, retrieval, and reranking logic is already tested and working.

- [ ] **FR-010 — Chat Widget** `P1 – Critical`
  Persistent widget on all pages (bottom-right). Also embedded inline on the landing page. Attribution label: "Powered by EVIL-AI RAG". Friendly opening message: *"Ask me anything about EVIL-AI research — I'm grounded in the project's publications."*

- [ ] **FR-011 — PDF Corpus Ingestion** `P1 – Critical`
  PyMuPDF (`pymupdf4llm`) parses PDFs with layout-aware text extraction and Markdown table extraction. PDFs stored at `/rag-api/data/papers/` and baked into the container image at build time. `EXTRACT_IMAGES=false`, `USE_IMAGE_OCR=false` for build speed. Parallel processing with `ThreadPoolExecutor`.

- [ ] **FR-012 — Parent-Child Chunking** `P1 – Critical`
  Each PDF is chunked in two passes:
  - **Parent chunks** — ~4000 tokens. Preserve full reading context. Stored in `research_papers_parents` ChromaDB collection (text only, no embeddings).
  - **Child chunks** — ~1000 tokens / 200 overlap. Each stores a `parent_id` reference. Embedded and stored in `research_papers_children` ChromaDB collection.
  On retrieval, matched children expand to their parent for full context in the prompt.

- [ ] **FR-013 — Hybrid Retrieval** `P1 – Critical`
  Every query runs two parallel searches:
  1. ChromaDB vector search using OpenAI `text-embedding-3-small` embeddings.
  2. BM25 keyword search (`rank-bm25`) on the same corpus.
  Scores fused: Vector 60% / BM25 40%. Results re-ranked with cross-encoder `cross-encoder/ms-marco-MiniLM-L-6-v2` before prompt injection.

- [ ] **FR-014 — Project Knowledge Base** `P1 – Critical`
  A `project_knowledge.md` file is injected as priority context in every query. Contains: project full name, EVIL-AI acronym meaning ("evil eye"), team members, mission, €1.4M funding, university. **Fixes current failure: bot cannot answer "What does EVIL-AI stand for?"**

- [ ] **FR-015 — Reliable Citation — Score Threshold** `P1 – Critical`
  All retrieved chunks filtered by minimum similarity score before being passed to the LLM. Default: `SIMILARITY_THRESHOLD=0.35` (ChromaDB cosine distance). Chunks above the threshold are dropped entirely even if in top-K results. If all chunks are dropped, respond: *"I don't have information about that in the research papers."*

- [ ] **FR-016 — Reliable Citation — Strict Prompt** `P1 – Critical`
  System prompt enforces:
  1. Chunks are presented as numbered `[CHUNK 1]`, `[CHUNK 2]`, etc.
  2. LLM must cite **only** chunks it directly used.
  3. LLM must **not** cite a chunk just because it was provided.
  4. If no chunk is relevant: *"I don't have information about that in the research papers."*
  5. Off-topic questions redirect without calling the LLM.

- [ ] **FR-017 — Reliable Citation — Verification Pass** `P2 – High`
  After the LLM generates an answer, a fast second `gpt-5.2-instant` call validates which chunks were actually used. Returns a JSON array of confirmed chunk numbers. Any citation not in the verified list is stripped before the response is sent to the frontend.

- [ ] **FR-018 — Citation Format** `P1 – Critical`
  Answers citing paper content use: `[Source: filename.pdf, Page X, Section: Y]`. Never invent page numbers or sections not present in the chunk metadata.

- [ ] **FR-019 — Paper-Specific Detection** `P2 – High`
  Bot detects when user asks about a specific paper by number ("3rd paper"), title keywords, or filename. Adds matched paper title/filename to the query for filtered retrieval. Strict threshold to prevent false positives: ≥3 matching tokens AND ≥35% overlap with title.

- [ ] **FR-020 — Streaming Responses** `P2 – High`
  Responses stream token-by-token. No waiting for full response before display.

- [ ] **FR-021 — Rate Limiting** `P2 – High`
  Max 20 chat messages per IP per 10 minutes. Enforced via Redis (`RATE_LIMIT_MESSAGES=20`, `RATE_LIMIT_WINDOW_SECONDS=600`).

- [ ] **FR-022 — Admin PDF Upload** `P2 – High`
  Admin uploads new PDFs via the CMS. Developer rebuilds and redeploys rag-api image. ChromaDB index rebuilt from scratch on pod startup (or delete `vectorstore/` PVC contents to force re-index).

---

### 4.3 Administration & CMS

- [ ] **FR-023 — Admin Panel** `P1 – Critical`
  Secure web-based admin via Payload CMS. Roles: Admin (full access), Editor (content only). 2FA support.

- [ ] **FR-024 — Content Management** `P1 – Critical`
  Admin can create/edit/delete: blog posts, news items, publications, events, team profiles, video embeds. WYSIWYG editor. Scheduled publishing. Draft mode.

- [ ] **FR-025 — Video Management** `P2 – High`
  Admin adds video entries: title, description, embed URL (YouTube/Vimeo) or Yle Areena external link. Displayed in Video section.

- [ ] **FR-026 — Analytics** `P2 – High`
  Self-hosted Umami on Rahti. GDPR-compliant, no cookies required. Tracks page views, chat interactions, most-read publications.

---

## 5. Technical Requirements

> ⚠️ **HARD CONSTRAINT:** All infrastructure must remain within CSC (Finnish IT Center for Science) under Tampere University. No external cloud services, no external container registries. This is a non-negotiable institutional and research ethics requirement.

### 5.1 Infrastructure Overview

| Service | Provider | Role |
|---------|---------|------|
| Rahti Container Cloud | CSC — Project 2017976 | Runs all application pods. Provides internal container registry. Provides public `*.2.rahtiapp.fi` URLs automatically. |
| Pukki DBaaS | CSC — Project 2017976 | Managed PostgreSQL. Standard PostgreSQL only — no pgvector extension needed. Stores CMS content, team data, sessions. |
| ChromaDB (persisted) | Inside rag-api pod on Rahti | Vector store for RAG. Persisted to a small Rahti PVC (~500MB). Index survives pod restarts. Only rebuilt when vectorstore/ is deleted or new PDFs are added. |
| Rahti Internal Registry | CSC — built into Rahti | Container images built locally and pushed here. No external registry (no Docker Hub, no GHCR). |
| OpenAI API | OpenAI (API calls only) | LLM + embeddings. Only query text and responses transit externally. No documents sent to OpenAI. Key stored as Rahti Secret. |

### 5.2 Technology Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Next.js 14+ (React, TypeScript) | App Router. SSR. Tailwind CSS. Design tokens for theming. |
| RAG Backend | Python 3.11 + FastAPI | Adapted from github.com/sohapervez/EVIL-AI-RAG. Streamlit UI replaced with FastAPI `POST /chat` endpoint. |
| PDF Parser | PyMuPDF + pymupdf4llm | Layout-aware text extraction. Table extraction as Markdown. Parallel processing. |
| Chunking | LangChain RecursiveCharacterTextSplitter | Parent-child strategy: parents 4000 tokens, children 1000/200 overlap. Two ChromaDB collections. |
| Vector Store | ChromaDB (persisted to Rahti PVC) | Small PVC (~500MB). Index survives pod restarts. Rebuilt only on new PDFs. |
| Hybrid Search | ChromaDB (vector) + rank-bm25 (keyword) | Vector 60% / BM25 40% fusion. Cross-encoder reranker: `ms-marco-MiniLM-L-6-v2`. |
| LLM | OpenAI GPT-5.2-Instant (`gpt-5.2-instant`) | Fast, cost-efficient for RAG chat. Verification pass also uses `gpt-5.2-instant`. |
| Embeddings | OpenAI `text-embedding-3-small` | ⚠️ If model changes, delete `vectorstore/` and re-index. Mismatched dimensions will break retrieval. |
| Relational DB | PostgreSQL via Pukki DBaaS | CMS content only. Standard PostgreSQL — no extensions needed. |
| CMS | Payload CMS (TypeScript, self-hosted) | Runs as Rahti pod. Connects to Pukki PostgreSQL. |
| Cache | Redis (Rahti pod) | Chat rate limiting (20 msgs / 10 min / IP). Session state. |
| Analytics | Umami (self-hosted, Rahti pod) | GDPR-compliant. Cookie-free. No Google Analytics. |
| Email | Tampere University SMTP via Nodemailer | Contact form routing to PI emails. Institutional SMTP preferred. |

### 5.3 Rahti Pod Architecture

All pods run in Rahti project `2017976`. The platform is stateless on Rahti except for the ChromaDB PVC — all other persistent data lives in Pukki.

| Pod | Purpose | Public URL (Rahti Route) | Persistent? |
|-----|---------|--------------------------|-------------|
| web | Next.js frontend + API routes | `[name]-2017976.2.rahtiapp.fi` | No |
| rag-api | FastAPI + LangChain + ChromaDB + Reranker | Internal only (ClusterIP) | Yes — PVC for `vectorstore/` |
| cms | Payload CMS admin panel | `cms-2017976.2.rahtiapp.fi` | No — uses Pukki |
| redis | Rate limiting, sessions | Internal only (ClusterIP) | No |
| umami | Privacy-first analytics | Internal only | No — uses Pukki |
| Pukki DBaaS | Managed PostgreSQL (CSC-managed, outside Rahti) | CSC internal network only | Yes — CSC managed |

> **Note:** Old RAG containers in project 2017976 must be deleted before starting fresh. Confirm nothing needs backing up first.

### 5.4 Local Build & Deployment to Rahti

There is no CI/CD pipeline and no remote git repository required for deployment. Deployment is done directly from the developer's local machine. Git is used only for version control — Rahti never interacts with git.

#### One-time Rahti setup (run once via oc CLI):

- [ ] Login: `oc login https://api.2.rahti.csc.fi:6443`
- [ ] Login to the internal registry: `oc registry login`
- [ ] Create Deployments, Services, and Routes for each pod via oc CLI or Rahti web console.
- [ ] Create Rahti Secrets for: OpenAI API key, Pukki DB connection string, SMTP credentials.
- [ ] Create PVC for rag-api vectorstore (~500MB).

#### Every deployment (build + push + restart):

```bash
# Step 1 — Build the container images locally
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-web:latest ./web
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-rag:latest ./rag-api

# Step 2 — Push to Rahti's internal registry
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-web:latest
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-rag:latest

# Step 3 — Restart pods to pull the new image
oc rollout restart deployment/web
oc rollout restart deployment/rag-api
```

> **Alternative:** `oc start-build evil-ai-web --from-dir=./web --follow` — sends local source to Rahti and builds the image there, skipping local docker build entirely.

### 5.5 RAG Pipeline — Full Architecture

> ⚠️ The existing implementation at [github.com/sohapervez/EVIL-AI-RAG](https://github.com/sohapervez/EVIL-AI-RAG) is the reference codebase. Claude Code should clone it, adapt the Streamlit UI to FastAPI endpoints, and swap the LLM provider to GPT-5.2-Instant. All chunking, retrieval, and reranking logic is already tested and working.

#### 5.5.1 PDF Ingestion

- [ ] **Parse** — PyMuPDF (`pymupdf4llm`) with layout-aware extraction. Extracts text, tables (as Markdown), and section headers. `EXTRACT_IMAGES=false`, `USE_IMAGE_OCR=false` for speed. Processes PDFs in parallel using `ThreadPoolExecutor`.
- [ ] **Parent chunks** — `RecursiveCharacterTextSplitter`: `PARENT_CHUNK_SIZE=4000` tokens. Preserves full reading context. Stored in `research_papers_parents` ChromaDB collection (text only, no embeddings).
- [ ] **Child chunks** — `CHILD_CHUNK_SIZE=1000` tokens, `CHILD_CHUNK_OVERLAP=200`. Each child stores a `parent_id` reference. Embedded with `text-embedding-3-small`. Stored in `research_papers_children` ChromaDB collection.
- [ ] **Persist** — ChromaDB persists index to `CHROMA_PERSIST_DIR=./vectorstore` on a Rahti PVC. Index survives pod restarts. Only rebuilt if `vectorstore/` is deleted or new PDFs are added.
- [ ] **Knowledge base** — `project_knowledge.md` ingested as a priority document before PDFs. Ensures EVIL-AI acronym, team, and mission are always in context regardless of which PDFs are loaded.

#### 5.5.2 Query Pipeline

- [ ] **Paper detect** — Query analysed for paper-specific intent. Number references ("3rd paper"), title keywords, or filenames mapped to source filters. Strict threshold: ≥3 matching tokens AND ≥35% title overlap. No filter applied if ambiguous.
- [ ] **Vector search** — Query embedded with `text-embedding-3-small`. ChromaDB children collection queried for top `(TOP_K × 3)` candidates. Source filter applied if specific paper detected.
- [ ] **BM25 search** — Tokenised keyword search over the same corpus. Returns top `(TOP_K × 3)` candidates. Fused with vector scores: Vector 60% / BM25 40% weighted average.
- [ ] **Re-rank** — Cross-encoder (`cross-encoder/ms-marco-MiniLM-L-6-v2`) re-scores all fused candidates. Results re-ordered by re-ranking score. Top `TOP_K=3` selected.
- [ ] **Score filter** — **CRITICAL.** Any chunk with ChromaDB distance > `SIMILARITY_THRESHOLD=0.35` is dropped entirely before prompt injection. If all chunks are dropped, respond: *"I don't have information about that in the research papers."*
- [ ] **Parent expand** — For each surviving child chunk, look up its `parent_id` and return the full parent chunk text. Deduplicate by parent. Provides the LLM with full reading context rather than isolated fragments.
- [ ] **Prompt build** — Context chunks labelled `[CHUNK 1]`, `[CHUNK 2]`, etc. with metadata (source filename, page, section). System prompt enforces strict citation rules (see FR-016).
- [ ] **LLM call** — `gpt-5.2-instant` via OpenAI API. Response streamed token-by-token to the frontend.
- [ ] **Verify** — Fast second call to `gpt-5.2-instant`: given the answer and chunks, return JSON array of chunk numbers that directly support statements in the answer. Citations not in the verified list are stripped before the response is sent.

#### 5.5.3 Citation Reliability — Three-Layer Defence

The most common RAG failure is **unfaithful attribution**: the LLM lists all retrieved chunks as references even when only one was used. Three layers defend against this:

| Layer | Mechanism | Effect | Eliminates |
|-------|-----------|--------|-----------|
| 1 | Score threshold filter (FR-015) | Drops irrelevant chunks before the LLM ever sees them. Chunks above `SIMILARITY_THRESHOLD=0.35` never reach the prompt. | ~60% of phantom cites |
| 2 | Strict citation prompt (FR-016) | System prompt labels chunks `[CHUNK N]` and explicitly forbids citing chunks not directly used. LLM instructed to say "I don't have information" rather than guess. | ~30% more |
| 3 | Post-hoc verification pass (FR-017) | Second LLM call confirms which chunks actually support the answer. Unverified citations stripped from final response. | Remainder |

> **Note:** Use `TOP_K=3` (not the default 5 in the existing repo). Fewer chunks in context = fewer opportunities for phantom attribution. For a corpus of 10–20 papers, 3 is sufficient.

### 5.6 Environment Configuration (.env)

The complete `.env` file to provide to Claude Code at project start. In production (Rahti), `OPENAI_API_KEY` is stored as a Rahti Secret and injected as an environment variable. This `.env` file is for **local development only**. Add `.env` to `.gitignore` immediately.

```env
# ── LLM ─────────────────────────────────────────────
OPENAI_API_KEY=your-key-here
LLM_PROVIDER=openai
LLM_MODEL=gpt-5.2-instant
OPENAI_API_BASE=https://api.openai.com/v1

# ── Embeddings ──────────────────────────────────────
EMBEDDING_PROVIDER=openai
EMBEDDING_MODEL=text-embedding-3-small

# ── ChromaDB ────────────────────────────────────────
CHROMA_PERSIST_DIR=./vectorstore
CHROMA_COLLECTION=evil_ai_papers

# ── Chunking ────────────────────────────────────────
USE_PARENT_CHILD_CHUNKING=true
PARENT_CHUNK_SIZE=4000
CHILD_CHUNK_SIZE=1000
CHILD_CHUNK_OVERLAP=200

# ── Retrieval ───────────────────────────────────────
TOP_K=3
SIMILARITY_THRESHOLD=0.35
USE_HYBRID_SEARCH=true
BM25_WEIGHT=0.4
USE_RERANKING=true
RERANKER_MODEL=cross-encoder/ms-marco-MiniLM-L-6-v2
CITATION_VERIFY=true

# ── PDF Processing ──────────────────────────────────
EXTRACT_IMAGES=false
USE_IMAGE_OCR=false
EXTRACT_TABLES=true

# ── Rate Limiting ───────────────────────────────────
RATE_LIMIT_MESSAGES=20
RATE_LIMIT_WINDOW_SECONDS=600
REDIS_URL=redis://redis:6379
```

### 5.7 Security & Compliance

- [ ] All data stays within CSC / Tampere University. Only OpenAI API request/response text transits outside.
- [ ] OpenAI API key stored as a Rahti Secret only. Never in code, never in `.env` files committed to git.
- [ ] All Rahti Routes use TLS (HTTPS). HTTP traffic rejected.
- [ ] Pod security: `runAsNonRoot: true` on all pods. No privileged containers.
- [ ] GDPR: Cookie consent for Umami analytics only. No other tracking. Contact form data routed to PI emails only, not stored.
- [ ] Rate limiting on chat API: 20 messages per IP per 10 minutes via Redis.
- [ ] Pukki DB credentials rotated after the stakeholder review period ends.

---

## 6. Development Milestones

> **Note:** These milestones cover the vanilla build only. Design variant work (git worktrees) begins after M4 and runs in parallel.

### M1 — Rahti & Local Environment (Week 1–2)

- [ ] Delete old RAG containers from Rahti project 2017976 (confirm nothing needs backing up first).
- [ ] Scaffold Rahti Deployments, Services, Routes for all pods: web, rag-api, cms, redis, umami.
- [ ] Create Rahti PVC for rag-api `vectorstore/` (~500MB).
- [ ] Confirm Pukki DB connection from Rahti pods.
- [ ] Confirm `oc` CLI working on developer machine.
- [ ] Test local Docker build + push to Rahti internal registry + `oc rollout restart` end-to-end.
- [ ] Create Rahti Secrets for: OpenAI API key, Pukki DB connection string, SMTP credentials.

### M2 — RAG Pipeline (Week 3–4)

- [ ] Clone [github.com/sohapervez/EVIL-AI-RAG](https://github.com/sohapervez/EVIL-AI-RAG) into rag-api/ folder.
- [ ] Replace Streamlit UI with FastAPI `POST /chat` streaming endpoint.
- [ ] Configure provider to `gpt-5.2-instant` + `text-embedding-3-small` via `.env`.
- [ ] PDF corpus indexed on pod startup. Parent-child collections verified in ChromaDB.
- [ ] `project_knowledge.md` integrated — bot correctly answers "What does EVIL-AI stand for?".
- [ ] Score threshold filter (`SIMILARITY_THRESHOLD=0.35`) implemented and tested.
- [ ] Strict citation prompt (`[CHUNK N]` numbering + cite-only-used rules) implemented.
- [ ] Post-hoc verification pass implemented and tested.
- [ ] Off-topic redirect working (no LLM call for out-of-scope questions).
- [ ] Rate limiting active via Redis.
- [ ] Test: ask question answered by 1 paper → confirm only 1 citation returned.

### M3 — Frontend Shell (Week 5–6)

- [ ] Next.js app scaffolded with all pages: Home, Research, Team, Publications, Videos, News & Events, Contact.
- [ ] Navigation, manifesto hero section, and footer built.
- [ ] Team grid: all 15 members, PIs visually prominent, TUNI profile links.
- [ ] Contact form wired to SMTP (or placeholder if SMTP credentials pending).
- [ ] All placeholder sections clearly marked with coming-soon state (FR-005, FR-006, FR-007, FR-008, FR-009).
- [ ] Chat widget (persistent bottom-right + inline landing page) integrated with rag-api backend.
- [ ] Landing page scroll flow complete: Hero → Problem → What We Do → Team → Chat → Videos → News → Footer.

### M4 — Vanilla Build Complete (Week 7–8)

- [ ] All P1 functional requirements implemented and passing.
- [ ] Platform live on Rahti staging URL.
- [ ] Full RAG pipeline working end-to-end on staging.
- [ ] Citation reliability tested: phantom citation rate verified as acceptable.
- [ ] Placeholder sections clearly marked.
- [ ] All team TUNI profile links verified.

### M5 — CMS & Admin Panel (Week 9–10)

- [ ] Payload CMS running on Rahti, connected to Pukki PostgreSQL.
- [ ] Blog, news, events, team, video management operational in CMS.
- [ ] WYSIWYG editor, scheduled publishing, draft mode working.
- [ ] PDF upload in CMS documented (triggers manual rag-api rebuild).
- [ ] Admin roles (Admin / Editor) and 2FA configured.

### M6 — Video & Media (Week 11)

- [ ] Video section working with YouTube/Vimeo embed support.
- [ ] Yle Areena December 2024 interview link integrated (link to be confirmed — see Q4).
- [ ] Any team-provided videos added.

### M7 — Stakeholder Review (Week 12–13)

- [ ] All three platform variants (vanilla + 2 design worktrees) live on Rahti simultaneously.
- [ ] Review links distributed to stakeholders:
  - vanilla: `vanilla-2017976.2.rahtiapp.fi`
  - skills: `skills-2017976.2.rahtiapp.fi`
  - design: `design-2017976.2.rahtiapp.fi`
- [ ] Feedback collected and documented.

### M8 — Production Launch (Week 14–16)

- [ ] Selected variant deployed as production.
- [ ] evil-ai.eu DNS pointed to Rahti Route.
- [ ] Old WordPress site decommissioned.
- [ ] Team trained on Payload CMS.
- [ ] Pukki DB credentials rotated.

---

## 7. Open Questions

These must be resolved before the corresponding milestone begins.

- [ ] **Q1 — Rahti cleanup:** What to delete from project 2017976? Old RAG Deployments and Routes should be deleted before fresh start. Confirm nothing needs backing up. **Owner: Jose** / Needed for: M1
- [ ] **Q2 — OpenAI billing:** Whose OpenAI account is the API key on? What is the agreed monthly spend cap? `gpt-5.2-instant` is cost-efficient but usage must be budgeted. **Owner: PI + Jose** / Needed for: M2
- [ ] **Q3 — PDF corpus:** Confirm all papers in the Claude Code project folder are cleared for this use. Are any pre-publication or confidential? **Owner: Research Team** / Needed for: M2
- [ ] **Q4 — Videos:** Yle Areena interview confirmed (Dec 2024) — exact link needed. Any other videos ready for launch? YouTube or direct file? **Owner: PI + Team** / Needed for: M6
- [ ] **Q5 — Team photos:** 15 members need photos. Can be sourced from TUNI profile pages. Who coordinates collection? **Owner: Research Team** / Needed for: M3
- [ ] **Q6 — Domain transfer:** Who is the current DNS provider for evil-ai.eu? Transfer to point to Rahti Route needed for production launch. Not needed for stakeholder review (Rahti URLs suffice). **Owner: PI + Admin** / Needed for: M8
- [ ] **Q7 — SMTP credentials:** Tampere University SMTP preferred. Who provides the credentials? Alternative: Resend free tier (external but GDPR-compliant). **Owner: Jose + IT** / Needed for: M3

---

## Appendix — Git Worktree Workflow & Design Variants

After the vanilla build (M4) is complete, two design variants are created using git worktrees. This section documents the full workflow and the exact prompts to use in Claude Code.

### A.1 What Git Worktrees Are

A git worktree allows you to check out multiple branches of the same repository into separate folders on your local machine simultaneously. To GitHub or Rahti, these are just normal branches — the worktree structure only exists on your laptop.

| Local folder | Git branch | Rahti (when deployed) |
|-------------|-----------|----------------------|
| `evil-ai-website/` | `main` | web-vanilla pod |
| `evil-ai-website_skills/` | `variant-skills` | web-skills pod |
| `evil-ai-website_design/` | `variant-design` | web-design pod |

### A.2 Setup — Say This Once in Claude Code

In the main `evil-ai-website/` session, say:

```
Please create 2 git worktrees:
1. evil-ai-website_skills (branch: variant-skills)
2. evil-ai-website_design (branch: variant-design)
```

Claude Code will run:

```bash
git worktree add ../evil-ai-website_skills -b variant-skills
git worktree add ../evil-ai-website_design -b variant-design
```

### A.3 Worktree 1 — Frontend Design Skill Variant

Open `evil-ai-website_skills/` as a separate Claude Code project. Install the frontend-design skill. Then use this prompt:

> *"Hey, I need you to redesign this EVIL-AI research platform using your frontend design skill. Carefully consider colours and font choices that fit the theme of an AI risk research manifesto — dark, urgent, and academic. Consider visual elements and imagery that communicate the danger of malicious AI agents. The content, functionality, and backend remain exactly the same — only the visual design layer should change."*

- [ ] Design skill variant created and working on `variant-skills` branch.

### A.4 Worktree 2 — Dribbble Design System Variant

Open `evil-ai-website_design/` as a separate Claude Code project. Find a design on Dribbble that fits the project's aesthetic. Save the image. Then use this prompt:

> *"Please create a complete design system based on the attached image. I need you to match the fonts, the colour schemes, the layout, the design, and the vibe, and then create a complete design system and store it in the docs/design folder. Once the design system is documented, apply it to the EVIL-AI platform — redesign the frontend to match this design system exactly. The content, functionality, and backend remain exactly the same — only the visual design layer changes."*

- [ ] Dribbble design reference selected and saved.
- [ ] Design system documented in `docs/design/`.
- [ ] Design system variant created and working on `variant-design` branch.

### A.5 Deploying All Three Variants to Rahti

Each worktree is a separate local folder. Build and push each one independently:

```bash
# Vanilla (from evil-ai-website/)
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-vanilla:latest .
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-vanilla:latest
oc rollout restart deployment/web-vanilla

# Skills variant (from evil-ai-website_skills/)
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-skills:latest .
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-skills:latest
oc rollout restart deployment/web-skills

# Design variant (from evil-ai-website_design/)
docker build -t image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-design:latest .
docker push image-registry.apps.2.rahti.csc.fi/2017976/evil-ai-design:latest
oc rollout restart deployment/web-design
```

> **Note:** The `rag-api`, `cms`, `redis`, and Pukki DB are shared across all three variants. Deploy them once from the main `evil-ai-website/` folder. Only the `web` pods differ between variants.

- [ ] Vanilla variant deployed and accessible at `vanilla-2017976.2.rahtiapp.fi`.
- [ ] Skills variant deployed and accessible at `skills-2017976.2.rahtiapp.fi`.
- [ ] Design variant deployed and accessible at `design-2017976.2.rahtiapp.fi`.

### A.6 Stakeholder Review URLs

All three variants will be accessible at their Rahti Route URLs simultaneously:

- **Vanilla:** `vanilla-2017976.2.rahtiapp.fi`
- **Skills:** `skills-2017976.2.rahtiapp.fi`
- **Design:** `design-2017976.2.rahtiapp.fi`

Share all three links with stakeholders. They can explore each independently and vote on their preferred design direction.

---

*EVIL-AI Research Platform · Requirements v4.0 · Vanilla Build · CSC Rahti Deployment · March 2026*
