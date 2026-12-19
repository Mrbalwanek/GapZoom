const MAX_CHARS = 2400;
const MAX_TXT_BYTES = 200 * 1024;     // 200 KB
const MAX_PDF_BYTES = 2 * 1024 * 1024; // 2 MB
const PROFILE_KEY = "gz_profile_v1";

const LEVELS = [
  { min: 0, label: { en: "Skimmer", pl: "Czytelnik", es: "Lector", de: "Leser" } },
  { min: 100, label: { en: "Explorer", pl: "Odkrywca", es: "Explorador", de: "Entdecker" } },
  { min: 250, label: { en: "Mapper", pl: "Kartograf", es: "Mapeador", de: "Kartograf" } },
  { min: 450, label: { en: "Synthesizer", pl: "Analityk", es: "Sintetizador", de: "Analytiker" } },
  { min: 750, label: { en: "Architect", pl: "Architekt", es: "Arquitecto", de: "Architekt" } }
];

const UI = {
  en: {
    sub: "Unfold skipped steps in any dense text",
    steps: "STEPS",
    paste: "+ Paste or upload",
    drawerKicker: "Live AI Analyzer",
    drawerTitle: "Paste text or attach notes",
    dropLabel: "Click or drop a file here (.txt, .md, .pdf)",
    dropSub: "Max 2 MB PDF / 200 KB text · processed privately in your browser",
    pdfReading: "Reading PDF...",
    fileErrType: "Only .txt, .md, and .pdf files are supported.",
    fileErrSize: "File exceeds limit (max 2 MB for PDF, 200 KB for text).",
    fileTrimmed: "Extracted first 2400 characters (edit freely below).",
    placeholder: "Or paste a dense textbook paragraph, docs, or AI explanation (any language)...",
    fillSample: "Try Quantum example",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Close",
    scanBtn: "Map hidden steps →",
    scanning: "Mapping gaps...",
    kickerSample: "Interactive example",
    kickerAI: "Live AI map",
    gapBtn: "Unfold skipped step",
    openTag: "OPEN",
    l1: "Level 1 · Hidden bridge",
    check: "Quick intuition check:",
    wrong: "Not quite — check Level 1 above and try the other option.",
    l2: "Level 2 · Full mechanism",
    radar: "Root blocker",
    waitTitle: "Click the burgundy gap bar",
    waitDesc: "Unfold the gap between sentences to see which missing prerequisite actually blocked you.",
    briefBtn: "Teach this prerequisite (30s) →",
    briefLoading: "Preparing brief...",
    briefTag: "30-second brief",
    analogy: "Analogy", rule: "Rule", example: "Example",
    trTag: "Transfer Check",
    trLock: "Unlocks once you pass Level 2.",
    trTitle: "New context, same rule",
    trOk: "✓ Nailed it — transfer verified!",
    trBad: "✕ Watch the rule:",
    errShort: "Paste at least 2 sentences (25+ characters).",
    errLong: "Please trim your text to max 2400 characters before mapping.",
    errLocal: "Live AI runs on Vercel. The 3 built-in examples work offline too.",
    profKicker: "Local Browser Profile · No Login Required",
    profTitle: "Your Learning Progress",
    profXp: "Total XP", profRank: "Rank", profStreak: "Day Streak", profNext: "Next level in",
    profBlockers: "Recurring blockers", profHistory: "Saved AI maps",
    profEmptyBlockers: "Open a gap to start tracking your prerequisite patterns.",
    profEmptyHist: "Analyze a custom text or PDF to save it here.",
    profExport: "Export profile (.json)", profImport: "Import (.json)", profReset: "Reset",
    profResetConfirm: "Reset all local XP, streak, blockers, and saved history on this device?",
    toastTerm: "Term decoded", toastGap: "Gap unfolded", toastInt: "Intuition verified",
    toastBrief: "Prerequisite brief", toastTr: "Transfer verified", toastLvl: "Level up!"
  },
  pl: {
    sub: "Rozwiń pominięte kroki w trudnym tekście",
    steps: "KROKI",
    paste: "+ Wklej lub dodaj plik",
    drawerKicker: "Analiza AI na żywo",
    drawerTitle: "Wklej tekst lub załącz notatki",
    dropLabel: "Kliknij lub upuść plik (.txt, .md, .pdf)",
    dropSub: "Maks. 2 MB PDF / 200 KB tekst · przetwarzane lokalnie w przeglądarce",
    pdfReading: "Odczytuję PDF...",
    fileErrType: "Obsługiwane są tylko pliki .txt, .md oraz .pdf.",
    fileErrSize: "Plik przekracza limit (maks. 2 MB PDF, 200 KB tekst).",
    fileTrimmed: "Wyciągnięto pierwsze 2400 znaków (możesz przyciąć niżej).",
    placeholder: "Albo wklej trudny fragment podręcznika, artykułu lub odpowiedzi z ChatGPT...",
    fillSample: "Wstaw przykład kwantowy",
    sampleText: "Komputery kwantowe wykorzystują kubity w stanie superpozycji, co pozwala badać wiele możliwości naraz. Jednak pomiar kubitu natychmiast sprowadza go do jednego zera lub jedynki, dlatego algorytmy kwantowe używają interferencji, aby wzmocnić poprawną odpowiedź przed odczytem.",
    close: "Zamknij",
    scanBtn: "Znajdź ukryte kroki →",
    scanning: "Analizuję tekst...",
    kickerSample: "Interaktywny przykład",
    kickerAI: "Mapa AI na żywo",
    gapBtn: "Rozwiń pominięty krok",
    openTag: "OTWÓRZ",
    l1: "Poziom 1 · Ukryty krok",
    check: "Sprawdź intuicję:",
    wrong: "Nie do końca — przeczytaj krok wyżej i spróbuj drugiej opcji.",
    l2: "Poziom 2 · Pełne zrozumienie",
    radar: "Prawdziwa blokada",
    waitTitle: "Kliknij bordowy pasek w tekście",
    waitDesc: "Gdy rozwiniesz lukę między zdaniami, tutaj pokażę Ci, której podstawy naprawdę brakuje.",
    briefBtn: "Wyjaśnij tę podstawę (30s) →",
    briefLoading: "Przygotowuję...",
    briefTag: "Skrót w 30 sekund",
    analogy: "Analogia", rule: "Zasada", example: "Przykład",
    trTag: "Transfer Check",
    trLock: "Odblokuje się po zaliczeniu Poziomu 2.",
    trTitle: "Nowa sytuacja, ta sama zasada",
    trOk: "✓ Trafione! Umiesz przenieść zasadę.",
    trBad: "✕ Uważaj na zasadę:",
    errShort: "Wklej przynajmniej 2 zdania (min. 25 znaków).",
    errLong: "Przytnij tekst do maksymalnie 2400 znaków.",
    errLocal: "Live AI działa po wdrożeniu na Vercel. 3 przykłady działają też lokalnie.",
    profKicker: "Lokalny profil w przeglądarce · Bez logowania",
    profTitle: "Twój postęp nauki",
    profXp: "Łącznie XP", profRank: "Ranga", profStreak: "Passa dni", profNext: "Do kolejnego poziomu",
    profBlockers: "Powtarzające się braki", profHistory: "Zapisane mapy AI",
    profEmptyBlockers: "Otwórz lukę w tekście, żeby śledzić powtarzające się blokady.",
    profEmptyHist: "Zanalizuj własny tekst lub PDF, żeby zapisać go tutaj.",
    profExport: "Eksportuj profil (.json)", profImport: "Importuj (.json)", profReset: "Wyczyść",
    profResetConfirm: "Wyczyścić całe lokalne XP, passę, braki i historię na tym urządzeniu?",
    toastTerm: "Pojęcie rozszyfrowane", toastGap: "Luka rozwinięta", toastInt: "Intuicja potwierdzona",
    toastBrief: "Skrót podstawy", toastTr: "Transfer zaliczony", toastLvl: "Awans poziomu!"
  },
  es: {
    sub: "Despliega los pasos omitidos en cualquier texto",
    steps: "PASOS",
    paste: "+ Pegar o subir archivo",
    drawerKicker: "Análisis IA en vivo",
    drawerTitle: "Pega texto o adjunta apuntes",
    dropLabel: "Pulsa o suelta un archivo (.txt, .md, .pdf)",
    dropSub: "Máx. 2 MB PDF / 200 KB texto · procesado en tu navegador",
    pdfReading: "Leyendo PDF...",
    fileErrType: "Solo se admiten archivos .txt, .md y .pdf.",
    fileErrSize: "El archivo supera el límite (2 MB PDF, 200 KB texto).",
    fileTrimmed: "Se extrajeron los primeros 2400 caracteres.",
    placeholder: "O pega un párrafo denso de un libro o respuesta de IA...",
    fillSample: "Probar ejemplo cuántico",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Cerrar",
    scanBtn: "Mapear pasos →",
    scanning: "Analizando...",
    kickerSample: "Ejemplo interactivo",
    kickerAI: "Mapa IA en vivo",
    gapBtn: "Abrir paso omitido",
    openTag: "ABRIR",
    l1: "Nivel 1 · Puente oculto",
    check: "Comprobación rápida:",
    wrong: "Casi — revisa el Nivel 1 y prueba la otra opción.",
    l2: "Nivel 2 · Mecanismo completo",
    radar: "Bloqueo principal",
    waitTitle: "Pulsa la barra burdeos",
    waitDesc: "Abre el hueco entre frases para ver qué base te faltaba realmente.",
    briefBtn: "Explicar esta base (30s) →",
    briefLoading: "Cargando...",
    briefTag: "Resumen en 30s",
    analogy: "Analogía", rule: "Regla", example: "Ejemplo",
    trTag: "Transfer Check",
    trLock: "Se desbloquea tras superar el Nivel 2.",
    trTitle: "Otro contexto, misma regla",
    trOk: "✓ ¡Acertaste! Transferencia verificada.",
    trBad: "✕ Ojo con la regla:",
    errShort: "Pega al menos 2 frases (25+ caracteres).",
    errLong: "Recorta el texto a máximo 2400 caracteres.",
    errLocal: "La IA en vivo funciona en Vercel. Los 3 ejemplos funcionan sin conexión.",
    profKicker: "Perfil local · Sin registro",
    profTitle: "Tu progreso",
    profXp: "XP Total", profRank: "Rango", profStreak: "Racha", profNext: "Siguiente nivel en",
    profBlockers: "Bloqueos frecuentes", profHistory: "Mapas guardados",
    profEmptyBlockers: "Abre un hueco para registrar tus bloqueos.",
    profEmptyHist: "Analiza un texto o PDF para guardarlo aquí.",
    profExport: "Exportar (.json)", profImport: "Importar (.json)", profReset: "Reiniciar",
    profResetConfirm: "¿Borrar todo el XP, racha e historial de este dispositivo?",
    toastTerm: "Término aclarado", toastGap: "Hueco abierto", toastInt: "Intuición confirmada",
    toastBrief: "Resumen leído", toastTr: "Transferencia lograda", toastLvl: "¡Subiste de nivel!"
  },
  de: {
    sub: "Verborgene Schritte in jedem Text aufdecken",
    steps: "SCHRITTE",
    paste: "+ Text oder Datei",
    drawerKicker: "Live KI-Analyse",
    drawerTitle: "Text einfügen oder Datei anhängen",
    dropLabel: "Datei wählen oder hier ablegen (.txt, .md, .pdf)",
    dropSub: "Max. 2 MB PDF / 200 KB Text · lokal im Browser verarbeitet",
    pdfReading: "Lese PDF...",
    fileErrType: "Nur .txt, .md und .pdf werden unterstützt.",
    fileErrSize: "Datei zu groß (max. 2 MB PDF, 200 KB Text).",
    fileTrimmed: "Erste 2400 Zeichen extrahiert.",
    placeholder: "Oder einen komplizierten Absatz einfügen...",
    fillSample: "Quanten-Beispiel testen",
    sampleText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Schließen",
    scanBtn: "Schritte finden →",
    scanning: "Analysiere...",
    kickerSample: "Interaktives Beispiel",
    kickerAI: "Live KI-Karte",
    gapBtn: "Übersprungenen Schritt öffnen",
    openTag: "ÖFFNEN",
    l1: "Stufe 1 · Fehlende Brücke",
    check: "Kurzer Check:",
    wrong: "Nicht ganz — lies Stufe 1 noch einmal und wähle die andere Option.",
    l2: "Stufe 2 · Voller Mechanismus",
    radar: "Kernblockade",
    waitTitle: "Klicke auf die rote Lücke",
    waitDesc: "Öffne die Lücke im Text, um zu sehen, welche Grundlage wirklich gefehlt hat.",
    briefBtn: "Grundlage erklären (30s) →",
    briefLoading: "Lädt...",
    briefTag: "30-Sekunden-Überblick",
    analogy: "Analogie", rule: "Regel", example: "Beispiel",
    trTag: "Transfer Check",
    trLock: "Wird nach Stufe 2 freigeschaltet.",
    trTitle: "Neuer Kontext, gleiche Regel",
    trOk: "✓ Richtig — Transfer bestätigt!",
    trBad: "✕ Beachte die Regel:",
    errShort: "Bitte mindestens 2 Sätze einfügen (25+ Zeichen).",
    errLong: "Bitte Text auf maximal 2400 Zeichen kürzen.",
    errLocal: "Live-KI läuft auf Vercel. Die 3 Beispiele funktionieren lokal.",
    profKicker: "Lokales Profil · Ohne Login",
    profTitle: "Dein Lernfortschritt",
    profXp: "Gesamt-XP", profRank: "Rang", profStreak: "Tages-Serie", profNext: "Nächstes Level in",
    profBlockers: "Häufige Lücken", profHistory: "Gespeicherte Karten",
    profEmptyBlockers: "Öffne eine Lücke, um Muster zu verfolgen.",
    profEmptyHist: "Analysiere einen Text oder ein PDF zum Speichern.",
    profExport: "Export (.json)", profImport: "Import (.json)", profReset: "Zurücksetzen",
    profResetConfirm: "Alle lokalen XP, Serien und Verläufe auf diesem Gerät löschen?",
    toastTerm: "Begriff geklärt", toastGap: "Lücke geöffnet", toastInt: "Intuition bestätigt",
    toastBrief: "Kurzüberblick", toastTr: "Transfer bestätigt", toastLvl: "Level aufgestiegen!"
  }
};

