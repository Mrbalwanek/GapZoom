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
  { id: "clean_sweep", icon: "★", en: ["Clean Sweep", "Finish a map with zero misses"], pl: ["Bez Pomyłki", "Ukończ mapę bez błędu"], es: ["Sin Fallos", "Completa un mapa perfecto"], de: ["Fehlerfrei", "Karte ohne Fehler gelöst"] },
  { id: "pdf_diver", icon: "▤", en: ["PDF Diver", "Analyze text from a PDF"], pl: ["Czytacz PDF", "Zanalizuj tekst z PDF"], es: ["Lector PDF", "Analiza un PDF"], de: ["PDF-Taucher", "PDF analysiert"] },
  { id: "polyglot", icon: "◎", en: ["Polyglot", "Use GapZoom in 2+ languages"], pl: ["Poliglota", "Użyj 2+ języków"], es: ["Políglota", "Usa 2+ idiomas"], de: ["Polyglott", "2+ Sprachen genutzt"] },
  { id: "deep_reader", icon: "▲", en: ["Deep Reader", "Complete 3 different maps"], pl: ["Głęboki Czytelnik", "Ukończ 3 różne mapy"], es: ["Lector Profundo", "Completa 3 mapas"], de: ["Tiefenleser", "3 Karten abgeschlossen"] }
];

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
    gapBtn: "Unfold skipped step", openTag: "OPEN",
    l1: "Level 1 · Hidden bridge",
    simplifyBtn: "Still confused? Explain like I'm 10",
    simplifyLoading: "Simplifying...", simplifyTag: "10-year-old version",
    check: "Quick intuition check:",
    wrong: "Not quite — reread Level 1 (or simplify it). Retry gives +10 XP recovery.",
    l2: "Level 2 · Full mechanism",
    radar: "Root blocker",
    waitTitle: "Click a burgundy gap bar",
    waitDesc: "Unfold a gap between sentences to see which missing prerequisite actually blocked you.",
    briefBtn: "Teach this prerequisite (30s) →", briefLoading: "Preparing brief...", briefTag: "30-second brief",
    analogy: "Analogy", rule: "Rule", example: "Example",
    trTag: "Transfer Check", trLock: "Unlocks once you pass Level 2.",
    trTitle: "New context, same rule",
    trOk: "✓ Nailed it — transfer verified!", trBad: "✕ Watch the rule:",
    errShort: "Paste at least 2 sentences (25+ characters).",
    errLong: "Please trim your text to max 5000 characters before mapping.",
    errLocal: "Live AI runs on Vercel. The 3 built-in examples work offline too.",
    gfAll: "All", gfTopics: "Topics", gfPrereqs: "Prerequisites", gfMastered: "Mastered",
    gSearch: "Search nodes...",
    lgDomain: "Domain", lgPrereq: "Shared Prerequisite", lgOpen: "Topic", lgDone: "Mastered",
    gEmptyTitle: "Click any node on the graph",
    gEmptyDesc: "Drag nodes, zoom with scroll, and see how different school subjects connect through the exact same hidden prerequisites. Every new AI map joins automatically.",
    gConnected: "Connected nodes", gOpenMap: "Open in Read & Zoom →",
    dStreak: "Day Streak", dAcc: "1st-Try Acc", dGain: "Clarity Gain", dDone: "Maps Mastered",
    dXpBreak: "XP Breakdown", dBadges: "Badges", dBlockers: "Recurring Blockers", dHistory: "Your AI Maps Library",
    dEmptyBlockers: "Open gaps to start tracking prerequisite patterns.",
    dEmptyHist: "Analyze a custom text or PDF to save it here.",
    dExport: "Export .json", dImport: "Import .json", dCopyEval: "Copy Test Summary", dReset: "Reset",
    dResetConfirm: "Reset all local XP, badges, progress, streak, and history?",
    toastTerm: "Term decoded", toastGap: "Gap unfolded", toastInt: "First-try intuition",
    toastRec: "Recovery unlock", toastSimple: "Simplified analogy", toastBrief: "Prerequisite brief",
    toastTr: "Transfer verified", toastCompare: "Comparison complete", toastLvl: "Level up!",
    toastBadge: "Badge unlocked:", toastCopied: "Test summary copied ✓"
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
    kickerSample: "Interaktywny przykład", kickerAI: "Mapa AI na żywo",
    viewOrig: "Oryginał", viewZoom: "GapZoom", resetMap: "Reset",
    remapBtn: "↻ Wygeneruj po polsku",
    beforeClarity: "Przed zoomem — na ile to rozumiesz?",
    afterClarity: "A teraz — na ile jest jasne?",
    claritySaved: "Zmiana:",
    followupTitle: "Nadal czegoś nie łapiesz? Zadaj krótkie pytanie:",
    followupPh: "np. Czemu ten ładunek sam się nie wyrównuje?",
    followupBtn: "Zapytaj", followupLoading: "Myślę...",
    gapBtn: "Rozwiń pominięty krok", openTag: "OTWÓRZ",
    l1: "Poziom 1 · Ukryty krok",
    simplifyBtn: "Nadal nie kumam? Wyjaśnij jak 10-latkowi",
    simplifyLoading: "Upraszczam...", simplifyTag: "Jak dla 10-latka",
    check: "Sprawdź intuicję:",
    wrong: "Pudło — przeczytaj krok wyżej (lub uprość). Poprawka daje +10 XP zamiast +35 XP.",
    l2: "Poziom 2 · Pełne zrozumienie",
    radar: "Prawdziwa blokada",
    waitTitle: "Kliknij bordowy pasek w tekście",
    waitDesc: "Gdy rozwiniesz lukę między zdaniami, tutaj pokażę Ci, której podstawy naprawdę brakuje.",
    briefBtn: "Wyjaśnij tę podstawę (30s) →", briefLoading: "Przygotowuję...", briefTag: "Skrót w 30 sekund",
    analogy: "Analogia", rule: "Zasada", example: "Przykład",
    trTag: "Transfer Check", trLock: "Odblokuje się po zaliczeniu Poziomu 2.",
    trTitle: "Nowa sytuacja, ta sama zasada",
    trOk: "✓ Trafione! Umiesz przenieść zasadę.", trBad: "✕ Uważaj na zasadę:",
    errShort: "Wklej przynajmniej 2 zdania (min. 25 znaków).",
    errLong: "Przytnij tekst do maksymalnie 5000 znaków.",
    errLocal: "Live AI działa po wdrożeniu na Vercel. 3 przykłady działają też lokalnie.",
    gfAll: "Wszystkie", gfTopics: "Tematy", gfPrereqs: "Podstawy", gfMastered: "Zaliczone",
    gSearch: "Szukaj węzłów...",
    lgDomain: "Dziedzina", lgPrereq: "Wspólna podstawa", lgOpen: "Temat", lgDone: "Zaliczone",
    gEmptyTitle: "Kliknij dowolny węzeł na grafie",
    gEmptyDesc: "Przeciągaj węzły, przybliżaj kółkiem myszy i zobacz, jak różne przedmioty łączą się przez te same ukryte podstawy. Każda Twoja nowa mapa AI dopina się tutaj sama.",
    gConnected: "Powiązane węzły", gOpenMap: "Otwórz w Czytniku →",
    dStreak: "Passa dni", dAcc: "1. próba", dGain: "Skok jasności", dDone: "Ukończone mapy",
    dXpBreak: "Rozbicie XP", dBadges: "Odznaki", dBlockers: "Powtarzające się braki", dHistory: "Twoje zapisane mapy AI",
    dEmptyBlockers: "Otwieraj luki w tekstach, aby śledzić wzorce braków.",
    dEmptyHist: "Zanalizuj własny tekst lub PDF, żeby zapisać go tutaj.",
    dExport: "Eksport .json", dImport: "Import .json", dCopyEval: "Kopiuj wynik testu", dReset: "Wyczyść",
    dResetConfirm: "Wyczyścić całe lokalne XP, odznaki, postęp, celność i historię?",
    toastTerm: "Pojęcie rozszyfrowane", toastGap: "Luka rozwinięta", toastInt: "Trafione za 1. razem",
    toastRec: "Odblokowane po poprawce", toastSimple: "Prostsze wyjaśnienie", toastBrief: "Skrót podstawy",
    toastTr: "Transfer zaliczony", toastCompare: "Porównanie gotowe", toastLvl: "Awans poziomu!",
    toastBadge: "Nowa odznaka:", toastCopied: "Wynik testu skopiowany ✓"
  },
  es: {
    sub: "Despliega los pasos omitidos",
    navRead: "Leer y Zoom", navGraph: "Grafo", navCompare: "Comparar", navProgress: "Progreso",
    recent: "RECIENTES",
    paste: "+ Pegar o subir archivo",
    drawerKicker: "Análisis IA en vivo",
    drawerTitle: "Pega texto o adjunta apuntes",
    dropLabel: "Pulsa o suelta un archivo (.txt, .md, .pdf)",
    dropSub: "Máx. 3 MB PDF / 300 KB texto · procesado en tu navegador",
    pdfReading: "Leyendo PDF...",
    pdfScanned: "Este PDF parece un escaneo sin texto seleccionable. Pega el texto.",
    pdfPickLabel: "PÁGINA PDF:", pdfAllBtn: "Inicio",
    fileErrType: "Solo se admiten .txt, .md y .pdf.",
    fileErrSize: "Archivo demasiado grande (3 MB PDF, 300 KB texto).",
    fileTrimmed: "Se extrajeron los primeros 5000 caracteres.",
    placeholder: "O pega un párrafo denso de un libro o IA...",
    fillSample: "Probar ejemplo cuántico",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Cerrar", scanBtn: "Mapear pasos →", scanning: "Analizando...",
    scanSteps: ["Separando frases", "Buscando saltos", "Diagrama y transferencia"],
    kickerSample: "Ejemplo interactivo", kickerAI: "Mapa IA en vivo",
    viewOrig: "Original", viewZoom: "GapZoom", resetMap: "Reiniciar",
    remapBtn: "↻ Regenerar en ES",
    beforeClarity: "Antes — ¿qué tan claro está?", afterClarity: "¿Y ahora?", claritySaved: "Mejora:",
    followupTitle: "¿Aún dudas? Pregunta:", followupPh: "ej. ¿Por qué no se equilibra solo?",
    followupBtn: "Preguntar", followupLoading: "Pensando...",
    gapBtn: "Abrir paso omitido", openTag: "ABRIR",
    l1: "Nivel 1 · Puente oculto",
    simplifyBtn: "¿Aún confuso? Como para 10 años", simplifyLoading: "Simplificando...", simplifyTag: "Para 10 años",
    check: "Comprobación rápida:", wrong: "Fallo — relee Nivel 1. Reintento +10 XP.",
    l2: "Nivel 2 · Mecanismo completo",
    radar: "Bloqueo principal", waitTitle: "Pulsa la barra burdeos", waitDesc: "Abre un hueco para ver qué base te faltaba.",
    briefBtn: "Explicar esta base (30s) →", briefLoading: "Cargando...", briefTag: "Resumen 30s",
    analogy: "Analogía", rule: "Regla", example: "Ejemplo",
    trTag: "Transfer Check", trLock: "Se desbloquea tras Nivel 2.",
    trTitle: "Otro contexto, misma regla", trOk: "✓ ¡Transferencia verificada!", trBad: "✕ Ojo con la regla:",
    errShort: "Pega al menos 2 frases (25+ caracteres).", errLong: "Máximo 5000 caracteres.",
    errLocal: "La IA en vivo funciona en Vercel.",
    gfAll: "Todo", gfTopics: "Temas", gfPrereqs: "Bases", gfMastered: "Dominado",
    gSearch: "Buscar nodos...", lgDomain: "Área", lgPrereq: "Base compartida", lgOpen: "Tema", lgDone: "Dominado",
    gEmptyTitle: "Pulsa cualquier nodo", gEmptyDesc: "Arrastra los nodos y observa cómo se conectan distintas materias mediante las mismas bases.",
    gConnected: "Nodos conectados", gOpenMap: "Abrir en Lector →",
    dStreak: "Racha", dAcc: "1er intento", dGain: "Claridad", dDone: "Completados",
    dXpBreak: "Desglose XP", dBadges: "Insignias", dBlockers: "Bloqueos frecuentes", dHistory: "Tus mapas IA",
    dEmptyBlockers: "Abre huecos para ver tus patrones.", dEmptyHist: "Analiza un texto o PDF para guardarlo.",
    dExport: "Exportar .json", dImport: "Importar .json", dCopyEval: "Copiar resumen", dReset: "Reiniciar",
    dResetConfirm: "¿Borrar todo el progreso local?",
    toastTerm: "Término aclarado", toastGap: "Hueco abierto", toastInt: "1er intento",
    toastRec: "Recuperado", toastSimple: "Analogía simple", toastBrief: "Resumen",
    toastTr: "Transferencia", toastCompare: "Comparación lista", toastLvl: "¡Subiste de nivel!",
    toastBadge: "Insignia:", toastCopied: "Resumen copiado ✓"
  },
  de: {
    sub: "Verborgene Schritte",
    navRead: "Lesen & Zoom", navGraph: "Wissensgraph", navCompare: "Vergleichen", navProgress: "Fortschritt",
    recent: "ZULETZT",
    paste: "+ Text oder Datei",
    drawerKicker: "Live KI-Analyse",
    drawerTitle: "Text einfügen oder Datei anhängen",
    dropLabel: "Datei wählen oder ablegen (.txt, .md, .pdf)",
    dropSub: "Max. 3 MB PDF / 300 KB Text · lokal im Browser",
    pdfReading: "Lese PDF...",
    pdfScanned: "Dieses PDF enthält keinen wählbaren Text (Scan/Bild).",
    pdfPickLabel: "PDF-SEITE:", pdfAllBtn: "Anfang",
    fileErrType: "Nur .txt, .md und .pdf.",
    fileErrSize: "Datei zu groß (3 MB PDF, 300 KB Text).",
    fileTrimmed: "Erste 5000 Zeichen extrahiert.",
    placeholder: "Oder einen Absatz einfügen...",
    fillSample: "Quanten-Beispiel",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Schließen", scanBtn: "Schritte finden →", scanning: "Analysiere...",
    scanSteps: ["Sätze trennen", "Lücken erkennen", "Diagramm & Transfer"],
    kickerSample: "Interaktives Beispiel", kickerAI: "Live KI-Karte",
    viewOrig: "Original", viewZoom: "GapZoom", resetMap: "Reset",
    remapBtn: "↻ Auf DE neu erstellen",
    beforeClarity: "Vorher — wie klar ist es?", afterClarity: "Und jetzt?", claritySaved: "Zuwachs:",
    followupTitle: "Noch unklar? Kurze Rückfrage:", followupPh: "z.B. Warum gleicht es sich nicht aus?",
    followupBtn: "Fragen", followupLoading: "Denke...",
    gapBtn: "Schritt öffnen", openTag: "ÖFFNEN",
    l1: "Stufe 1 · Fehlende Brücke",
    simplifyBtn: "Noch unklar? Wie für 10-Jährige", simplifyLoading: "Vereinfache...", simplifyTag: "Für 10-Jährige",
    check: "Kurzer Check:", wrong: "Falsch — lies Stufe 1. Zweiter Versuch +10 XP.",
    l2: "Stufe 2 · Voller Mechanismus",
    radar: "Kernblockade", waitTitle: "Klicke auf die Lücke", waitDesc: "Öffne eine Lücke, um die fehlende Grundlage zu sehen.",
    briefBtn: "Grundlage erklären (30s) →", briefLoading: "Lädt...", briefTag: "30s-Überblick",
    analogy: "Analogie", rule: "Regel", example: "Beispiel",
    trTag: "Transfer Check", trLock: "Freischaltung nach Stufe 2.",
    trTitle: "Neuer Kontext, gleiche Regel", trOk: "✓ Transfer bestätigt!", trBad: "✕ Beachte die Regel:",
    errShort: "Mindestens 2 Sätze (25+ Zeichen).", errLong: "Maximal 5000 Zeichen.",
    errLocal: "Live-KI läuft auf Vercel.",
    gfAll: "Alle", gfTopics: "Themen", gfPrereqs: "Grundlagen", gfMastered: "Gemeistert",
    gSearch: "Knoten suchen...", lgDomain: "Bereich", lgPrereq: "Geteilte Grundlage", lgOpen: "Thema", lgDone: "Gemeistert",
    gEmptyTitle: "Knoten anklicken", gEmptyDesc: "Ziehe Knoten herum und entdecke, wie verschiedene Fächer dieselben Grundlagen teilen.",
    gConnected: "Verbundene Knoten", gOpenMap: "Im Leser öffnen →",
    dStreak: "Serie", dAcc: "1. Versuch", dGain: "Klarheit", dDone: "Gemeistert",
    dXpBreak: "XP-Aufschlüsselung", dBadges: "Abzeichen", dBlockers: "Häufige Lücken", dHistory: "KI-Karten",
    dEmptyBlockers: "Öffne Lücken für Muster.", dEmptyHist: "Analysiere Text oder PDF zum Speichern.",
    dExport: "Export .json", dImport: "Import .json", dCopyEval: "Testbericht kopieren", dReset: "Reset",
    dResetConfirm: "Alle lokalen Daten löschen?",
    toastTerm: "Begriff geklärt", toastGap: "Lücke geöffnet", toastInt: "1. Versuch richtig",
    toastRec: "Wiederholt gelöst", toastSimple: "Einfache Analogie", toastBrief: "Kurzüberblick",
    toastTr: "Transfer bestätigt", toastCompare: "Vergleich fertig", toastLvl: "Level up!",
    toastBadge: "Abzeichen:", toastCopied: "Kopiert ✓"
  }
};

