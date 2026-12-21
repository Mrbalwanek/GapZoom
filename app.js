import { mountKnowledgeGraph } from "./graph.js";

const MAX_CHARS = 5000;
const MAX_TXT_BYTES = 300 * 1024;
const MAX_PDF_BYTES = 3 * 1024 * 1024;
const PROFILE_KEY = "gz_profile_v1";

const LEVELS = [
  { min: 0, label: { en: "Skimmer", pl: "Czytelnik", es: "Lector", de: "Leser" } },
  { min: 100, label: { en: "Explorer", pl: "Odkrywca", es: "Explorador", de: "Entdecker" } },
  { min: 250, label: { en: "Mapper", pl: "Kartograf", es: "Mapeador", de: "Kartograf" } },
  { min: 450, label: { en: "Synthesizer", pl: "Analityk", es: "Sintetizador", de: "Analytiker" } },
  { min: 750, label: { en: "Architect", pl: "Architekt", es: "Arquitecto", de: "Architekt" } }
];

const BADGE_DEFS = [
  { id: "first_gap", icon: "⊕", en: ["First Zoom", "Open your first hidden gap"], pl: ["Pierwszy Zoom", "Otwórz pierwszą lukę"], es: ["Primer Zoom", "Abre tu primer hueco"], de: ["Erster Zoom", "Öffne deine erste Lücke"] },
  { id: "first_transfer", icon: "⇄", en: ["First Transfer", "Pass a Transfer Check"], pl: ["Pierwszy Transfer", "Zalicz Transfer Check"], es: ["Primera Transf.", "Supera un Transfer"], de: ["Erster Transfer", "Transfer bestanden"] },
  { id: "clean_sweep", icon: "★", en: ["Clean Sweep", "Master a map with zero misses"], pl: ["Bez Pomyłki", "Opanuj mapę bez błędu"], es: ["Sin Fallos", "Domina un mapa perfecto"], de: ["Fehlerfrei", "Karte ohne Fehler gemeistert"] },
  { id: "pdf_diver", icon: "▤", en: ["PDF Diver", "Analyze text from a PDF"], pl: ["Czytacz PDF", "Zanalizuj tekst z PDF"], es: ["Lector PDF", "Analiza un PDF"], de: ["PDF-Taucher", "PDF analysiert"] },
  { id: "polyglot", icon: "◎", en: ["Polyglot", "Use GapZoom in 2+ languages"], pl: ["Poliglota", "Użyj 2+ języków"], es: ["Políglota", "Usa 2+ idiomas"], de: ["Polyglott", "2+ Sprachen genutzt"] },
  { id: "bridge_builder", icon: "⟁", en: ["Bridge Builder", "Link 2 concepts on the graph"], pl: ["Budowniczy Mostów", "Połącz 2 węzły na grafie"], es: ["Creador de Puentes", "Conecta 2 nodos"], de: ["Brückenbauer", "2 Knoten verbunden"] }
];

const DOMAIN_META = {
  "Biology":    { id: "dom:bio", code: "BIO", en: "Biology", pl: "Biologia", es: "Biología", de: "Biologie" },
  "Physics":    { id: "dom:phy", code: "PHY", en: "Physics", pl: "Fizyka", es: "Física", de: "Physik" },
  "Economics":  { id: "dom:eco", code: "ECO", en: "Economics", pl: "Ekonomia", es: "Economía", de: "Wirtschaft" },
  "History":    { id: "dom:his", code: "HIS", en: "History", pl: "Historia", es: "Historia", de: "Geschichte" },
  "AI & CS":    { id: "dom:cs",  code: "AI",  en: "AI & CS", pl: "AI & CS", es: "IA & CS", de: "KI & CS" },
  "Math":       { id: "dom:mat", code: "MAT", en: "Math", pl: "Matematyka", es: "Matemáticas", de: "Mathe" },
  "Psychology": { id: "dom:psy", code: "PSY", en: "Psychology", pl: "Psychologia", es: "Psicología", de: "Psychologie" },
  "Literature": { id: "dom:lit", code: "LIT", en: "Literature", pl: "Literatura", es: "Literatura", de: "Literatur" },
  "Other":      { id: "dom:gen", code: "GEN", en: "General", pl: "Ogólne", es: "General", de: "Allgemein" }
};

function resolveDomainKey(raw) {
  if (!raw) return "Other";
  const r = String(raw).toLowerCase();
  if (r.includes("bio") || r.includes("neuro") || r.includes("med")) return "Biology";
  if (r.includes("phy") || r.includes("quant") || r.includes("chem") || r.includes("astro")) return "Physics";
  if (r.includes("eco") || r.includes("fin") || r.includes("market")) return "Economics";
  if (r.includes("hist") || r.includes("egypt") || r.includes("pol")) return "History";
  if (r.includes("ai") || r.includes("cs") || r.includes("comp") || r.includes("code") || r.includes("tech")) return "AI & CS";
  if (r.includes("math") || r.includes("stat") || r.includes("alg")) return "Math";
  if (r.includes("psy") || r.includes("behav") || r.includes("mind")) return "Psychology";
  if (r.includes("lit") || r.includes("phil") || r.includes("lang")) return "Literature";
  return "Other";
}