const PRESETS = {
  en: [
    {
      id: "bio", tab: "Biology · Brain Power",
      data: {
        title: "How salt creates electricity in your brain",
        sentences: ["Neurons burn ATP energy to pump sodium ions outside.", "This creates an electrical voltage that powers every signal in your brain."],
        jargon: { "ATP": "A tiny cellular battery that spends energy to open a molecular pump.", "sodium ions": "Sodium atoms (like table salt) carrying a +1 electric charge." },
        gaps: [{ after_sentence: 0, gap_label: "Why pumping sodium ions builds voltage", level1_bridge: "Every sodium ion carries a (+) charge. Pushing many outside leaves (+) outside and (−) inside.", check_question: "When a thin wall separates (+) and (−) charges, what forms between them?", options: [{ text: "Electrical voltage (like a battery)", correct: true }, { text: "Friction heat between atoms", correct: false }], level2_deep: "When a channel opens, (+) ions rush back in—that sudden burst of charge is a nerve impulse!", root_cause: "Physics · Charge (+ / −) & Voltage", root_tip: "Biology wasn't the blocker—the textbook skipped linking separated charges to voltage." }],
        prereq_lesson: { analogy: "50 positive magnets behind a door build tension to rush back.", core_rule: "Separated (+) and (−) = voltage.", mini_example: "An AA battery works the same way." },
        transfer_check: { question: "In a storm cloud, (+) gathers at the top and (−) below. What happens at extreme separation?", options: [{ text: "Voltage builds until lightning strikes", correct: true }, { text: "Charges vanish silently", correct: false }], explanation: "Lightning is the exact same sudden rush of separated charges." }
      }
    },
    {
      id: "eco", tab: "Economics · Inflation",
      data: {
        title: "How bank rates cool grocery prices",
        sentences: ["Today the central bank raised interest rates by 1%.", "Within months, everyday store prices stop rising as fast."],
        jargon: { "interest rates": "The price of borrowing money—higher rates raise loan bills and reward saving." },
        gaps: [{ after_sentence: 0, gap_label: "How a bank rate slows store prices", level1_bridge: "Higher rates = costlier loans for families and businesses, leaving less cash to spend.", check_question: "When shoppers spend less, yet stores must sell stock, what happens to price hikes?", options: [{ text: "Hikes slow down or discounts appear", correct: true }, { text: "Stores hike prices even faster", correct: false }], level2_deep: "Cooler demand stops companies from easily pushing prices higher.", root_cause: "Economics · Demand & Cost of Money", root_tip: "Headlines skip the entire middle chain of loan costs and spending." }],
        prereq_lesson: { analogy: "Double the auction entry fee and half the bidders leave.", core_rule: "Less money chasing the same goods eases prices.", mini_example: "Higher mortgages mean fewer restaurant visits." },
        transfer_check: { question: "If mortgage rates fell from 7% to 2%, what happens to home prices?", options: [{ text: "More buyers borrow → prices rise", correct: true }, { text: "Prices fall because loans are cheap", correct: false }], explanation: "Cheaper loans inject more money into the same housing supply." }
      }
    },
    {
      id: "ai", tab: "AI · Letter Counting",
      data: {
        title: "Why AI miscounts 'r' in 'strawberry'",
        sentences: ["Language models read text as tokens instead of single letters.", "That is why AI writes essays yet miscounts the 'r's in 'strawberry'."],
        jargon: { "tokens": "Chunks of letters glued together (['str', 'aw', 'berry']) stored as numeric IDs." },
        gaps: [{ after_sentence: 0, gap_label: "Why glued chunks blind letter counting", level1_bridge: "A tokenizer turns 'strawberry' into 3 numbers: [496, 675, 19772]. AI never sees 10 separate letters!", check_question: "Seeing only ID #19772, can you directly count the 'r's inside it?", options: [{ text: "No — you have to guess from memory", correct: true }, { text: "Yes — IDs store every letter count", correct: false }], level2_deep: "Unless AI spells it out letter-by-letter first, it is guessing statistically.", root_cause: "CS · Tokenization Abstraction", root_tip: "It's not 'dumb AI'—the input format hides individual characters." }],
        prereq_lesson: { analogy: "Barcodes on a menu: #42 means Burger, but hides the spelling.", core_rule: "Compression speeds up work but hides details.", mini_example: "'playing' = ['play', 'ing'] (2 tokens)." },
        transfer_check: { question: "An MP3 drops ultrasonic frequencies. What happens when a bat-science app reads that MP3?", options: [{ text: "It fails — details were dropped upfront", correct: true }, { text: "It recovers them cleanly", correct: false }], explanation: "Once encoding strips raw details, downstream tools cannot see them." }
      }
    }
  ],
  pl: [
    {
      id: "bio", tab: "Biologia · Prąd w mózgu",
      data: {
        title: "Jak sól tworzy prąd w mózgu",
        sentences: ["Komórki nerwowe zużywają energię ATP, aby wypompowywać jony sodu na zewnątrz.", "W ten sposób powstaje napięcie elektryczne, które napędza każdy impuls w Twoim mózgu."],
        jargon: { "ATP": "Mała bateryjka w komórce — oddaje energię, żeby otworzyć pompkę w błonie.", "jony sodu": "Atomy sodu (jak w soli), ale z ładunkiem elektrycznym +1." },
        gaps: [{ after_sentence: 0, gap_label: "Dlaczego wyrzucanie sodu tworzy napięcie", level1_bridge: "Każdy jon sodu niesie plus (+). Gdy komórka wypchnie ich dużo na zewnątrz, za ścianką zbiera się (+), a w środku zostaje minus (−).", check_question: "Gdy cienka błona rozdziela plusy (+) od minusów (−), co powstaje między nimi?", options: [{ text: "Napięcie elektryczne (jak w baterii)", correct: true }, { text: "Ciepło z tarcia atomów", correct: false }], level2_deep: "Gdy otworzy się kanał, te plusy z zewnątrz wracają z hukiem do środka — właśnie ten ruch to impuls nerwowy!", root_cause: "Fizyka · Ładunek (+ / −) i napięcie", root_tip: "Nie blokowała Cię biologia — podręcznik pominął, że rozdzielenie plusów i minusów tworzy napięcie." }],
        prereq_lesson: { analogy: "50 dodatnich magnesów za drzwiami tworzy napięcie, żeby wrócić.", core_rule: "Rozdzielone (+) i (−) = napięcie.", mini_example: "Zwykła bateria AA działa tak samo." },
        transfer_check: { question: "W chmurze burzowej (+) zbiera się u góry, (−) na dole. Co się dzieje przy ogromnej różnicy?", options: [{ text: "Rośnie napięcie i uderza piorun", correct: true }, { text: "Ładunki znikają bez prądu", correct: false }], explanation: "Piorun to ten sam gwałtowny powrót rozdzielonych ładunków." }
      }
    },
    {
      id: "eco", tab: "Ekonomia · Inflacja",
      data: {
        title: "Co procent w banku ma do ceny chleba",
        sentences: ["Bank centralny podniósł dziś stopy procentowe o jeden punkt procentowy.", "Dzięki temu za kilka miesięcy ceny w sklepach przestaną tak szybko rosnąć."],
        jargon: { "stopy procentowe": "Cena pożyczania pieniędzy — gdy rosną, drożeją raty kredytów i zyskują lokaty." },
        gaps: [{ after_sentence: 0, gap_label: "Co procent w banku ma do ceny chleba", level1_bridge: "Droższe kredyty = wyższe raty dla rodzin i firm. Zostaje mniej wolnej gotówki na zakupy.", check_question: "Gdy klientów ubywa, a sklepy muszą sprzedać towar, co robią z podwyżkami cen?", options: [{ text: "Hamują podwyżki albo robią rabaty", correct: true }, { text: "Podnoszą ceny jeszcze szybciej", correct: false }], level2_deep: "Spadek popytu chłodzi rynek i zatrzymuje rozpędzone podwyżki.", root_cause: "Ekonomia · Popyt i koszt pieniądza", root_tip: "Wiadomości skaczą z początku na koniec, wycinając cały mechanizm rat i zakupów." }],
        prereq_lesson: { analogy: "Gdy bilet na aukcję drożeje 2×, połowa kupców odpada.", core_rule: "Mniej pieniędzy na te same towary = wolniejsze ceny.", mini_example: "Rata rośnie o 600 zł → mniej wyjść do restauracji." },
        transfer_check: { question: "Gdyby raty kredytów nagle spadły z 7% na 2%, co stałoby się z cenami mieszkań?", options: [{ text: "Więcej kupujących → ceny rosną", correct: true }, { text: "Ceny spadają, bo kredyt tańszy", correct: false }], explanation: "Tańszy kredyt wrzuca więcej pieniędzy w ten sam rynek mieszkań." }
      }
    },
    {
      id: "ai", tab: "AI · Czemu myli litery",
      data: {
        title: "Czemu AI źle liczy litery w 'strawberry'",
        sentences: ["Modele językowe czytają tekst jako tokeny, a nie pojedyncze litery.", "Dlatego AI potrafi pisać eseje, a myli się w liczbie liter 'r' w słowie 'strawberry'."],
        jargon: { "tokeny": "Sklejone kawałki wyrazów (np. ['str', 'aw', 'berry']) zapisane jako numery ID." },
        gaps: [{ after_sentence: 0, gap_label: "Czemu sklejone kawałki oślepiają model", level1_bridge: "Tokenizer zamienia 'strawberry' na 3 liczby: [496, 675, 19772]. AI w ogóle nie widzi 10 osobnych liter!", check_question: "Jeśli widzisz sam kod #19772 zamiast liter, czy możesz wprost policzyć w nim litery 'r'?", options: [{ text: "Nie — trzeba zgadywać z pamięci", correct: true }, { text: "Tak — ID zawsze liczy każdą literę", correct: false }], level2_deep: "Dopóki AI nie przeliteruje słowa znak po znaku, po prostu zgaduje wynik statystycznie.", root_cause: "Informatyka · Tokenizacja danych", root_tip: "To nie 'głupie AI' — format danych na wejściu chowa przed modelem pojedyncze litery." }],
        prereq_lesson: { analogy: "Jak menu z kodami kreskowymi zamiast nazw — z kodu nie policzysz liter.", core_rule: "Kompresja przyspiesza, ale ukrywa szczegóły.", mini_example: "'playing' = ['play', 'ing'] (2 tokeny)." },
        transfer_check: { question: "Plik MP3 usuwa ultradźwięki. Co się stanie, gdy aplikacja dla nietoperzy sprawdzi taki MP3?", options: [{ text: "Nie zadziała — szczegóły zniknęły na starcie", correct: true }, { text: "Odzyska je bez problemu", correct: false }], explanation: "Gdy kodowanie usunie detal na początku, program już go nie zobaczy." }
      }
    }
  ],
  es: [
    {
      id: "bio", tab: "Biología · Energía cerebral",
      data: {
        title: "Cómo la sal crea electricidad cerebral",
        sentences: ["Las neuronas usan energía ATP para bombear iones de sodio hacia fuera.", "Esto genera un voltaje eléctrico que impulsa cada señal de tu cerebro."],
        jargon: { "ATP": "Mini batería celular que libera energía para abrir una bomba molecular.", "iones de sodio": "Átomos de sodio con carga eléctrica positiva (+1)." },
        gaps: [{ after_sentence: 0, gap_label: "Por qué bombear sodio crea voltaje", level1_bridge: "Cada ion de sodio tiene carga (+). Expulsarlos deja el exterior positivo (+) y el interior negativo (−).", check_question: "Cuando una barrera separa cargas (+) y (−), ¿qué se forma entre ellas?", options: [{ text: "Voltaje eléctrico (como una batería)", correct: true }, { text: "Calor por fricción atómica", correct: false }], level2_deep: "Al abrirse un canal, las cargas (+) entran de golpe: ese pulso es el impulso nervioso.", root_cause: "Física · Carga (+ / −) y voltaje", root_tip: "El bloqueo no era biología: faltaba conectar cargas separadas con voltaje." }],
        prereq_lesson: { analogy: "50 imanes positivos tras una puerta generan presión para volver.", core_rule: "Cargas (+) y (−) separadas = voltaje.", mini_example: "Una pila AA funciona igual." },
        transfer_check: { question: "En una tormenta se separan cargas (+) arriba y (−) abajo. ¿Qué pasa al extremo?", options: [{ text: "Crece el voltaje y cae un rayo", correct: true }, { text: "Desaparecen en silencio", correct: false }], explanation: "Un rayo es exactamente ese retorno brusco de cargas separadas." }
      }
    },
    {
      id: "eco", tab: "Economía · Inflación",
      data: {
        title: "Cómo las tasas frenan los precios",
        sentences: ["El banco central subió hoy los tipos de interés un 1%.", "En unos meses, los precios en tiendas dejan de subir tan rápido."],
        jargon: { "tipos de interés": "El precio de pedir prestado; al subir, encarecen créditos e hipotecas." },
        gaps: [{ after_sentence: 0, gap_label: "Cómo una tasa afecta al supermercado", level1_bridge: "Tipos más altos encarecen préstamos, dejando menos dinero disponible para gastar.", check_question: "Cuando se compra menos pero hay que vender inventario, ¿qué ocurre con las subidas?", options: [{ text: "Se frenan o aparecen descuentos", correct: true }, { text: "Suben aún más rápido", correct: false }], level2_deep: "Menor demanda enfría la economía y desacelera la inflación.", root_cause: "Economía · Demanda y costo del dinero", root_tip: "Las noticias saltan toda la cadena intermedia de cuotas y gasto." }],
        prereq_lesson: { analogy: "Si doblas la entrada a una subasta, la mitad se retira.", core_rule: "Menos dinero tras los mismos bienes frena precios.", mini_example: "Hipotecas altas = menos salidas a cenar." },
        transfer_check: { question: "Si las hipotecas bajaran del 7% al 2%, ¿qué pasaría con las viviendas?", options: [{ text: "Más compradores → suben precios", correct: true }, { text: "Bajan por el crédito barato", correct: false }], explanation: "Crédito barato mete más demanda en la misma oferta de casas." }
      }
    },
    {
      id: "ai", tab: "IA · Contar letras",
      data: {
        title: "Por qué la IA falla contando 'r' en 'strawberry'",
        sentences: ["Los modelos de lenguaje leen texto como tokens en vez de letras sueltas.", "Por eso la IA escribe ensayos pero cuenta mal las 'r' en 'strawberry'."],
        jargon: { "tokens": "Bloques de letras unidos (['str', 'aw', 'berry']) guardados como IDs numéricos." },
        gaps: [{ after_sentence: 0, gap_label: "Por qué los bloques ocultan las letras", level1_bridge: "El tokenizador vuelve 'strawberry' en 3 números: [496, 675, 19772]. Nunca ve 10 letras sueltas.", check_question: "Viendo solo el ID #19772, ¿puedes contar directamente las 'r'?", options: [{ text: "No — debes adivinar de memoria", correct: true }, { text: "Sí — el ID guarda cada conteo", correct: false }], level2_deep: "Si no deletrea primero, solo estima el resultado estadísticamente.", root_cause: "Computación · Tokenización", root_tip: "El formato de entrada oculta los caracteres individuales." }],
        prereq_lesson: { analogy: "Códigos de barras en un menú: #42 es Burger pero oculta sus letras.", core_rule: "Comprimir acelera pero oculta detalles.", mini_example: "'playing' = ['play', 'ing'] (2 tokens)." },
        transfer_check: { question: "Un MP3 elimina ultrasonidos. ¿Qué pasa si una app de murciélagos analiza ese MP3?", options: [{ text: "Falla — esos datos se borraron", correct: true }, { text: "Los recupera igual", correct: false }], explanation: "Si la codificación quita un detalle al inicio, no se puede ver después." }
      }
    }
  ],
  de: [
    {
      id: "bio", tab: "Biologie · Gehirnstrom",
      data: {
        title: "Wie Salz Strom im Gehirn erzeugt",
        sentences: ["Neuronen nutzen ATP-Energie, um Natriumionen nach außen zu pumpen.", "Dadurch entsteht elektrische Spannung, die jedes Signal im Gehirn antreibt."],
        jargon: { "ATP": "Eine kleine Zellbatterie, die Energie für molekulare Pumpen liefert.", "Natriumionen": "Natriumatome mit positiver elektrischer Ladung (+1)." },
        gaps: [{ after_sentence: 0, gap_label: "Warum Natriumpumpen Spannung bauen", level1_bridge: "Jedes Ion trägt (+). Werden viele hinausgepumpt, ist außen (+) und innen (−).", check_question: "Wenn eine Wand (+) und (−) trennt, was entsteht dazwischen?", options: [{ text: "Elektrische Spannung (wie eine Batterie)", correct: true }, { text: "Reibungswärme zwischen Atomen", correct: false }], level2_deep: "Öffnet sich ein Kanal, strömt (+) zurück — das ist der Nervenimpuls.", root_cause: "Physik · Ladung (+ / −) & Spannung", root_tip: "Nicht Biologie war die Hürde, sondern getrennte Ladungen mit Spannung zu verbinden." }],
        prereq_lesson: { analogy: "50 Plus-Magnete hinter einer Tür erzeugen Druck zurück.", core_rule: "Getrennte (+) und (−) = Spannung.", mini_example: "Eine AA-Batterie funktioniert genauso." },
        transfer_check: { question: "In einer Gewitterwolke ist oben (+) und unten (−). Was passiert im Extremfall?", options: [{ text: "Spannung steigt bis ein Blitz einschlägt", correct: true }, { text: "Sie verschwinden lautlos", correct: false }], explanation: "Ein Blitz ist derselbe plötzliche Ausgleich getrennter Ladungen." }
      }
    },
    {
      id: "eco", tab: "Wirtschaft · Inflation",
      data: {
        title: "Wie Zinsen Preise im Laden bremsen",
        sentences: ["Die Zentralbank hat heute die Leitzinsen um 1 % erhöht.", "In wenigen Monaten steigen Alltagspreise nicht mehr so schnell."],
        jargon: { "Leitzinsen": "Preis fürs Geldleihen — höhere Zinsen verteuern Kredite." },
        gaps: [{ after_sentence: 0, gap_label: "Wie der Leitzins Brotpreise bremst", level1_bridge: "Höhere Zinsen bedeuten teurere Kredite und weniger verfügbares Geld zum Ausgeben.", check_question: "Wenn weniger gekauft wird, Läden aber verkaufen müssen — was passiert mit Preisen?", options: [{ text: "Anstiege bremsen oder es gibt Rabatte", correct: true }, { text: "Sie steigen noch schneller", correct: false }], level2_deep: "Weniger Nachfrage kühlt die Inflation Schritt für Schritt ab.", root_cause: "Wirtschaft · Nachfrage & Geldpreis", root_tip: "Schlagzeilen lassen die ganze Mittelkette aus Krediten und Konsum weg." }],
        prereq_lesson: { analogy: "Verdoppelt sich der Auktionseintritt, gehen die Hälfte der Bieter.", core_rule: "Weniger Geld für gleiche Waren bremst Preise.", mini_example: "Höhere Raten = weniger Restaurantbesuche." },
        transfer_check: { question: "Fallen Bauzinsen von 7 % auf 2 %, was passiert meist mit Hauspreisen?", options: [{ text: "Mehr Käufer → Preise steigen", correct: true }, { text: "Preise fallen durch billige Kredite", correct: false }], explanation: "Billigere Kredite lenken mehr Geld auf dasselbe Angebot." }
      }
    },
    {
      id: "ai", tab: "KI · Buchstaben zählen",
      data: {
        title: "Warum KI die 'r' in 'strawberry' verzählt",
        sentences: ["Sprachmodelle lesen Text als Tokens statt als einzelne Buchstaben.", "Darum schreibt KI Aufsätze, verzählt sich aber bei 'r' in 'strawberry'."],
        jargon: { "Tokens": "Zusammengefasste Buchstabenblöcke (['str', 'aw', 'berry']) als Zahlen-IDs." },
        gaps: [{ after_sentence: 0, gap_label: "Warum Blöcke das Zählen erschweren", level1_bridge: "Ein Tokenizer macht aus 'strawberry' 3 Zahlen: [496, 675, 19772]. Die KI sieht keine 10 Zeichen!", check_question: "Mit nur der ID #19772: kannst du die 'r' direkt zählen?", options: [{ text: "Nein — du musst aus Mustern raten", correct: true }, { text: "Ja — die ID enthält alle Zahlen", correct: false }], level2_deep: "Ohne es erst zu buchstabieren, schätzt das Modell nur statistisch.", root_cause: "Informatik · Tokenisierung", root_tip: "Das Eingabeformat versteckt schlicht die einzelnen Zeichen." }],
        prereq_lesson: { analogy: "Barcodes auf der Speisekarte: #42 heißt Burger, versteckt aber die Buchstaben.", core_rule: "Kompression beschleunigt, versteckt aber Details.", mini_example: "'playing' = ['play', 'ing'] (2 Tokens)." },
        transfer_check: { question: "Ein MP3 entfernt Ultraschall. Was macht eine Fledermaus-App mit diesem MP3?", options: [{ text: "Sie scheitert — Details fehlen", correct: true }, { text: "Sie stellt sie wieder her", correct: false }], explanation: "Einmal entfernte Daten sind für spätere Analysen weg." }
      }
    }
  ]
};