const COMPARE_I18N = {
  en: {
    kicker: "Source vs. Notes / AI",
    title: "Spot What Your Notes Missed",
    loadSample: "Load Sample Comparison",
    srcTitle: "Source Material (Textbook / PDF)",
    srcPh: "Paste the original textbook or lecture passage...",
    notesTitle: "Your Notes or AI Summary",
    notesPh: "Paste your study notes or a ChatGPT summary...",
    attach: "📎 Load .txt / .pdf",
    runBtn: "Compare & Find Blind Spots →",
    running: "Comparing...",
    scoreLbl: "Coverage Score",
    blindTitle: "Blind Spots (Missing)",
    confTitle: "Oversimplified / Conflicts",
    solidTitle: "Solidly Covered",
    none: "None detected here.",
    toZoomBtn: "Zoom Into Source in Read & Zoom →",
    errShort: "Paste both Source text (25+ chars) and Notes (15+ chars).",
    sampleSrc: "Neurons burn ATP energy to actively pump positively charged sodium ions (+1) outside the cell membrane. Because many positive charges accumulate outside while negative proteins remain inside, an electrical voltage builds across the membrane. When sodium channels suddenly open, positive ions rush back in, creating the rapid electrical spike known as an action potential.",
    sampleNotes: "Brain cells use ATP to move salt around and make electricity for signals."
  },
  pl: {
    kicker: "Źródło vs. Notatki / AI",
    title: "Sprawdź, czego zabrakło w Twoich notatkach",
    loadSample: "Załaduj gotowy przykład",
    srcTitle: "Tekst źródłowy (Podręcznik / PDF)",
    srcPh: "Wklej oryginalny fragment podręcznika lub wykładu...",
    notesTitle: "Twoje notatki lub skrót z AI",
    notesPh: "Wklej swoje notatki albo odpowiedź z ChatGPT...",
    attach: "📎 Wgraj .txt / .pdf",
    runBtn: "Porównaj i znajdź braki →",
    running: "Porównuję...",
    scoreLbl: "Pokrycie materiału",
    blindTitle: "Braki w notatkach",
    confTitle: "Uproszczenia / Błędy",
    solidTitle: "Dobrze opanowane",
    none: "Brak wykrytych problemów.",
    toZoomBtn: "Rozwiń luki źródła w Czytniku →",
    errShort: "Wklej zarówno źródło (25+ znaków), jak i notatki (15+ znaków).",
    sampleSrc: "Komórki nerwowe zużywają energię ATP, aby aktywnie wypompowywać dodatnie jony sodu (+1) na zewnątrz błony komórkowej. Ponieważ po zewnętrznej stronie gromadzi się nadmiar ładunków dodatnich, a wewnątrz pozostają ujemne białka, na błonie powstaje napięcie elektryczne. Po otwarciu kanałów sodowych jony gwałtownie wracają do środka, tworząc impuls zwany potencjałem czynnościowym.",
    sampleNotes: "Komórki w mózgu zużywają ATP do ruszania solą i robią z tego prąd do przesyłania sygnałów."
  },
  es: {
    kicker: "Fuente vs. Apuntes / IA",
    title: "Descubre qué faltó en tus apuntes",
    loadSample: "Cargar ejemplo",
    srcTitle: "Texto fuente (Libro / PDF)",
    srcPh: "Pega el texto original...",
    notesTitle: "Tus apuntes o resumen IA",
    notesPh: "Pega tus apuntes o resumen...",
    attach: "📎 Subir .txt / .pdf",
    runBtn: "Comparar y buscar huecos →",
    running: "Comparando...",
    scoreLbl: "Cobertura",
    blindTitle: "Puntos ciegos",
    confTitle: "Conflictos / Simplificaciones",
    solidTitle: "Bien cubierto",
    none: "Ninguno detectado.",
    toZoomBtn: "Abrir fuente en Lector →",
    errShort: "Pega tanto la fuente (25+) como tus apuntes (15+).",
    sampleSrc: "Neurons burn ATP energy to actively pump positively charged sodium ions (+1) outside the cell membrane. Because positive charges accumulate outside while negative proteins remain inside, an electrical voltage builds up. When channels open, ions rush back in creating an action potential.",
    sampleNotes: "Brain cells use ATP to move salt around and make electricity."
  },
  de: {
    kicker: "Quelle vs. Notizen / KI",
    title: "Finde Lücken in deinen Notizen",
    loadSample: "Beispiel laden",
    srcTitle: "Quelltext (Lehrbuch / PDF)",
    srcPh: "Originaltext einfügen...",
    notesTitle: "Deine Notizen oder KI-Text",
    notesPh: "Notizen oder KI-Zusammenfassung einfügen...",
    attach: "📎 .txt / .pdf laden",
    runBtn: "Vergleichen & Lücken finden →",
    running: "Vergleiche...",
    scoreLbl: "Abdeckung",
    blindTitle: "Blinde Flecken (Fehlt)",
    confTitle: "Konflikte / Zu simpel",
    solidTitle: "Gut abgedeckt",
    none: "Keine gefunden.",
    toZoomBtn: "Quelle im Leser öffnen →",
    errShort: "Bitte sowohl Quelltext (25+) als auch Notizen (15+) einfügen.",
    sampleSrc: "Neurons burn ATP energy to actively pump positively charged sodium ions (+1) outside the cell membrane. Because positive charges accumulate outside while negative proteins remain inside, an electrical voltage builds up. When channels open, ions rush back in creating an action potential.",
    sampleNotes: "Brain cells use ATP to move salt around and make electricity."
  }
};

