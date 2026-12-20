# GapZoom

> **Build beyond the right answer.** Turn dense textbooks, PDFs, and AI explanations into an interactive reasoning map — unfold skipped steps, diagnose hidden prerequisites, compare your notes against sources, and watch your cross-subject Knowledge Graph grow.

**Live Prototype:** https://gapzoom.vercel.app/  
**Hackathon:** ConstructEd 2026 (*Understand and Diagnose* · *Explain and Explore* · *Support and Empower*)

---

## The Problem
Textbooks, technical docs, and AI summaries routinely skip 2–3 "obvious" mental steps between sentences. Students hit a wall, assume they aren't smart enough for the subject, or copy AI answers without spotting what they missed. Standard EdTech tools either hand out flashcards or open another passive chat window.

## What Makes GapZoom Different
GapZoom replaces passive reading and generic chat sidebars with **four connected workspaces**:

### 1. Read & Zoom
- **Inline Semantic Zoom:** Click directly between confusing sentences to unfold Level 1 (*skipped causal bridge*), pass a randomized 3-option intuition check (with reduced recovery XP on retries), and unlock Level 2 (*full mechanism*).
- **Explain Like I'm 10:** One-click everyday analogy inside any gap when Level 1 still feels abstract.
- **Interactive Diagrams & Clickable Causal Chain:** Custom SVG visualizers for built-in samples (Biology/Physics, Economics, AI Tokenization) plus a dynamic, click-to-jump causal chain generated for any pasted text or PDF.
- **Original vs. GapZoom Toggle:** Compare the dense textbook paragraph against its unfolded reasoning map in one click.
- **Root-Cause Prerequisite Radar & 30s Brief:** Diagnoses which *underlying* subject blocked comprehension (e.g., *Electric Charge* behind a *Biology* paragraph) with an on-demand 30-second micro-lesson.
- **Transfer Check:** Unlocks a brand-new scenario testing whether the learner can apply the same core rule outside the original passage.
- **Before → After Clarity & Targeted Rescue:** 1–5 clarity self-rating before and after zooming; if clarity remains ≤ 3, a focused follow-up Q&A unlocks to clear up remaining confusion.
- **PDF & File Support (Client-Side):** Upload `.txt`, `.md` (up to 300 KB), or `.pdf` (up to 3 MB, with a **PDF Page Picker** via `pdf.js` and scanned-PDF detection), capped at 5,000 characters per scan.

### 2. Knowledge Graph (`graph.js`)
- **Interactive Force-Directed Canvas:** Drag nodes, pan, zoom, search, and filter by *Topics*, *Prerequisites*, or *Mastered*.
- **Cross-Subject Connections:** Shows how different subjects share the exact same underlying prerequisites (e.g., *Brain Neurons* and *Storm Lightning* bridged by *Charge & Voltage*). Every custom AI/PDF map automatically joins the live graph.

### 3. Compare (Source vs. Notes / AI)
- Paste or upload a **Source Text / PDF** alongside **Your Notes or an AI Summary**.
- GapZoom extracts **Solid Coverage**, **Blind Spots (missing from your notes)**, and **Conflicts / Oversimplifications**, then lets you send those blind spots straight into **Read & Zoom** in one click.

### 4. Progress Dashboard
- **Zero Login Wall:** Local profile (`localStorage`) tracking XP, 5 ranks, daily streaks, **1st-Try Accuracy**, **Average Clarity Gain**, **6 unlockable badges**, recurring blockers, XP breakdown, saved map library, **JSON export/import**, and a 1-click **Copy Test Summary** for evaluation.
- **Multilingual (EN / PL / ES / DE) & Auto Light/Dark Theme:** English default, full UI + sample translation, and target-language enforcement in AI outputs.

---

## Architecture
```text
Browser (Vanilla HTML / CSS / ES Modules + Custom Canvas Physics + pdf.js)
  ├── Read & Zoom (3 offline samples + live custom/PDF maps)
  ├── Knowledge Graph (graph.js — 60fps HiDPI force-directed simulation)
  ├── Compare (Source vs. Notes/AI diff & blind-spot detector)
  ├── Progress Dashboard (localStorage profile, badges, JSON export/import)
  └── POST /api/analyze ──► Vercel Serverless Function (api/analyze.js)
                              ├── Modes: analyze | prereq | simplify | followup | compare
                              ├── Dynamic gap scaling (up to 5,000 chars)
                              ├── 503/429 retry guard + strict JSON output
                              └── Google Gemini (gemini-3.5-flash-lite)
```
No API key is required from users or judges; `GEMINI_API_KEY` is stored strictly in Vercel environment variables.

## Run Locally
```bash
# Static UI, Knowledge Graph, Progress, & 3 offline samples:
python -m http.server 8000
# Open http://localhost:8000
```
*(To test live Gemini endpoints locally, run `vercel dev` with `GEMINI_API_KEY` in `.env.local`.)*

## Limitations & Roadmap
- **Text-based PDFs only:** Scanned/image-only PDFs prompt the user to paste text (OCR planned).
- **Single-passage zoom:** Inputs are capped at 5,000 characters per analysis for fast serverless latency and readable causal maps.
- **Next steps:** Read-aloud accessibility (Web Speech API), spaced review quizzes drawn from recurring blockers, and shareable read-only map links.

## Evaluation Plan
Testing with student volunteers across varying skill levels to measure:
1. 1st-try intuition accuracy vs. Transfer Check pass rate,
2. Before → After clarity rating delta (`1–5`),
3. Blind spots caught by **Compare** and usability feedback from live sessions.

*(Results will be added after pilot testing.)*

## AI Disclosure
AI coding assistants were used to help draft and iterate on UI styling, localization, and serverless boilerplate. All product design, architecture decisions, visual direction, live testing, and iterations were directed and verified manually.