// ---------------- LOCAL PROFILE & XP ---------------- //
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function defaultProfile() {
  return { xp: 0, streak: 0, lastDay: "", earnedKeys: [], blockers: {}, history: [] };
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return defaultProfile();
    const p = JSON.parse(raw);
    return { ...defaultProfile(), ...p, earnedKeys: Array.isArray(p.earnedKeys) ? p.earnedKeys : [], blockers: p.blockers || {}, history: Array.isArray(p.history) ? p.history : [] };
  } catch {
    return defaultProfile();
  }
}

let profile = loadProfile();
function saveProfile() {
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch {}
}

function getLevelInfo(xp) {
  let lvl = 1;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].min) lvl = i + 1;
  }
  const curMin = LEVELS[lvl - 1].min;
  const nextMin = LEVELS[lvl]?.min || null;
  const pct = nextMin ? Math.min(100, Math.round(((xp - curMin) / (nextMin - curMin)) * 100)) : 100;
  return { lvl, name: LEVELS[lvl - 1].label[lang] || LEVELS[lvl - 1].label.en, nextMin, pct };
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("xp-toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
}

function bumpStreak() {
  const today = todayStr();
  if (profile.lastDay === today) return;
  const y = new Date();
  y.setDate(y.getDate() - 1);
  const yStr = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, "0")}-${String(y.getDate()).padStart(2, "0")}`;
  profile.streak = profile.lastDay === yStr ? (profile.streak || 0) + 1 : 1;
  profile.lastDay = today;
}

function awardXp(key, amount, labelKey) {
  if (profile.earnedKeys.includes(key)) return;
  const beforeLvl = getLevelInfo(profile.xp).lvl;
  profile.earnedKeys.push(key);
  if (profile.earnedKeys.length > 500) profile.earnedKeys = profile.earnedKeys.slice(-500);
  profile.xp += amount;
  bumpStreak();
  saveProfile();
  const afterLvl = getLevelInfo(profile.xp).lvl;
  const t = UI[lang] || UI.en;
  const extra = afterLvl > beforeLvl ? ` · ${t.toastLvl} LVL ${afterLvl}` : "";
  showToast(`+${amount} XP · ${t[labelKey]}${extra}`);
}

function recordBlocker(key, rootCause) {
  if (!rootCause || profile.earnedKeys.includes(`blk:${key}`)) return;
  profile.earnedKeys.push(`blk:${key}`);
  profile.blockers[rootCause] = (profile.blockers[rootCause] || 0) + 1;
  saveProfile();
}

function saveHistory(id, title, data) {
  profile.history = profile.history.filter(h => h.id !== id);
  profile.history.unshift({ id, title: title || "Custom map", date: todayStr(), lang, data });
  if (profile.history.length > 10) profile.history = profile.history.slice(0, 10);
  saveProfile();
}

// ---------------- PDF / FILE EXTRACTION ---------------- //
let pdfJsPromise = null;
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

async function extractPdfText(file) {
  const lib = await loadPdfJs();
  const buf = await file.arrayBuffer();
  const pdf = await lib.getDocument({ data: buf }).promise;
  let text = "";
  const pages = Math.min(pdf.numPages, 6);
  for (let i = 1; i <= pages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map(it => it.str).join(" ") + " ";
    if (text.length >= MAX_CHARS) break;
  }
  return text.replace(/\s+/g, " ").trim();
}

// ---------------- SVG DIAGRAMS ---------------- //
function getStageSvg(id, open, unlocked, lang, isCustom) {
  if (isCustom) {
    const l0 = lang === "pl" ? "TEKST" : lang === "es" ? "TEXTO" : lang === "de" ? "TEXT" : "TEXT";
    const l1 = lang === "pl" ? "LUKA" : lang === "es" ? "BRECHA" : lang === "de" ? "LÜCKE" : "GAP";
    const l2 = lang === "pl" ? "ZASADA" : lang === "es" ? "REGLA" : lang === "de" ? "REGEL" : "RULE";
    return {
      svg: `<svg viewBox="0 0 500 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="484" height="80" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>
        <rect x="34" y="30" width="110" height="40" rx="9" fill="var(--ink)"/>
        <text x="89" y="55" font-size="12" font-family="IBM Plex Mono" font-weight="600" fill="var(--bg)" text-anchor="middle">01 ${l0}</text>
        <line x1="144" y1="50" x2="195" y2="50" stroke="${open ? "var(--burg)" : "var(--line)"}" stroke-width="2.5"/>
        <rect x="195" y="30" width="110" height="40" rx="9" fill="${open ? "var(--burg)" : "var(--card)"}" stroke="var(--burg)" stroke-width="2"/>
        <text x="250" y="55" font-size="12" font-family="IBM Plex Mono" font-weight="600" fill="${open ? "#fff" : "var(--burg)"}" text-anchor="middle">L1 ${l1}</text>
        <line x1="305" y1="50" x2="356" y2="50" stroke="${unlocked ? "var(--ok)" : "var(--line)"}" stroke-width="2.5"/>
        <rect x="356" y="30" width="110" height="40" rx="9" fill="${unlocked ? "var(--ok)" : "var(--card)"}" stroke="${unlocked ? "var(--ok)" : "var(--line)"}" stroke-width="2"/>
        <text x="411" y="55" font-size="12" font-family="IBM Plex Mono" font-weight="600" fill="${unlocked ? "#fff" : "var(--muted)"}" text-anchor="middle">L2 ${l2}</text>
      </svg>`,
      cap: unlocked
        ? (lang === "pl" ? "Pełny łańcuch rozumowania odblokowany" : "Full reasoning chain unlocked")
        : (lang === "pl" ? "Kliknij bordowy pasek niżej, żeby odsłonić ukryty krok" : "Open the burgundy gap below to unlock the bridge")
    };
  }
  if (id === "bio") {
    const rightLabel = lang === "pl" ? "ZEWNĄTRZ (+)" : lang === "es" ? "EXTERIOR (+)" : lang === "de" ? "AUSSEN (+)" : "OUTSIDE (+)";
    const leftLabel = lang === "pl" ? "ŚRODEK (−)" : lang === "es" ? "INTERIOR (−)" : lang === "de" ? "INNEN (−)" : "INSIDE (−)";
    const voltText = unlocked ? (lang === "pl" ? "NAPIĘCIE!" : lang === "es" ? "¡VOLTAJE!" : lang === "de" ? "SPANNUNG!" : "VOLTAGE!") : (open ? "+ / −" : "ATP → ?");
    return {
      svg: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="484" height="100" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>
        <rect x="242" y="14" width="16" height="92" rx="4" fill="var(--burg)"/>
        <text x="115" y="32" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${open ? leftLabel : "CELL"}</text>
        <text x="385" y="32" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${open ? rightLabel : "OUT"}</text>
        <g fill="${open ? "var(--burg-bright)" : "var(--ink)"}">
          <circle cx="${open ? 320 : 120}" cy="62" r="14"/><text x="${open ? 320 : 120}" y="66" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text>
          <circle cx="${open ? 368 : 165}" cy="80" r="14"/><text x="${open ? 368 : 165}" y="84" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text>
          <circle cx="${open ? 415 : 85}" cy="58" r="14"/><text x="${open ? 415 : 85}" y="62" font-size="13" fill="#fff" font-weight="700" text-anchor="middle">+</text>
        </g>
        ${open ? `<text x="115" y="75" font-size="22" font-weight="800" fill="var(--burg)" text-anchor="middle">−  −  −</text>` : ""}
        <rect x="206" y="45" width="88" height="28" rx="7" fill="${unlocked ? "var(--ok)" : "var(--card)"}" stroke="${unlocked ? "var(--ok)" : "var(--ink)"}" stroke-width="1.8"/>
        <text x="250" y="63" font-size="11" font-family="IBM Plex Mono" font-weight="600" fill="${unlocked ? "#fff" : "var(--ink)"}" text-anchor="middle">${voltText}</text>
      </svg>`,
      cap: open ? (lang === "pl" ? "Rozdzielone jony (+) i (−) tworzą różnicę napięć" : "Separated (+) and (−) ions build voltage") : (lang === "pl" ? "Kliknij bordowy pasek niżej, żeby wypompować jony!" : "Click the burgundy bar below to pump the ions!")
    };
  }
  if (id === "eco") {
    const h1 = open ? 76 : 36, h2 = open ? 28 : 66, h3 = unlocked ? 26 : (open ? 48 : 74);
    return {
      svg: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="484" height="100" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>
        <rect x="82" y="${94 - h1}" width="72" height="${h1}" rx="6" fill="var(--burg)"/>
        <rect x="214" y="${94 - h2}" width="72" height="${h2}" rx="6" fill="var(--ink)"/>
        <rect x="346" y="${94 - h3}" width="72" height="${h3}" rx="6" fill="${unlocked ? "var(--ok)" : "var(--muted)"}"/>
        <text x="118" y="106" font-size="10" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"STOPY ↑":lang==="es"?"TASAS ↑":lang==="de"?"ZINSEN ↑":"RATES ↑"}</text>
        <text x="250" y="106" font-size="10" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"ZAKUPY":lang==="es"?"GASTO":lang==="de"?"KONSUM":"SPENDING"}</text>
        <text x="382" y="106" font-size="10" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"INFLACJA":lang==="es"?"INFLACIÓN":lang==="de"?"INFLATION":"INFLATION"}</text>
        <text x="184" y="64" font-size="18" fill="var(--burg)" text-anchor="middle">→</text>
        <text x="316" y="64" font-size="18" fill="var(--ink)" text-anchor="middle">→</text>
      </svg>`,
      cap: unlocked ? (lang === "pl" ? "Wyższe stopy → mniejszy popyt → wolniejsze ceny" : "Higher rates → lower spending → cooler inflation") : (lang === "pl" ? "Otwórz lukę, żeby zobaczyć jak przesuwają się słupki" : "Open the gap to watch the chain move")
    };
  }
  return {
    svg: `<svg viewBox="0 0 500 116" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="10" width="484" height="96" rx="12" fill="none" stroke="var(--line)" stroke-width="1.5"/>
      ${!open ? `
        <text x="250" y="56" font-size="28" font-family="IBM Plex Mono" font-weight="600" fill="var(--ink)" letter-spacing="6" text-anchor="middle">strawberry</text>
        <text x="250" y="84" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"Jak widzisz to słowo TY (10 liter)":"How YOU see it (10 letters)"}</text>
      ` : `
        <rect x="46" y="28" width="118" height="44" rx="10" fill="var(--burg)"/>
        <rect x="178" y="28" width="102" height="44" rx="10" fill="var(--ink)"/>
        <rect x="294" y="28" width="160" height="44" rx="10" fill="${unlocked ? "var(--ok)" : "var(--burg-bright)"}"/>
        <text x="105" y="55" font-size="17" font-family="IBM Plex Mono" font-weight="600" fill="#fff" text-anchor="middle">"str" #496</text>
        <text x="229" y="55" font-size="17" font-family="IBM Plex Mono" font-weight="600" fill="var(--bg)" text-anchor="middle">"aw" #675</text>
        <text x="374" y="55" font-size="16" font-family="IBM Plex Mono" font-weight="600" fill="#fff" text-anchor="middle">"berry" #19772</text>
        <text x="250" y="92" font-size="11" font-family="IBM Plex Mono" fill="var(--muted)" text-anchor="middle">${lang==="pl"?"Jak widzi to AI (3 sklejone liczby ID!)":"How AI sees it (3 numeric chunk IDs!)"}</text>
      `}
    </svg>`,
    cap: open ? (lang === "pl" ? "AI nie dostaje osobnych liter — dostaje 3 kody" : "AI doesn't get 10 letters — only 3 IDs") : (lang === "pl" ? "Rozwiń lukę, żeby zobaczyć co widzi AI" : "Zoom in to see how AI actually slices this word")
  };
}

// ---------------- APP STATE & DOM ---------------- //
let lang = localStorage.getItem("gz_lang") || "en";
let theme = localStorage.getItem("gz_theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
let curId = "bio";
let currentCustomId = "";
let currentData = PRESETS[lang][0].data;
let st = { terms: new Set(), openGaps: new Set(), deepGaps: new Set(), wrong: {}, brief: null, briefLoading: false, tr: null };

const resetState = () => { st = { terms: new Set(), openGaps: new Set(), deepGaps: new Set(), wrong: {}, brief: null, briefLoading: false, tr: null }; };
const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const docKey = () => (curId === "custom" ? currentCustomId || "custom" : curId);

const drawer = document.getElementById("custom-drawer");
const profileDrawer = document.getElementById("profile-drawer");
const customText = document.getElementById("custom-text");
const analyzeBtn = document.getElementById("analyze-btn");
const analyzeStatus = document.getElementById("analyze-status");
const charCountEl = document.getElementById("char-count");
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("file-input");
const fileChip = document.getElementById("file-chip");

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

function renderProfile() {
  const t = UI[lang] || UI.en;
  const info = getLevelInfo(profile.xp);
  document.getElementById("profile-lvl").textContent = `LVL ${info.lvl}`;
  document.getElementById("profile-xp").textContent = `${profile.xp} XP`;
  document.getElementById("profile-kicker").textContent = t.profKicker;
  document.getElementById("profile-title").textContent = t.profTitle;
  document.getElementById("close-profile-btn").textContent = t.close;

  const blockers = Object.entries(profile.blockers).sort((a, b) => b[1] - a[1]);
  const nextText = info.nextMin ? `${info.nextMin - profile.xp} XP` : "MAX";

  document.getElementById("profile-body").innerHTML = `
    <div class="profile-grid">
      <div class="stat-tile"><span class="kicker ink">${esc(t.profXp)}</span><div class="stat-val">${profile.xp}</div></div>
      <div class="stat-tile"><span class="kicker">${esc(t.profRank)}</span><div class="stat-val">LVL ${info.lvl} · ${esc(info.name)}</div></div>
      <div class="stat-tile"><span class="kicker ok">${esc(t.profStreak)}</span><div class="stat-val">🔥 ${profile.streak || 0}</div></div>
      <div class="stat-tile"><span class="kicker ink">${esc(t.profNext)}</span><div class="stat-val">${nextText}</div></div>
    </div>
    <div class="xp-bar"><div class="xp-fill" style="width:${info.pct}%"></div></div>
    <div class="profile-cols">
      <div class="list-box">
        <span class="kicker">${esc(t.profBlockers)}</span>
        ${blockers.length
          ? blockers.slice(0, 6).map(([name, cnt]) => `<div class="hist-item"><span>${esc(name)}</span><strong>×${cnt}</strong></div>`).join("")
          : `<p class="side-muted" style="margin:6px 0 0">${esc(t.profEmptyBlockers)}</p>`}
      </div>
      <div class="list-box">
        <span class="kicker">${esc(t.profHistory)}</span>
        ${profile.history.length
          ? profile.history.map((h, i) => `<div class="hist-item"><button class="hist-btn" data-hist="${i}">${esc(h.title)}</button><span class="char-count">${esc(h.date)}</span></div>`).join("")
          : `<p class="side-muted" style="margin:6px 0 0">${esc(t.profEmptyHist)}</p>`}
      </div>
    </div>
    <div class="profile-actions">
      <button id="export-prof-btn" class="top-btn">${esc(t.profExport)}</button>
      <label class="top-btn" style="cursor:pointer;">${esc(t.profImport)}<input id="import-prof-input" type="file" accept=".json,application/json" hidden /></label>
      <button id="reset-prof-btn" class="top-btn" style="margin-left:auto;color:var(--burg);">${esc(t.profReset)}</button>
    </div>
  `;

  document.querySelectorAll("[data-hist]").forEach(b => b.onclick = () => {
    const item = profile.history[Number(b.dataset.hist)];
    if (!item) return;
    curId = "custom";
    currentCustomId = item.id;
    currentData = item.data;
    resetState();
    profileDrawer.classList.add("hidden");
    render();
  });

  document.getElementById("export-prof-btn").onclick = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `gapzoom-profile-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  document.getElementById("import-prof-input").onchange = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      if (typeof parsed.xp !== "number") throw new Error("Invalid profile JSON.");
      profile = { ...defaultProfile(), ...parsed };
      saveProfile();
      renderProfile();
      showToast("Profile imported ✓");
    } catch (err) {
      alert(err.message);
    }
  };

  document.getElementById("reset-prof-btn").onclick = () => {
    if (!confirm(t.profResetConfirm)) return;
    profile = defaultProfile();
    saveProfile();
    renderProfile();
  };
}