const COMPARE_SAMPLE_RESULT = {
  en: {
    coverage_score: 38,
    summary: "Your notes capture the starting energy (ATP) and final effect (electricity), but skip the entire mechanism of charge separation and ion channels.",
    solid: [{ concept: "ATP Energy Input", note: "Correctly links ATP to powering cellular ion transport." }],
    blind_spots: [
      { concept: "Positive (+1) Ion Charge", why_it_matters: "Without knowing sodium ions carry (+), moving 'salt' doesn't explain why electricity forms." },
      { concept: "Membrane Voltage Gradient", why_it_matters: "Separated (+) outside and (−) inside is what actually creates potential difference." },
      { concept: "Channel Opening / Rush Back", why_it_matters: "Explains how the stored voltage turns into an actual moving nerve impulse." }
    ],
    conflicts: [{ claim: "'Move salt around'", correction: "It specifically pumps charged Na+ ions across a barrier, not neutral table salt crystals." }]
  },
  pl: {
    coverage_score: 38,
    summary: "Notatki dobrze łapią energię początkową (ATP) i efekt końcowy (prąd), ale pomijają cały mechanizm rozdzielenia ładunków i kanałów jonowych.",
    solid: [{ concept: "Energia z ATP", note: "Poprawnie wskazuje, że ATP napędza proces w komórce." }],
    blind_spots: [
      { concept: "Dodatni ładunek (+1) jonów", why_it_matters: "Bez informacji o ładunku (+) samo „ruszanie solą” nie wyjaśnia, skąd bierze się prąd." },
      { concept: "Różnica potencjałów na błonie", why_it_matters: "To właśnie rozdzielenie (+) na zewnątrz i (−) w środku buduje napięcie." },
      { concept: "Otwarcie kanałów i powrót jonów", why_it_matters: "Dopiero gwałtowny powrót jonów tworzy sam impuls nerwowy." }
    ],
    conflicts: [{ claim: "„Do ruszania solą”", correction: "Komórka nie przesuwa kryształków soli, tylko pompuje naładowane jony Na+ przez błonę." }]
  },
  es: {
    coverage_score: 38,
    summary: "Tus apuntes captan la energía inicial (ATP) y el efecto final, pero omiten la separación de cargas y los canales.",
    solid: [{ concept: "Energía ATP", note: "Conecta correctamente el ATP con el proceso celular." }],
    blind_spots: [
      { concept: "Carga positiva (+1)", why_it_matters: "Sin saber que llevan carga (+), mover 'sal' no explica la electricidad." },
      { concept: "Gradiente de voltaje", why_it_matters: "Separar (+) fuera y (−) dentro es lo que crea el voltaje." }
    ],
    conflicts: [{ claim: "'Mover sal'", correction: "Bombea iones cargados Na+ a través de la membrana, no sal común." }]
  },
  de: {
    coverage_score: 38,
    summary: "Deine Notizen erfassen ATP und Strom, überspringen aber Ladungstrennung und Ionenkanäle.",
    solid: [{ concept: "ATP-Energie", note: "Verknüpft ATP korrekt mit dem Transport." }],
    blind_spots: [
      { concept: "Positive Ladung (+1)", why_it_matters: "Ohne (+)-Ladung erklärt 'Salz bewegen' keine Elektrizität." },
      { concept: "Spannungsgradient", why_it_matters: "Getrennte (+) und (−) erzeugen erst die Spannung." }
    ],
    conflicts: [{ claim: "'Salz bewegen'", correction: "Es werden geladene Na+-Ionen gepumpt, kein neutrales Kochsalz." }]
  }
};