const UI = {
  en: {
    sub: "Unfold skipped steps",
    navRead: "Read & Zoom", navGraph: "Knowledge Graph", navCompare: "Compare", navProgress: "Progress",
    recent: "RECENT",
    paste: "+ Paste or upload",
    drawerKicker: "Live AI Analyzer",
    drawerTitle: "Paste text or attach notes",
    dropLabel: "Click or drop a file here (.txt, .md, .pdf)",
    dropSub: "Max 3 MB PDF / 300 KB text · processed locally in your browser",
    pdfReading: "Reading PDF...",
    pdfScanned: "This PDF has no selectable text (looks like a scanned image). Please paste text instead.",
    pdfPickLabel: "PDF PAGE:", pdfAllBtn: "Start (auto)",
    fileErrType: "Only .txt, .md, and .pdf files are supported.",
    fileErrSize: "File exceeds limit (max 3 MB PDF, 300 KB text).",
    fileTrimmed: "Extracted first 5000 characters (pick a page above or edit below).",
    placeholder: "Or paste a dense textbook paragraph, docs, or AI explanation (any language)...",
    fillSample: "Try Quantum example",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Close",
    scanBtn: "Map hidden steps →", scanning: "Mapping gaps...",
    scanSteps: ["Splitting sentences", "Finding reasoning gaps", "Diagram & transfer check"],
    kickerSample: "Interactive example", kickerAI: "Live AI map",
    viewOrig: "Original", viewZoom: "GapZoom", resetMap: "Reset",
    remapBtn: "↻ Regenerate in EN",
    beforeClarity: "Before zooming — how clear is this?",
    afterClarity: "Now — how clear is it?",
    claritySaved: "Shift:",
    followupTitle: "Still unclear? Ask one focused question:",
    followupPh: "e.g. Why doesn't the charge just stay balanced?",
    followupBtn: "Ask", followupLoading: "Thinking...",
    gapBtn: "Unfold skipped step", openTag: "PREDICT",
    predictTag: "Predict before reveal",
    predictHint: "Try answering first — the hidden bridge unlocks after your guess.",
    l1: "Level 1 · Hidden bridge",
    simplifyBtn: "Still confused? Explain like I'm 10",
    simplifyLoading: "Simplifying...", simplifyTag: "10-year-old version",
    check: "Prediction:",
    wrong: "Marked for review — read the hidden bridge now unlocked below, then try again (+10 XP recovery).",
    l2: "Level 2 · Full mechanism",
    radar: "Root blocker",
    waitTitle: "Click a gap bar",
    waitDesc: "Predict the skipped step between sentences to see which missing prerequisite actually blocked you.",
    briefBtn: "Teach this prerequisite (30s) →", briefLoading: "Preparing brief...", briefTag: "30-second brief",
    analogy: "Analogy", rule: "Rule", example: "Example",
    trTag: "Transfer Check", trLock: "Unlocks once you pass an intuition check.",
    trTitle: "New context, same rule",
    trOk: "Mastered! Transfer verified —", trBad: "Needs review —",
    statusMastered: "Mastered", statusReview: "Needs review",
    errShort: "Paste at least 2 sentences (25+ characters).",
    errLong: "Please trim your text to max 5000 characters before mapping.",
    errLocal: "Live AI runs on Vercel. The 3 built-in examples work offline too.",
    gfAll: "All", gfTopics: "Topics", gfPrereqs: "Prerequisites", gfMastered: "Mastered", gfReview: "Needs review",
    gSearch: "Search nodes...",
    lgDomain: "Domain", lgPrereq: "Prerequisite (bigger = more blocks)", lgOpen: "Topic", lgDone: "Mastered",
    gEmptyTitle: "Click any node on the graph",
    gEmptyDesc: "Select a topic to highlight its 1→2→3 learning path. Use 'Find Connection' to link any two nodes with Gemini.",
    gConnected: "Connected nodes", gOpenMap: "Open in Read & Zoom →",
    gBridgeStart: "Find Hidden Connection with another node...",
    gBridgeCancel: "Cancel connection mode",
    gBridgePrompt: "Now click ANY second node on the graph to find the hidden principle linking them!",
    gBridgeLoading: "Finding hidden principle...",
    gBridgesList: "Discovered bridges",
    dKicker: "Study Profile · Saved Locally",
    dStreak: "Day Streak", dAcc: "1st-Try Acc", dGain: "Clarity Gain", dDone: "Mastered",
    dBadges: "Milestones", dBlockers: "Detected Prerequisite Gaps", dHistory: "Saved AI Maps",
    dEmptyBlockers: "Open gaps to start tracking prerequisite patterns.",
    dEmptyHist: "Analyze a custom text or PDF to save it here.",
    dExport: "Export .json", dImport: "Import .json", dCopyEval: "Copy Test Summary", dReset: "Reset",
    dResetConfirm: "Reset all local XP, badges, bridges, progress, streak, and history?",
    toastTerm: "Term decoded", toastGap: "Gap opened", toastInt: "First-try prediction!",
    toastRec: "Recovery unlock", toastSimple: "Simplified analogy", toastBrief: "Prerequisite brief",
    toastTr: "Transfer verified", toastCompare: "Comparison complete", toastBridge: "New bridge mapped!",
    toastLvl: "Level up!", toastBadge: "Badge unlocked:", toastCopied: "Test summary copied ✓"
  },
  pl: {
    sub: "Rozwiń pominięte kroki",
    navRead: "Czytnik", navGraph: "Graf Wiedzy", navCompare: "Porównaj", navProgress: "Postęp",
    recent: "OSTATNIE",
    paste: "+ Wklej lub dodaj plik",
    drawerKicker: "Analiza AI na żywo",
    drawerTitle: "Wklej tekst lub załącz notatki",
    dropLabel: "Kliknij lub upuść plik (.txt, .md, .pdf)",
    dropSub: "Maks. 3 MB PDF / 300 KB tekst · przetwarzane lokalnie w przeglądarce",
    pdfReading: "Odczytuję PDF...",
    pdfScanned: "Ten PDF nie ma warstwy tekstu (wygląda jak skan/zdjęcie). Wklej tekst ręcznie.",
    pdfPickLabel: "STRONA PDF:", pdfAllBtn: "Początek",
    fileErrType: "Obsługiwane są tylko pliki .txt, .md oraz .pdf.",
    fileErrSize: "Plik przekracza limit (maks. 3 MB PDF, 300 KB tekst).",
    fileTrimmed: "Wyciągnięto pierwsze 5000 znaków (wybierz stronę wyżej lub przytnij tekst).",
    placeholder: "Albo wklej trudny fragment podręcznika, artykułu lub odpowiedzi z ChatGPT...",
    fillSample: "Wstaw przykład kwantowy",
    sampleText: "Komputery kwantowe wykorzystują kubity w stanie superpozycji, co pozwala badać wiele możliwości naraz. Jednak pomiar kubitu natychmiast sprowadza go do jednego zera lub jedynki, dlatego algorytmy kwantowe używają interferencji, aby wzmocnić poprawną odpowiedź przed odczytem.",
    close: "Zamknij",
    scanBtn: "Znajdź ukryte kroki →", scanning: "Analizuję tekst...",
    scanSteps: ["Dzielenie zdań", "Szukanie luk logicznych", "Diagram i Transfer Check"],
    labelSample: "Przykład interaktywny", kickerSample: "Interaktywny przykład", kickerAI: "Mapa AI na żywo",
    viewOrig: "Oryginał", viewZoom: "GapZoom", resetMap: "Reset",
    remapBtn: "↻ Wygeneruj po polsku",
    beforeClarity: "Przed zoomem — na ile to rozumiesz?",
    afterClarity: "A teraz — na ile jest jasne?",
    claritySaved: "Zmiana:",
    followupTitle: "Nadal czegoś nie łapiesz? Zadaj krótkie pytanie:",
    followupPh: "np. Czemu ten ładunek sam się nie wyrównuje?",
    followupBtn: "Zapytaj", followupLoading: "Myślę...",
    gapBtn: "Rozwiń pominięty krok", openTag: "ZGADNIJ",
    predictTag: "Najpierw przewidź",
    predictHint: "Spróbuj odpowiedzieć najpierw — ukryty krok odsłoni się dopiero po Twoim strzale.",
    l1: "Poziom 1 · Ukryty krok",
    simplifyBtn: "Nadal nie kumam? Wyjaśnij jak 10-latkowi",
    simplifyLoading: "Upraszczam...", simplifyTag: "Jak dla 10-latka",
    check: "Pytanie:",
    wrong: "Do powtórki — odsłoniłem niżej brakujący krok. Spróbuj ponownie (+10 XP).",
    l2: "Poziom 2 · Pełne zrozumienie",
    radar: "Prawdziwa blokada",
    waitTitle: "Kliknij lukę w tekście",
    waitDesc: "Przewidź pominięty krok między zdaniami, aby odkryć prawdziwą brakującą podstawę.",
    briefBtn: "Wyjaśnij tę podstawę (30s) →", briefLoading: "Przygotowuję...", briefTag: "Skrót w 30 sekund",
    analogy: "Analogia", rule: "Zasada", example: "Przykład",
    trTag: "Transfer Check", trLock: "Odblokuje się po zaliczeniu pytania w luce.",
    trTitle: "Nowa sytuacja, ta sama zasada",
    trOk: "Opanowane! Transfer zaliczony —", trBad: "Do powtórki —",
    statusMastered: "Opanowane", statusReview: "Do powtórki",
    errShort: "Wklej przynajmniej 2 zdania (min. 25 znaków).",
    errLong: "Przytnij tekst do maksymalnie 5000 znaków.",
    errLocal: "Live AI działa po wdrożeniu na Vercel. 3 przykłady działają też lokalnie.",
    gfAll: "Wszystkie", gfTopics: "Tematy", gfPrereqs: "Podstawy", gfMastered: "Opanowane", gfReview: "Do powtórki",
    gSearch: "Szukaj węzłów...",
    lgDomain: "Dziedzina", lgPrereq: "Podstawa (większy = więcej luk)", lgOpen: "Temat", lgDone: "Opanowane",
    gEmptyTitle: "Kliknij dowolny węzeł na grafie",
    gEmptyDesc: "Kliknij temat, żeby podświetlić ścieżkę 1→2→3. Użyj przycisku 'Znajdź połączenie', żeby połączyć dowolne 2 węzły przez AI.",
    gConnected: "Powiązane węzły", gOpenMap: "Otwórz w Czytniku →",
    gBridgeStart: "Znajdź ukryte połączenie z innym węzłem...",
    gBridgeCancel: "Anuluj łączenie",
    gBridgePrompt: "Teraz kliknij DOWOLNY drugi węzeł na grafie, aby odkryć wspólną zasadę!",
    gBridgeLoading: "Szukam wspólnej zasady...",
    gBridgesList: "Odkryte połączenia",
    dKicker: "Profil nauki · Zapisany lokalnie",
    dStreak: "Passa dni", dAcc: "1. próba", dGain: "Skok jasności", dDone: "Opanowane",
    dBadges: "Osiągnięcia", dBlockers: "Wykryte braki podstaw", dHistory: "Zapisane mapy AI",
    dEmptyBlockers: "Otwieraj luki w tekstach, aby śledzić wzorce braków.",
    dEmptyHist: "Zanalizuj własny tekst lub PDF, żeby zapisać go tutaj.",
    dExport: "Eksport .json", dImport: "Import .json", dCopyEval: "Kopiuj wynik testu", dReset: "Wyczyść",
    dResetConfirm: "Wyczyścić całe lokalne XP, odznaki, połączenia, postęp i historię?",
    toastTerm: "Pojęcie rozszyfrowane", toastGap: "Luka otwarta", toastInt: "Trafione za 1. razem!",
    toastRec: "Odblokowane po poprawce", toastSimple: "Prostsze wyjaśnienie", toastBrief: "Skrót podstawy",
    toastTr: "Transfer zaliczony", toastCompare: "Porównanie gotowe", toastBridge: "Nowe połączenie dodane!",
    toastLvl: "Awans poziomu!", toastBadge: "Nowa odznaka:", toastCopied: "Wynik testu skopiowany ✓"
  },
  es: {
    sub: "Despliega los pasos omitidos",
    navRead: "Leer y Zoom", navGraph: "Grafo", navCompare: "Comparar", navProgress: "Progreso",
    recent: "RECIENTES", paste: "+ Pegar o subir archivo",
    drawerKicker: "Análisis IA en vivo", drawerTitle: "Pega texto o adjunta apuntes",
    dropLabel: "Pulsa o suelta (.txt, .md, .pdf)", dropSub: "Máx. 3 MB PDF / 300 KB texto · local",
    pdfReading: "Leyendo PDF...", pdfScanned: "PDF escaneado sin texto. Pega el texto.",
    pdfPickLabel: "PÁGINA PDF:", pdfAllBtn: "Inicio",
    fileErrType: "Solo .txt, .md y .pdf.", fileErrSize: "Archivo demasiado grande.",
    fileTrimmed: "Primeros 5000 caracteres.", placeholder: "Pega un párrafo difícil...",
    fillSample: "Probar ejemplo cuántico",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Cerrar", scanBtn: "Mapear pasos →", scanning: "Analizando...",
    scanSteps: ["Separando frases", "Buscando saltos", "Diagrama y transferencia"],
    kickerSample: "Ejemplo interactivo", kickerAI: "Mapa IA en vivo",
    viewOrig: "Original", viewZoom: "GapZoom", resetMap: "Reiniciar",
    remapBtn: "↻ Regenerar en ES",
    beforeClarity: "Antes — ¿qué tan claro?", afterClarity: "¿Y ahora?", claritySaved: "Mejora:",
    followupTitle: "¿Aún dudas? Pregunta:", followupPh: "ej. ¿Por qué no se equilibra solo?",
    followupBtn: "Preguntar", followupLoading: "Pensando...",
    gapBtn: "Abrir paso omitido", openTag: "PREDECIR",
    predictTag: "Predice antes de ver", predictHint: "Responde primero para desbloquear el puente.",
    l1: "Nivel 1 · Puente oculto",
    simplifyBtn: "¿Aún confuso? Como para 10 años", simplifyLoading: "Simplificando...", simplifyTag: "Para 10 años",
    check: "Pregunta:", wrong: "Para repasar — lee el puente abajo y reintenta (+10 XP).",
    l2: "Nivel 2 · Mecanismo completo",
    radar: "Bloqueo principal", waitTitle: "Pulsa un hueco", waitDesc: "Predice el paso omitido.",
    briefBtn: "Explicar base (30s) →", briefLoading: "Cargando...", briefTag: "Resumen 30s",
    analogy: "Analogía", rule: "Regla", example: "Ejemplo",
    trTag: "Transfer Check", trLock: "Se desbloquea tras superar un check.",
    trTitle: "Otro contexto, misma regla", trOk: "¡Dominado! —", trBad: "Para repasar —",
    statusMastered: "Dominado", statusReview: "Repasar",
    errShort: "Pega al menos 2 frases (25+).", errLong: "Máx. 5000 caracteres.",
    errLocal: "La IA en vivo funciona en Vercel.",
    gfAll: "Todo", gfTopics: "Temas", gfPrereqs: "Bases", gfMastered: "Dominado", gfReview: "Repasar",
    gSearch: "Buscar nodos...", lgDomain: "Área", lgPrereq: "Base", lgOpen: "Tema", lgDone: "Dominado",
    gEmptyTitle: "Pulsa un nodo", gEmptyDesc: "Pulsa un tema para ver la ruta 1→2→3 o conecta 2 nodos con IA.",
    gConnected: "Conectados", gOpenMap: "Abrir en Lector →",
    gBridgeStart: "Buscar conexión oculta con otro nodo...", gBridgeCancel: "Cancelar conexión",
    gBridgePrompt: "Ahora pulsa cualquier segundo nodo en el grafo.",
    gBridgeLoading: "Buscando principio común...", gBridgesList: "Puentes descubiertos",
    dKicker: "Perfil local", dStreak: "Racha", dAcc: "1er intento", dGain: "Claridad", dDone: "Dominados",
    dBadges: "Logros", dBlockers: "Bloqueos", dHistory: "Mapas IA",
    dEmptyBlockers: "Abre huecos para ver patrones.", dEmptyHist: "Analiza texto o PDF.",
    dExport: "Exportar .json", dImport: "Importar .json", dCopyEval: "Copiar resumen", dReset: "Reiniciar",
    dResetConfirm: "¿Borrar todo el progreso local?",
    toastTerm: "Término aclarado", toastGap: "Hueco abierto", toastInt: "¡1er intento!",
    toastRec: "Recuperado", toastSimple: "Analogía", toastBrief: "Resumen",
    toastTr: "Transferencia", toastCompare: "Comparación lista", toastBridge: "¡Puente creado!",
    toastLvl: "¡Nivel arriba!", toastBadge: "Insignia:", toastCopied: "Copiado ✓"
  },
  de: {
    sub: "Verborgene Schritte",
    navRead: "Lesen & Zoom", navGraph: "Wissensgraph", navCompare: "Vergleichen", navProgress: "Fortschritt",
    recent: "ZULETZT", paste: "+ Text oder Datei",
    drawerKicker: "Live KI-Analyse", drawerTitle: "Text einfügen oder Datei anhängen",
    dropLabel: "Datei wählen (.txt, .md, .pdf)", dropSub: "Max. 3 MB PDF / 300 KB Text · lokal",
    pdfReading: "Lese PDF...", pdfScanned: "Scan-PDF ohne Text. Bitte Text einfügen.",
    pdfPickLabel: "PDF-SEITE:", pdfAllBtn: "Anfang",
    fileErrType: "Nur .txt, .md, .pdf.", fileErrSize: "Datei zu groß.",
    fileTrimmed: "Erste 5000 Zeichen.", placeholder: "Absatz einfügen...",
    fillSample: "Quanten-Beispiel",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Schließen", scanBtn: "Schritte finden →", scanning: "Analysiere...",
    scanSteps: ["Sätze trennen", "Lücken erkennen", "Diagramm & Transfer"],
    kickerSample: "Interaktives Beispiel", kickerAI: "Live KI-Karte",
    viewOrig: "Original", viewZoom: "GapZoom", resetMap: "Reset",
    remapBtn: "↻ Auf DE neu erstellen",
    beforeClarity: "Vorher — wie klar?", afterClarity: "Und jetzt?", claritySaved: "Zuwachs:",
    followupTitle: "Noch unklar? Kurze Rückfrage:", followupPh: "z.B. Warum gleicht es sich nicht aus?",
    followupBtn: "Fragen", followupLoading: "Denke...",
    gapBtn: "Schritt öffnen", openTag: "RATEN",
    predictTag: "Erst vorhersagen", predictHint: "Antworte zuerst, um die Brücke freizuschalten.",
    l1: "Stufe 1 · Fehlende Brücke",
    simplifyBtn: "Noch unklar? Für 10-Jährige", simplifyLoading: "Vereinfache...", simplifyTag: "Für 10-Jährige",
    check: "Frage:", wrong: "Zum Wiederholen — lies die Brücke unten (+10 XP).",
    l2: "Stufe 2 · Voller Mechanismus",
    radar: "Kernblockade", waitTitle: "Lücke öffnen", waitDesc: "Vorhersage treffen, um die Grundlage zu sehen.",
    briefBtn: "Grundlage (30s) →", briefLoading: "Lädt...", briefTag: "30s-Überblick",
    analogy: "Analogie", rule: "Regel", example: "Beispiel",
    trTag: "Transfer Check", trLock: "Nach dem Check freigeschaltet.",
    trTitle: "Neuer Kontext, gleiche Regel", trOk: "Gemeistert! —", trBad: "Wiederholen —",
    statusMastered: "Gemeistert", statusReview: "Wiederholen",
    errShort: "Mind. 2 Sätze (25+).", errLong: "Max. 5000 Zeichen.",
    errLocal: "Live-KI läuft auf Vercel.",
    gfAll: "Alle", gfTopics: "Themen", gfPrereqs: "Grundlagen", gfMastered: "Gemeistert", gfReview: "Wiederholen",
    gSearch: "Knoten suchen...", lgDomain: "Bereich", lgPrereq: "Grundlage", lgOpen: "Thema", lgDone: "Gemeistert",
    gEmptyTitle: "Knoten anklicken", gEmptyDesc: "Zeigt Lernpfad 1→2→3 oder verbindet 2 Knoten mit KI.",
    gConnected: "Verbunden", gOpenMap: "Im Leser öffnen →",
    gBridgeStart: "Verbindung zu anderem Knoten finden...", gBridgeCancel: "Abbrechen",
    gBridgePrompt: "Klicke jetzt auf einen zweiten Knoten im Graphen!",
    gBridgeLoading: "Suche Prinzip...", gBridgesList: "Entdeckte Brücken",
    dKicker: "Lernprofil · Lokal", dStreak: "Serie", dAcc: "1. Versuch", dGain: "Klarheit", dDone: "Gemeistert",
    dBadges: "Meilensteine", dBlockers: "Lücken", dHistory: "KI-Karten",
    dEmptyBlockers: "Öffne Lücken für Muster.", dEmptyHist: "Text oder PDF analysieren.",
    dExport: "Export .json", dImport: "Import .json", dCopyEval: "Testbericht", dReset: "Reset",
    dResetConfirm: "Alle lokalen Daten löschen?",
    toastTerm: "Begriff geklärt", toastGap: "Lücke offen", toastInt: "1. Versuch richtig!",
    toastRec: "Gelöst", toastSimple: "Analogie", toastBrief: "Kurzüberblick",
    toastTr: "Transfer ok", toastCompare: "Vergleich fertig", toastBridge: "Brücke erstellt!",
    toastLvl: "Level up!", toastBadge: "Abzeichen:", toastCopied: "Kopiert ✓"
  }
};

const COMPARE_I18N = {
  en: { title: "Spot What Your Notes Missed", kicker: "Source vs. Notes / AI", loadSample: "Load Sample", srcTitle: "Source Material (Textbook / PDF)", srcPh: "Paste source text...", notesTitle: "Your Notes or AI Summary", notesPh: "Paste your notes or ChatGPT summary...", attach: "📎 Load .txt / .pdf", runBtn: "Compare & Find Blind Spots →", running: "Comparing...", scoreLbl: "Coverage Score", blindTitle: "Blind Spots", confTitle: "Oversimplified / Conflicts", solidTitle: "Solidly Covered", none: "None detected.", toZoomBtn: "Zoom Into Source →", errShort: "Paste both Source (25+) and Notes (15+).", sampleSrc: "Neurons burn ATP energy to actively pump positively charged sodium ions (+1) outside the cell membrane. Because positive charges accumulate outside while negative proteins remain inside, an electrical voltage builds up. When channels suddenly open, positive ions rush back in, creating an action potential.", sampleNotes: "Brain cells use ATP to move salt around and make electricity for signals." },
  pl: { title: "Sprawdź, czego zabrakło w notatkach", kicker: "Źródło vs. Notatki / AI", loadSample: "Załaduj przykład", srcTitle: "Tekst źródłowy (Podręcznik / PDF)", srcPh: "Wklej źródło...", notesTitle: "Twoje notatki lub skrót z AI", notesPh: "Wklej notatki...", attach: "📎 Wgraj .txt / .pdf", runBtn: "Porównaj i znajdź braki →", running: "Porównuję...", scoreLbl: "Pokrycie", blindTitle: "Braki w notatkach", confTitle: "Uproszczenia / Błędy", solidTitle: "Dobrze opanowane", none: "Brak problemów.", toZoomBtn: "Rozwiń źródło w Czytniku →", errShort: "Wklej źródło (25+) i notatki (15+).", sampleSrc: "Komórki nerwowe zużywają energię ATP, aby wypompowywać dodatnie jony sodu (+1) na zewnątrz błony. Nagromadzenie plusów na zewnątrz i minusów wewnątrz tworzy napięcie. Gdy kanały się otwierają, jony wracają, tworząc potencjał czynnościowy.", sampleNotes: "Komórki w mózgu zużywają ATP do ruszania solą i robią prąd." },
  es: { title: "Qué faltó en tus apuntes", kicker: "Fuente vs. Apuntes", loadSample: "Ejemplo", srcTitle: "Fuente", srcPh: "Pega la fuente...", notesTitle: "Apuntes / IA", notesPh: "Pega apuntes...", attach: "📎 .txt / .pdf", runBtn: "Comparar →", running: "Comparando...", scoreLbl: "Cobertura", blindTitle: "Puntos ciegos", confTitle: "Conflictos", solidTitle: "Cubierto", none: "Ninguno.", toZoomBtn: "Abrir en Lector →", errShort: "Pega fuente y apuntes.", sampleSrc: "Neurons pump sodium (+1) ions outside using ATP to build voltage.", sampleNotes: "Brain cells move salt to make signals." },
  de: { title: "Finde Lücken in Notizen", kicker: "Quelle vs. Notizen", loadSample: "Beispiel", srcTitle: "Quelle", srcPh: "Quelle einfügen...", notesTitle: "Notizen / KI", notesPh: "Notizen einfügen...", attach: "📎 .txt / .pdf", runBtn: "Vergleichen →", running: "Vergleiche...", scoreLbl: "Abdeckung", blindTitle: "Fehlt", confTitle: "Konflikte", solidTitle: "Abgedeckt", none: "Keine.", toZoomBtn: "Im Leser öffnen →", errShort: "Quelle und Notizen nötig.", sampleSrc: "Neurons pump sodium (+1) ions outside using ATP to build voltage.", sampleNotes: "Brain cells move salt to make signals." }
};

const COMPARE_SAMPLE_RESULT = {
  en: { coverage_score: 38, summary: "Captures ATP and electricity, but skips (+) ion charge, voltage gradient, and channel flow.", solid: [{ concept: "ATP Energy", note: "Links ATP to powering the process." }], blind_spots: [{ concept: "Positive (+1) Ion Charge", why_it_matters: "Without charge, moving 'salt' doesn't explain electricity." }, { concept: "Membrane Voltage Gradient", why_it_matters: "Separating (+) and (−) builds potential difference." }], conflicts: [{ claim: "'Move salt'", correction: "Pumps charged Na+ ions, not table salt crystals." }] },
  pl: { coverage_score: 38, summary: "Łapie ATP i prąd, ale pomija ładunek (+1) jonów, różnicę potencjałów i kanały.", solid: [{ concept: "Energia ATP", note: "Poprawnie łączy ATP z napędzaniem procesu." }], blind_spots: [{ concept: "Ładunek (+1) jonów", why_it_matters: "Samo 'ruszanie solą' nie tłumaczy powstawania prądu." }, { concept: "Różnica potencjałów", why_it_matters: "Rozdzielenie (+) i (−) buduje napięcie na błonie." }], conflicts: [{ claim: "'Ruszanie solą'", correction: "Pompuje naładowane jony Na+, nie kryształki soli." }] },
  es: { coverage_score: 38, summary: "Omite la carga positiva y el voltaje.", solid: [{ concept: "ATP", note: "Correcto." }], blind_spots: [{ concept: "Carga +1", why_it_matters: "Sin carga no hay voltaje." }], conflicts: [{ claim: "'Sal'", correction: "Son iones Na+ cargados." }] },
  de: { coverage_score: 38, summary: "Überspringt Ladung und Spannung.", solid: [{ concept: "ATP", note: "Korrekt." }], blind_spots: [{ concept: "Ladung +1", why_it_matters: "Ohne Ladung kein Strom." }], conflicts: [{ claim: "'Salz'", correction: "Geladene Na+-Ionen." }] }
};