function render() {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.lang = lang;
  document.getElementById("theme-btn").textContent = theme === "dark" ? "☀" : "☾";

  const t = UI[lang] || UI.en;
  const list = PRESETS[lang] || PRESETS.en;
  const isCustom = curId === "custom";
  const cur = isCustom ? currentData : (list.find(x => x.id === curId) || list[0]).data;
  currentData = cur;

  const anyOpen = st.openGaps.size > 0;
  const anyDeep = st.deepGaps.size > 0;
  const tc = cur.transfer_check;
  const trPassed = st.tr !== null && tc?.options?.[st.tr]?.correct;
  const doneSteps = (anyOpen ? 1 : 0) + (anyDeep ? 1 : 0) + (trPassed ? 1 : 0);

  document.getElementById("brand-sub").textContent = t.sub;
  document.getElementById("progress-lbl").textContent = t.steps;
  document.getElementById("progress-val").textContent = `${doneSteps} / 3`;
  document.getElementById("paste-btn").textContent = t.paste;
  document.getElementById("drawer-kicker").textContent = t.drawerKicker;
  document.getElementById("drawer-title").textContent = t.drawerTitle;
  document.getElementById("dropzone-label").textContent = t.dropLabel;
  document.getElementById("dropzone-sub").textContent = t.dropSub;
  customText.placeholder = t.placeholder;
  document.getElementById("sample-fill-btn").textContent = t.fillSample;
  document.getElementById("cancel-custom-btn").textContent = t.close;
  if (!analyzeBtn.disabled) analyzeBtn.textContent = t.scanBtn;
  updateCharCount();
  renderProfile();

  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.getElementById("tabs").innerHTML = list.map(x => `<button class="tab ${!isCustom && x.id===curId ? "active" : ""}" data-id="${x.id}">${esc(x.tab)}</button>`).join("");

  const stage = getStageSvg(curId, anyOpen, anyDeep, lang, isCustom);
  const gapsByAfter = new Map();
  (cur.gaps || []).forEach((g, idx) => {
    const pos = Math.min(Math.max(0, g.after_sentence || 0), (cur.sentences || []).length - 1);
    if (!gapsByAfter.has(pos)) gapsByAfter.set(pos, []);
    gapsByAfter.get(pos).push({ ...g, idx });
  });

  let streamHtml = "";
  (cur.sentences || []).forEach((sent, sIdx) => {
    streamHtml += `<div class="sentence"><span class="s-num">0${sIdx + 1}</span>${renderSentenceWithJargon(sent, cur.jargon)}</div>`;
    Object.entries(cur.jargon || {}).forEach(([k, v]) => {
      if (st.terms.has(k) && sent.toLowerCase().includes(k.toLowerCase())) {
        streamHtml += `<div class="gloss"><strong>${esc(k)}:</strong> ${esc(v)}</div>`;
      }
    });
    (gapsByAfter.get(sIdx) || []).forEach(g => {
      if (!st.openGaps.has(g.idx)) {
        streamHtml += `<button class="gap-btn" data-open-gap="${g.idx}"><span>⊕ ${esc(g.gap_label || t.gapBtn)}</span><span class="zoom-tag">${esc(t.openTag)}</span></button>`;
      } else {
        const isDeep = st.deepGaps.has(g.idx);
        const wIdx = st.wrong[g.idx];
        streamHtml += `
          <div class="zoom-box">
            <span class="kicker">${esc(t.l1)}</span>
            <p>${esc(g.level1_bridge)}</p>
            <div class="check">
              <strong>${esc(t.check)}</strong> ${esc(g.check_question)}
              <div class="opt-row">
                ${(g.options || []).map((o, i) => `<button class="opt ${isDeep && o.correct ? "right" : (wIdx===i ? "wrong" : "")}" data-gap="${g.idx}" data-opt="${i}" ${isDeep ? "disabled" : ""}>${esc(o.text)}</button>`).join("")}
              </div>
              ${!isDeep && wIdx !== undefined ? `<div class="msg">${esc(t.wrong)}</div>` : ""}
            </div>
            ${isDeep ? `<div class="deep-box"><span class="kicker ok">${esc(t.l2)}</span><p>${esc(g.level2_deep)}</p></div>` : ""}
          </div>`;
      }
    });
  });

  document.getElementById("main-card").innerHTML = `
    <div class="tag-row"><span class="kicker">${esc(isCustom ? t.kickerAI : t.kickerSample)}</span></div>
    <h1>${esc(cur.title)}</h1>
    <div class="stage">${stage.svg}<div class="stage-caption">${esc(stage.cap)}</div></div>
    ${streamHtml}
  `;

  const primaryGap = anyOpen ? cur.gaps[Array.from(st.openGaps)[0]] : null;
  document.getElementById("side").innerHTML = `
    <div class="side-card">
      <div class="progress-dots">
        <div class="pdot ${anyOpen ? (anyDeep ? "done" : "active") : ""}"></div>
        <div class="pdot ${anyDeep ? "done" : ""}"></div>
        <div class="pdot ${trPassed ? "done" : ""}"></div>
      </div>
      <span class="kicker ${anyDeep ? "ok" : (anyOpen ? "" : "ink")}">${esc(t.radar)}</span>
      <h3>${esc(primaryGap ? primaryGap.root_cause : t.waitTitle)}</h3>
      <p class="side-muted">${esc(primaryGap ? primaryGap.root_tip : t.waitDesc)}</p>
      ${primaryGap && !st.brief ? `<button class="burg-outline-btn" id="open-brief" ${st.briefLoading ? "disabled" : ""}>${esc(st.briefLoading ? t.briefLoading : t.briefBtn)}</button>` : ""}
      ${st.brief ? `<div class="brief-box"><span class="kicker">${esc(t.briefTag)}</span><p><strong>${esc(t.analogy)}:</strong> ${esc(st.brief.analogy)}</p><p><strong>${esc(t.rule)}:</strong> ${esc(st.brief.core_rule || st.brief.rule)}</p><p><strong>${esc(t.example)}:</strong> ${esc(st.brief.mini_example || st.brief.example)}</p></div>` : ""}
    </div>

    <div class="side-card ${anyDeep && tc ? "" : "locked"}">
      <span class="kicker">${esc(t.trTag)}</span>
      ${!(anyDeep && tc) ? `<p class="side-muted" style="margin:6px 0 0">${esc(t.trLock)}</p>` : `
        <h3>${esc(t.trTitle)}</h3>
        <p class="side-muted">${esc(tc.question)}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${tc.options.map((o, i) => `<button class="opt ${st.tr!==null ? (o.correct ? "right" : (st.tr===i ? "wrong" : "")) : ""}" data-tr="${i}" ${st.tr!==null ? "disabled" : ""}>${esc(o.text)}</button>`).join("")}
        </div>
        ${st.tr!==null ? `<div class="msg ${trPassed ? "ok" : ""}">${esc(trPassed ? t.trOk : t.trBad)} ${esc(tc.explanation)}</div>` : ""}
      `}
    </div>
  `;

  document.querySelectorAll("[data-id]").forEach(b => b.onclick = () => {
    curId = b.dataset.id; resetState(); drawer.classList.add("hidden"); render();
  });
  document.querySelectorAll("[data-t]").forEach(b => b.onclick = () => {
    const k = b.dataset.t;
    if (st.terms.has(k)) st.terms.delete(k);
    else { st.terms.add(k); awardXp(`term:${docKey()}:${k}`, 10, "toastTerm"); }
    render();
  });
  document.querySelectorAll("[data-open-gap]").forEach(b => b.onclick = () => {
    const idx = Number(b.dataset.openGap);
    st.openGaps.add(idx);
    awardXp(`gap:${docKey()}:${idx}`, 20, "toastGap");
    recordBlocker(`${docKey()}:${idx}`, cur.gaps[idx]?.root_cause);
    render();
  });
  document.querySelectorAll("[data-gap][data-opt]").forEach(b => b.onclick = () => {
    const gIdx = Number(b.dataset.gap), oIdx = Number(b.dataset.opt);
    if (cur.gaps[gIdx].options[oIdx]?.correct) {
      st.deepGaps.add(gIdx); delete st.wrong[gIdx];
      awardXp(`int:${docKey()}:${gIdx}`, 35, "toastInt");
    } else st.wrong[gIdx] = oIdx;
    render();
  });
  const bb = document.getElementById("open-brief");
  if (bb && primaryGap) bb.onclick = () => loadPrereq(primaryGap.root_cause);
  document.querySelectorAll("[data-tr]").forEach(b => b.onclick = () => {
    const chosen = Number(b.dataset.tr);
    st.tr = chosen;
    if (tc?.options?.[chosen]?.correct) awardXp(`tr:${docKey()}`, 60, "toastTr");
    render();
  });
}