const PRESETS = {
  en: [
    { id: "bio", tab: "Biology · Brain Power", data: { title: "How salt creates electricity in your brain", sentences: ["Neurons burn ATP energy to pump sodium ions outside.", "This creates an electrical voltage that powers every signal in your brain."], jargon: { "ATP": "A tiny cellular battery that spends energy to open a molecular pump.", "sodium ions": "Sodium atoms (like table salt) carrying a +1 electric charge." }, gaps: [{ after_sentence: 0, gap_label: "Why pumping sodium ions builds voltage", level1_bridge: "Every sodium ion carries a (+) charge. Pushing many outside leaves (+) outside and (−) inside.", simple_text: "Imagine your room has 10 (+) magnets and you toss 8 into the hallway. Now the hallway is positive and your room feels negative—that urge to rush back is electricity.", check_question: "When a thin wall separates (+) and (−) charges, what forms between them?", options: [{ text: "Electrical voltage (like a battery)", correct: true }, { text: "Friction heat between atoms", correct: false }, { text: "Neutral chemical equilibrium", correct: false }], level2_deep: "When a channel opens, (+) ions rush back in—that sudden burst of charge is a nerve impulse!", root_cause: "Physics · Charge (+ / −) & Voltage", root_tip: "Biology wasn't the blocker—the textbook skipped linking separated charges to voltage." }], prereq_lesson: { analogy: "50 positive magnets behind a door build tension to rush back.", core_rule: "Separated (+) and (−) = voltage.", mini_example: "An AA battery works the same way." }, transfer_check: { question: "In a storm cloud, (+) gathers at the top and (−) below. What happens at extreme separation?", options: [{ text: "Voltage builds until lightning strikes", correct: true }, { text: "Charges vanish silently", correct: false }, { text: "Ice crystals freeze solid", correct: false }], explanation: "Lightning is the exact same sudden rush of separated charges." } } },
    { id: "eco", tab: "Economics · Inflation", data: { title: "How bank rates cool grocery prices", sentences: ["Today the central bank raised interest rates by 1%.", "Within months, everyday store prices stop rising as fast."], jargon: { "interest rates": "The price of borrowing money—higher rates raise loan bills and reward saving." }, gaps: [{ after_sentence: 0, gap_label: "How a bank rate slows store prices", level1_bridge: "Higher rates = costlier loans for families and businesses, leaving less cash to spend.", simple_text: "Think of a school bake sale where only 5 kids have allowance left instead of 20. If you want to sell cookies, you can't keep doubling prices.", check_question: "When shoppers spend less, yet stores must sell stock, what happens to price hikes?", options: [{ text: "Hikes slow down or discounts appear", correct: true }, { text: "Stores hike prices even faster", correct: false }, { text: "Wages automatically double overnight", correct: false }], level2_deep: "Cooler demand stops companies from easily pushing prices higher.", root_cause: "Economics · Demand & Cost of Money", root_tip: "Headlines skip the entire middle chain of loan costs and spending." }], prereq_lesson: { analogy: "Double the auction entry fee and half the bidders leave.", core_rule: "Less money chasing the same goods eases prices.", mini_example: "Higher mortgages mean fewer restaurant visits." }, transfer_check: { question: "If mortgage rates fell from 7% to 2%, what happens to home prices?", options: [{ text: "More buyers borrow → prices rise", correct: true }, { text: "Prices fall because loans are cheap", correct: false }, { text: "Home supply doubles immediately", correct: false }], explanation: "Cheaper loans inject more money into the same housing supply." } } },
    { id: "ai", tab: "AI · Letter Counting", data: { title: "Why AI miscounts 'r' in 'strawberry'", sentences: ["Language models read text as tokens instead of single letters.", "That is why AI writes essays yet miscounts the 'r's in 'strawberry'."], jargon: { "tokens": "Chunks of letters glued together (['str', 'aw', 'berry']) stored as numeric IDs." }, gaps: [{ after_sentence: 0, gap_label: "Why glued chunks blind letter counting", level1_bridge: "A tokenizer turns 'strawberry' into 3 numbers: [496, 675, 19772]. AI never sees 10 separate letters!", simple_text: "Imagine swapping every word for a locker number. Seeing '#19772' tells you it means berry—but staring at numbers hides the 'r's!", check_question: "Seeing only ID #19772, can you directly count the 'r's inside it?", options: [{ text: "No — you have to guess from memory", correct: true }, { text: "Yes — IDs store every letter count", correct: false }, { text: "Yes — numbers convert to ASCII", correct: false }], level2_deep: "Unless AI spells it out letter-by-letter first, it is guessing statistically.", root_cause: "CS · Tokenization Abstraction", root_tip: "It's not 'dumb AI'—the input format hides individual characters." }], prereq_lesson: { analogy: "Barcodes on a menu: #42 means Burger, but hides the spelling.", core_rule: "Compression speeds up work but hides details.", mini_example: "'playing' = ['play', 'ing'] (2 tokens)." }, transfer_check: { question: "An MP3 drops ultrasonic frequencies. What happens when a bat-science app reads that MP3?", options: [{ text: "It fails — details were dropped upfront", correct: true }, { text: "It recovers them cleanly", correct: false }, { text: "It boosts volume to recreate them", correct: false }], explanation: "Once encoding strips raw details, downstream tools cannot see them." } } }
  ],
  pl: [
    { id: "bio", tab: "Biologia · Prąd w mózgu", data: { title: "Jak sól tworzy prąd w mózgu", sentences: ["Komórki nerwowe zużywają energię ATP, aby wypompowywać jony sodu na zewnątrz.", "W ten sposób powstaje napięcie elektryczne, które napędza każdy impuls w Twoim mózgu."], jargon: { "ATP": "Mała bateryjka w komórce — oddaje energię, żeby otworzyć pompkę w błonie.", "jony sodu": "Atomy sodu (jak w soli), ale z ładunkiem elektrycznym +1." }, gaps: [{ after_sentence: 0, gap_label: "Dlaczego wyrzucanie sodu tworzy napięcie", level1_bridge: "Każdy jon sodu niesie plus (+). Gdy komórka wypchnie ich dużo na zewnątrz, za ścianką zbiera się (+), a w środku zostaje minus (−).", simple_text: "Wyobraź sobie, że wyrzucasz 8 z 10 magnesów (+) na korytarz. Na korytarzu jest teraz na plus, a w pokoju na minus — wszystko rwie się, żeby wrócić! To parcie to prąd.", check_question: "Gdy cienka błona rozdziela plusy (+) od minusów (−), co powstaje między nimi?", options: [{ text: "Napięcie elektryczne (jak w baterii)", correct: true }, { text: "Ciepło z tarcia atomów", correct: false }, { text: "Obojętna równowaga chemiczna", correct: false }], level2_deep: "Gdy otworzy się kanał, te plusy z zewnątrz wracają z hukiem do środka — to jest impuls nerwowy!", root_cause: "Fizyka · Ładunek (+ / −) i napięcie", root_tip: "Nie blokowała Cię biologia — podręcznik pominął, że rozdzielenie plusów i minusów tworzy napięcie." }], prereq_lesson: { analogy: "50 dodatnich magnesów za drzwiami tworzy napięcie, żeby wrócić.", core_rule: "Rozdzielone (+) i (−) = napięcie.", mini_example: "Zwykła bateria AA działa tak samo." }, transfer_check: { question: "W chmurze burzowej (+) zbiera się u góry, (−) na dole. Co się dzieje przy ogromnej różnicy?", options: [{ text: "Rośnie napięcie i uderza piorun", correct: true }, { text: "Ładunki znikają bez prądu", correct: false }, { text: "Kryształki lodu topnieją", correct: false }], explanation: "Piorun to ten sam gwałtowny powrót rozdzielonych ładunków." } } },
    { id: "eco", tab: "Ekonomia · Inflacja", data: { title: "Co procent w banku ma do ceny chleba", sentences: ["Bank centralny podniósł dziś stopy procentowe o jeden punkt procentowy.", "Dzięki temu za kilka miesięcy ceny w sklepach przestaną tak szybko rosnąć."], jargon: { "stopy procentowe": "Cena pożyczania pieniędzy — gdy rosną, drożeją raty kredytów i zyskują lokaty." }, gaps: [{ after_sentence: 0, gap_label: "Co procent w banku ma do ceny chleba", level1_bridge: "Droższe kredyty = wyższe raty dla rodzin i firm. Zostaje mniej wolnej gotówki na zakupy.", simple_text: "Jak na szkolnym kiermaszu: gdy kieszonkowe ma tylko 5 uczniów zamiast 20, nie możesz ciągle podnosić cen ciastek.", check_question: "Gdy klientów ubywa, a sklepy muszą sprzedać towar, co robią z podwyżkami cen?", options: [{ text: "Hamują podwyżki albo robią rabaty", correct: true }, { text: "Podnoszą ceny jeszcze szybciej", correct: false }, { text: "Pensje rosną automatycznie", correct: false }], level2_deep: "Spadek popytu chłodzi rynek i zatrzymuje rozpędzone podwyżki.", root_cause: "Ekonomia · Popyt i koszt pieniądza", root_tip: "Wiadomości skaczą z początku na koniec, wycinając mechanizm rat i zakupów." }], prereq_lesson: { analogy: "Gdy bilet na aukcję drożeje 2×, połowa kupców odpada.", core_rule: "Mniej pieniędzy na te same towary = wolniejsze ceny.", mini_example: "Rata rośnie o 600 zł → mniej wyjść do restauracji." }, transfer_check: { question: "Gdyby raty kredytów spadły z 7% na 2%, co stałoby się z cenami mieszkań?", options: [{ text: "Więcej kupujących → ceny rosną", correct: true }, { text: "Ceny spadają, bo kredyt tańszy", correct: false }, { text: "Liczba mieszkań się podwaja", correct: false }], explanation: "Tańszy kredyt wrzuca więcej pieniędzy w ten sam rynek mieszkań." } } },
    { id: "ai", tab: "AI · Czemu myli litery", data: { title: "Czemu AI źle liczy litery w 'strawberry'", sentences: ["Modele językowe czytają tekst jako tokeny, a nie pojedyncze litery.", "Dlatego AI potrafi pisać eseje, a myli się w liczbie liter 'r' w słowie 'strawberry'."], jargon: { "tokeny": "Sklejone kawałki wyrazów (np. ['str', 'aw', 'berry']) zapisane jako numery ID." }, gaps: [{ after_sentence: 0, gap_label: "Czemu sklejone kawałki oślepiają model", level1_bridge: "Tokenizer zamienia 'strawberry' na 3 liczby: [496, 675, 19772]. AI nie widzi 10 osobnych liter!", simple_text: "Jak numery szafek zamiast słów: widząc '#19772' wiesz co oznacza, ale nie policzysz z niego liter 'r'!", check_question: "Widząc sam kod #19772, czy możesz wprost policzyć w nim litery 'r'?", options: [{ text: "Nie — trzeba zgadywać z pamięci", correct: true }, { text: "Tak — ID liczy każdą literę", correct: false }, { text: "Tak — zmienia się w ASCII", correct: false }], level2_deep: "Dopóki AI nie przeliteruje słowa znak po znaku, zgaduje statystycznie.", root_cause: "Informatyka · Tokenizacja danych", root_tip: "Format danych na wejściu chowa przed modelem pojedyncze litery." }], prereq_lesson: { analogy: "Kody kreskowe zamiast nazw w menu — z kodu nie policzysz liter.", core_rule: "Kompresja przyspiesza, ale ukrywa szczegóły.", mini_example: "'playing' = ['play', 'ing'] (2 tokeny)." }, transfer_check: { question: "MP3 usuwa ultradźwięki. Co się stanie, gdy aplikacja dla nietoperzy sprawdzi taki MP3?", options: [{ text: "Nie zadziała — szczegóły zniknęły", correct: true }, { text: "Odzyska je bez problemu", correct: false }, { text: "Podgłośni plik i je odtworzy", correct: false }], explanation: "Gdy kodowanie usunie detal na początku, program już go nie zobaczy." } } }
  ],
  es: [
    { id: "bio", tab: "Biología · Energía cerebral", data: { title: "Cómo la sal crea electricidad cerebral", sentences: ["Las neuronas usan energía ATP para bombear iones de sodio hacia fuera.", "Esto genera un voltaje eléctrico que impulsa cada señal de tu cerebro."], jargon: { "ATP": "Mini batería celular para abrir bombas moleculares.", "iones de sodio": "Átomos de sodio con carga (+1)." }, gaps: [{ after_sentence: 0, gap_label: "Por qué bombear sodio crea voltaje", level1_bridge: "Expulsar iones (+) deja el exterior positivo (+) y el interior negativo (−).", simple_text: "Sacar 8 imanes (+) al pasillo genera fuerza para volver: eso es voltaje.", check_question: "Cuando una barrera separa (+) y (−), ¿qué surge?", options: [{ text: "Voltaje eléctrico", correct: true }, { text: "Calor por fricción", correct: false }, { text: "Equilibrio neutro", correct: false }], level2_deep: "Al abrirse un canal, las cargas (+) entran de golpe: el impulso nervioso.", root_cause: "Física · Carga (+ / −) y voltaje", root_tip: "Faltaba conectar cargas separadas con voltaje." }], prereq_lesson: { analogy: "Imanes tras una puerta generan presión.", core_rule: "Cargas separadas = voltaje.", mini_example: "Una pila AA funciona igual." }, transfer_check: { question: "En una tormenta se separan (+) arriba y (−) abajo. ¿Qué ocurre?", options: [{ text: "Voltaje hasta caer un rayo", correct: true }, { text: "Se anulan en silencio", correct: false }, { text: "Se congela el aire", correct: false }], explanation: "El rayo es el retorno de cargas separadas." } } },
    { id: "eco", tab: "Economía · Inflación", data: { title: "Cómo las tasas frenan los precios", sentences: ["El banco central subió hoy los tipos de interés un 1%.", "En unos meses, los precios en tiendas dejan de subir tan rápido."], jargon: { "tipos de interés": "Precio de pedir prestado dinero." }, gaps: [{ after_sentence: 0, gap_label: "Cómo una tasa afecta precios", level1_bridge: "Crédito más caro deja menos dinero para gastar.", simple_text: "Si menos alumnos tienen dinero, no puedes subir el precio de galletas.", check_question: "Cuando baja la demanda, ¿qué pasa con las subidas?", options: [{ text: "Se frenan o hay descuentos", correct: true }, { text: "Suben más rápido", correct: false }, { text: "Salarios se duplican", correct: false }], level2_deep: "Menor demanda enfría la inflación.", root_cause: "Economía · Demanda y dinero", root_tip: "Las noticias omiten la cadena intermedia." }], prereq_lesson: { analogy: "Entrada cara a subasta = menos pujas.", core_rule: "Menos dinero frena precios.", mini_example: "Hipotecas caras reducen ocio." }, transfer_check: { question: "Si hipotecas bajan de 7% a 2%, ¿qué pasa con viviendas?", options: [{ text: "Más demanda → suben precios", correct: true }, { text: "Bajan los precios", correct: false }, { text: "Se duplican casas", correct: false }], explanation: "Más crédito barato presiona la misma oferta." } } },
    { id: "ai", tab: "IA · Contar letras", data: { title: "Por qué la IA falla contando 'r'", sentences: ["Los modelos leen texto como tokens en vez de letras sueltas.", "Por eso la IA cuenta mal las 'r' en 'strawberry'."], jargon: { "tokens": "Bloques de letras guardados como IDs." }, gaps: [{ after_sentence: 0, gap_label: "Por qué los bloques ocultan letras", level1_bridge: "El tokenizador convierte 'strawberry' en 3 IDs numéricos.", simple_text: "Como ver un número de casillero en vez de la palabra.", check_question: "Con solo el ID #19772, ¿puedes contar 'r'?", options: [{ text: "No — adivina de memoria", correct: true }, { text: "Sí — el ID cuenta letras", correct: false }, { text: "Sí — es ASCII", correct: false }], level2_deep: "Sin deletrear, estima por estadística.", root_cause: "Computación · Tokenización", root_tip: "El formato oculta caracteres." }], prereq_lesson: { analogy: "Códigos de barras en un menú.", core_rule: "Comprimir oculta detalles.", mini_example: "'playing' = 2 tokens." }, transfer_check: { question: "Un MP3 quita ultrasonidos. ¿Qué pasa al analizar murciélagos?", options: [{ text: "Falla — datos borrados", correct: true }, { text: "Los recupera", correct: false }, { text: "Sube el volumen", correct: false }], explanation: "El detalle descartado no vuelve." } } }
  ],
  de: [
    { id: "bio", tab: "Biologie · Gehirnstrom", data: { title: "Wie Salz Strom im Gehirn erzeugt", sentences: ["Neuronen nutzen ATP-Energie, um Natriumionen nach außen zu pumpen.", "Dadurch entsteht elektrische Spannung im Gehirn."], jargon: { "ATP": "Kleine Zellbatterie für Pumpen.", "Natriumionen": "Natriumatome mit Ladung (+1)." }, gaps: [{ after_sentence: 0, gap_label: "Warum Pumpen Spannung baut", level1_bridge: "Ionen (+) außen lassen innen (−) zurück.", simple_text: "8 von 10 Magneten (+) in den Flur werfen erzeugt Spannung zurück.", check_question: "Trennt eine Wand (+) und (−), entsteht?", options: [{ text: "Elektrische Spannung", correct: true }, { text: "Reibungswärme", correct: false }, { text: "Gleichgewicht", correct: false }], level2_deep: "Der Rückstrom durch den Kanal ist der Nervenimpuls.", root_cause: "Physik · Ladung (+ / −) & Spannung", root_tip: "Ladungstrennung fehlte als Brücke." }], prereq_lesson: { analogy: "Magnete hinter einer Tür.", core_rule: "Getrennte Ladungen = Spannung.", mini_example: "Eine AA-Batterie." }, transfer_check: { question: "In Wolken ist (+) oben und (−) unten. Folge?", options: [{ text: "Spannung → Blitz", correct: true }, { text: "Stille Auflösung", correct: false }, { text: "Eis friert sofort", correct: false }], explanation: "Ein Blitz gleicht Ladungstrennung aus." } } },
    { id: "eco", tab: "Wirtschaft · Inflation", data: { title: "Wie Zinsen Preise bremsen", sentences: ["Die Zentralbank erhöhte die Leitzinsen um 1 %.", "Bald steigen Alltagspreise langsamer."], jargon: { "Leitzinsen": "Preis fürs Geldleihen." }, gaps: [{ after_sentence: 0, gap_label: "Wie Zinsen Preise bremsen", level1_bridge: "Teure Kredite lassen weniger Geld für Konsum.", simple_text: "Weniger Taschengeld = keine höheren Kuchenpreise.", check_question: "Bei sinkender Nachfrage passiert?", options: [{ text: "Preise bremsen oder Rabatte", correct: true }, { text: "Preise steigen schneller", correct: false }, { text: "Löhne verdoppeln sich", correct: false }], level2_deep: "Weniger Nachfrage kühlt die Inflation.", root_cause: "Wirtschaft · Nachfrage & Geldpreis", root_tip: "Die Mittelkette wird oft ausgelassen." }], prereq_lesson: { analogy: "Hoher Auktionseintritt.", core_rule: "Weniger Geld bremst Preise.", mini_example: "Höhere Raten = weniger Konsum." }, transfer_check: { question: "Fallen Bauzinsen von 7 % auf 2 %?", options: [{ text: "Mehr Käufer → Preise steigen", correct: true }, { text: "Preise fallen sofort", correct: false }, { text: "Angebot verdoppelt sich", correct: false }], explanation: "Billige Kredite steigern Nachfrage." } } },
    { id: "ai", tab: "KI · Buchstaben", data: { title: "Warum KI 'r' verzählt", sentences: ["Sprachmodelle lesen Tokens statt einzelne Buchstaben.", "Darum verzählt KI die 'r' in 'strawberry'."], jargon: { "Tokens": "Wortblöcke als Zahlen-IDs." }, gaps: [{ after_sentence: 0, gap_label: "Warum Blöcke stören", level1_bridge: "'strawberry' wird zu 3 IDs statt 10 Buchstaben.", simple_text: "Wie Schließfachnummern statt Wörtern.", check_question: "Kannst du aus #19772 'r' direkt zählen?", options: [{ text: "Nein — Raten aus Mustern", correct: true }, { text: "Ja — ID zählt Buchstaben", correct: false }, { text: "Ja — ASCII", correct: false }], level2_deep: "Ohne Buchstabieren schätzt KI nur.", root_cause: "Informatik · Tokenisierung", root_tip: "Einzelzeichen sind versteckt." }], prereq_lesson: { analogy: "Barcodes auf Speisekarte.", core_rule: "Kompression versteckt Details.", mini_example: "'playing' = 2 Tokens." }, transfer_check: { question: "MP3 löscht Ultraschall. Was macht eine Fledermaus-App?", options: [{ text: "Scheitert — Details weg", correct: true }, { text: "Stellt alles her", correct: false }, { text: "Lauter machen hilft", correct: false }], explanation: "Verworfene Details sind nicht mehr lesbar." } } }
  ]
};

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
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

