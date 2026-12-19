const MODEL = "gemini-3.5-flash-lite";

const ALLOWED_LANGS = {
  en: "English",
  pl: "Polish",
  es: "Spanish",
  de: "German"
};

const ANALYZE_SCHEMA_PROMPT = `
You are an expert educator building an inline "Zoomable Explanation" for a student who gets stuck between sentences.
Break the input text into sequential sentences and expose the hidden mental bridges and prerequisites.

Return ONLY valid JSON matching this exact structure:
{
  "title": "Short 2-5 word topic label",
  "sentences": [
    "Sentence 1 kept verbatim from input.",
    "Sentence 2 kept verbatim from input."
  ],
  "jargon": {
    "exact_word_or_phrase_from_sentences": "1-sentence everyday analogy without academic jargon"
  },
  "gaps": [
    {
      "after_sentence": 0,
      "gap_label": "Short 4-7 word hook explaining the jump",
      "level1_bridge": "The missing causal step between sentence 0 and 1 (2-3 crisp sentences, plain language).",
      "check_question": "1 quick intuition-check question before unlocking level 2.",
      "options": [
        { "text": "Plausible correct intuition", "correct": true },
        { "text": "Common misconception", "correct": false }
      ],
      "level2_deep": "Clear deeper 'aha!' mechanism showing the full cause-and-effect (2 sentences).",
      "root_cause": "Domain: Specific Missing Prerequisite",
      "root_tip": "1 sentence explaining why this prerequisite—not the current topic—caused the block."
    }
  ],
  "transfer_check": {
    "question": "1 brand-new short scenario testing if the student can apply the main root concept somewhere else.",
    "options": [
      { "text": "Correct transfer answer", "correct": true },
      { "text": "Plausible wrong answer", "correct": false }
    ],
    "explanation": "1-2 sentences explaining why."
  }
}

Rules:
- Split into 2 to 5 key sentences max (if input is longer, pick the core sequential reasoning sentences verbatim). Keep "sentences" text and "jargon" KEYS verbatim in the original language of the input so inline highlighting matches.
- Write ALL other fields (title, jargon VALUES, gap_label, level1_bridge, check_question, options, level2_deep, root_cause, root_tip, transfer_check) strictly in TARGET_LANG.
- Create 1 to 3 gaps between the most confusing transitions (after_sentence is 0-based index).
- Keep options array length = 2, exactly one option true.
- Keep jargon keys to 2-4 exact words/phrases present inside the sentences.
`;

const PREREQ_PROMPT = `
Explain the missing prerequisite concept to a student in plain, intuitive everyday language.
Write ALL values strictly in TARGET_LANG.
Return ONLY valid JSON:
{
  "analogy": "2 crisp sentences using an everyday physical analogy.",
  "core_rule": "1 short golden rule to remember.",
  "mini_example": "1 concrete numerical or real-life example."
}
`;

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ ok: false, error: "Server GEMINI_API_KEY is not configured." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const mode = body.mode || "analyze";
    const targetLang = ALLOWED_LANGS[body.lang] || "English";

    let userPrompt = "";
    if (mode === "prereq") {
      const rootCause = String(body.rootCause || "").slice(0, 200);
      const context = String(body.context || "").slice(0, 600);
      if (!rootCause) return res.status(400).json({ ok: false, error: "Missing rootCause." });
      userPrompt = `${PREREQ_PROMPT.replaceAll("TARGET_LANG", targetLang)}\n\nMissing prerequisite: ${rootCause}\nContext: ${context}`;
    } else {
      const text = String(body.text || "").trim();
      if (text.length < 25) {
        return res.status(400).json({ ok: false, error: "Paste at least 25 characters (2+ sentences work best)." });
      }
      if (text.length > 2400) {
        return res.status(400).json({ ok: false, error: "Text is too long (max 2400 characters)." });
      }
      userPrompt = `${ANALYZE_SCHEMA_PROMPT.replaceAll("TARGET_LANG", targetLang)}\n\nINPUT TEXT:\n"""\n${text}\n"""`;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
    const apiRes = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userPrompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.3
        }
      })
    });

    if (!apiRes.ok) {
      const errText = await apiRes.text();
      return res.status(502).json({ ok: false, error: `Gemini API error (${apiRes.status}): ${errText.slice(0, 160)}` });
    }

    const raw = await apiRes.json();
    const textOut = raw?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textOut) {
      return res.status(502).json({ ok: false, error: "Empty response from AI model." });
    }

    return res.status(200).json({ ok: true, data: JSON.parse(textOut) });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || "Unexpected server error" });
  }
};