async function loadPrereq(rootCause) {
  if (curId !== "custom" && currentData.prereq_lesson) {
    st.brief = currentData.prereq_lesson;
    awardXp(`brief:${docKey()}`, 25, "toastBrief");
    render();
    return;
  }
  st.briefLoading = true;
  render();
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "prereq", lang, rootCause, context: (currentData.sentences || []).join(" ") })
    });
    const json = await res.json();
    if (json.ok && json.data) {
      st.brief = json.data;
      awardXp(`brief:${docKey()}`, 25, "toastBrief");
    } else alert(json.error || "Could not load brief.");
  } catch {
    alert((UI[lang] || UI.en).errLocal);
  } finally {
    st.briefLoading = false;
    render();
  }
}

// File upload & drag/drop handlers
async function handleFile(file) {
  const t = UI[lang] || UI.en;
  analyzeStatus.textContent = "";
  fileChip.classList.add("hidden");
  if (!file) return;

  const lower = file.name.toLowerCase();
  const isPdf = lower.endsWith(".pdf") || file.type === "application/pdf";
  const isTxt = lower.endsWith(".txt") || lower.endsWith(".md") || file.type.startsWith("text/");
  if (!isPdf && !isTxt) {
    analyzeStatus.textContent = t.fileErrType;
    return;
  }
  if ((isPdf && file.size > MAX_PDF_BYTES) || (isTxt && file.size > MAX_TXT_BYTES)) {
    analyzeStatus.textContent = t.fileErrSize;
    return;
  }

  try {
    let text = "";
    if (isPdf) {
      analyzeStatus.textContent = t.pdfReading;
      text = await extractPdfText(file);
    } else {
      text = (await file.text()).trim();
    }
    const trimmed = text.length > MAX_CHARS;
    customText.value = trimmed ? text.slice(0, MAX_CHARS) : text;
    updateCharCount();
    const kb = Math.max(1, Math.round(file.size / 1024));
    fileChip.textContent = `${file.name} · ${kb} KB`;
    fileChip.classList.remove("hidden");
    analyzeStatus.textContent = trimmed ? t.fileTrimmed : "";
  } catch (err) {
    analyzeStatus.textContent = err.message || t.fileErrType;
  }
}