// ---------------- PROFILE & STATE ---------------- //
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function defaultProfile() {
  return { xp: 0, streak: 0, lastDay: "", firstTryRight: 0, firstTryTotal: 0, earnedKeys: [], completedDocs: [], badges: [], langsUsed: [], pdfUsed: false, clarityDeltas: [], docStates: {}, blockers: {}, history: [] };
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
function markCompleted(key, perfectRun) {
  if (!profile.completedDocs.includes(key)) { profile.completedDocs.push(key); saveProfile(); }
  if (perfectRun) unlockBadge("clean_sweep");
  if (profile.completedDocs.length >= 3) unlockBadge("deep_reader");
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
  saveProfile();
  if (curId === "custom" && currentCustomId === id) {
    curId = "bio"; currentCustomId = ""; currentSourceText = ""; st = restoreDocState("bio");
  }
  render();
}

// ---------------- KNOWLEDGE GRAPH BUILDER ---------------- //
let graphInstance = null;
let graphFilterType = "all";
let graphQuery = "";

function buildGraphData() {
  const nodes = [];
  const edges = [];
  const addedNodes = new Set();
  const addNode = (n) => { if (!addedNodes.has(n.id)) { addedNodes.add(n.id); nodes.push(n); } };
  const addEdge = (source, target, label = "") => { edges.push({ source, target, label }); };

  const dLabel = {
    bio: lang === "pl" ? "Biologia" : lang === "es" ? "Biología" : lang === "de" ? "Biologie" : "Biology",
    phy: lang === "pl" ? "Fizyka" : lang === "es" ? "Física" : lang === "de" ? "Physik" : "Physics",
    eco: lang === "pl" ? "Ekonomia" : lang === "es" ? "Economía" : lang === "de" ? "Wirtschaft" : "Economics",
    cs: "AI & CS",
    custom: lang === "pl" ? "Twoje Teksty" : lang === "es" ? "Tus Textos" : lang === "de" ? "Deine Texte" : "Your Texts"
  };

  addNode({ id: "dom:bio", kind: "domain", label: dLabel.bio, desc: "Living systems & cellular mechanisms." });
  addNode({ id: "dom:phy", kind: "domain", label: dLabel.phy, desc: "Forces, charge, energy, and weather." });
  addNode({ id: "dom:eco", kind: "domain", label: dLabel.eco, desc: "Markets, rates, prices, and incentives." });
  addNode({ id: "dom:cs", kind: "domain", label: dLabel.cs, desc: "Representations, compression, and models." });

  addNode({ id: "pre:charge", kind: "prereq", label: lang === "pl" ? "Ładunek (+/−) i napięcie" : "Charge (+/−) & Voltage", desc: "Separating opposing charges across a barrier creates stored voltage.", domain: dLabel.phy });
  addNode({ id: "pre:demand", kind: "prereq", label: lang === "pl" ? "Popyt i koszt pieniądza" : "Supply, Demand & Money", desc: "When less money chases the same supply, price pressure eases.", domain: dLabel.eco });
  addNode({ id: "pre:abs", kind: "prereq", label: lang === "pl" ? "Abstrakcja i kompresja" : "Abstraction & Lossy Coding", desc: "Representations speed up processing while hiding raw details.", domain: dLabel.cs });

  addEdge("dom:phy", "pre:charge");
  addEdge("dom:eco", "pre:demand");
  addEdge("dom:cs", "pre:abs");

  const list = PRESETS[lang] || PRESETS.en;
  const bioPreset = list.find(x => x.id === "bio");
  const ecoPreset = list.find(x => x.id === "eco");
  const aiPreset = list.find(x => x.id === "ai");

  addNode({ id: "top:bio", kind: "topic", docId: "bio", label: bioPreset.data.title, desc: bioPreset.data.gaps[0].root_tip, status: profile.completedDocs.includes("bio") ? "done" : "open", domain: dLabel.bio });
  addNode({ id: "top:lightning", kind: "topic", label: lang === "pl" ? "Pioruny w chmurze burzowej" : "Lightning in Storm Clouds", desc: "Same separated (+)/(−) voltage rule transferred from neurons to clouds.", status: profile.completedDocs.includes("bio") ? "done" : "open", domain: dLabel.phy });
  addEdge("dom:bio", "top:bio"); addEdge("top:bio", "pre:charge");
  addEdge("dom:phy", "top:lightning"); addEdge("top:lightning", "pre:charge");

  addNode({ id: "top:eco", kind: "topic", docId: "eco", label: ecoPreset.data.title, desc: ecoPreset.data.gaps[0].root_tip, status: profile.completedDocs.includes("eco") ? "done" : "open", domain: dLabel.eco });
  addNode({ id: "top:housing", kind: "topic", label: lang === "pl" ? "Ceny mieszkań a kredyt" : "Mortgage Rates & Home Prices", desc: "Cheaper loans pull more buyers into the same housing supply.", status: profile.completedDocs.includes("eco") ? "done" : "open", domain: dLabel.eco });
  addEdge("dom:eco", "top:eco"); addEdge("top:eco", "pre:demand");
  addEdge("dom:eco", "top:housing"); addEdge("top:housing", "pre:demand");

  addNode({ id: "top:ai", kind: "topic", docId: "ai", label: aiPreset.data.title, desc: aiPreset.data.gaps[0].root_tip, status: profile.completedDocs.includes("ai") ? "done" : "open", domain: dLabel.cs });
  addNode({ id: "top:mp3", kind: "topic", label: lang === "pl" ? "Kompresja audio MP3" : "MP3 Audio Compression", desc: "Discards ultrasonic frequencies upfront just like tokenization hides single letters.", status: profile.completedDocs.includes("ai") ? "done" : "open", domain: dLabel.cs });
  addEdge("dom:cs", "top:ai"); addEdge("top:ai", "pre:abs");
  addEdge("dom:cs", "top:mp3"); addEdge("top:mp3", "pre:abs");

  if (profile.history.length > 0) {
    addNode({ id: "dom:custom", kind: "domain", label: dLabel.custom, desc: "Maps generated from your pasted notes and PDFs." });
    profile.history.forEach((h) => {
      const nodeId = `hist:${h.id}`;
      const isDone = profile.completedDocs.includes(h.id);
      const rc = h.data?.gaps?.[0]?.root_cause || "";
      addNode({ id: nodeId, kind: "topic", histId: h.id, label: h.title, desc: h.data?.gaps?.[0]?.root_tip || "Custom AI reasoning map.", status: isDone ? "done" : "open", domain: dLabel.custom });
      addEdge("dom:custom", nodeId);
      if (rc) {
        const preId = `pre:c:${rc.toLowerCase().slice(0, 28)}`;
        addNode({ id: preId, kind: "prereq", label: rc, desc: `Prerequisite detected in "${h.title}".`, domain: dLabel.custom });
        addEdge(nodeId, preId);
      }
    });
  }

  return { nodes, edges };
}

function renderInspector(node, nodes, edges) {
  const t = UI[lang] || UI.en;
  const panel = document.getElementById("graph-inspector");
  if (!node) {
    panel.innerHTML = `<span class="kicker teal">${esc(t.navGraph)}</span><h3>${esc(t.gEmptyTitle)}</h3><p class="side-muted">${esc(t.gEmptyDesc)}</p><div class="metric-pill" style="margin-top:8px;"><strong>${nodes.length}</strong><span>Nodes · ${edges.length} links</span></div>`;
    return;
  }
  const neighborIds = new Set();
  edges.forEach(e => {
    if (e.source === node.id) neighborIds.add(e.target);
    if (e.target === node.id) neighborIds.add(e.source);
  });
  const neighbors = Array.from(neighborIds).map(id => nodes.find(n => n.id === id)).filter(Boolean);
  const kindTag = node.kind === "domain" ? t.lgDomain : node.kind === "prereq" ? t.lgPrereq : (node.status === "done" ? t.lgDone : t.lgOpen);
  const kClass = node.kind === "prereq" ? "teal" : node.status === "done" ? "ok" : (node.kind === "domain" ? "ink" : "");
  const canOpen = !!(node.docId || node.histId);

  panel.innerHTML = `
    <span class="kicker ${kClass}">${esc(kindTag)}</span>
    <h3>${esc(node.label)}</h3>
    <p class="side-muted">${esc(node.desc || "")}</p>
    ${canOpen ? `<button id="insp-open-btn" class="btn-burg" style="width:100%;margin-bottom:14px;">${esc(t.gOpenMap)}</button>` : ""}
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
  panel.querySelectorAll("[data-jump-node]").forEach(b => b.onclick = () => graphInstance?.focusNode(b.dataset.jumpNode));
}

function initGraphView() {
  const { nodes, edges } = buildGraphData();
  if (graphInstance) graphInstance.destroy();
  renderInspector(null, nodes, edges);
  graphInstance = mountKnowledgeGraph(document.getElementById("graph-canvas-wrap"), {
    nodes, edges,
    getFilter: () => ({ type: graphFilterType, query: graphQuery.toLowerCase() }),
    onSelectNode: (node) => renderInspector(node, nodes, edges)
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
        <div>
          <span class="kicker teal">${esc(c.scoreLbl)}</span>
          <div class="coverage-score">${Number(r.coverage_score || 0)}%</div>
        </div>
        <p style="flex:1;margin:0;min-width:220px;font-size:0.95rem;">${esc(r.summary || "")}</p>
        <button id="cmp-to-zoom-btn" class="btn-burg">${esc(c.toZoomBtn)}</button>
      </div>
      <div class="compare-cols">
        <div class="cmp-col blind">
          <span class="kicker">${esc(c.blindTitle)}</span>
          ${(r.blind_spots || []).length ? r.blind_spots.map(x => `<div class="cmp-item"><strong>${esc(x.concept)}</strong><span>${esc(x.why_it_matters)}</span></div>`).join("") : `<p class="side-muted">${esc(c.none)}</p>`}
        </div>
        <div class="cmp-col conflict">
          <span class="kicker teal">${esc(c.confTitle)}</span>
          ${(r.conflicts || []).length ? r.conflicts.map(x => `<div class="cmp-item"><strong>${esc(x.claim)}</strong><span>${esc(x.correction)}</span></div>`).join("") : `<p class="side-muted">${esc(c.none)}</p>`}
        </div>
        <div class="cmp-col solid">
          <span class="kicker ok">${esc(c.solidTitle)}</span>
          ${(r.solid || []).length ? r.solid.map(x => `<div class="cmp-item"><strong>${esc(x.concept)}</strong><span>${esc(x.note)}</span></div>`).join("") : `<p class="side-muted">${esc(c.none)}</p>`}
        </div>
      </div>`;
  }

  root.innerHTML = `
    <div class="compare-header">
      <div>
        <span class="kicker teal">${esc(c.kicker)}</span>
        <h2>${esc(c.title)}</h2>
      </div>
      <button id="cmp-sample-btn" class="top-btn">${esc(c.loadSample)}</button>
    </div>

    <div class="compare-inputs">
      <div class="compare-box">
        <div class="compare-box-head">
          <h3>${esc(c.srcTitle)}</h3>
          <label class="link-btn" style="cursor:pointer;">${esc(c.attach)}<input id="cmp-file-input" type="file" accept=".txt,.md,.pdf" hidden /></label>
        </div>
        <textarea id="cmp-source" rows="7" placeholder="${esc(c.srcPh)}">${esc(cmpState.source)}</textarea>
      </div>
      <div class="compare-box">
        <div class="compare-box-head">
          <h3>${esc(c.notesTitle)}</h3>
        </div>
        <textarea id="cmp-notes" rows="7" placeholder="${esc(c.notesPh)}">${esc(cmpState.notes)}</textarea>
      </div>
    </div>

    <div class="compare-actions">
      <span id="cmp-status" class="msg" style="margin:0;">${esc(cmpState.error)}</span>
      <button id="cmp-run-btn" class="btn-burg" ${cmpState.loading ? "disabled" : ""}>${esc(cmpState.loading ? c.running : c.runBtn)}</button>
    </div>

    <div id="cmp-results">${resultsHtml}</div>
  `;

  const srcEl = document.getElementById("cmp-source");
  const notesEl = document.getElementById("cmp-notes");
  srcEl.oninput = () => { cmpState.source = srcEl.value; };
  notesEl.oninput = () => { cmpState.notes = notesEl.value; };

  document.getElementById("cmp-sample-btn").onclick = () => {
    cmpState.source = c.sampleSrc;
    cmpState.notes = c.sampleNotes;
    cmpState.result = COMPARE_SAMPLE_RESULT[lang] || COMPARE_SAMPLE_RESULT.en;
    cmpState.error = "";
    awardXp(`cmp:sample:${lang}`, 40, "toastCompare");
    render();
  };

  document.getElementById("cmp-file-input").onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const isPdf = f.name.toLowerCase().endsWith(".pdf");
    try {
      let txt = "";
      if (isPdf) {
        const lib = await loadPdfJs();
        const doc = await lib.getDocument({ data: await f.arrayBuffer() }).promise;
        txt = await readPdfPageText(doc, "auto");
        if (txt.length < 25) throw new Error((UI[lang] || UI.en).pdfScanned);
      } else txt = (await f.text()).trim();
      cmpState.source = txt.slice(0, 3500);
      cmpState.error = "";
      renderCompareView();
    } catch (err) { cmpState.error = err.message || "File error"; renderCompareView(); }
  };

  document.getElementById("cmp-run-btn").onclick = async () => {
    cmpState.error = "";
    if (cmpState.source.trim().length < 25 || cmpState.notes.trim().length < 15) {
      cmpState.error = c.errShort; renderCompareView(); return;
    }
    cmpState.loading = true; renderCompareView();
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "compare", lang, sourceText: cmpState.source.slice(0, 3500), notesText: cmpState.notes.slice(0, 2500) })
      });
      if (res.status === 404) throw new Error((UI[lang] || UI.en).errLocal);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Compare failed.");
      cmpState.result = json.data;
      awardXp(`cmp:${Date.now()}`, 40, "toastCompare");
    } catch (err) { cmpState.error = err.message; }
    finally { cmpState.loading = false; renderCompareView(); }
  };

  const toZoom = document.getElementById("cmp-to-zoom-btn");
  if (toZoom) toZoom.onclick = () => {
    switchView("read");
    runAnalyze(cmpState.source.slice(0, MAX_CHARS), null);
  };
}

