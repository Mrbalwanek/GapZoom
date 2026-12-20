const MODEL = "gemini-3.5-flash-lite";

const ALLOWED_LANGS = {
  en: "English",
  pl: "Polish",
  es: "Spanish",
  de: "German"
};

function getTargetsForLength(len) {
  if (len >= 2200) return { minS: 6, maxS: 8, minG: 3, maxG: 4, minJ: 4, maxJ: 6, nodes: 5 };
  if (len >= 800)  return { minS: 4, maxS: 6, minG: 2, maxG: 3, minJ: 3, maxJ: 5, nodes: 4 };
  return { minS: 2, maxS: 4, minG: 1, maxG: 2, minJ: 2, maxJ: 4, nodes: 4 };
}

function buildAnalyzePrompt(targets, targetLang) {
  return `
You are an expert educator building an inline "Zoomable Explanation" for a student who gets stuck between sentences.
Break the input text into sequential key sentences and expose the hidden mental bridges, jargon, causal flow nodes, and missing prerequisites.

Return ONLY valid JSON matching this exact structure:
{
  "title": "Short 2-5 word topic label",
  "flow_nodes": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "sentences": [
    "Sentence 1 copied verbatim character-for-character from INPUT TEXT.",
    "Sentence 2 copied verbatim character-for-character from INPUT TEXT."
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
        { "text": "Common misconception 1", "correct": false },
        { "text": "Common misconception 2", "correct": false }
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
      { "text": "Plausible wrong answer 1", "correct": false },
      { "text": "Plausible wrong answer 2", "correct": false }
    ],
    "explanation": "1-2 sentences explaining why."
  }
}

STRICT QUANTITY & ACCURACY RULES:
- Select ${targets.minS} to ${targets.maxS} key sequential sentences spanning the ENTIRE input passage (beginning, middle, end).
- Copy every string in "sentences" EXACTLY character-for-character from INPUT TEXT. Do NOT translate, paraphrase, fix, or invent words.
- Create ${targets.minG} to ${targets.maxG} DISTINCT gaps spread across different sentence transitions ("after_sentence" is 0-based index, max value = sentences.length - 1).
- Extract ${targets.minJ} to ${targets.maxJ} exact terms/phrases present inside "sentences" for "jargon".
- Provide ${targets.nodes - 1} to ${targets.nodes} short labels (1-2 concise words, max 22 characters each) in "flow_nodes" representing the causal chain of this specific text.
- Provide exactly 3 options per question (1 true, 2 realistic misconceptions).
- Write "title", "flow_nodes", all "jargon" VALUES, "gap_label", "level1_bridge", "check_question", all "options" text, "level2_deep", "root_cause", "root_tip", and all of "transfer_check" STRICTLY in ${targetLang}. Do NOT reply in English unless target language is English.
`;
}

const PREREQ_PROMPT = `
Explain the missing prerequisite concept to a student in plain, intuitive everyday language.
Return ONLY valid JSON:
{
  "analogy": "2 crisp sentences using an everyday physical analogy.",
  "core_rule": "1 short golden rule to remember.",
  "mini_example": "1 concrete numerical or real-life example."
}
`;

const SIMPLIFY_PROMPT = `
A student still doesn't understand an explanation. Rewrite it as if explaining to a curious 10-year-old using ONE super concrete, everyday analogy and zero academic jargon.
Return ONLY valid JSON:
{
  "simple_text": "2-3 super short, crystal-clear sentences."
}
`;

const FOLLOWUP_PROMPT = `
A student read the explanation and still has one specific question. Answer ONLY that question concisely in plain, warm, crystal-clear language (2-4 sentences + 1 quick concrete example).
Return ONLY valid JSON:
{
  "answer": "Clear direct answer with a concrete everyday example."
}
`;