dropzone.onclick = () => fileInput.click();
fileInput.onchange = () => handleFile(fileInput.files?.[0]);
dropzone.ondragover = (e) => { e.preventDefault(); dropzone.classList.add("drag"); };
dropzone.ondragleave = () => dropzone.classList.remove("drag");
dropzone.ondrop = (e) => {
  e.preventDefault();
  dropzone.classList.remove("drag");
  handleFile(e.dataTransfer.files?.[0]);
};
customText.oninput = updateCharCount;

// Global controls
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
  lang = b.dataset.lang;
  localStorage.setItem("gz_lang", lang);
  if (curId !== "custom") resetState();
  render();
});

document.getElementById("theme-btn").onclick = () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("gz_theme", theme);
  render();
};

document.getElementById("profile-btn").onclick = () => {
  profileDrawer.classList.toggle("hidden");
  drawer.classList.add("hidden");
};
document.getElementById("close-profile-btn").onclick = () => profileDrawer.classList.add("hidden");

document.getElementById("paste-btn").onclick = () => {
  drawer.classList.toggle("hidden");
  profileDrawer.classList.add("hidden");
};
document.getElementById("cancel-custom-btn").onclick = () => drawer.classList.add("hidden");
document.getElementById("sample-fill-btn").onclick = () => {
  customText.value = (UI[lang] || UI.en).sampleText;
  fileChip.classList.add("hidden");
  analyzeStatus.textContent = "";
  updateCharCount();
};

analyzeBtn.onclick = async () => {
  const t = UI[lang] || UI.en;
  const text = customText.value.trim();
  analyzeStatus.textContent = "";
  if (text.length < 25) { analyzeStatus.textContent = t.errShort; return; }
  if (text.length > MAX_CHARS) { analyzeStatus.textContent = t.errLong; return; }

  analyzeBtn.disabled = true;
  analyzeBtn.textContent = t.scanning;
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "analyze", lang, text })
    });
    if (res.status === 404) throw new Error(t.errLocal);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Analysis failed.");
    curId = "custom";
    currentCustomId = `ai-${Date.now()}`;
    currentData = json.data;
    saveHistory(currentCustomId, json.data.title, json.data);
    resetState();
    drawer.classList.add("hidden");
    render();
  } catch (err) {
    analyzeStatus.textContent = err.message;
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = t.scanBtn;
  }
};

render();