// ---------------- FULL PROGRESS DASHBOARD ---------------- //
function renderProgressView() {
  const t = UI[lang] || UI.en;
  const info = getLevelInfo(profile.xp);
  const acc = profile.firstTryTotal > 0 ? Math.round((profile.firstTryRight / profile.firstTryTotal) * 100) + "%" : "—";
  const avgNum = profile.clarityDeltas.length ? (profile.clarityDeltas.reduce((a, b) => a + b.delta, 0) / profile.clarityDeltas.length) : null;
  const avgGain = avgNum !== null ? `${avgNum >= 0 ? "+" : ""}${avgNum.toFixed(1)}` : "—";
  const nextText = info.nextMin ? `${profile.xp} / ${info.nextMin} XP` : `${profile.xp} XP (MAX)`;

  const cntPrefix = (p) => profile.earnedKeys.filter(k => k.startsWith(p)).length;
  const xpBreak = [
    { label: "Terms", val: cntPrefix("term:") * 10, color: "var(--teal)" },
    { label: "Gaps", val: cntPrefix("gap:") * 20, color: "var(--burg)" },
    { label: "Intuition", val: cntPrefix("int:") * 25, color: "var(--ok)" },
    { label: "Compare", val: cntPrefix("cmp:") * 40, color: "var(--teal)" },
    { label: "Transfers", val: cntPrefix("tr:") * 60, color: "var(--ok)" }
  ];
  const maxXpBar = Math.max(20, ...xpBreak.map(x => x.val));
  const blockers = Object.entries(profile.blockers).sort((a, b) => b[1] - a[1]);

  document.getElementById("progress-dashboard").innerHTML = `
    <div class="dash-hero">
      <div class="rank-hero">
        <div class="rank-ring">${info.lvl}</div>
        <div class="rank-meta">
          <span class="kicker teal">LOCAL PROFILE · NO LOGIN REQUIRED</span>
          <h2>LVL ${info.lvl} · ${esc(info.name)}</h2>
          <div class="rank-sub">${esc(nextText)} · ${profile.badges.length}/${BADGE_DEFS.length} ${esc(t.dBadges.toLowerCase())}</div>
          <div class="xp-bar"><div class="xp-fill" style="width:${info.pct}%"></div></div>
        </div>
      </div>
      <div class="dash-actions">
        <button id="copy-eval-btn" class="top-btn active">${esc(t.dCopyEval)}</button>
        <button id="export-prof-btn" class="top-btn">${esc(t.dExport)}</button>
        <label class="top-btn" style="cursor:pointer;">${esc(t.dImport)}<input id="import-prof-input" type="file" accept=".json,application/json" hidden /></label>
        <button id="reset-prof-btn" class="top-btn" style="color:var(--burg);">${esc(t.dReset)}</button>
      </div>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card burg"><span class="kicker ink">${esc(t.dStreak)}</span><div class="kpi-val">🔥 ${profile.streak || 0}</div></div>
      <div class="kpi-card teal"><span class="kicker ink">${esc(t.dAcc)}</span><div class="kpi-val">${acc}</div></div>
      <div class="kpi-card ok"><span class="kicker ink">${esc(t.dGain)}</span><div class="kpi-val">${avgGain}</div></div>
      <div class="kpi-card ink"><span class="kicker ink">${esc(t.dDone)}</span><div class="kpi-val">${profile.completedDocs.length}</div></div>
    </div>

    <div class="dash-grid">
      <div class="side-card">
        <span class="kicker teal">${esc(t.dXpBreak)}</span>
        <h3 style="margin-bottom:14px;">XP Sources</h3>
        ${xpBreak.map(x => `<div class="bar-row"><span>${esc(x.label)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((x.val/maxXpBar)*100)}%;background:${x.color};"></div></div><strong style="font-family:var(--mono);font-size:0.78rem;text-align:right;">${x.val}</strong></div>`).join("")}
      </div>

      <div class="side-card">
        <span class="kicker ok">${esc(t.dBadges)}</span>
        <h3 style="margin-bottom:12px;">${profile.badges.length} / ${BADGE_DEFS.length}</h3>
        <div class="badge-grid">${BADGE_DEFS.map(b => {
          const earned = profile.badges.includes(b.id);
          const [bn, bd] = b[lang] || b.en;
          return `<div class="badge-tile ${earned ? "earned" : ""}"><strong>${b.icon} ${esc(bn)}</strong><span>${esc(bd)}</span></div>`;
        }).join("")}</div>
      </div>
    </div>

    <div class="dash-grid">
      <div class="side-card">
        <span class="kicker">${esc(t.dBlockers)}</span>
        <h3>${esc(t.dBlockers)}</h3>
        ${blockers.length
          ? blockers.map(([name, cnt]) => `<div class="hist-item"><button class="hist-btn" data-open-graph-q="${esc(name)}">${esc(name)}</button><span class="count-tag">×${cnt}</span></div>`).join("")
          : `<p class="side-muted">${esc(t.dEmptyBlockers)}</p>`}
      </div>

      <div class="side-card">
        <span class="kicker teal">${esc(t.dHistory)}</span>
        <h3>${esc(t.dHistory)}</h3>
        ${profile.history.length
          ? profile.history.map((h, i) => `<div class="hist-item"><button class="hist-btn" data-dhist="${i}">${esc(h.title)} ${profile.completedDocs.includes(h.id) ? '<span class="tab-check">✓</span>' : ""}</button><button class="hist-del" data-ddel="${esc(h.id)}">×</button></div>`).join("")
          : `<p class="side-muted">${esc(t.dEmptyHist)}</p>`}
      </div>
    </div>
  `;

  document.getElementById("copy-eval-btn").onclick = async () => {
    const line = `GapZoom Eval | Maps: ${profile.completedDocs.length} | AI Maps: ${profile.history.length} | 1st-Try: ${acc} (${profile.firstTryRight}/${profile.firstTryTotal}) | Clarity Gain: ${avgGain} | PDF: ${profile.pdfUsed ? "yes" : "no"} | Badges: ${profile.badges.length}/${BADGE_DEFS.length}`;
    try { await navigator.clipboard.writeText(line); showToast(t.toastCopied); } catch { prompt("Copy summary:", line); }
  };
  document.getElementById("export-prof-btn").onclick = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `gapzoom-profile-${todayStr()}.json`; a.click(); URL.revokeObjectURL(a.href);
  };
  document.getElementById("import-prof-input").onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      if (typeof parsed.xp !== "number") throw new Error("Invalid profile JSON.");
      profile = { ...defaultProfile(), ...parsed }; saveProfile(); render(); showToast("Profile imported ✓");
    } catch (err) { alert(err.message); }
  };
  document.getElementById("reset-prof-btn").onclick = () => {
    if (!confirm(t.dResetConfirm)) return;
    profile = defaultProfile(); saveProfile(); st = emptyDocState(); render();
  };
  document.querySelectorAll("[data-dhist]").forEach(b => b.onclick = () => { openHistoryItem(profile.history[Number(b.dataset.dhist)]); switchView("read"); });
  document.querySelectorAll("[data-ddel]").forEach(b => b.onclick = () => deleteHistoryItem(b.dataset.ddel));
  document.querySelectorAll("[data-open-graph-q]").forEach(b => b.onclick = () => {
    graphQuery = b.dataset.openGraphQ.split("·")[0].trim();
    document.getElementById("graph-search").value = graphQuery;
    switchView("graph");
  });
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
let pdfJsPromise = null;
let loadedPdf = null;
let activePdfPage = "auto";
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;
  pdfJsPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      resolve(window.pdfjsLib);
    };
    s.onerror = () => reject(new Error("Could not load PDF reader library."));
    document.head.appendChild(s);
  });
  return pdfJsPromise;
}
async function readPdfPageText(pdfDoc, pageSelection) {
  let text = "";
  if (pageSelection === "auto") {
    const pages = Math.min(pdfDoc.numPages, 8);
    for (let i = 1; i <= pages; i++) {
      const page = await pdfDoc.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map(it => it.str).join(" ") + " ";
      if (text.length >= MAX_CHARS) break;
    }
  } else {
    const page = await pdfDoc.getPage(Number(pageSelection));
    const content = await page.getTextContent();
    text = content.items.map(it => it.str).join(" ");
  }
  return text.replace(/\s+/g, " ").trim();
}
function renderPdfPicker() {
  const box = document.getElementById("pdf-pages");
  if (!loadedPdf) { box.classList.add("hidden"); return; }
  const t = UI[lang] || UI.en;
  const maxBtns = Math.min(loadedPdf.numPages, 12);
  let html = `<span class="micro-lbl">${esc(t.pdfPickLabel)}</span><button type="button" class="pdf-page-btn ${activePdfPage === "auto" ? "active" : ""}" data-pdfp="auto">${esc(t.pdfAllBtn)}</button>`;
  for (let i = 1; i <= maxBtns; i++) html += `<button type="button" class="pdf-page-btn ${String(activePdfPage) === String(i) ? "active" : ""}" data-pdfp="${i}">P${i}</button>`;
  box.innerHTML = html; box.classList.remove("hidden");
  box.querySelectorAll("[data-pdfp]").forEach(btn => btn.onclick = async () => {
    activePdfPage = btn.dataset.pdfp; renderPdfPicker(); analyzeStatus.textContent = t.pdfReading;
    const raw = await readPdfPageText(loadedPdf, activePdfPage);
    if (raw.length < 25) { customText.value = ""; updateCharCount(); analyzeStatus.textContent = t.pdfScanned; return; }
    const trimmed = raw.length > MAX_CHARS;
    customText.value = trimmed ? raw.slice(0, MAX_CHARS) : raw;
    updateCharCount(); analyzeStatus.textContent = trimmed ? t.fileTrimmed : "";
  });
}

// ---------------- STAGE DIAGRAMS ---------------- //
function getStage(id, openCount, deepCount, totalGaps, lang, isCustom, curData) {
  if (isCustom) {
    const fallbackNodes = {
      en: ["Text", "Gap", "Mechanism", "Rule"],
      pl: ["Tekst", "Luka", "Mechanizm", "Zasada"],
      es: ["Texto", "Brecha", "Mecanismo", "Regla"],
      de: ["Text", "Lücke", "Mechanismus", "Regel"]
    };
    const rawNodes = Array.isArray(curData.flow_nodes) && curData.flow_nodes.length >= 2
      ? curData.flow_nodes.slice(0, 5) : (fallbackNodes[lang] || fallbackNodes.en);
    const n = rawNodes.length;
    const progressRatio = totalGaps > 0 ? (deepCount / totalGaps) : 0;
    const litUpTo = deepCount > 0 ? Math.max(1, Math.round(progressRatio * n)) : (openCount > 0 ? 1 : 0);
    const html = `<div class="flow-chain">${rawNodes.map((lbl, i) => {
      const isDone = i < litUpTo && deepCount > 0;
      const isAct = i === litUpTo && openCount > 0 && !isDone;
      const gapTarget = totalGaps > 0 ? Math.min(totalGaps - 1, Math.floor((i / n) * totalGaps)) : 0;
      return `<button type="button" class="flow-card ${isDone ? "done" : (isAct ? "active" : "")}" data-flow-jump="${gapTarget}" title="${esc(lbl)}"><span class="flow-num">0${i + 1}</span><span>${esc(lbl)}</span></button>${i < n - 1 ? `<span class="flow-sep">→</span>` : ""}`;
    }).join("")}</div>`;
    return { html, cap: deepCount === totalGaps && totalGaps > 0 ? (lang === "pl" ? "Cały łańcuch odblokowany!" : "Full causal chain unlocked!") : (lang === "pl" ? `Kliknij ogniwo lub bordowy pasek (${deepCount}/${totalGaps})` : `Click any step or gap bar (${deepCount}/${totalGaps})`) };
  }
  const open = openCount > 0, unlocked = deepCount > 0;
  if (id === "bio") {
    const rightL = lang === "pl" ? "ZEWNĄTRZ (+)" : lang === "es" ? "EXTERIOR (+)" : lang === "de" ? "AUSSEN (+)" : "OUTSIDE (+)";
    const leftL = lang === "pl" ? "ŚRODEK (−)" : lang === "es" ? "INTERIOR (−)" : lang === "de" ? "INNEN (−)" : "INSIDE (−)";
    const vTxt = unlocked ? (lang === "pl" ? "NAPIĘCIE!" : lang === "es" ? "¡VOLTAJE!" : lang === "de" ? "SPANNUNG!" : "VOLTAGE!") : (open ? "+ / −" : "ATP → ?");
    return {
      html: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="484" height="100" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/><rect x="242" y="14" width="16" height="92" rx="4" fill="var(--teal)"/><text x="115" y="32" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${open ? leftL : "CELL"}</text><text x="385" y="32" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${open ? rightL : "OUT"}</text><g fill="${open ? "var(--burg)" : "var(--teal)"}"><circle cx="${open ? 320 : 120}" cy="62" r="14"/><text x="${open ? 320 : 120}" y="66" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text><circle cx="${open ? 368 : 165}" cy="80" r="14"/><text x="${open ? 368 : 165}" y="84" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text><circle cx="${open ? 415 : 85}" cy="58" r="14"/><text x="${open ? 415 : 85}" y="62" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text></g>${open ? `<text x="115" y="75" font-size="22" font-weight="800" fill="var(--teal)" text-anchor="middle">−  −  −</text>` : ""}<rect x="206" y="45" width="88" height="28" rx="7" fill="${unlocked ? "var(--ok)" : "var(--card)"}" stroke="${unlocked ? "var(--ok)" : "var(--ink)"}" stroke-width="1.8"/><text x="250" y="63" font-size="11" font-family="IBM Plex Mono" font-weight="600" fill="${unlocked ? "#fff" : "var(--ink)"}" text-anchor="middle">${vTxt}</text></svg>`,
      cap: open ? (lang === "pl" ? "Rozdzielone jony (+) i (−) tworzą różnicę napięć" : "Separated (+) and (−) ions build voltage") : (lang === "pl" ? "Kliknij bordowy pasek niżej, żeby wypompować jony!" : "Click the burgundy bar below to pump the ions!")
    };
  }
  if (id === "eco") {
    const h1 = open ? 76 : 36, h2 = open ? 28 : 66, h3 = unlocked ? 26 : (open ? 48 : 74);
    return {
      html: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="484" height="100" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/><rect x="82" y="${94 - h1}" width="72" height="${h1}" rx="6" fill="var(--burg)"/><rect x="214" y="${94 - h2}" width="72" height="${h2}" rx="6" fill="var(--teal)"/><rect x="346" y="${94 - h3}" width="72" height="${h3}" rx="6" fill="${unlocked ? "var(--ok)" : "var(--muted)"}"/><text x="118" y="106" font-size="10" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"STOPY ↑":lang==="es"?"TASAS ↑":lang==="de"?"ZINSEN ↑":"RATES ↑"}</text><text x="250" y="106" font-size="10" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"ZAKUPY":lang==="es"?"GASTO":lang==="de"?"KONSUM":"SPENDING"}</text><text x="382" y="106" font-size="10" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"INFLACJA":lang==="es"?"INFLACIÓN":lang==="de"?"INFLATION":"INFLATION"}</text><text x="184" y="64" font-size="18" fill="var(--burg)" text-anchor="middle">→</text><text x="316" y="64" font-size="18" fill="var(--teal)" text-anchor="middle">→</text></svg>`,
      cap: unlocked ? (lang === "pl" ? "Wyższe stopy → mniejszy popyt → wolniejsze ceny" : "Higher rates → lower spending → cooler inflation") : (lang === "pl" ? "Otwórz lukę, żeby zobaczyć jak przesuwają się słupki" : "Open the gap to watch the chain move")
    };
  }
  return {
    html: `<svg viewBox="0 0 500 116" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="484" height="96" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>${!open ? `<text x="250" y="56" font-size="28" font-family="IBM Plex Mono" font-weight="600" fill="var(--ink)" letter-spacing="6" text-anchor="middle">strawberry</text><text x="250" y="84" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"Jak widzisz to słowo TY (10 liter)":"How YOU see it (10 letters)"}</text>` : `<rect x="46" y="28" width="118" height="44" rx="10" fill="var(--burg)"/><rect x="178" y="28" width="102" height="44" rx="10" fill="var(--teal)"/><rect x="294" y="28" width="160" height="44" rx="10" fill="${unlocked ? "var(--ok)" : "var(--ink)"}"/><text x="105" y="55" font-size="17" font-family="IBM Plex Mono" font-weight="600" fill="#fff" text-anchor="middle">"str" #496</text><text x="229" y="55" font-size="17" font-family="IBM Plex Mono" font-weight="600" fill="#fff" text-anchor="middle">"aw" #675</text><text x="374" y="55" font-size="16" font-family="IBM Plex Mono" font-weight="600" fill="var(--bg)" text-anchor="middle">"berry" #19772</text><text x="250" y="92" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"Jak widzi to AI (3 sklejone liczby ID!)":"How AI sees it (3 numeric chunk IDs!)"}</text>`}</svg>`,
    cap: open ? (lang === "pl" ? "AI nie dostaje osobnych liter — dostaje 3 kody" : "AI doesn't get 10 letters — only 3 IDs") : (lang === "pl" ? "Rozwiń lukę, żeby zobaczyć co widzi AI" : "Zoom in to see how AI actually slices this word")
  };
}

// ---------------- APP STATE & MAIN RENDER ---------------- //
let lang = localStorage.getItem("gz_lang") || "en";
let theme = localStorage.getItem("gz_theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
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
  st = restoreDocState(item.id); viewMode = "zoom";
  drawer.classList.add("hidden"); render();
}

function resetCurrentDoc() {
  const key = docKey();
  st = emptyDocState(); delete profile.docStates[key];
  profile.completedDocs = profile.completedDocs.filter(x => x !== key);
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

  document.getElementById("gf-all").textContent = t.gfAll;
  document.getElementById("gf-topics").textContent = t.gfTopics;
  document.getElementById("gf-prereqs").textContent = t.gfPrereqs;
  document.getElementById("gf-mastered").textContent = t.gfMastered;
  document.getElementById("graph-search").placeholder = t.gSearch;
  document.getElementById("lg-domain").textContent = t.lgDomain;
  document.getElementById("lg-prereq").textContent = t.lgPrereq;
  document.getElementById("lg-open").textContent = t.lgOpen;
  document.getElementById("lg-done").textContent = t.lgDone;

  const list = PRESETS[lang] || PRESETS.en;
  const isCustom = curId === "custom";
  if (!isCustom) {
    const matched = list.find(x => x.id === curId) || list[0];
    if (currentData._presetKey !== `${lang}:${matched.id}`) {
      currentData = shuffleDataOptions({ ...matched.data, _presetKey: `${lang}:${matched.id}` });
    }
  }
  const cur = currentData;
  const totalGaps = (cur.gaps || []).length;
  const anyOpen = st.openGaps.size > 0;
  const anyDeep = st.deepGaps.size > 0;
  const tc = cur.transfer_check;
  const trPassed = st.tr !== null && tc?.options?.[st.tr]?.correct;
  const doneSteps = (anyOpen ? 1 : 0) + (anyDeep ? 1 : 0) + (trPassed ? 1 : 0);
  if (doneSteps === 3) markCompleted(docKey(), Object.keys(st.missedGap).length === 0 && trPassed);

  document.getElementById("paste-btn").textContent = t.paste;
  document.getElementById("drawer-kicker").textContent = t.drawerKicker;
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
    const done = profile.completedDocs.includes(x.id);
    return `<button class="tab ${!isCustom && x.id===curId ? "active" : ""}" data-id="${x.id}">${esc(x.tab)}${done ? '<span class="tab-check">✓</span>' : ""}</button>`;
  }).join("");

  const recentWrap = document.getElementById("recent-wrap");
  if (profile.history.length > 0) {
    recentWrap.classList.remove("hidden");
    document.getElementById("recent-label").textContent = t.recent;
    document.getElementById("recent-pills").innerHTML = profile.history.slice(0, 3).map((h, i) => {
      const done = profile.completedDocs.includes(h.id);
      const isActive = isCustom && currentCustomId === h.id;
      return `<button class="tab recent-tab ${isActive ? "active" : ""}" data-recent="${i}" title="${esc(h.title)}"><span class="tab-label">${esc(h.title)}</span>${done ? '<span class="tab-check">✓</span>' : ""}<span class="tab-del" data-del="${esc(h.id)}" title="Delete">×</span></button>`;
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
  } else if (doneSteps === 3 && viewMode === "zoom") {
    const deltaText = (st.beforeRating && st.afterRating) ? ` (${st.beforeRating}/5 → ${st.afterRating}/5)` : "";
    clarityHtml = `<div class="clarity-bar done"><span>${esc(t.afterClarity)}${st.afterRating ? ` <strong>${esc(t.claritySaved)} ${deltaText}</strong>` : ""}</span><div class="rating-btns">${[1,2,3,4,5].map(n => `<button class="rate-btn ${st.afterRating===n?"active":""}" data-arate="${n}">${n}</button>`).join("")}</div></div>`;
    if (st.afterRating && st.afterRating <= 3) {
      clarityHtml += `<div class="followup-box"><span class="kicker teal">${esc(t.followupTitle)}</span><div class="followup-row"><input id="followup-input" class="text-input" type="text" placeholder="${esc(t.followupPh)}" value="${esc(st.followupQ)}" /><button id="followup-btn" class="btn-burg" style="white-space:nowrap;" ${st.followupLoading ? "disabled" : ""}>${esc(st.followupLoading ? t.followupLoading : t.followupBtn)}</button></div>${st.followupA ? `<div class="followup-ans">${esc(st.followupA)}</div>` : ""}</div>`;
    }
  }

  let bodyHtml = "";
  if (viewMode === "original") {
    bodyHtml = `<div class="raw-passage">${esc((cur.sentences || []).join(" "))}</div>`;
  } else {
    (cur.sentences || []).forEach((sent, sIdx) => {
      bodyHtml += `<div class="sentence"><span class="s-num">0${sIdx + 1}</span>${renderSentenceWithJargon(sent, cur.jargon)}</div>`;
      Object.entries(cur.jargon || {}).forEach(([k, v]) => {
        if (st.terms.has(k) && sent.toLowerCase().includes(k.toLowerCase())) {
          bodyHtml += `<div class="gloss"><strong>${esc(k)}:</strong> ${esc(v)}</div>`;
        }
      });
      (gapsByAfter.get(sIdx) || []).forEach(g => {
        if (!st.openGaps.has(g.idx)) {
          bodyHtml += `<button class="gap-btn" data-open-gap="${g.idx}"><span>⊕ ${esc(g.gap_label || t.gapBtn)}</span><span class="zoom-tag">${esc(t.openTag)}</span></button>`;
        } else {
          const isDeep = st.deepGaps.has(g.idx);
          const wrongs = st.wrongSet[g.idx] || [];
          const simpText = st.simplified[g.idx];
          const simpLoading = !!st.simpLoading[g.idx];
          bodyHtml += `
            <div class="zoom-box">
              <span class="kicker">${esc(t.l1)}</span>
              <p>${esc(g.level1_bridge)}</p>
              <div class="simplify-row">
                ${!simpText
                  ? `<button type="button" class="link-btn" data-simplify="${g.idx}" ${simpLoading ? "disabled" : ""}>${esc(simpLoading ? t.simplifyLoading : t.simplifyBtn)}</button>`
                  : `<div class="simplify-box"><span class="kicker teal">${esc(t.simplifyTag)}</span><p style="margin:0;">${esc(simpText)}</p></div>`}
              </div>
              <div class="check">
                <strong>${esc(t.check)}</strong> ${esc(g.check_question)}
                <div class="opt-stack">
                  ${(g.options || []).map((o, i) => {
                    const isWrong = wrongs.includes(i);
                    return `<button class="opt ${isDeep && o.correct ? "right" : (isWrong ? "wrong" : "")}" data-gap="${g.idx}" data-opt="${i}" ${(isDeep || isWrong) ? "disabled" : ""}>${esc(o.text)}</button>`;
                  }).join("")}
                </div>
                ${!isDeep && wrongs.length ? `<div class="msg">${esc(t.wrong)}</div>` : ""}
              </div>
              ${isDeep ? `<div class="deep-box"><span class="kicker ok">${esc(t.l2)}</span><p>${esc(g.level2_deep)}</p></div>` : ""}
            </div>`;
        }
      });
    });
  }

  const needsRemap = isCustom && currentData._lang && currentData._lang !== lang && currentSourceText;
  document.getElementById("main-card").innerHTML = `
    <div class="tag-row">
      <span class="kicker ${isCustom ? "teal" : ""}">${esc(isCustom ? t.kickerAI : t.kickerSample)}</span>
      <div class="tag-actions">
        ${needsRemap ? `<button id="remap-lang-btn" class="link-btn">${esc(t.remapBtn)}</button>` : ""}
        <div class="view-switch">
          <button class="view-btn ${viewMode === "original" ? "active" : ""}" data-view="original">${esc(t.viewOrig)}</button>
          <button class="view-btn ${viewMode === "zoom" ? "active" : ""}" data-view="zoom">${esc(t.viewZoom)}</button>
        </div>
        <button id="reset-map-btn" class="top-btn" style="padding:4px 8px;font-size:0.68rem;">${esc(t.resetMap)}</button>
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
        <div class="pdot ${anyOpen ? (anyDeep ? "done" : "active") : ""}"></div>
        <div class="pdot ${anyDeep ? "done" : ""}"></div>
        <div class="pdot ${trPassed ? "done" : ""}"></div>
      </div>
      <span class="kicker ${anyDeep ? "ok" : (anyOpen ? "teal" : "ink")}">${esc(t.radar)}</span>
      <h3>${esc(primaryGap ? primaryGap.root_cause : t.waitTitle)}</h3>
      <p class="side-muted">${esc(primaryGap ? primaryGap.root_tip : t.waitDesc)}</p>
      ${primaryGap && !st.brief ? `<button class="teal-outline-btn" id="open-brief" ${st.briefLoading ? "disabled" : ""}>${esc(st.briefLoading ? t.briefLoading : t.briefBtn)}</button>` : ""}
      ${st.brief ? `<div class="brief-box"><span class="kicker teal">${esc(t.briefTag)}</span><p><strong>${esc(t.analogy)}:</strong> ${esc(st.brief.analogy)}</p><p><strong>${esc(t.rule)}:</strong> ${esc(st.brief.core_rule || st.brief.rule)}</p><p><strong>${esc(t.example)}:</strong> ${esc(st.brief.mini_example || st.brief.example)}</p></div>` : ""}
    </div>

    <div id="transfer-card" class="side-card ${anyDeep && tc ? "" : "locked"} ${justUnlockedTransfer ? "transfer-pulse" : ""}">
      <span class="kicker teal">${esc(t.trTag)}</span>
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
  if (fBtn && fInp) {
    fBtn.onclick = () => sendFollowup(fInp.value.trim());
    fInp.onkeydown = (e) => { if (e.key === "Enter") sendFollowup(fInp.value.trim()); };
  }
  document.querySelectorAll("[data-id]").forEach(b => b.onclick = () => { curId = b.dataset.id; viewMode = "zoom"; st = restoreDocState(curId); drawer.classList.add("hidden"); render(); });
  document.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const k = b.dataset.t;
    if (st.terms.has(k)) st.terms.delete(k); else { st.terms.add(k); awardXp(`term:${docKey()}:${k}`, 10, "toastTerm"); }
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
  const t = UI[lang] || UI.en;
  analyzeStatus.textContent = "";
  if (text.length < 25) { analyzeStatus.textContent = t.errShort; return; }
  if (text.length > MAX_CHARS) { analyzeStatus.textContent = t.errLong; return; }
  drawer.classList.remove("hidden"); analyzeBtn.disabled = true; analyzeBtn.textContent = t.scanning;
  let stepIdx = 0; renderScanStepper(stepIdx);
  const stepTimer = setInterval(() => { if (stepIdx < 2) { stepIdx++; renderScanStepper(stepIdx); } }, 850);
  try {
    const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "analyze", lang, text }) });
    if (res.status === 404) throw new Error(t.errLocal);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Analysis failed.");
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
  const t = UI[lang] || UI.en;
  analyzeStatus.textContent = ""; fileChip.classList.add("hidden"); loadedPdf = null; renderPdfPicker();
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
      const lib = await loadPdfJs();
      loadedPdf = await lib.getDocument({ data: await file.arrayBuffer() }).promise;
      activePdfPage = "auto"; renderPdfPicker();
      text = await readPdfPageText(loadedPdf, "auto");
    } else text = (await file.text()).trim();
    if (isPdf && text.length < 25) { customText.value = ""; updateCharCount(); analyzeStatus.textContent = t.pdfScanned; return; }
    const trimmed = text.length > MAX_CHARS;
    customText.value = trimmed ? text.slice(0, MAX_CHARS) : text;
    updateCharCount(); fileChip.textContent = `${file.name} · ${Math.max(1, Math.round(file.size / 1024))} KB`;
    fileChip.classList.remove("hidden"); analyzeStatus.textContent = trimmed ? t.fileTrimmed : "";
  } catch (err) { analyzeStatus.textContent = err.message || t.fileErrType; }
}