const PRESETS = {
  en: [
    { id: "bio", tab: "Biology · Brain Power", data: { domain: "Biology", difficulty: "Intermediate", title: "How salt creates electricity in your brain", sentences: ["Neurons burn ATP energy to pump sodium ions outside.", "This creates an electrical voltage that powers every signal in your brain."], jargon: { "ATP": "A tiny cellular battery that spends energy to open a molecular pump.", "sodium ions": "Sodium atoms (like table salt) carrying a +1 electric charge." }, gaps: [{ after_sentence: 0, gap_label: "Why pumping sodium ions builds voltage", level1_bridge: "Every sodium ion carries a (+) charge. Pushing many outside leaves (+) outside and (−) inside—just like separating the poles of a battery.", simple_text: "Toss 8 of 10 (+) magnets from your room into the hallway. Now the hallway is positive and your room feels negative—that urge to rush back is electricity.", check_question: "A neuron spends ATP pumping sodium ions out of the cell. Which change actually creates the electrical voltage?", options: [{ text: "Positive charges pile up outside, leaving the inside relatively negative", correct: true }, { text: "Rapid pumping heats the membrane until electrons boil loose", correct: false }, { text: "Sodium bonds with water to form a conductive wire around the cell", correct: false }], level2_deep: "When a channel suddenly opens, (+) ions rush back in—that burst of moving charge is a nerve impulse!", root_cause: "Physics · Charge (+ / −) & Voltage", root_tip: "Biology wasn't the blocker—the textbook skipped linking separated charges to voltage." }], prereq_lesson: { analogy: "50 positive magnets behind a door build tension to rush back.", core_rule: "Separated (+) and (−) = voltage.", mini_example: "An AA battery works the same way." }, transfer_check: { question: "In a storm cloud, ice crystals push (+) charges to the top and (−) below. What happens when separation grows extreme?", options: [{ text: "Voltage builds until air breaks down as lightning", correct: true }, { text: "The opposing charges cancel out quietly via heat", correct: false }, { text: "Gravity pulls both charges into the ground evenly", correct: false }], explanation: "Lightning is the exact same sudden rush of separated charges." } } },
    { id: "eco", tab: "Economics · Inflation", data: { domain: "Economics", difficulty: "Intermediate", title: "How bank rates cool grocery prices", sentences: ["Today the central bank raised interest rates by 1%.", "Within months, everyday store prices stop rising as fast."], jargon: { "interest rates": "The price of borrowing money—higher rates raise loan bills and reward saving." }, gaps: [{ after_sentence: 0, gap_label: "How a bank rate slows store prices", level1_bridge: "Higher rates make loans and mortgages costlier, leaving families and businesses with less spare cash to spend.", simple_text: "Think of a school bake sale where only 5 kids still have allowance instead of 20. To sell cookies, you have to slow down price hikes.", check_question: "Why does raising a central bank's interest rate eventually slow down price increases at grocery stores?", options: [{ text: "Costlier borrowing reduces spending, cooling demand pressure on prices", correct: true }, { text: "Higher rates force supermarkets by law to cut shelf prices", correct: false }, { text: "Banks print extra cash directly into store supply chains", correct: false }], level2_deep: "Cooler demand stops companies from easily pushing prices higher—slowing inflation over months.", root_cause: "Economics · Demand & Cost of Money", root_tip: "Headlines skip the middle chain: costlier loans → less spending → slower prices." }], prereq_lesson: { analogy: "Double the auction entry fee and half the bidders leave.", core_rule: "Less money chasing the same goods eases prices.", mini_example: "Higher mortgages mean fewer restaurant visits." }, transfer_check: { question: "If mortgage rates suddenly fell from 7% to 2%, what likely happens to home prices?", options: [{ text: "More buyers can afford loans, pushing prices upward", correct: true }, { text: "Home prices fall proportionally with lower loan fees", correct: false }, { text: "Housing supply doubles immediately to match loans", correct: false }], explanation: "Cheaper loans inject more buying power into the same housing supply." } } },
    { id: "ai", tab: "AI · Letter Counting", data: { domain: "AI & CS", difficulty: "Intro", title: "Why AI miscounts 'r' in 'strawberry'", sentences: ["Language models read text as tokens instead of single letters.", "That is why AI writes essays yet miscounts the 'r's in 'strawberry'."], jargon: { "tokens": "Chunks of letters glued together (['str', 'aw', 'berry']) stored as numeric IDs." }, gaps: [{ after_sentence: 0, gap_label: "Why glued chunks blind letter counting", level1_bridge: "A tokenizer turns 'strawberry' into 3 numeric IDs like [496, 675, 19772]. The model never receives 10 separate letters.", simple_text: "Like swapping words for locker numbers: '#19772' tells you it means berry, not how many 'r's are spelled inside.", check_question: "What causes a strong language model to miss a letter inside a common word like 'strawberry'?", options: [{ text: "Input chunks map to numeric IDs that hide individual characters", correct: true }, { text: "Language models drop consonants whenever sentences grow long", correct: false }, { text: "The training set specifically excludes counting tasks", correct: false }], level2_deep: "Unless AI spells the word out letter-by-letter first, it is guessing statistically from memory.", root_cause: "CS · Tokenization Abstraction", root_tip: "It's not 'dumb AI'—the input format hides individual characters." }], prereq_lesson: { analogy: "Barcodes on a menu: #42 means Burger, but hides the spelling.", core_rule: "Compression speeds up work but hides details.", mini_example: "'playing' = ['play', 'ing'] (2 tokens)." }, transfer_check: { question: "An MP3 discards ultrasonic frequencies humans can't hear. What happens when a bat-research app analyzes that MP3?", options: [{ text: "It misses the squeaks because compression stripped them upfront", correct: true }, { text: "It rebuilds them cleanly from the digital waveform", correct: false }, { text: "Increasing playback volume restores the missing pitch", correct: false }], explanation: "Once encoding strips raw details, downstream tools cannot inspect them." } } }
  ],
  pl: [
    { id: "bio", tab: "Biologia · Prąd w mózgu", data: { domain: "Biology", difficulty: "Intermediate", title: "Jak sól tworzy prąd w mózgu", sentences: ["Komórki nerwowe zużywają energię ATP, aby wypompowywać jony sodu na zewnątrz.", "W ten sposób powstaje napięcie elektryczne, które napędza każdy impuls w Twoim mózgu."], jargon: { "ATP": "Mała bateryjka w komórce — oddaje energię, żeby otworzyć pompkę w błonie.", "jony sodu": "Atomy sodu (jak w soli), ale z ładunkiem elektrycznym +1." }, gaps: [{ after_sentence: 0, gap_label: "Dlaczego wyrzucanie sodu tworzy napięcie", level1_bridge: "Każdy jon sodu niesie plus (+). Gdy komórka wypchnie ich dużo na zewnątrz, za ścianką zbiera się (+), a w środku zostaje minus (−).", simple_text: "Wyrzuć 8 z 10 magnesów (+) z pokoju na korytarz. Korytarz jest teraz na plus, pokój na minus — to parcie z powrotem to prąd.", check_question: "Komórka zużywa ATP, by wypompować jony sodu na zewnątrz. Co bezpośrednio tworzy napięcie elektryczne?", options: [{ text: "Rozdzielenie ładunków (+ na zewnątrz i − w środku błony)", correct: true }, { text: "Szybkie tarcie błony uwalniające ciepło i elektrony", correct: false }, { text: "Połączenie sodu z wodą w przewodzący drucik", correct: false }], level2_deep: "Gdy kanał się otworzy, plusy z zewnątrz wracają do środka — to jest impuls nerwowy!", root_cause: "Fizyka · Ładunek (+ / −) i napięcie", root_tip: "Podręcznik pominął, że rozdzielenie plusów i minusów tworzy napięcie." }], prereq_lesson: { analogy: "50 dodatnich magnesów za drzwiami tworzy napięcie, żeby wrócić.", core_rule: "Rozdzielone (+) i (−) = napięcie.", mini_example: "Zwykła bateria AA działa tak samo." }, transfer_check: { question: "W chmurze burzowej (+) zbiera się u góry, (−) na dole. Co się dzieje przy ogromnej różnicy?", options: [{ text: "Rośnie napięcie, aż powietrze przebija piorun", correct: true }, { text: "Przeciwne ładunki po cichu znoszą się przez ciepło", correct: false }, { text: "Grawitacja równomiernie ściąga oba do ziemi", correct: false }], explanation: "Piorun to ten sam gwałtowny powrót rozdzielonych ładunków." } } },
    { id: "eco", tab: "Ekonomia · Inflacja", data: { title: "Co procent w banku ma do ceny chleba", domain: "Economics", difficulty: "Intermediate", sentences: ["Bank centralny podniósł dziś stopy procentowe o jeden punkt procentowy.", "Dzięki temu za kilka miesięcy ceny w sklepach przestaną tak szybko rosnąć."], jargon: { "stopy procentowe": "Cena pożyczania pieniędzy — gdy rosną, drożeją raty kredytów i zyskują lokaty." }, gaps: [{ after_sentence: 0, gap_label: "Co procent w banku ma do ceny chleba", level1_bridge: "Droższe kredyty = wyższe raty dla rodzin i firm. Zostaje mniej wolnej gotówki na zakupy.", simple_text: "Jak na szkolnym kiermaszu: gdy kieszonkowe ma tylko 5 uczniów zamiast 20, trudniej podnosić ceny ciastek.", check_question: "Dlaczego podwyżka stóp procentowych w banku centralnym ostatecznie hamuje ceny w sklepach?", options: [{ text: "Droższe kredyty ograniczają wydatki, chłodząc popyt na towary", correct: true }, { text: "Wyższe stopy prawnie zmuszają sklepy do obniżek cen", correct: false }, { text: "Banki dopłacają firmom bezpośrednio do kosztów dostaw", correct: false }], level2_deep: "Spadek popytu odbiera firmom możliwość łatwego podnoszenia cen.", root_cause: "Ekonomia · Popyt i koszt pieniądza", root_tip: "Wiadomości wycinają cały środkowy mechanizm rat i zakupów." }], prereq_lesson: { analogy: "Gdy bilet na aukcję drożeje 2×, połowa kupców odpada.", core_rule: "Mniej pieniędzy na te same towary = wolniejsze ceny.", mini_example: "Rata rośnie o 600 zł → mniej wyjść do restauracji." }, transfer_check: { question: "Gdyby raty kredytów spadły z 7% na 2%, co najpewniej stałoby się z cenami mieszkań?", options: [{ text: "Więcej chętnych weźmie kredyt, więc ceny pójdą w górę", correct: true }, { text: "Mieszkania stanieją proporcjonalnie do tańszych rat", correct: false }, { text: "Liczba mieszkań natychmiast podwoi się na rynku", correct: false }], explanation: "Tańszy kredyt wrzuca więcej pieniędzy w ten sam rynek mieszkań." } } },
    { id: "ai", tab: "AI · Czemu myli litery", data: { domain: "AI & CS", difficulty: "Intro", title: "Czemu AI źle liczy litery w 'strawberry'", sentences: ["Modele językowe czytają tekst jako tokeny, a nie pojedyncze litery.", "Dlatego AI potrafi pisać eseje, a myli się w liczbie liter 'r' w słowie 'strawberry'."], jargon: { "tokeny": "Sklejone kawałki wyrazów (np. ['str', 'aw', 'berry']) zapisane jako numery ID." }, gaps: [{ after_sentence: 0, gap_label: "Czemu sklejone kawałki oślepiają model", level1_bridge: "Tokenizer zamienia 'strawberry' na 3 liczby: [496, 675, 19772]. AI nie widzi 10 osobnych liter!", simple_text: "Jak numery szafek zamiast słów: widząc '#19772' wiesz co oznacza, ale nie policzysz liter 'r'!", check_question: "Co dokładnie powoduje, że dobry model językowy myli się w liczeniu liter w 'strawberry'?", options: [{ text: "Wejście jest pocięte na numery ID bloków, co ukrywa pojedyncze litery", correct: true }, { text: "Model pomija spółgłoski przy dłuższych zdaniach", correct: false }, { text: "Zbiór treningowy celowo wyklucza zadania z liczeniem", correct: false }], level2_deep: "Dopóki AI nie przeliteruje słowa znak po znaku, zgaduje wynik statystycznie.", root_cause: "Informatyka · Tokenizacja danych", root_tip: "Format danych na wejściu chowa przed modelem pojedyncze litery." }], prereq_lesson: { analogy: "Kody kreskowe zamiast nazw w menu — z kodu nie policzysz liter.", core_rule: "Kompresja przyspiesza, ale ukrywa szczegóły.", mini_example: "'playing' = ['play', 'ing'] (2 tokeny)." }, transfer_check: { question: "MP3 usuwa ultradźwięki. Co się stanie, gdy aplikacja do badania nietoperzy sprawdzi taki MP3?", options: [{ text: "Nie wykryje ich, bo kompresja usunęła te częstotliwości na starcie", correct: true }, { text: "Odbuduje je automatycznie z cyfrowego zapisu fali", correct: false }, { text: "Zwiększenie głośności przywróci utracone tony", correct: false }], explanation: "Gdy kodowanie usunie detal na początku, program już go nie zobaczy." } } }
  ],
  es: [
    { id: "bio", tab: "Biología · Energía", data: { domain: "Biology", difficulty: "Intermediate", title: "Cómo la sal crea electricidad cerebral", sentences: ["Las neuronas usan energía ATP para bombear iones de sodio hacia fuera.", "Esto genera un voltaje eléctrico que impulsa cada señal de tu cerebro."], jargon: { "ATP": "Mini batería celular.", "iones de sodio": "Átomos de sodio con carga (+1)." }, gaps: [{ after_sentence: 0, gap_label: "Por qué bombear sodio crea voltaje", level1_bridge: "Expulsar iones (+) deja fuera (+) y dentro (−).", simple_text: "Sacar 8 imanes (+) al pasillo genera fuerza para volver.", check_question: "¿Qué produce directamente el voltaje al bombear iones de sodio?", options: [{ text: "Acumular cargas (+) fuera y (−) dentro", correct: true }, { text: "Fricción térmica en la membrana", correct: false }, { text: "Formar un cable con agua y sal", correct: false }], level2_deep: "Al abrirse un canal, las cargas (+) entran de golpe.", root_cause: "Física · Carga y voltaje", root_tip: "Faltaba conectar cargas separadas con voltaje." }], prereq_lesson: { analogy: "Imanes tras una puerta.", core_rule: "Cargas separadas = voltaje.", mini_example: "Una pila AA." }, transfer_check: { question: "En una tormenta se separan (+) arriba y (−) abajo.", options: [{ text: "Voltaje hasta caer un rayo", correct: true }, { text: "Se cancelan en silencio con calor", correct: false }, { text: "La gravedad las baja igual", correct: false }], explanation: "El rayo es el retorno de cargas." } } },
    { id: "eco", tab: "Economía · Inflación", data: { domain: "Economics", difficulty: "Intermediate", title: "Cómo las tasas frenan los precios", sentences: ["El banco central subió hoy los tipos de interés un 1%.", "En unos meses, los precios en tiendas dejan de subir tan rápido."], jargon: { "tipos de interés": "Precio de pedir prestado." }, gaps: [{ after_sentence: 0, gap_label: "Cómo una tasa afecta precios", level1_bridge: "Crédito más caro deja menos dinero para gastar.", simple_text: "Menos dinero en circulación frena los precios.", check_question: "¿Por qué subir los tipos frena los precios en tiendas?", options: [{ text: "Créditos caros reducen el gasto y la demanda", correct: true }, { text: "La ley obliga a bajar precios", correct: false }, { text: "Los bancos pagan a las tiendas", correct: false }], level2_deep: "Menor demanda enfría la inflación.", root_cause: "Economía · Demanda y dinero", root_tip: "Se omite la cadena intermedia." }], prereq_lesson: { analogy: "Entrada cara a subasta.", core_rule: "Menos dinero frena precios.", mini_example: "Hipotecas caras reducen ocio." }, transfer_check: { question: "Si hipotecas bajan de 7% a 2%, ¿qué pasa?", options: [{ text: "Más demanda → suben precios", correct: true }, { text: "Bajan con las cuotas", correct: false }, { text: "La oferta se duplica sola", correct: false }], explanation: "Más crédito presiona la misma oferta." } } },
    { id: "ai", tab: "IA · Contar letras", data: { domain: "AI & CS", difficulty: "Intro", title: "Por qué la IA falla contando 'r'", sentences: ["Los modelos leen texto como tokens en vez de letras sueltas.", "Por eso la IA cuenta mal las 'r' en 'strawberry'."], jargon: { "tokens": "Bloques de letras como IDs." }, gaps: [{ after_sentence: 0, gap_label: "Por qué los bloques ocultan letras", level1_bridge: "'strawberry' pasa a 3 IDs numéricos.", simple_text: "Como un número de casillero en vez de la palabra.", check_question: "¿Por qué una IA falla contando letras en 'strawberry'?", options: [{ text: "Los tokens numéricos ocultan caracteres sueltos", correct: true }, { text: "Omite consonantes en frases largas", correct: false }, { text: "Evita tareas de conteo por diseño", correct: false }], level2_deep: "Sin deletrear, estima por estadística.", root_cause: "Computación · Tokenización", root_tip: "El formato oculta caracteres." }], prereq_lesson: { analogy: "Códigos de barras en un menú.", core_rule: "Comprimir oculta detalles.", mini_example: "'playing' = 2 tokens." }, transfer_check: { question: "Un MP3 quita ultrasonidos. ¿Qué pasa?", options: [{ text: "Falla — datos borrados", correct: true }, { text: "Los reconstruye de la onda", correct: false }, { text: "Subir el volumen los devuelve", correct: false }], explanation: "El detalle borrado no vuelve." } } }
  ],
  de: [
    { id: "bio", tab: "Biologie · Strom", data: { domain: "Biology", difficulty: "Intermediate", title: "Wie Salz Strom im Gehirn erzeugt", sentences: ["Neuronen nutzen ATP-Energie, um Natriumionen nach außen zu pumpen.", "Dadurch entsteht elektrische Spannung im Gehirn."], jargon: { "ATP": "Kleine Zellbatterie.", "Natriumionen": "Natriumatome mit Ladung (+1)." }, gaps: [{ after_sentence: 0, gap_label: "Warum Pumpen Spannung baut", level1_bridge: "Ionen (+) außen lassen innen (−) zurück.", simple_text: "8 von 10 Magneten (+) in den Flur werfen erzeugt Spannung.", check_question: "Was erzeugt direkt die elektrische Spannung an der Membran?", options: [{ text: "Ladungstrennung (+ außen, − innen)", correct: true }, { text: "Reibungswärme an der Zellwand", correct: false }, { text: "Salz bildet ein Kabel mit Wasser", correct: false }], level2_deep: "Der Rückstrom ist der Nervenimpuls.", root_cause: "Physik · Ladung & Spannung", root_tip: "Ladungstrennung fehlte als Brücke." }], prereq_lesson: { analogy: "Magnete hinter einer Tür.", core_rule: "Getrennte Ladungen = Spannung.", mini_example: "Eine AA-Batterie." }, transfer_check: { question: "In Wolken ist (+) oben und (−) unten. Folge?", options: [{ text: "Spannung → Blitz", correct: true }, { text: "Stille Auflösung durch Wärme", correct: false }, { text: "Schwerkraft zieht beide gleich", correct: false }], explanation: "Ein Blitz gleicht Ladungen aus." } } },
    { id: "eco", tab: "Wirtschaft · Inflation", data: { domain: "Economics", difficulty: "Intermediate", title: "Wie Zinsen Preise bremsen", sentences: ["Die Zentralbank erhöhte die Leitzinsen um 1 %.", "Bald steigen Alltagspreise langsamer."], jargon: { "Leitzinsen": "Preis fürs Geldleihen." }, gaps: [{ after_sentence: 0, gap_label: "Wie Zinsen Preise bremsen", level1_bridge: "Teure Kredite lassen weniger Geld für Konsum.", simple_text: "Weniger Geld bremst Preiserhöhungen.", check_question: "Warum bremsen höhere Zinsen irgendwann Ladenpreise?", options: [{ text: "Teure Kredite senken Konsum und Nachfrage", correct: true }, { text: "Gesetz zwingt Läden zu Rabatten", correct: false }, { text: "Banken senken Lieferkosten", correct: false }], level2_deep: "Weniger Nachfrage kühlt die Inflation.", root_cause: "Wirtschaft · Nachfrage & Geld", root_tip: "Die Mittelkette fehlt oft." }], prereq_lesson: { analogy: "Hoher Auktionseintritt.", core_rule: "Weniger Geld bremst Preise.", mini_example: "Höhere Raten = weniger Konsum." }, transfer_check: { question: "Fallen Bauzinsen von 7 % auf 2 %?", options: [{ text: "Mehr Käufer → Preise steigen", correct: true }, { text: "Preise fallen mit den Zinsen", correct: false }, { text: "Angebot verdoppelt sich", correct: false }], explanation: "Billige Kredite steigern Nachfrage." } } },
    { id: "ai", tab: "KI · Buchstaben", data: { domain: "AI & CS", difficulty: "Intro", title: "Warum KI 'r' verzählt", sentences: ["Sprachmodelle lesen Tokens statt einzelne Buchstaben.", "Darum verzählt KI die 'r' in 'strawberry'."], jargon: { "Tokens": "Wortblöcke als Zahlen-IDs." }, gaps: [{ after_sentence: 0, gap_label: "Warum Blöcke stören", level1_bridge: "'strawberry' wird zu 3 IDs statt 10 Zeichen.", simple_text: "Wie Schließfachnummern statt Wörtern.", check_question: "Warum verzählt sich ein Sprachmodell bei 'strawberry'?", options: [{ text: "Zahlen-IDs von Blöcken verstecken Einzelzeichen", correct: true }, { text: "Es lässt Konsonanten in langen Sätzen weg", correct: false }, { text: "Zählaufgaben fehlen im Training", correct: false }], level2_deep: "Ohne Buchstabieren schätzt KI nur.", root_cause: "Informatik · Tokenisierung", root_tip: "Einzelzeichen sind versteckt." }], prereq_lesson: { analogy: "Barcodes auf Speisekarte.", core_rule: "Kompression versteckt Details.", mini_example: "'playing' = 2 Tokens." }, transfer_check: { question: "MP3 löscht Ultraschall. Was passiert?", options: [{ text: "Scheitert — Details weg", correct: true }, { text: "Aus der Welle rekonstruiert", correct: false }, { text: "Lauter machen hilft", correct: false }], explanation: "Verworfene Details sind weg." } } }
  ]
};

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function shuffleDataOptions(d) {
  if (!d || d._shuffled) return d;
  const copy = JSON.parse(JSON.stringify(d));
  (copy.gaps || []).forEach(g => { if (Array.isArray(g.options)) g.options = shuffleArray(g.options); });
  if (copy.transfer_check && Array.isArray(copy.transfer_check.options)) copy.transfer_check.options = shuffleArray(copy.transfer_check.options);
  copy._shuffled = true;
  return copy;
}

