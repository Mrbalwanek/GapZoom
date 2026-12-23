# GapZoom

> **Google Maps for dense knowledge.** Paste a confusing paragraph, definition, notes, or PDF fragment to reveal skipped reasoning and find the missing prerequisite.

- **Live prototype:** [gapzoom.vercel.app](https://gapzoom.vercel.app/)
- **Hackathon:** ConstructEd 2026

---

## What it does

- **Read & Zoom:** Unfold skipped steps between sentences, test your intuition before seeing the mechanism, simplify explanations, and complete a new **Transfer Check**. Supports `.txt`, `.md`, and `.pdf` files with a **PDF Page Picker**.
- **Knowledge Graph:** Explore how different subjects connect through shared prerequisites.
- **Compare:** Check your notes or an AI summary against the source to find omissions and oversimplifications.
- **Progress:** Track XP, streaks, first-try accuracy, clarity, badges, and recurring blockers in a local profile. Profiles can be exported and imported as JSON.

Built-in examples are available immediately. The text-entry guide remains available in Read & Zoom and explains how to paste your own text and what GapZoom will reveal.

## Run locally

```bash
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

> Live Gemini features use `/api/analyze.js` on Vercel with `GEMINI_API_KEY` configured as an environment variable.
