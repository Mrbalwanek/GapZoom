# 🔍 GapZoom

> **Google Maps for dense knowledge.** Don't just read past confusing jumps or ask another generic chatbot — click right between the sentences where you got lost and zoom into the hidden reasoning steps.

## The Problem
Textbooks, documentation, and AI explanations routinely skip 2–3 "obvious" mental steps between consecutive sentences. Students hit a wall, assume they are bad at the subject, and either memorize blindly or open a distracting chat sidebar.

## What GapZoom Does
- **Inline Semantic Zoom:** Click the gap between any two sentences to expand the missing reasoning bridge right inside the text — zero chat clutter.
- **Intuition Check (Beyond the Right Answer):** Before unlocking deeper intuition, answer a 1-tap prediction check on *why* the mechanism behaves that way.
- **Jargon Tap:** Click underlined terms inline for a crisp, one-sentence everyday analogy.
- **Root-Cause Prerequisite Map:** Diagnoses which earlier concept (e.g., *Electric Charge* behind a *Biology* paragraph) actually blocked comprehension, with a 30-second micro-lesson and a final transfer check.

## Architecture
- **Frontend:** Vanilla HTML / CSS / ES Modules JS (Auto + Manual Light/Dark mode, smooth inline expansion, 3 instant offline examples).
- **AI Backend:** Single Vercel Serverless Function (`/api/analyze.js`) using Google Gemini (`gemini-3.5-flash-lite`) with strict JSON schema output — zero API key required from users or judges.