// ---------------- PROFILE & TRUE MASTERY ---------------- //
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function defaultProfile() {
  return {
    xp: 0, streak: 0, lastDay: "", firstTryRight: 0, firstTryTotal: 0,
    earnedKeys: [], completedDocs: [], reviewDocs: [], customBridges: [],
    badges: [], langsUsed: [], pdfUsed: false, clarityDeltas: [], docStates: {}, blockers: {}, history: []
  };
}
function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return defaultProfile();
    const p = JSON.parse(raw);
    return {
      ...defaultProfile(), ...p,
      earnedKeys: Array.isArray(p.earnedKeys) ? p.earnedKeys : [],
      completedDocs: Array.isArray(p.completedDocs) ? p.completedDocs : [],
      reviewDocs: Array.isArray(p.reviewDocs) ? p.reviewDocs : [],
      customBridges: Array.isArray(p.customBridges) ? p.customBridges : [],
      badges: Array.isArray(p.badges) ? p.badges : [],
      langsUsed: Array.isArray(p.langsUsed) ? p.langsUsed : [],
      clarityDeltas: Array.isArray(p.clarityDeltas) ? p.clarityDeltas : [],
      docStates: p.docStates || {}, blockers: p.blockers || {},
      history: Array.isArray(p.history) ? p.history : []
    };
  } catch { return defaultProfile(); }
}
let profile = loadProfile();
function saveProfile() { try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch {} }

function emptyDocState() {
  return { terms: new Set(), openGaps: new Set(), deepGaps: new Set(), wrongSet: {}, missedGap: {}, simplified: {}, simpLoading: {}, brief: null, briefLoading: false, tr: null, beforeRating: null, afterRating: null, followupQ: "", followupA: "", followupLoading: false };
}
function persistDocState(key, sObj) {
  profile.docStates[key] = {
    terms: Array.from(sObj.terms), openGaps: Array.from(sObj.openGaps), deepGaps: Array.from(sObj.deepGaps),
    wrongSet: sObj.wrongSet, missedGap: sObj.missedGap, simplified: sObj.simplified, brief: sObj.brief,
    tr: sObj.tr, beforeRating: sObj.beforeRating, afterRating: sObj.afterRating, followupQ: sObj.followupQ, followupA: sObj.followupA
  };
  const keys = Object.keys(profile.docStates);
  if (keys.length > 16) delete profile.docStates[keys[0]];
  saveProfile();
}
function restoreDocState(key) {
  const saved = profile.docStates[key];
  if (!saved) return emptyDocState();
  return {
    terms: new Set(saved.terms || []), openGaps: new Set(saved.openGaps || []), deepGaps: new Set(saved.deepGaps || []),
    wrongSet: saved.wrongSet || {}, missedGap: saved.missedGap || {}, simplified: saved.simplified || {}, simpLoading: {},
    brief: saved.brief || null, briefLoading: false, tr: saved.tr !== undefined ? saved.tr : null,
    beforeRating: saved.beforeRating ?? null, afterRating: saved.afterRating ?? null,
    followupQ: saved.followupQ || "", followupA: saved.followupA || "", followupLoading: false
  };
}

