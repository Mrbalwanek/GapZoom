# GapZoom

> **Google Maps for dense knowledge.** Click right between confusing sentences to unfold skipped reasoning steps, verify your intuition, and diagnose the missing prerequisite blocking you.

**Live Prototype:** https://gapzoom.vercel.app/  
**Hackathon:** ConstructEd 2026

---

## What It Does
- **Read & Zoom:** Unfold skipped steps inline between sentences, test intuition before seeing the full mechanism, simplify with *"Explain like I'm 10"*, and pass a brand-new **Transfer Check**. Upload `.txt`, `.md`, or `.pdf` (with a **PDF Page Picker**).
- **Knowledge Graph:** Interactive physics graph showing how different school subjects connect through the exact same shared prerequisites.
- **Compare:** Paste or upload a source text alongside your notes or an AI summary to spot blind spots and oversimplifications.
- **Progress:** Zero-login local profile tracking XP, streaks, 1st-try accuracy, clarity gain, badges, and recurring blockers (with JSON export/import).

## Run Locally
```bash
python -m http.server 8000
# Open http://localhost:8000
```
*(Live Gemini features run via `/api/analyze.js` on Vercel with `GEMINI_API_KEY` stored in environment variables.)*