// ---------------- EVENT WIRING ---------------- //
document.querySelectorAll("[data-nav]").forEach(b => b.onclick = () => switchView(b.dataset.nav));
document.getElementById("profile-btn").onclick = () => switchView("progress");

document.querySelectorAll("[data-gfilter]").forEach(b => b.onclick = () => {
  graphFilterType = b.dataset.gfilter;
  document.querySelectorAll("[data-gfilter]").forEach(x => x.classList.toggle("active", x === b));
});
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

document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
  lang = b.dataset.lang; localStorage.setItem("gz_lang", lang); trackLangUse(lang);
  if (curId !== "custom") st = restoreDocState(curId);
  render();
});
document.getElementById("theme-btn").onclick = () => { theme = theme === "dark" ? "light" : "dark"; localStorage.setItem("gz_theme", theme); render(); };
document.addEventListener("keydown", (e) => { if (e.key === "Escape") drawer.classList.add("hidden"); });

document.getElementById("paste-btn").onclick = () => drawer.classList.toggle("hidden");
document.getElementById("cancel-custom-btn").onclick = () => drawer.classList.add("hidden");
document.getElementById("sample-fill-btn").onclick = () => {
  customText.value = (UI[lang] || UI.en).sampleText; loadedPdf = null; renderPdfPicker();
  fileChip.classList.add("hidden"); analyzeStatus.textContent = ""; updateCharCount();
};
analyzeBtn.onclick = () => runAnalyze(customText.value.trim(), null);

render();