function getLevelInfo(xp) {
  let lvl = 1;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) lvl = i + 1;
  const curMin = LEVELS[lvl - 1].min;
  const nextMin = LEVELS[lvl]?.min || null;
  const pct = nextMin ? Math.min(100, Math.round(((xp - curMin) / (nextMin - curMin)) * 100)) : 100;
  return { lvl, name: LEVELS[lvl - 1].label[lang] || LEVELS[lvl - 1].label.en, nextMin, pct };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("xp-toast");
  el.textContent = msg; el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
}
function unlockBadge(id) {
  if (profile.badges.includes(id)) return;
  profile.badges.push(id); saveProfile();
  const def = BADGE_DEFS.find(b => b.id === id);
  if (def) showToast(`${def.icon} ${(UI[lang] || UI.en).toastBadge} ${(def[lang] || def.en)[0]}`);
}
function trackLangUse(l) {
  if (!profile.langsUsed.includes(l)) { profile.langsUsed.push(l); saveProfile(); }
  if (profile.langsUsed.length >= 2) unlockBadge("polyglot");
}
function bumpStreak() {
  const today = todayStr(); if (profile.lastDay === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
  profile.streak = profile.lastDay === yStr ? (profile.streak || 0) + 1 : 1;
  profile.lastDay = today;
}
function awardXp(key, amount, labelKey) {
  if (profile.earnedKeys.includes(key)) return;
  const beforeLvl = getLevelInfo(profile.xp).lvl;
  profile.earnedKeys.push(key);
  if (profile.earnedKeys.length > 600) profile.earnedKeys = profile.earnedKeys.slice(-600);
  profile.xp += amount; bumpStreak(); saveProfile();
  const afterLvl = getLevelInfo(profile.xp).lvl;
  const t = UI[lang] || UI.en;
  showToast(`+${amount} XP · ${t[labelKey]}${afterLvl > beforeLvl ? ` · ${t.toastLvl} LVL ${afterLvl}` : ""}`);
}
function recordFirstTry(key, wasRight) {
  if (profile.earnedKeys.includes(`ft:${key}`)) return;
  profile.earnedKeys.push(`ft:${key}`);
  profile.firstTryTotal = (profile.firstTryTotal || 0) + 1;
  if (wasRight) profile.firstTryRight = (profile.firstTryRight || 0) + 1;
  saveProfile();
}
function recordBlocker(key, rootCause) {
  if (!rootCause || profile.earnedKeys.includes(`blk:${key}`)) return;
  profile.earnedKeys.push(`blk:${key}`);
  profile.blockers[rootCause] = (profile.blockers[rootCause] || 0) + 1;
  saveProfile();
}
function recordClarityDelta(key, delta) {
  const idx = profile.clarityDeltas.findIndex(x => x.key === key);
  if (idx >= 0) profile.clarityDeltas[idx].delta = delta;
  else profile.clarityDeltas.push({ key, delta });
  saveProfile();
}

// TRUE mastery vs Needs Review!
function updateDocMastery(key, trDone, trPassed, anyMissed) {
  if (!trDone) return;
  if (trPassed && !anyMissed) {
    profile.reviewDocs = profile.reviewDocs.filter(x => x !== key);
    if (!profile.completedDocs.includes(key)) profile.completedDocs.push(key);
    unlockBadge("clean_sweep");
  } else {
    profile.completedDocs = profile.completedDocs.filter(x => x !== key);
    if (!profile.reviewDocs.includes(key)) profile.reviewDocs.push(key);
  }
  saveProfile();
}

function docStatusOf(key) {
  if (profile.completedDocs.includes(key)) return "done";
  if (profile.reviewDocs.includes(key)) return "review";
  return "open";
}

function saveHistory(id, title, data, sourceText) {
  profile.history = profile.history.filter(h => h.id !== id);
  profile.history.unshift({ id, title: title || "Custom map", date: todayStr(), lang, data, sourceText: sourceText || "" });
  if (profile.history.length > 10) profile.history = profile.history.slice(0, 10);
  saveProfile();
}
function deleteHistoryItem(id) {
  profile.history = profile.history.filter(h => h.id !== id);
  delete profile.docStates[id];
  profile.completedDocs = profile.completedDocs.filter(x => x !== id);
  profile.reviewDocs = profile.reviewDocs.filter(x => x !== id);
  profile.customBridges = profile.customBridges.filter(b => b.source !== `hist:${id}` && b.target !== `hist:${id}`);
  saveProfile();
  if (curId === "custom" && currentCustomId === id) {
    curId = "bio"; currentCustomId = ""; currentSourceText = ""; st = restoreDocState("bio");
  }
  render();
}

// ---------------- KNOWLEDGE GRAPH (#1 BRIDGES, #2 REAL DOMAINS, #3 PATH, #4 WEIGHT) ---------------- //
let graphInstance = null;
let graphFilterType = "all";
let graphQuery = "";
let bridgeStartNode = null;
let bridgeLoading = false;
let currentGraphData = { nodes: [], edges: [] };

function buildGraphData() {
  const nodes = [];
  const edges = [];
  const addedNodes = new Set();
  const prereqWeight = {};

  const addNode = (n) => { if (!addedNodes.has(n.id)) { addedNodes.add(n.id); nodes.push(n); } };
  const addEdge = (source, target, label = "", isBridge = false) => { edges.push({ source, target, label, isBridge }); };
  const ensureDomain = (domKey) => {
    const meta = DOMAIN_META[domKey] || DOMAIN_META.Other;
    const label = meta[lang] || meta.en;
    addNode({ id: meta.id, kind: "domain", code: meta.code, label, desc: `${label} concepts and prerequisites.` });
    return { id: meta.id, label };
  };
  const bumpWeight = (preId, docStatus) => {
    prereqWeight[preId] = (prereqWeight[preId] || 0) + (docStatus === "review" ? 2 : 1);
  };

  const phy = ensureDomain("Physics");
  const eco = ensureDomain("Economics");
  const cs = ensureDomain("AI & CS");
  const bio = ensureDomain("Biology");

  addNode({ id: "pre:charge", kind: "prereq", label: lang === "pl" ? "Ładunek (+/−) i napięcie" : "Charge (+/−) & Voltage", desc: "Separating opposing charges across a barrier creates stored voltage.", domain: phy.label });
  addNode({ id: "pre:demand", kind: "prereq", label: lang === "pl" ? "Popyt i koszt pieniądza" : "Supply, Demand & Money", desc: "When less money chases the same supply, price pressure eases.", domain: eco.label });
  addNode({ id: "pre:abs", kind: "prereq", label: lang === "pl" ? "Abstrakcja i kompresja" : "Abstraction & Lossy Coding", desc: "Representations speed up processing while hiding raw details.", domain: cs.label });

  addEdge(phy.id, "pre:charge"); addEdge(eco.id, "pre:demand"); addEdge(cs.id, "pre:abs");

  const list = PRESETS[lang] || PRESETS.en;
  const bioP = list.find(x => x.id === "bio");
  const ecoP = list.find(x => x.id === "eco");
  const aiP = list.find(x => x.id === "ai");

  const sBio = docStatusOf("bio"), sEco = docStatusOf("eco"), sAi = docStatusOf("ai");
  addNode({ id: "top:bio", kind: "topic", docId: "bio", label: bioP.data.title, desc: bioP.data.gaps[0].root_tip, status: sBio, domain: bio.label });
  addNode({ id: "top:lightning", kind: "topic", label: lang === "pl" ? "Pioruny w chmurze" : "Lightning in Clouds", desc: "Same separated (+)/(−) voltage rule transferred from neurons to storm clouds.", status: sBio, domain: phy.label });
  addEdge(bio.id, "top:bio"); addEdge("top:bio", "pre:charge"); bumpWeight("pre:charge", sBio);
  addEdge(phy.id, "top:lightning"); addEdge("top:lightning", "pre:charge");

  addNode({ id: "top:eco", kind: "topic", docId: "eco", label: ecoP.data.title, desc: ecoP.data.gaps[0].root_tip, status: sEco, domain: eco.label });
  addNode({ id: "top:housing", kind: "topic", label: lang === "pl" ? "Ceny mieszkań a kredyt" : "Mortgages & Homes", desc: "Cheaper loans pull more buyers into the same housing supply.", status: sEco, domain: eco.label });
  addEdge(eco.id, "top:eco"); addEdge("top:eco", "pre:demand"); bumpWeight("pre:demand", sEco);
  addEdge(eco.id, "top:housing"); addEdge("top:housing", "pre:demand");

  addNode({ id: "top:ai", kind: "topic", docId: "ai", label: aiP.data.title, desc: aiP.data.gaps[0].root_tip, status: sAi, domain: cs.label });
  addNode({ id: "top:mp3", kind: "topic", label: lang === "pl" ? "Kompresja MP3" : "MP3 Audio Loss", desc: "Drops ultrasonic frequencies upfront just like tokenization hides single letters.", status: sAi, domain: cs.label });
  addEdge(cs.id, "top:ai"); addEdge("top:ai", "pre:abs"); bumpWeight("pre:abs", sAi);
  addEdge(cs.id, "top:mp3"); addEdge("top:mp3", "pre:abs");

  // #2 User's custom AI maps attach to REAL academic domains!
  profile.history.forEach((h) => {
    const domKey = resolveDomainKey(h.data?.domain || h.data?.gaps?.[0]?.root_cause || "Other");
    const dom = ensureDomain(domKey);
    const nodeId = `hist:${h.id}`;
    const status = docStatusOf(h.id);
    addNode({ id: nodeId, kind: "topic", histId: h.id, label: h.title, desc: h.data?.gaps?.[0]?.root_tip || "Custom AI reasoning map.", status, domain: dom.label });
    addEdge(dom.id, nodeId);

    const rc = h.data?.gaps?.[0]?.root_cause || "";
    if (rc) {
      const preId = `pre:c:${rc.toLowerCase().slice(0, 26)}`;
      addNode({ id: preId, kind: "prereq", label: rc, desc: `Prerequisite detected in "${h.title}".`, domain: dom.label });
      addEdge(nodeId, preId);
      bumpWeight(preId, status);
    }
  });

  // Apply dynamic weight (#4)
  nodes.forEach(n => { if (n.kind === "prereq") n.weight = prereqWeight[n.id] || 1; });

  // #1 Add saved AI Bridges!
  profile.customBridges.forEach(br => {
    addEdge(br.source, br.target, br.principle, true);
  });

  return { nodes, edges };
}

function renderInspector(node, nodes, edges) {
  const t = UI[lang] || UI.en;
  const panel = document.getElementById("graph-inspector");

  if (bridgeStartNode && bridgeLoading) {
    panel.innerHTML = `<span class="kicker">${esc(t.gBridgeLoading)}</span><h3>${esc(bridgeStartNode.label)} → …</h3><p class="side-muted">${esc(t.gBridgeLoading)}</p>`;
    return;
  }
  if (bridgeStartNode) {
    panel.innerHTML = `
      <span class="kicker">${esc(t.gBridgeStart)}</span>
      <h3>${esc(bridgeStartNode.label)}</h3>
      <p class="side-muted">${esc(t.gBridgePrompt)}</p>
      <button id="cancel-bridge-btn" class="top-btn" style="width:100%;">${esc(t.gBridgeCancel)}</button>
    `;
    document.getElementById("cancel-bridge-btn").onclick = () => { bridgeStartNode = null; renderInspector(node, nodes, edges); };
    return;
  }

  if (!node) {
    const bridgeListHtml = profile.customBridges.length
      ? `<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line);"><span class="kicker ink">${esc(t.gBridgesList)} (${profile.customBridges.length})</span>${profile.customBridges.slice(0, 4).map(b => `<div class="hist-item" style="flex-direction:column;align-items:flex-start;gap:3px;"><strong>${esc(b.principle)}</strong><span class="side-muted" style="margin:0;font-size:0.8rem;">${esc(b.explanation)}</span></div>`).join("")}</div>`
      : "";
    panel.innerHTML = `<span class="kicker ink">${esc(t.navGraph)}</span><h3>${esc(t.gEmptyTitle)}</h3><p class="side-muted">${esc(t.gEmptyDesc)}</p><div class="prog-sub" style="margin-top:6px;">${nodes.length} nodes · ${edges.length} links</div>${bridgeListHtml}`;
    return;
  }

  const neighborIds = new Set();
  edges.forEach(e => {
    if (e.source === node.id) neighborIds.add(e.target);
    if (e.target === node.id) neighborIds.add(e.source);
  });
  const neighbors = Array.from(neighborIds).map(id => nodes.find(n => n.id === id)).filter(Boolean);
  const kindTag = node.kind === "domain" ? t.lgDomain : node.kind === "prereq" ? `${t.lgPrereq} (×${node.weight || 1})` : (node.status === "done" ? t.statusMastered : node.status === "review" ? t.statusReview : t.lgOpen);
  const canOpen = !!(node.docId || node.histId);

  panel.innerHTML = `
    <span class="kicker ${node.status === "done" ? "ok" : ""}">${esc(kindTag)}</span>
    <h3>${esc(node.label)}</h3>
    <p class="side-muted">${esc(node.desc || "")}</p>
    ${canOpen ? `<button id="insp-open-btn" class="btn-burg" style="width:100%;margin-bottom:8px;">${esc(t.gOpenMap)}</button>` : ""}
    ${node.kind !== "domain" ? `<button id="start-bridge-btn" class="top-btn" style="width:100%;margin-bottom:14px;">⟁ ${esc(t.gBridgeStart)}</button>` : ""}
    <span class="kicker ink">${esc(t.gConnected)} (${neighbors.length})</span>
    <div class="conn-list">
      ${neighbors.map(nb => `<button class="conn-btn" data-jump-node="${esc(nb.id)}">${esc(nb.label)}</button>`).join("")}
    </div>
  `;

  const openBtn = document.getElementById("insp-open-btn");
  if (openBtn) openBtn.onclick = () => {
    if (node.docId) { curId = node.docId; st = restoreDocState(curId); viewMode = "zoom"; switchView("read"); }
    else if (node.histId) { const h = profile.history.find(x => x.id === node.histId); if (h) { openHistoryItem(h); switchView("read"); } }
  };
  const bBtn = document.getElementById("start-bridge-btn");
  if (bBtn) bBtn.onclick = () => { bridgeStartNode = node; renderInspector(node, nodes, edges); };
  panel.querySelectorAll("[data-jump-node]").forEach(b => b.onclick = () => graphInstance?.focusNode(b.dataset.jumpNode));
}

async function handleGraphNodeSelect(node) {
  const { nodes, edges } = currentGraphData;
  if (bridgeStartNode && node && node.id !== bridgeStartNode.id && node.kind !== "domain") {
    const first = bridgeStartNode;
    bridgeLoading = true;
    renderInspector(node, nodes, edges);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "bridge", lang, nodeA: first.label, descA: first.desc || "", nodeB: node.label, descB: node.desc || "" })
      });
      if (res.status === 404) throw new Error((UI[lang] || UI.en).errLocal);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Could not create bridge.");
      profile.customBridges.unshift({
        source: first.id, target: node.id,
        principle: json.data.principle,
        explanation: json.data.explanation,
        example: json.data.example || ""
      });
      saveProfile();
      awardXp(`br:${first.id}:${node.id}`, 50, "toastBridge");
      unlockBadge("bridge_builder");
      bridgeStartNode = null; bridgeLoading = false;
      initGraphView();
      return;
    } catch (err) {
      alert(err.message);
      bridgeStartNode = null; bridgeLoading = false;
    }
  }
  renderInspector(node, nodes, edges);
}

function initGraphView() {
  currentGraphData = buildGraphData();
  if (graphInstance) graphInstance.destroy();
  renderInspector(null, currentGraphData.nodes, currentGraphData.edges);
  graphInstance = mountKnowledgeGraph(document.getElementById("graph-canvas-wrap"), {
    nodes: currentGraphData.nodes,
    edges: currentGraphData.edges,
    getFilter: () => ({ type: graphFilterType, query: graphQuery.toLowerCase(), bridgeStartId: bridgeStartNode?.id || null }),
    onSelectNode: handleGraphNodeSelect
  });
}

// ---------------- COMPARE SOURCE VS NOTES / AI ---------------- //
let cmpState = { source: "", notes: "", result: null, loading: false, error: "" };

function renderCompareView() {
  const c = COMPARE_I18N[lang] || COMPARE_I18N.en;
  const root = document.getElementById("view-compare");

  let resultsHtml = "";
  if (cmpState.result) {
    const r = cmpState.result;
    resultsHtml = `
      <div class="coverage-banner">
        <div><span class="sub-label">${esc(c.scoreLbl)}</span><div class="coverage-score">${Number(r.coverage_score || 0)}%</div></div>
        <p style="flex:1;margin:0;min-width:220px;font-size:0.94rem;">${esc(r.summary || "")}</p>
        <button id="cmp-to-zoom-btn" class="btn-burg">${esc(c.toZoomBtn)}</button>
      </div>
      <div class="compare-cols">
        <div class="cmp-col blind"><h4>${esc(c.blindTitle)}</h4>${(r.blind_spots || []).length ? r.blind_spots.map(x => `<div class="cmp-item"><strong>${esc(x.concept)}</strong><span>${esc(x.why_it_matters)}</span></div>`).join("") : `<p class="side-muted">${esc(c.none)}</p>`}</div>
        <div class="cmp-col conflict"><h4>${esc(c.confTitle)}</h4>${(r.conflicts || []).length ? r.conflicts.map(x => `<div class="cmp-item"><strong>${esc(x.claim)}</strong><span>${esc(x.correction)}</span></div>`).join("") : `<p class="side-muted">${esc(c.none)}</p>`}</div>
        <div class="cmp-col solid"><h4>${esc(c.solidTitle)}</h4>${(r.solid || []).length ? r.solid.map(x => `<div class="cmp-item"><strong>${esc(x.concept)}</strong><span>${esc(x.note)}</span></div>`).join("") : `<p class="side-muted">${esc(c.none)}</p>`}</div>
      </div>`;
  }

  root.innerHTML = `
    <div class="compare-header"><div><h2>${esc(c.title)}</h2></div><button id="cmp-sample-btn" class="top-btn">${esc(c.loadSample)}</button></div>
    <div class="compare-inputs">
      <div class="compare-box"><div class="compare-box-head"><h3>${esc(c.srcTitle)}</h3><label class="link-btn" style="cursor:pointer;">${esc(c.attach)}<input id="cmp-file-input" type="file" accept=".txt,.md,.pdf" hidden /></label></div><textarea id="cmp-source" rows="7" placeholder="${esc(c.srcPh)}">${esc(cmpState.source)}</textarea></div>
      <div class="compare-box"><div class="compare-box-head"><h3>${esc(c.notesTitle)}</h3></div><textarea id="cmp-notes" rows="7" placeholder="${esc(c.notesPh)}">${esc(cmpState.notes)}</textarea></div>
    </div>
    <div class="compare-actions"><span id="cmp-status" class="msg" style="margin:0;">${esc(cmpState.error)}</span><button id="cmp-run-btn" class="btn-burg" ${cmpState.loading ? "disabled" : ""}>${esc(cmpState.loading ? c.running : c.runBtn)}</button></div>
    <div id="cmp-results">${resultsHtml}</div>`;

  const srcEl = document.getElementById("cmp-source"), notesEl = document.getElementById("cmp-notes");
  srcEl.oninput = () => { cmpState.source = srcEl.value; };
  notesEl.oninput = () => { cmpState.notes = notesEl.value; };
  document.getElementById("cmp-sample-btn").onclick = () => {
    cmpState.source = c.sampleSrc; cmpState.notes = c.sampleNotes;
    cmpState.result = COMPARE_SAMPLE_RESULT[lang] || COMPARE_SAMPLE_RESULT.en; cmpState.error = "";
    awardXp(`cmp:sample:${lang}`, 40, "toastCompare"); render();
  };
  document.getElementById("cmp-file-input").onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      let txt = f.name.toLowerCase().endsWith(".pdf") ? await (async () => { const lib = await loadPdfJs(); const doc = await lib.getDocument({ data: await f.arrayBuffer() }).promise; const out = await readPdfPageText(doc, "auto"); if (out.length < 25) throw new Error((UI[lang] || UI.en).pdfScanned); return out; })() : (await f.text()).trim();
      cmpState.source = txt.slice(0, 3500); cmpState.error = ""; renderCompareView();
    } catch (err) { cmpState.error = err.message; renderCompareView(); }
  };
  document.getElementById("cmp-run-btn").onclick = async () => {
    cmpState.error = "";
    if (cmpState.source.trim().length < 25 || cmpState.notes.trim().length < 15) { cmpState.error = c.errShort; renderCompareView(); return; }
    cmpState.loading = true; renderCompareView();
    try {
      const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "compare", lang, sourceText: cmpState.source.slice(0, 3500), notesText: cmpState.notes.slice(0, 2500) }) });
      if (res.status === 404) throw new Error((UI[lang] || UI.en).errLocal);
      const json = await res.json(); if (!json.ok) throw new Error(json.error || "Compare failed.");
      cmpState.result = json.data; awardXp(`cmp:${Date.now()}`, 40, "toastCompare");
    } catch (err) { cmpState.error = err.message; }
    finally { cmpState.loading = false; renderCompareView(); }
  };
  const toZoom = document.getElementById("cmp-to-zoom-btn");
  if (toZoom) toZoom.onclick = () => { switchView("read"); runAnalyze(cmpState.source.slice(0, MAX_CHARS), null); };
}

