const MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

const ALLOWED_LANGS = {
  en: "English",
  pl: "Polish",
  es: "Spanish",
  de: "German"
};

function getTargetsForLength(len) {
  if (len >= 2200) return { minS: 6, maxS: 8, minG: 3, maxG: 4, minJ: 4, maxJ: 6, nodes: 5 };
  if (len >= 800)  return { minS: 4, maxS: 6, minG: 2, maxG: 3, minJ: 3, maxJ: 5, nodes: 4 };
  return { minS: 1, maxS: 4, minG: 1, maxG: 2, minJ: 1, maxJ: 4, nodes: 4 };
}

function buildAnalyzePrompt(targets, targetLang) {
  return `
You are an expert educator building an inline "Zoomable Explanation" for a student who gets stuck on a dense sentence or jumps between sentences.
Break the input text into sequential key sentences and expose the hidden mental bridges, jargon, causal flow nodes, domain, difficulty, and missing prerequisites.

Return ONLY valid JSON matching this exact structure:
{
  "title": "Short 2-5 word topic label",
  "domain": "One of: Biology | Physics | Economics | History | AI & CS | Math | Psychology | Literature | Other",
  "difficulty": "One of: Intro | Intermediate | Dense",
  "flow_nodes": ["Step 1", "Step 2", "Step 3", "Step 4"],
  "sentences": [
    "Sentence 1 copied verbatim character-for-character from INPUT TEXT."
  ],
  "jargon": {
    "exact_word_or_phrase_from_sentences": "1-sentence everyday analogy without academic jargon"
  },
  "gaps": [
    {
      "after_sentence": 0,
      "gap_label": "Short 4-7 word hook explaining the hidden mechanism",
      "level1_bridge": "The missing causal step explaining HOW/WHY this works (2-3 crisp sentences, plain language).",
      "check_question": "1 'What happens if X changes, stops, or reverses?' consequence question that forces applying level1_bridge instead of matching words from it.",
      "options": [
        { "text": "Correct causal consequence", "correct": true },
        { "text": "Plausible misconception of similar length and tone", "correct": false },
        { "text": "Second plausible misconception of similar length and tone", "correct": false }
      ],
      "level2_deep": "Clear deeper 'aha!' mechanism showing the full cause-and-effect (2 sentences).",
      "root_cause": "TranslatedSubject: Specific Missing Prerequisite (strictly in TARGET_LANG)",
      "root_tip": "1 sentence explaining why this prerequisite—not the current topic—caused the block."
    }
  ],
  "transfer_check": {
    "question": "1 clear, natural 2-sentence everyday scenario in TARGET_LANG testing if the student can apply the main root rule in a completely different situation.",
    "options": [
      { "text": "Correct transfer answer", "correct": true },
      { "text": "Plausible wrong transfer answer 1 (similar length)", "correct": false },
      { "text": "Plausible wrong transfer answer 2 (similar length)", "correct": false }
    ],
    "explanation": "1-2 sentences explaining why."
  }
}

STRICT QUANTITY, QUALITY & LANGUAGE RULES:
- Select ${targets.minS} to ${targets.maxS} key sequential sentences spanning the input passage. Even if INPUT TEXT is only 1 short sentence or claim, keep that 1 sentence AND ALWAYS create at least 1 gap ("after_sentence": 0) explaining the hidden causal mechanism behind that claim!
- NEVER return an empty "gaps" array! ("gaps.length" MUST be between ${targets.minG} and ${targets.maxG}, minimum 1).
- Copy every string in "sentences" EXACTLY character-for-character from INPUT TEXT. Do NOT translate, paraphrase, fix, or invent words.
- Extract ${targets.minJ} to ${targets.maxJ} exact terms/phrases present inside "sentences" for "jargon".
- Provide ${targets.nodes - 1} to ${targets.nodes} short labels (1-2 concise words, max 22 chars each) in "flow_nodes".
- For "check_question", NEVER ask the student to repeat or match keywords from "level1_bridge". Always ask a causal consequence ("What happens if...?") where ALL 3 options sound realistic and plausible.
- For "transfer_check", write natural, idiomatic TARGET_LANG phrasing (never clunky literal translation).
- Keep ONLY "domain" and "difficulty" in English from the allowed lists above.
- For "root_cause", write BOTH the subject prefix AND the prerequisite strictly in TARGET_LANG (for example in Polish: "Fizyka: ...", "Historia: ...", "Biologia: ...", NEVER English "History: ...").
- Write "title", "flow_nodes", all "jargon" VALUES, "gap_label", "level1_bridge", "check_question", all "options" text, "level2_deep", "root_cause", "root_tip", and all of "transfer_check" STRICTLY in TARGET_LANG.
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
Return ONLY valid JSON:
{
  "coverage_score": 65,
  "summary": "Short 1-2 sentence assessment.",
  "solid": [{ "concept": "Short name", "note": "What was captured well" }],
  "blind_spots": [{ "concept": "Missing concept", "why_it_matters": "Why skipping this hurts understanding" }],
  "conflicts": [{ "claim": "Flawed/vague claim in notes", "correction": "What the source actually says" }]
}
`;

const BRIDGE_PROMPT = `
Find the deepest, genuinely meaningful structural or conceptual bridge connecting two different learning topics.
Return ONLY valid JSON:
{
  "principle": "Short 2-4 word shared principle name",
  "explanation": "2-3 crisp sentences showing the exact shared mechanism linking Concept A and Concept B.",
  "example": "1 short sentence showing a third real-life place where this same principle appears."
}
`;

async function callGeminiWithFallback(apiKey, userPrompt) {
  const payload = JSON.stringify({
    contents: [{ parts: [{ text: userPrompt }] }],
    generationConfig: { responseMimeType: "application/json" }
  });

  let lastStatus = 502;
  let lastErr = "Gemini request failed.";

  for (const model of MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const apiRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: payload
    });
    if (apiRes.ok) return apiRes;
    lastStatus = apiRes.status;
    lastErr = (await apiRes.text()).slice(0, 160);
    if (apiRes.status === 503 || apiRes.status === 429) continue;
    break;
  }

  return { ok: false, status: lastStatus, text: async () => lastErr };
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ ok: false, error: "Server GEMINI_API_KEY is not configured." });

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
      if (sourceText.length < 25 || notesText.length < 15) return res.status(400).json({ ok: false, error: "Provide both Source text (25+ chars) and Notes (15+ chars)." });
      if (sourceText.length > 5000 || notesText.length > 4000) return res.status(400).json({ ok: false, error: "Texts exceed limit (max 5000 Source, 4000 Notes)." });
      userPrompt = `${COMPARE_PROMPT}\n\nSOURCE TEXT:\n"""\n${sourceText}\n"""\n\nNOTES / AI SUMMARY:\n"""\n${notesText}\n"""\n\nCRITICAL: Write ALL JSON values strictly in ${targetLang}.`;
    } else if (mode === "bridge") {
      const a = String(body.nodeA || "").slice(0, 160), b = String(body.nodeB || "").slice(0, 160);
      const da = String(body.descA || "").slice(0, 300), db = String(body.descB || "").slice(0, 300);
      if (!a || !b) return res.status(400).json({ ok: false, error: "Select two nodes to bridge." });
      userPrompt = `${BRIDGE_PROMPT}\n\nConcept A: ${a} (${da})\nConcept B: ${b} (${db})\n\nCRITICAL: Write ALL JSON values strictly in ${targetLang}.`;
    } else {
      const text = String(body.text || "").trim();
      if (text.length < 18) return res.status(400).json({ ok: false, error: "Paste at least 18 characters (a full claim or sentence)." });
      if (text.length > 5000) return res.status(400).json({ ok: false, error: "Text is too long (max 5000 characters)." });
      const targets = getTargetsForLength(text.length);
      userPrompt = `${buildAnalyzePrompt(targets, targetLang).replaceAll("TARGET_LANG", targetLang)}\n\nINPUT TEXT (${text.length} chars):\n"""\n${text}\n"""\n\nREMINDER: Copy "sentences" EXACTLY verbatim from INPUT TEXT. Create at least 1 gap even for short text. Write all explanations, root_cause, and questions strictly in ${targetLang}.`;
    }

    const apiRes = await callGeminiWithFallback(apiKey, userPrompt);
    if (!apiRes.ok) {
      const errText = await apiRes.text();
      return res.status(502).json({ ok: false, error: `Gemini API error (${apiRes.status}): ${errText.slice(0, 160)}` });
    }

    const raw = await apiRes.json();
    const textOut = raw?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textOut) return res.status(502).json({ ok: false, error: "Empty response from AI model." });

    return res.status(200).json({ ok: true, data: JSON.parse(textOut) });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || "Unexpected server error" });
  }
};