const COMPARE_PROMPT = `
Compare a SOURCE text (textbook/lecture) against a STUDENT/AI text (notes or AI summary).
Identify:
1) solid: concepts covered accurately in the notes (1 to 3 items),
2) blind_spots: important causal steps or facts in SOURCE that are missing or too vague in NOTES (1 to 4 items),
3) conflicts: oversimplifications, skipped caveats, or factual errors in NOTES compared to SOURCE (0 to 3 items).
Also output a coverage_score (0 to 100 integer) and a 1-2 sentence verdict summary.

Return ONLY valid JSON:
{
  "coverage_score": 65,
  "summary": "Short 1-2 sentence assessment.",
  "solid": [{ "concept": "Short name", "note": "What was captured well" }],
  "blind_spots": [{ "concept": "Missing concept", "why_it_matters": "Why skipping this hurts understanding" }],
  "conflicts": [{ "claim": "Flawed/vague claim in notes", "correction": "What the source actually says" }]
}
`;

async function callGeminiWithRetry(url, apiKey, bodyObj) {
  const payload = JSON.stringify(bodyObj);
  let apiRes;
  for (let attempt = 0; attempt < 2; attempt++) {
    apiRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: payload
    });
    if ((apiRes.status === 503 || apiRes.status === 429) && attempt === 0) {
      await new Promise((r) => setTimeout(r, 900));
      continue;
    }
    break;
  }
  return apiRes;
}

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
      const context = String(body.context || "").slice(0, 800);
      if (!rootCause) return res.status(400).json({ ok: false, error: "Missing rootCause." });
      userPrompt = `${PREREQ_PROMPT}\n\nMissing prerequisite: ${rootCause}\nContext: ${context}\n\nCRITICAL: Write ALL JSON values strictly in ${targetLang}.`;
    } else if (mode === "simplify") {
      const bridge = String(body.text || "").slice(0, 700);
      const context = String(body.context || "").slice(0, 800);
      if (!bridge) return res.status(400).json({ ok: false, error: "Missing text." });
      userPrompt = `${SIMPLIFY_PROMPT}\n\nExplanation to simplify: ${bridge}\nContext: ${context}\n\nCRITICAL: Write "simple_text" strictly in ${targetLang}.`;
    } else if (mode === "followup") {
      const question = String(body.question || "").trim().slice(0, 400);
      const context = String(body.context || "").slice(0, 1200);
      if (question.length < 3) return res.status(400).json({ ok: false, error: "Please type a short question." });
      userPrompt = `${FOLLOWUP_PROMPT}\n\nLesson context: ${context}\n\nStudent's follow-up question: ${question}\n\nCRITICAL: Write "answer" strictly in ${targetLang}.`;
    } else if (mode === "compare") {
      const sourceText = String(body.sourceText || "").trim();
      const notesText = String(body.notesText || "").trim();
      if (sourceText.length < 25 || notesText.length < 15) {
        return res.status(400).json({ ok: false, error: "Provide both Source text (25+ chars) and Notes (15+ chars)." });
      }
      if (sourceText.length > 3500 || notesText.length > 2500) {
        return res.status(400).json({ ok: false, error: "Texts exceed limit (max 3500 Source, 2500 Notes)." });
      }
      userPrompt = `${COMPARE_PROMPT}\n\nSOURCE TEXT:\n"""\n${sourceText}\n"""\n\nNOTES / AI SUMMARY:\n"""\n${notesText}\n"""\n\nCRITICAL: Write ALL JSON values strictly in ${targetLang}.`;
    } else {
      const text = String(body.text || "").trim();
      if (text.length < 25) {
        return res.status(400).json({ ok: false, error: "Paste at least 25 characters (2+ sentences work best)." });
      }
      if (text.length > 5000) {
        return res.status(400).json({ ok: false, error: "Text is too long (max 5000 characters)." });
      }
      const targets = getTargetsForLength(text.length);
      userPrompt = `${buildAnalyzePrompt(targets, targetLang)}\n\nINPUT TEXT (${text.length} chars):\n"""\n${text}\n"""\n\nREMINDER: Copy "sentences" EXACTLY verbatim from INPUT TEXT without typos or language mixing. Write all explanations and questions strictly in ${targetLang}.`;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
    const apiRes = await callGeminiWithRetry(url, apiKey, {
      contents: [{ parts: [{ text: userPrompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.15
      }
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