// ---------------- PROGRESS VIEW ---------------- //
function renderProgressView() {
  const t = UI[lang] || UI.en;
  const info = getLevelInfo(profile.xp);
  const acc = profile.firstTryTotal > 0 ? Math.round((profile.firstTryRight / profile.firstTryTotal) * 100) + "%" : "—";
  const avgNum = profile.clarityDeltas.length ? (profile.clarityDeltas.reduce((a, b) => a + b.delta, 0) / profile.clarityDeltas.length) : null;
  const avgGain = avgNum !== null ? `${avgNum >= 0 ? "+" : ""}${avgNum.toFixed(1)}` : "—";
  const nextText = info.nextMin ? `${profile.xp} / ${info.nextMin} XP` : `${profile.xp} XP (MAX)`;
  const blockers = Object.entries(profile.blockers).sort((a, b) => b[1] - a[1]);
  const maxBlk = blockers.length ? blockers[0][1] : 1;

  document.getElementById("progress-dashboard").innerHTML = `
    <div class="prog-hero">
      <div class="prog-top">
        <div class="prog-identity">
          <div class="lvl-box">${info.lvl}</div>
          <div>
            <div class="prog-title">${esc(info.name)}</div>
            <div class="prog-sub">${esc(nextText)} · ${profile.badges.length}/${BADGE_DEFS.length} ${esc(t.dBadges.toLowerCase())}</div>
            <div class="xp-track"><div class="xp-fill" style="width:${info.pct}%"></div></div>
          </div>
        </div>
        <div class="dash-actions">
          <button id="copy-eval-btn" class="top-btn active">${esc(t.dCopyEval)}</button>
          <button id="export-prof-btn" class="top-btn">${esc(t.dExport)}</button>
          <label class="top-btn" style="cursor:pointer;">${esc(t.dImport)}<input id="import-prof-input" type="file" accept=".json,application/json" hidden /></label>
          <button id="reset-prof-btn" class="top-btn" style="color:var(--burg);">${esc(t.dReset)}</button>
        </div>
      </div>
      <div class="prog-metrics">
        <div class="prog-tile"><span>${esc(t.dStreak)}</span><strong>${profile.streak || 0}d</strong></div>
        <div class="prog-tile"><span>${esc(t.dAcc)}</span><strong>${acc}</strong></div>
        <div class="prog-tile"><span>${esc(t.dGain)}</span><strong>${avgGain}</strong></div>
        <div class="prog-tile"><span>${esc(t.dDone)}</span><strong>${profile.completedDocs.length}</strong></div>
      </div>
    </div>

    <div class="prog-grid">
      <div class="prog-stack">
        <div class="side-card">
          <h3>${esc(t.dBlockers)}</h3>
          ${blockers.length
            ? blockers.slice(0, 6).map(([name, cnt]) => `<div class="blocker-row"><div class="blocker-top"><button class="hist-btn" data-open-graph-q="${esc(name)}">${esc(name)}</button><span class="count-tag">×${cnt}</span></div><div class="blocker-bar"><div class="blocker-fill" style="width:${Math.round((cnt / maxBlk) * 100)}%"></div></div></div>`).join("")
            : `<p class="side-muted" style="margin:0;">${esc(t.dEmptyBlockers)}</p>`}
        </div>
        <div class="side-card">
          <h3>${esc(t.dHistory)}</h3>
          ${profile.history.length
            ? profile.history.map((h, i) => {
                const s = docStatusOf(h.id);
                const mark = s === "done" ? '<span class="tab-check">✓</span>' : (s === "review" ? '<span style="color:var(--burg);font-weight:700;">!</span>' : "");
                return `<div class="hist-item"><button class="hist-btn" data-dhist="${i}">${esc(h.title)} ${mark}</button><button class="hist-del" data-ddel="${esc(h.id)}">×</button></div>`;
              }).join("")
            : `<p class="side-muted" style="margin:0;">${esc(t.dEmptyHist)}</p>`}
        </div>
      </div>
      <div class="side-card">
        <h3>${esc(t.dBadges)} (${profile.badges.length}/${BADGE_DEFS.length})</h3>
        <div class="badge-grid">${BADGE_DEFS.map(b => {
          const earned = profile.badges.includes(b.id);
          const [bn, bd] = b[lang] || b.en;
          return `<div class="badge-tile ${earned ? "earned" : ""}"><span class="badge-status">${earned ? "✓" : "—"}</span><div><strong>${esc(bn)}</strong><span>${esc(bd)}</span></div></div>`;
        }).join("")}</div>
      </div>
    </div>`;

  document.getElementById("copy-eval-btn").onclick = async () => {
    const line = `GapZoom Eval | Mastered: ${profile.completedDocs.length} | Review: ${profile.reviewDocs.length} | AI Maps: ${profile.history.length} | 1st-Try: ${acc} (${profile.firstTryRight}/${profile.firstTryTotal}) | Clarity Gain: ${avgGain} | Bridges: ${profile.customBridges.length}`;
    try { await navigator.clipboard.writeText(line); showToast(t.toastCopied); } catch { prompt("Copy summary:", line); }
  };
  document.getElementById("export-prof-btn").onclick = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `gapzoom-profile-${todayStr()}.json`; a.click(); URL.revokeObjectURL(a.href);
  };
  document.getElementById("import-prof-input").onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const parsed = JSON.parse(await f.text()); if (typeof parsed.xp !== "number") throw new Error("Invalid profile JSON.");
      profile = { ...defaultProfile(), ...parsed }; saveProfile(); render(); showToast("Profile imported");
    } catch (err) { alert(err.message); }
  };
  document.getElementById("reset-prof-btn").onclick = () => { if (!confirm(t.dResetConfirm)) return; profile = defaultProfile(); saveProfile(); st = emptyDocState(); render(); };
  document.querySelectorAll("[data-dhist]").forEach(b => b.onclick = () => { openHistoryItem(profile.history[Number(b.dataset.dhist)]); switchView("read"); });
  document.querySelectorAll("[data-ddel]").forEach(b => b.onclick = () => deleteHistoryItem(b.dataset.ddel));
  document.querySelectorAll("[data-open-graph-q]").forEach(b => b.onclick = () => { graphQuery = b.dataset.openGraphQ.split("·")[0].trim(); document.getElementById("graph-search").value = graphQuery; switchView("graph"); });
}

// ---------------- VIEW SWITCHER ---------------- //
let activeView = "read";
function switchView(v) {
  activeView = v;
  document.getElementById("view-read").classList.toggle("hidden", v !== "read");
  document.getElementById("view-graph").classList.toggle("hidden", v !== "graph");
  document.getElementById("view-compare").classList.toggle("hidden", v !== "compare");
  document.getElementById("view-progress").classList.toggle("hidden", v !== "progress");
  document.querySelectorAll("[data-nav]").forEach(b => b.classList.toggle("active", b.dataset.nav === v));
  if (v === "graph") initGraphView();
  if (v === "compare") renderCompareView();
  if (v === "progress") renderProgressView();
}

// ---------------- PDF PAGE PICKER ---------------- //
let pdfJsPromise = null, loadedPdf = null, activePdfPage = "auto";
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;
  pdfJsPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; resolve(window.pdfjsLib); };
    s.onerror = () => reject(new Error("Could not load PDF reader library.")); document.head.appendChild(s);
  });
  return pdfJsPromise;
}
async function readPdfPageText(pdfDoc, pageSelection) {
  let text = "";
  if (pageSelection === "auto") {
    const pages = Math.min(pdfDoc.numPages, 8);
    for (let i = 1; i <= pages; i++) { const p = await pdfDoc.getPage(i); const c = await p.getTextContent(); text += c.items.map(it => it.str).join(" ") + " "; if (text.length >= MAX_CHARS) break; }
  } else { const p = await pdfDoc.getPage(Number(pageSelection)); const c = await p.getTextContent(); text = c.items.map(it => it.str).join(" "); }
  return text.replace(/\s+/g, " ").trim();
}
function renderPdfPicker() {
  const box = document.getElementById("pdf-pages");
  if (!loadedPdf) { box.classList.add("hidden"); return; }
  const t = UI[lang] || UI.en;
  let html = `<span class="micro-lbl">${esc(t.pdfPickLabel)}</span><button type="button" class="pdf-page-btn ${activePdfPage === "auto" ? "active" : ""}" data-pdfp="auto">${esc(t.pdfAllBtn)}</button>`;
  for (let i = 1; i <= Math.min(loadedPdf.numPages, 12); i++) html += `<button type="button" class="pdf-page-btn ${String(activePdfPage) === String(i) ? "active" : ""}" data-pdfp="${i}">P${i}</button>`;
  box.innerHTML = html; box.classList.remove("hidden");
  box.querySelectorAll("[data-pdfp]").forEach(btn => btn.onclick = async () => {
    activePdfPage = btn.dataset.pdfp; renderPdfPicker(); analyzeStatus.textContent = t.pdfReading;
    const raw = await readPdfPageText(loadedPdf, activePdfPage);
    if (raw.length < 25) { customText.value = ""; updateCharCount(); analyzeStatus.textContent = t.pdfScanned; return; }
    const trimmed = raw.length > MAX_CHARS; customText.value = trimmed ? raw.slice(0, MAX_CHARS) : raw;
    updateCharCount(); analyzeStatus.textContent = trimmed ? t.fileTrimmed : "";
  });
}

// ---------------- STAGE DIAGRAMS ---------------- //
function getStage(id, openCount, deepCount, totalGaps, lang, isCustom, curData) {
  if (isCustom) {
    const fallbackNodes = { en: ["Text", "Gap", "Mechanism", "Rule"], pl: ["Tekst", "Luka", "Mechanizm", "Zasada"], es: ["Texto", "Brecha", "Mecanismo", "Regla"], de: ["Text", "Lücke", "Mechanismus", "Regel"] };
    const rawNodes = Array.isArray(curData.flow_nodes) && curData.flow_nodes.length >= 2 ? curData.flow_nodes.slice(0, 5) : (fallbackNodes[lang] || fallbackNodes.en);
    const n = rawNodes.length, progressRatio = totalGaps > 0 ? (deepCount / totalGaps) : 0;
    const litUpTo = deepCount > 0 ? Math.max(1, Math.round(progressRatio * n)) : (openCount > 0 ? 1 : 0);
    const html = `<div class="flow-chain">${rawNodes.map((lbl, i) => {
      const isDone = i < litUpTo && deepCount > 0, isAct = i === litUpTo && openCount > 0 && !isDone;
      const gapTarget = totalGaps > 0 ? Math.min(totalGaps - 1, Math.floor((i / n) * totalGaps)) : 0;
      return `<button type="button" class="flow-card ${isDone ? "done" : (isAct ? "active" : "")}" data-flow-jump="${gapTarget}" title="${esc(lbl)}"><span class="flow-num">0${i + 1}</span><span>${esc(lbl)}</span></button>${i < n - 1 ? `<span class="flow-sep">→</span>` : ""}`;
    }).join("")}</div>`;
    return { html, cap: deepCount === totalGaps && totalGaps > 0 ? (lang === "pl" ? "Cały łańcuch odblokowany." : "Full causal chain unlocked.") : (lang === "pl" ? `Kliknij ogniwo lub bordowy pasek (${deepCount}/${totalGaps})` : `Click any step or gap bar (${deepCount}/${totalGaps})`) };
  }
  const open = openCount > 0, unlocked = deepCount > 0;
  if (id === "bio") {
    const rightL = lang === "pl" ? "ZEWNĄTRZ (+)" : "OUTSIDE (+)", leftL = lang === "pl" ? "ŚRODEK (−)" : "INSIDE (−)";
    const vTxt = unlocked ? (lang === "pl" ? "NAPIĘCIE!" : "VOLTAGE!") : (open ? "+ / −" : "ATP → ?");
    return { html: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="484" height="100" rx="10" fill="none" stroke="var(--line)" stroke-width="1.4"/><rect x="242" y="14" width="16" height="92" rx="4" fill="var(--line)"/><text x="115" y="32" font-size="11" fill="var(--muted)" text-anchor="middle">${open ? leftL : "CELL"}</text><text x="385" y="32" font-size="11" fill="var(--muted)" text-anchor="middle">${open ? rightL : "OUT"}</text><g fill="${unlocked ? "var(--burg)" : "var(--ink)"}"><circle cx="${unlocked ? 320 : 120}" cy="62" r="14"/><text x="${unlocked ? 320 : 120}" y="66" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text><circle cx="${unlocked ? 368 : 165}" cy="80" r="14"/><text x="${unlocked ? 368 : 165}" y="84" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text><circle cx="${unlocked ? 415 : 85}" cy="58" r="14"/><text x="${unlocked ? 415 : 85}" y="62" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text></g>${unlocked ? `<text x="115" y="75" font-size="22" font-weight="700" fill="var(--muted)" text-anchor="middle">−  −  −</text>` : ""}<rect x="206" y="45" width="88" height="28" rx="6" fill="${unlocked ? "var(--ok)" : "var(--card)"}" stroke="${unlocked ? "var(--ok)" : "var(--ink)"}" stroke-width="1.6"/><text x="250" y="63" font-size="10.5" font-weight="700" fill="${unlocked ? "#fff" : "var(--ink)"}" text-anchor="middle">${vTxt}</text></svg>`, cap: unlocked ? (lang === "pl" ? "Rozdzielone jony (+) i (−) tworzą różnicę napięć" : "Separated (+) and (−) ions build voltage") : (lang === "pl" ? "Odpowiedz w luce poniżej, aby zobaczyć ruch jonów" : "Answer the prediction below to pump the ions") };
  }
  if (id === "eco") {
    const h1 = unlocked ? 76 : 36, h2 = unlocked ? 28 : 66, h3 = unlocked ? 26 : 74;
    return { html: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="484" height="100" rx="10" fill="none" stroke="var(--line)" stroke-width="1.4"/><rect x="82" y="${94 - h1}" width="72" height="${h1}" rx="4" fill="var(--burg)"/><rect x="214" y="${94 - h2}" width="72" height="${h2}" rx="4" fill="var(--muted)"/><rect x="346" y="${94 - h3}" width="72" height="${h3}" rx="4" fill="${unlocked ? "var(--ok)" : "var(--line)"}"/><text x="118" y="106" font-size="10" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"STOPY ↑":"RATES ↑"}</text><text x="250" y="106" font-size="10" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"ZAKUPY":"SPENDING"}</text><text x="382" y="106" font-size="10" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"INFLACJA":"INFLATION"}</text><text x="184" y="64" font-size="16" fill="var(--muted)" text-anchor="middle">→</text><text x="316" y="64" font-size="16" fill="var(--muted)" text-anchor="middle">→</text></svg>`, cap: unlocked ? (lang === "pl" ? "Wyższe stopy → mniejszy popyt → wolniejsze ceny" : "Higher rates → lower spending → cooler inflation") : (lang === "pl" ? "Przewidź mechanizm, aby zobaczyć zmianę słupków" : "Predict the mechanism to see the bars shift") };
  }
  return { html: `<svg viewBox="0 0 500 116" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="484" height="96" rx="10" fill="none" stroke="var(--line)" stroke-width="1.4"/>${!unlocked ? `<text x="250" y="56" font-size="26" font-weight="600" fill="var(--ink)" letter-spacing="6" text-anchor="middle">strawberry</text><text x="250" y="84" font-size="11" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"Jak widzisz to słowo TY (10 liter)":"How YOU see it (10 letters)"}</text>` : `<rect x="46" y="28" width="118" height="44" rx="6" fill="var(--burg)"/><rect x="178" y="28" width="102" height="44" rx="6" fill="var(--panel)" stroke="var(--muted)" stroke-width="1.4"/><rect x="294" y="28" width="160" height="44" rx="6" fill="var(--ok)"/><text x="105" y="55" font-size="16" font-weight="600" fill="#fff" text-anchor="middle">"str" #496</text><text x="229" y="55" font-size="16" font-weight="600" fill="var(--ink)" text-anchor="middle">"aw" #675</text><text x="374" y="55" font-size="15" font-weight="600" fill="#fff" text-anchor="middle">"berry" #19772</text><text x="250" y="92" font-size="11" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"Jak widzi to AI (3 sklejone ID)":"How AI sees it (3 numeric IDs)"}</text>`}</svg>`, cap: unlocked ? (lang === "pl" ? "AI dostaje 3 kody zamiast 10 liter" : "AI receives 3 chunk IDs, not 10 letters") : (lang === "pl" ? "Odpowiedz w luce, żeby rozciąć słowo na tokeny" : "Answer the check to slice the word into tokens") };
}

// ---------------- APP STATE & RENDER ---------------- //
let lang = localStorage.getItem("gz_lang") || "en";
let theme = localStorage.getItem("gz_theme") || "dark";
let curId = "bio";
let currentCustomId = "";
let currentSourceText = "";
let viewMode = "zoom";
let justUnlockedTransfer = false;
let currentData = shuffleDataOptions({ ...PRESETS[lang][0].data, _presetKey: `${lang}:bio` });
let st = restoreDocState("bio");
trackLangUse(lang);

const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const docKey = () => (curId === "custom" ? currentCustomId || "custom" : curId);

const drawer = document.getElementById("custom-drawer");
const customText = document.getElementById("custom-text");
const analyzeBtn = document.getElementById("analyze-btn");
const analyzeStatus = document.getElementById("analyze-status");
const charCountEl = document.getElementById("char-count");
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("file-input");
const fileChip = document.getElementById("file-chip");
const scanStepper = document.getElementById("scan-stepper");

function updateCharCount() {
  const len = customText.value.length;
  charCountEl.textContent = `${len} / ${MAX_CHARS}`;
  charCountEl.classList.toggle("over", len > MAX_CHARS);
}
function renderSentenceWithJargon(sentence, jargonMap) {
  const keys = Object.keys(jargonMap || {}).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!keys.length) return esc(sentence);
  const re = new RegExp(`(${keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return sentence.split(re).map((part, idx) => {
    if (idx % 2 === 1) {
      const canonical = keys.find(k => k.toLowerCase() === part.toLowerCase()) || part;
      return `<button type="button" class="term ${st.terms.has(canonical) ? "open" : ""}" data-t="${esc(canonical)}">${esc(part)}</button>`;
    }
    return esc(part);
  }).join("");
}
function openHistoryItem(item) {
  if (!item) return;
  curId = "custom"; currentCustomId = item.id;
  currentSourceText = item.sourceText || (item.data.sentences || []).join(" ");
  currentData = shuffleDataOptions({ ...item.data, _lang: item.lang || item.data._lang || "en" });
  st = restoreDocState(item.id); viewMode = "zoom"; drawer.classList.add("hidden"); render();
}
function resetCurrentDoc() {
  const key = docKey(); st = emptyDocState(); delete profile.docStates[key];
  profile.completedDocs = profile.completedDocs.filter(x => x !== key);
  profile.reviewDocs = profile.reviewDocs.filter(x => x !== key);
  saveProfile(); viewMode = "zoom"; render();
}

function render() {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.lang = lang;
  document.getElementById("theme-btn").textContent = theme === "dark" ? "☀" : "☾";

  const t = UI[lang] || UI.en;
  const info = getLevelInfo(profile.xp);
  document.getElementById("profile-lvl").textContent = `LVL ${info.lvl}`;
  document.getElementById("profile-xp").textContent = `${profile.xp} XP`;
  document.getElementById("brand-sub").textContent = t.sub;
  document.getElementById("nav-read").textContent = t.navRead;
  document.getElementById("nav-graph").textContent = t.navGraph;
  document.getElementById("nav-compare").textContent = t.navCompare;
  document.getElementById("nav-progress").textContent = t.navProgress;

  // Ensure Needs Review filter pill exists in Graph toolbar
  const gfWrap = document.querySelector(".graph-filters");
  if (gfWrap && !document.getElementById("gf-review")) {
    const rb = document.createElement("button");
    rb.className = "filter-pill"; rb.dataset.gfilter = "review"; rb.id = "gf-review";
    rb.onclick = () => { graphFilterType = "review"; document.querySelectorAll("[data-gfilter]").forEach(x => x.classList.toggle("active", x === rb)); };
    gfWrap.appendChild(rb);
  }
  document.getElementById("gf-all").textContent = t.gfAll;
  document.getElementById("gf-topics").textContent = t.gfTopics;
  document.getElementById("gf-prereqs").textContent = t.gfPrereqs;
  document.getElementById("gf-mastered").textContent = t.gfMastered;
  if (document.getElementById("gf-review")) document.getElementById("gf-review").textContent = t.gfReview;
  document.getElementById("graph-search").placeholder = t.gSearch;
  document.getElementById("lg-domain").textContent = t.lgDomain;
  document.getElementById("lg-prereq").textContent = t.lgPrereq;
  document.getElementById("lg-open").textContent = t.lgOpen;
  document.getElementById("lg-done").textContent = t.lgDone;

  const list = PRESETS[lang] || PRESETS.en;
  const isCustom = curId === "custom";
  if (!isCustom) {
    const matched = list.find(x => x.id === curId) || list[0];
    if (currentData._presetKey !== `${lang}:${matched.id}`) currentData = shuffleDataOptions({ ...matched.data, _presetKey: `${lang}:${matched.id}` });
  }
  const cur = currentData;
  const totalGaps = (cur.gaps || []).length;
  const anyOpen = st.openGaps.size > 0;
  const anyDeep = st.deepGaps.size > 0;
  const anyMissed = Object.keys(st.missedGap).length > 0;
  const tc = cur.transfer_check;
  const trDone = st.tr !== null;
  const trPassed = trDone && !!tc?.options?.[st.tr]?.correct;
  if (trDone) updateDocMastery(docKey(), true, trPassed, anyMissed);

  document.getElementById("paste-btn").textContent = t.paste;
  if (document.getElementById("drawer-kicker")) document.getElementById("drawer-kicker").textContent = t.drawerKicker;
  document.getElementById("drawer-title").textContent = t.drawerTitle;
  document.getElementById("dropzone-label").textContent = t.dropLabel;
  document.getElementById("dropzone-sub").textContent = t.dropSub;
  customText.placeholder = t.placeholder;
  document.getElementById("sample-fill-btn").textContent = t.fillSample;
  document.getElementById("cancel-custom-btn").textContent = t.close;
  if (!analyzeBtn.disabled) analyzeBtn.textContent = t.scanBtn;
  updateCharCount(); renderPdfPicker();

  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.getElementById("tabs").innerHTML = list.map(x => {
    const s = docStatusOf(x.id);
    const badge = s === "done" ? '<span class="tab-check">✓</span>' : (s === "review" ? '<span style="color:var(--burg);font-weight:700;">!</span>' : "");
    return `<button class="tab ${!isCustom && x.id===curId ? "active" : ""}" data-id="${x.id}">${esc(x.tab)}${badge}</button>`;
  }).join("");

  const recentWrap = document.getElementById("recent-wrap");
  if (profile.history.length > 0) {
    recentWrap.classList.remove("hidden");
    document.getElementById("recent-label").textContent = t.recent;
    document.getElementById("recent-pills").innerHTML = profile.history.slice(0, 3).map((h, i) => {
      const s = docStatusOf(h.id);
      const badge = s === "done" ? '<span class="tab-check">✓</span>' : (s === "review" ? '<span style="color:var(--burg);font-weight:700;">!</span>' : "");
      return `<button class="tab recent-tab ${isCustom && currentCustomId === h.id ? "active" : ""}" data-recent="${i}" title="${esc(h.title)}"><span class="tab-label">${esc(h.title)}</span>${badge}<span class="tab-del" data-del="${esc(h.id)}" title="Delete">×</span></button>`;
    }).join("");
    document.querySelectorAll("[data-recent]").forEach(b => b.onclick = () => openHistoryItem(profile.history[Number(b.dataset.recent)]));
    document.querySelectorAll("[data-del]").forEach(b => b.onclick = (e) => { e.stopPropagation(); deleteHistoryItem(b.dataset.del); });
  } else recentWrap.classList.add("hidden");

  const stage = getStage(curId, st.openGaps.size, st.deepGaps.size, totalGaps, lang, isCustom, cur);
  const gapsByAfter = new Map();
  (cur.gaps || []).forEach((g, idx) => {
    const pos = Math.min(Math.max(0, g.after_sentence || 0), (cur.sentences || []).length - 1);
    if (!gapsByAfter.has(pos)) gapsByAfter.set(pos, []);
    gapsByAfter.get(pos).push({ ...g, idx });
  });

  let clarityHtml = "";
  if (!anyOpen && viewMode === "zoom") {
    clarityHtml = `<div class="clarity-bar"><span>${esc(t.beforeClarity)}</span><div class="rating-btns">${[1,2,3,4,5].map(n => `<button class="rate-btn ${st.beforeRating===n?"active":""}" data-brate="${n}">${n}</button>`).join("")}</div></div>`;
  } else if (trDone && viewMode === "zoom") {
    const deltaText = (st.beforeRating && st.afterRating) ? ` (${st.beforeRating}/5 → ${st.afterRating}/5)` : "";
    clarityHtml = `<div class="clarity-bar done"><span>${esc(t.afterClarity)}${st.afterRating ? ` <strong>${esc(t.claritySaved)} ${deltaText}</strong>` : ""}</span><div class="rating-btns">${[1,2,3,4,5].map(n => `<button class="rate-btn ${st.afterRating===n?"active":""}" data-arate="${n}">${n}</button>`).join("")}</div></div>`;
    if (st.afterRating && st.afterRating <= 3) {
      clarityHtml += `<div class="followup-box"><span class="kicker">${esc(t.followupTitle)}</span><div class="followup-row"><input id="followup-input" class="text-input" type="text" placeholder="${esc(t.followupPh)}" value="${esc(st.followupQ)}" /><button id="followup-btn" class="btn-burg" style="white-space:nowrap;" ${st.followupLoading ? "disabled" : ""}>${esc(st.followupLoading ? t.followupLoading : t.followupBtn)}</button></div>${st.followupA ? `<div class="followup-ans">${esc(st.followupA)}</div>` : ""}</div>`;
    }
  }

  let bodyHtml = "";
  if (viewMode === "original") {
    bodyHtml = `<div class="raw-passage">${esc((cur.sentences || []).join(" "))}</div>`;
  } else {
    (cur.sentences || []).forEach((sent, sIdx) => {
      bodyHtml += `<div class="sentence"><span class="s-num">0${sIdx + 1}</span>${renderSentenceWithJargon(sent, cur.jargon)}</div>`;
      Object.entries(cur.jargon || {}).forEach(([k, v]) => {
        if (st.terms.has(k) && sent.toLowerCase().includes(k.toLowerCase())) bodyHtml += `<div class="gloss"><strong>${esc(k)}:</strong> ${esc(v)}</div>`;
      });
      (gapsByAfter.get(sIdx) || []).forEach(g => {
        if (!st.openGaps.has(g.idx)) {
          bodyHtml += `<button class="gap-btn" data-open-gap="${g.idx}"><span>${esc(g.gap_label || t.gapBtn)}</span><span class="zoom-tag">${esc(t.openTag)}</span></button>`;
        } else {
          // PREDICT FIRST: reveal level1_bridge ONLY after first attempt (wrong or right)!
          const isDeep = st.deepGaps.has(g.idx);
          const wrongs = st.wrongSet[g.idx] || [];
          const hasAttempted = isDeep || wrongs.length > 0;
          const simpText = st.simplified[g.idx];
          const simpLoading = !!st.simpLoading[g.idx];

          bodyHtml += `
            <div class="zoom-box">
              <div class="check" style="margin-top:0;padding-top:0;border-top:none;">
                <span class="kicker">${esc(t.predictTag)}</span>
                <strong>${esc(g.check_question)}</strong>
                ${!hasAttempted ? `<p class="side-muted" style="margin:4px 0 6px;font-size:0.84rem;">${esc(t.predictHint)}</p>` : ""}
                <div class="opt-stack">
                  ${(g.options || []).map((o, i) => {
                    const isWrong = wrongs.includes(i);
                    return `<button class="opt ${isDeep && o.correct ? "right" : (isWrong ? "wrong" : "")}" data-gap="${g.idx}" data-opt="${i}" ${(isDeep || isWrong) ? "disabled" : ""}>${esc(o.text)}</button>`;
                  }).join("")}
                </div>
                ${!isDeep && wrongs.length ? `<div class="msg">${esc(t.wrong)}</div>` : ""}
              </div>
              ${hasAttempted ? `
                <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line);">
                  <span class="kicker">${esc(t.l1)}</span>
                  <p>${esc(g.level1_bridge)}</p>
                  <div class="simplify-row">
                    ${!simpText
                      ? `<button type="button" class="link-btn" data-simplify="${g.idx}" ${simpLoading ? "disabled" : ""}>${esc(simpLoading ? t.simplifyLoading : t.simplifyBtn)}</button>`
                      : `<div class="simplify-box"><span class="kicker ink">${esc(t.simplifyTag)}</span><p style="margin:4px 0 0;">${esc(simpText)}</p></div>`}
                  </div>
                </div>` : ""}
              ${isDeep ? `<div class="deep-box"><span class="kicker ok">${esc(t.l2)}</span><p>${esc(g.level2_deep)}</p></div>` : ""}
            </div>`;
        }
      });
    });
  }

  const diffTag = cur.difficulty ? `<span class="count-tag" style="margin-left:8px;">${esc(cur.difficulty)}</span>` : "";
  const statusTag = trDone ? `<span class="count-tag" style="margin-left:6px;${trPassed && !anyMissed ? "color:var(--ok);background:var(--ok-soft);" : ""}">${esc(trPassed && !anyMissed ? t.statusMastered : t.statusReview)}</span>` : "";
  const needsRemap = isCustom && currentData._lang && currentData._lang !== lang && currentSourceText;

  document.getElementById("main-card").innerHTML = `
    <div class="tag-row">
      <div style="display:flex;align-items:center;flex-wrap:wrap;">
        <span class="kicker ink" style="margin:0;">${esc(isCustom ? t.kickerAI : t.kickerSample)}</span>${diffTag}${statusTag}
      </div>
      <div class="tag-actions">
        ${needsRemap ? `<button id="remap-lang-btn" class="link-btn">${esc(t.remapBtn)}</button>` : ""}
        <div class="view-switch">
          <button class="view-btn ${viewMode === "original" ? "active" : ""}" data-view="original">${esc(t.viewOrig)}</button>
          <button class="view-btn ${viewMode === "zoom" ? "active" : ""}" data-view="zoom">${esc(t.viewZoom)}</button>
        </div>
        <button id="reset-map-btn" class="top-btn" style="padding:4px 8px;font-size:0.7rem;">${esc(t.resetMap)}</button>
      </div>
    </div>
    <h1>${esc(cur.title)}</h1>
    ${viewMode === "zoom" ? `<div class="stage">${stage.html}<div class="stage-caption">${esc(stage.cap)}</div></div>` : ""}
    ${clarityHtml}
    ${bodyHtml}
  `;

  const primaryGap = anyOpen ? cur.gaps[Array.from(st.openGaps)[0]] : null;
  document.getElementById("side").innerHTML = `
    <div class="side-card">
      <div class="progress-dots">
        <div class="pdot ${anyOpen ? (anyDeep ? (anyMissed ? "active" : "done") : "active") : ""}"></div>
        <div class="pdot ${anyDeep ? (anyMissed ? "active" : "done") : ""}"></div>
        <div class="pdot ${trDone ? (trPassed && !anyMissed ? "done" : "active") : ""}"></div>
      </div>
      <span class="kicker ${anyDeep && !anyMissed ? "ok" : "ink"}">${esc(t.radar)}</span>
      <h3>${esc(primaryGap ? primaryGap.root_cause : t.waitTitle)}</h3>
      <p class="side-muted">${esc(primaryGap ? primaryGap.root_tip : t.waitDesc)}</p>
      ${primaryGap && !st.brief ? `<button class="top-btn" style="width:100%;padding:9px 12px;" id="open-brief" ${st.briefLoading ? "disabled" : ""}>${esc(st.briefLoading ? t.briefLoading : t.briefBtn)}</button>` : ""}
      ${st.brief ? `<div class="brief-box"><span class="kicker ink">${esc(t.briefTag)}</span><p><strong>${esc(t.analogy)}:</strong> ${esc(st.brief.analogy)}</p><p><strong>${esc(t.rule)}:</strong> ${esc(st.brief.core_rule || st.brief.rule)}</p><p><strong>${esc(t.example)}:</strong> ${esc(st.brief.mini_example || st.brief.example)}</p></div>` : ""}
    </div>

    <div id="transfer-card" class="side-card ${anyDeep && tc ? "" : "locked"} ${justUnlockedTransfer ? "transfer-pulse" : ""}">
      <span class="kicker ink">${esc(t.trTag)}</span>
      ${!(anyDeep && tc) ? `<p class="side-muted" style="margin:6px 0 0">${esc(t.trLock)}</p>` : `
        <h3>${esc(t.trTitle)}</h3>
        <p class="side-muted">${esc(tc.question)}</p>
        <div class="opt-stack">
          ${tc.options.map((o, i) => `<button class="opt ${st.tr!==null ? (o.correct ? "right" : (st.tr===i ? "wrong" : "")) : ""}" data-tr="${i}" ${st.tr!==null ? "disabled" : ""}>${esc(o.text)}</button>`).join("")}
        </div>
        ${st.tr!==null ? `<div class="msg ${trPassed ? "ok" : ""}">${esc(trPassed ? t.trOk : t.trBad)} ${esc(tc.explanation)}</div>` : ""}
      `}
    </div>
  `;

  if (justUnlockedTransfer) {
    justUnlockedTransfer = false;
    const tcEl = document.getElementById("transfer-card");
    if (tcEl && window.innerWidth <= 880) tcEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const remapBtn = document.getElementById("remap-lang-btn");
  if (remapBtn) remapBtn.onclick = () => runAnalyze(currentSourceText, currentCustomId);
  document.querySelectorAll("[data-view]").forEach(b => b.onclick = () => { viewMode = b.dataset.view; render(); });
  document.getElementById("reset-map-btn").onclick = resetCurrentDoc;
  document.querySelectorAll("[data-brate]").forEach(b => b.onclick = () => { st.beforeRating = Number(b.dataset.brate); persistDocState(docKey(), st); render(); });
  document.querySelectorAll("[data-arate]").forEach(b => b.onclick = () => {
    st.afterRating = Number(b.dataset.arate);
    if (st.beforeRating) recordClarityDelta(docKey(), st.afterRating - st.beforeRating);
    persistDocState(docKey(), st); render();
  });
  const fBtn = document.getElementById("followup-btn"), fInp = document.getElementById("followup-input");
  if (fBtn && fInp) { fBtn.onclick = () => sendFollowup(fInp.value.trim()); fInp.onkeydown = (e) => { if (e.key === "Enter") sendFollowup(fInp.value.trim()); }; }
  document.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { curId = b.dataset.id; viewMode = "zoom"; st = restoreDocState(curId); drawer.classList.add("hidden"); render(); });
  document.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const k = b.dataset.t; if (st.terms.has(k)) st.terms.delete(k); else { st.terms.add(k); awardXp(`term:${docKey()}:${k}`, 10, "toastTerm"); }
    persistDocState(docKey(), st); render();
  });
  document.querySelectorAll("[data-open-gap]").forEach(b => b.onclick = () => {
    const idx = Number(b.dataset.openGap); st.openGaps.add(idx);
    awardXp(`gap:${docKey()}:${idx}`, 20, "toastGap"); unlockBadge("first_gap");
    recordBlocker(`${docKey()}:${idx}`, cur.gaps[idx]?.root_cause);
    persistDocState(docKey(), st); render();
  });
  document.querySelectorAll("[data-flow-jump]").forEach(b => b.onclick = () => {
    const gIdx = Number(b.dataset.flowJump); st.openGaps.add(gIdx);
    awardXp(`gap:${docKey()}:${gIdx}`, 20, "toastGap"); unlockBadge("first_gap");
    recordBlocker(`${docKey()}:${gIdx}`, cur.gaps[gIdx]?.root_cause);
    persistDocState(docKey(), st); render();
    const target = document.querySelector(`.zoom-box, [data-open-gap="${gIdx}"]`);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.querySelectorAll("[data-simplify]").forEach(b => b.onclick = () => loadSimplified(Number(b.dataset.simplify)));
  document.querySelectorAll("[data-gap][data-opt]").forEach(b => b.onclick = () => {
    const gIdx = Number(b.dataset.gap), oIdx = Number(b.dataset.opt);
    const key = `int:${docKey()}:${gIdx}`, wasEmpty = st.deepGaps.size === 0;
    if (cur.gaps[gIdx].options[oIdx]?.correct) {
      st.deepGaps.add(gIdx);
      const missedBefore = !!st.missedGap[gIdx];
      recordFirstTry(key, !missedBefore);
      awardXp(key, missedBefore ? 10 : 35, missedBefore ? "toastRec" : "toastInt");
      if (wasEmpty) justUnlockedTransfer = true;
    } else {
      st.missedGap[gIdx] = true; st.wrongSet[gIdx] = st.wrongSet[gIdx] || [];
      if (!st.wrongSet[gIdx].includes(oIdx)) st.wrongSet[gIdx].push(oIdx);
      recordFirstTry(key, false);
    }
    persistDocState(docKey(), st); render();
  });
  const bb = document.getElementById("open-brief");
  if (bb && primaryGap) bb.onclick = () => loadPrereq(primaryGap.root_cause);
  document.querySelectorAll("[data-tr]").forEach(b => b.onclick = () => {
    const chosen = Number(b.dataset.tr); st.tr = chosen;
    const isRight = !!tc?.options?.[chosen]?.correct;
    recordFirstTry(`tr:${docKey()}`, isRight);
    if (isRight) { awardXp(`tr:${docKey()}`, 60, "toastTr"); unlockBadge("first_transfer"); }
    persistDocState(docKey(), st); render();
  });

  if (activeView === "progress") renderProgressView();
  if (activeView === "graph") initGraphView();
  if (activeView === "compare") renderCompareView();
}

// ---------------- API CALLS ---------------- //
async function sendFollowup(question) {
  if (!question || question.length < 3) return;
  st.followupQ = question; st.followupLoading = true; render();
  try {
    const context = (currentData.sentences || []).join(" ") + " | " + (currentData.gaps || []).map(g => g.level1_bridge).join(" ");
    const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "followup", lang, question, context }) });
    const json = await res.json();
    if (json.ok && json.data?.answer) st.followupA = json.data.answer; else alert(json.error || "Could not answer.");
  } catch { alert((UI[lang] || UI.en).errLocal); }
  finally { st.followupLoading = false; persistDocState(docKey(), st); render(); }
}
async function loadSimplified(gIdx) {
  const gap = currentData.gaps[gIdx]; if (!gap) return;
  if (curId !== "custom" && gap.simple_text) { st.simplified[gIdx] = gap.simple_text; awardXp(`simp:${docKey()}:${gIdx}`, 10, "toastSimple"); persistDocState(docKey(), st); render(); return; }
  st.simpLoading[gIdx] = true; render();
  try {
    const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "simplify", lang, text: gap.level1_bridge, context: (currentData.sentences || []).join(" ") }) });
    const json = await res.json();
    if (json.ok && json.data?.simple_text) { st.simplified[gIdx] = json.data.simple_text; awardXp(`simp:${docKey()}:${gIdx}`, 10, "toastSimple"); persistDocState(docKey(), st); }
    else alert(json.error || "Could not simplify.");
  } catch { alert((UI[lang] || UI.en).errLocal); }
  finally { st.simpLoading[gIdx] = false; render(); }
}
async function loadPrereq(rootCause) {
  if (curId !== "custom" && currentData.prereq_lesson) { st.brief = currentData.prereq_lesson; awardXp(`brief:${docKey()}`, 25, "toastBrief"); persistDocState(docKey(), st); render(); return; }
  st.briefLoading = true; render();
  try {
    const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "prereq", lang, rootCause, context: (currentData.sentences || []).join(" ") }) });
    const json = await res.json();
    if (json.ok && json.data) { st.brief = json.data; awardXp(`brief:${docKey()}`, 25, "toastBrief"); persistDocState(docKey(), st); }
    else alert(json.error || "Could not load brief.");
  } catch { alert((UI[lang] || UI.en).errLocal); }
  finally { st.briefLoading = false; render(); }
}
function renderScanStepper(activeIdx) {
  const steps = (UI[lang] || UI.en).scanSteps;
  scanStepper.classList.remove("hidden");
  scanStepper.innerHTML = steps.map((label, i) => `<div class="scan-step ${i < activeIdx ? "done" : (i === activeIdx ? "active" : "")}">${i < activeIdx ? "✓" : (i === activeIdx ? `<span class="spin-dot"></span>` : `${i + 1}.`)} ${esc(label)}</div>`).join("");
}
async function runAnalyze(text, reuseId) {
  const t = UI[lang] || UI.en; analyzeStatus.textContent = "";
  if (text.length < 25) { analyzeStatus.textContent = t.errShort; return; }
  if (text.length > MAX_CHARS) { analyzeStatus.textContent = t.errLong; return; }
  drawer.classList.remove("hidden"); analyzeBtn.disabled = true; analyzeBtn.textContent = t.scanning;
  let stepIdx = 0; renderScanStepper(stepIdx);
  const stepTimer = setInterval(() => { if (stepIdx < 2) { stepIdx++; renderScanStepper(stepIdx); } }, 850);
  try {
    const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "analyze", lang, text }) });
    if (res.status === 404) throw new Error(t.errLocal);
    const json = await res.json(); if (!json.ok) throw new Error(json.error || "Analysis failed.");
    clearInterval(stepTimer); renderScanStepper(3);
    await new Promise(r => setTimeout(r, 240));
    curId = "custom"; viewMode = "zoom"; currentCustomId = reuseId || `ai-${Date.now()}`; currentSourceText = text;
    currentData = shuffleDataOptions({ ...json.data, _lang: lang });
    saveHistory(currentCustomId, currentData.title, currentData, text);
    st = emptyDocState(); persistDocState(currentCustomId, st);
    if (loadedPdf) { profile.pdfUsed = true; saveProfile(); unlockBadge("pdf_diver"); }
    drawer.classList.add("hidden"); scanStepper.classList.add("hidden"); render();
  } catch (err) { clearInterval(stepTimer); scanStepper.classList.add("hidden"); analyzeStatus.textContent = err.message; }
  finally { analyzeBtn.disabled = false; analyzeBtn.textContent = t.scanBtn; }
}

async function handleFile(file) {
  const t = UI[lang] || UI.en; analyzeStatus.textContent = ""; fileChip.classList.add("hidden"); loadedPdf = null; renderPdfPicker();
  if (!file) return;
  const lower = file.name.toLowerCase();
  const isPdf = lower.endsWith(".pdf") || file.type === "application/pdf";
  const isTxt = lower.endsWith(".txt") || lower.endsWith(".md") || file.type.startsWith("text/");
  if (!isPdf && !isTxt) { analyzeStatus.textContent = t.fileErrType; return; }
  if ((isPdf && file.size > MAX_PDF_BYTES) || (isTxt && file.size > MAX_TXT_BYTES)) { analyzeStatus.textContent = t.fileErrSize; return; }
  try {
    let text = "";
    if (isPdf) {
      analyzeStatus.textContent = t.pdfReading;
      const lib = await loadPdfJs(); loadedPdf = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
      activePdfPage = "auto"; renderPdfPicker(); text = await readPdfPageText(loadedPdf, "auto");
    } else text = (await file.text()).trim();
    if (isPdf && text.length < 25) { customText.value = ""; updateCharCount(); analyzeStatus.textContent = t.pdfScanned; return; }
    const trimmed = text.length > MAX_CHARS; customText.value = trimmed ? text.slice(0, MAX_CHARS) : text;
    updateCharCount(); fileChip.textContent = `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB`;
    fileChip.classList.remove("hidden"); analyzeStatus.textContent = trimmed ? t.fileTrimmed : "";
  } catch (err) { analyzeStatus.textContent = err.message || t.fileErrType; }
}

// ---------------- EVENT WIRING ---------------- //
document.querySelectorAll("[data-nav]").forEach(b => b.onclick = () => switchView(b.dataset.nav));
document.getElementById("profile-btn").onclick = () => switchView("progress");
document.querySelectorAll("[data-gfilter]").forEach(b => b.onclick = () => { graphFilterType = b.dataset.gfilter; document.querySelectorAll("[data-gfilter]").forEach(x => x.classList.toggle("active", x === b)); });
document.getElementById("graph-search").oninput = (e) => { graphQuery = e.target.value.trim(); };
document.getElementById("graph-zoom-in").onclick = () => graphInstance?.zoomBy(1.2);
document.getElementById("graph-zoom-out").onclick = () => graphInstance?.zoomBy(0.82);
document.getElementById("graph-reset-btn").onclick = () => graphInstance?.resetView();
dropzone.onclick = () => fileInput.click();
fileInput.onchange = () => handleFile(fileInput.files?.[0]);
dropzone.ondragover = (e) => { e.preventDefault(); dropzone.classList.add("drag"); };
dropzone.ondragleave = () => dropzone.classList.remove("drag");
dropzone.ondrop = (e) => { e.preventDefault(); dropzone.classList.remove("drag"); handleFile(e.dataTransfer.files?.[0]); };
customText.oninput = updateCharCount;
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("gz_lang", lang); trackLangUse(lang); if (curId !== "custom") st = restoreDocState(curId); render(); });
document.getElementById("theme-btn").onclick = () => { theme = theme === "dark" ? "light" : "dark"; localStorage.setItem("gz_theme", theme); render(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") drawer.classList.add("hidden"); });
document.getElementById("paste-btn").onclick = () => drawer.classList.toggle("hidden");
document.getElementById("cancel-custom-btn").onclick = () => drawer.classList.add("hidden");
document.getElementById("sample-fill-btn").onclick = () => { customText.value = (UI[lang] || UI.en).sampleText; loadedPdf = null; renderPdfPicker(); fileChip.classList.add("hidden"); analyzeStatus.textContent = ""; updateCharCount(); };
analyzeBtn.onclick = () => runAnalyze(customText.value.trim(), null);

render();