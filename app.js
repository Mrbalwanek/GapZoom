const I18N = {
  en: {
    brandSub: "Zoom into skipped steps",
    depth: "Depth",
    examples: "Examples",
    pasteBtn: "+ Paste any text",
    drawerKicker: "Live AI Analysis",
    drawerTitle: "Paste any confusing paragraph",
    drawerPlaceholder: "Paste a dense textbook paragraph, documentation, or AI explanation (English, Polish, Spanish, German, etc.)...",
    trySamplePrompt: "Fill with Quantum example",
    samplePromptText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Close",
    scanBtn: "Map hidden steps",
    scanning: "Mapping gaps...",
    badgeSample: "Interactive sample",
    badgeAI: "Live AI map",
    hint: "Tap highlighted terms or gaps",
    zoomPrompt: "Zoom into gap",
    l1Tag: "Level 1 · Missing step",
    intuitionLabel: "Quick intuition check:",
    tryAgain: "Not quite — reread Level 1 above and try the other option.",
    l2Tag: "Level 2 · Full mechanism",
    radarKicker: "Diagnostic map",
    radarTitle: "What actually blocked you",
    waitingTitle: "Nothing opened yet",
    waitingDesc: "Tap a dashed gap inside the text to reveal the hidden reasoning step and diagnose the prerequisite.",
    rootLabel: "Missing prerequisite",
    flowS1: "Surface sentence A",
    flowGap: "Hidden bridge",
    flowS2: "Surface sentence B",
    flowRoot: "Underlying rule",
    prereqBtn: "Learn this prerequisite (30s)",
    prereqLoading: "Loading brief...",
    prereqTag: "30-second brief",
    analogy: "Analogy",
    rule: "Core rule",
    example: "Example",
    transferTag: "Transfer check",
    transferLockedTitle: "Locked",
    transferLockedDesc: "Unlock Level 2 on any gap to test the same concept in a brand-new context.",
    transferReadyTitle: "Apply it somewhere new",
    transferOk: "Transfer verified.",
    transferBad: "Same rule applies:",
    errShort: "Paste at least 2 sentences (25+ characters).",
    errLocal: "Live AI needs Vercel deployment (or vercel dev). The 3 examples work offline."
  },
  pl: {
    brandSub: "Rozwiń pominięte kroki",
    depth: "Głębia",
    examples: "Przykłady",
    pasteBtn: "+ Wklej własny tekst",
    drawerKicker: "Analiza AI na żywo",
    drawerTitle: "Wklej dowolny trudny akapit",
    drawerPlaceholder: "Wklej trudny fragment podręcznika, artykułu, dokumentacji albo odpowiedzi z ChatGPT...",
    trySamplePrompt: "Wstaw przykład z fizyki kwantowej",
    samplePromptText: "Komputery kwantowe wykorzystują kubity w stanie superpozycji, co pozwala badać wiele możliwości naraz. Jednak pomiar kubitu natychmiast sprowadza go do jednego zera lub jedynki, dlatego algorytmy kwantowe używają interferencji, aby wzmocnić poprawną odpowiedź przed odczytem.",
    close: "Zamknij",
    scanBtn: "Rozbij na ukryte kroki",
    scanning: "Analizuję tekst...",
    badgeSample: "Przykład interaktywny",
    badgeAI: "Mapa AI na żywo",
    hint: "Kliknij zaznaczone słowo lub lukę",
    zoomPrompt: "Rozwiń ukryty krok",
    l1Tag: "Poziom 1 · Pominięty krok",
    intuitionLabel: "Szybkie sprawdzenie intuicji:",
    tryAgain: "Nie do końca — zerknij wyżej na Poziom 1 i sprawdź drugą opcję.",
    l2Tag: "Poziom 2 · Pełny mechanizm",
    radarKicker: "Mapa blokady",
    radarTitle: "Co naprawdę Cię zatrzymało",
    waitingTitle: "Jeszcze nic nie otwarto",
    waitingDesc: "Kliknij lukę między zdaniami w tekście, aby odsłonić brakujący krok i źródło problemu.",
    rootLabel: "Brakująca podstawa",
    flowS1: "Zdanie A z tekstu",
    flowGap: "Ukryty pomost",
    flowS2: "Zdanie B z tekstu",
    flowRoot: "Głębsza zasada",
    prereqBtn: "Wyjaśnij tę podstawę (30s)",
    prereqLoading: "Przygotowuję...",
    prereqTag: "Skrót w 30 sekund",
    analogy: "Analogia",
    rule: "Złota zasada",
    example: "Przykład",
    transferTag: "Sprawdzenie transferu",
    transferLockedTitle: "Zablokowane",
    transferLockedDesc: "Odblokuj Poziom 2 w dowolnej luce, aby sprawdzić tę samą zasadę na nowym przykładzie.",
    transferReadyTitle: "Zastosuj to w nowej sytuacji",
    transferOk: "Zrozumienie potwierdzone.",
    transferBad: "Działa ta sama zasada:",
    errShort: "Wklej przynajmniej 2 zdania (min. 25 znaków).",
    errLocal: "Tryb AI na żywo działa po wdrożeniu na Vercel. 3 przykłady działają też lokalnie."
  },
  es: {
    brandSub: "Explora los pasos ocultos",
    depth: "Nivel",
    examples: "Ejemplos",
    pasteBtn: "+ Pegar texto",
    drawerKicker: "Análisis IA en vivo",
    drawerTitle: "Pega cualquier párrafo difícil",
    drawerPlaceholder: "Pega un párrafo denso de un libro, documentación o respuesta de IA...",
    trySamplePrompt: "Probar ejemplo cuántico",
    samplePromptText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Cerrar",
    scanBtn: "Mapear pasos ocultos",
    scanning: "Analizando...",
    badgeSample: "Ejemplo interactivo",
    badgeAI: "Mapa IA en vivo",
    hint: "Pulsa palabras resaltadas o huecos",
    zoomPrompt: "Ampliar paso oculto",
    l1Tag: "Nivel 1 · Paso omitido",
    intuitionLabel: "Comprobación rápida:",
    tryAgain: "Casi — relee el Nivel 1 y prueba la otra opción.",
    l2Tag: "Nivel 2 · Mecanismo completo",
    radarKicker: "Mapa diagnóstico",
    radarTitle: "Qué te bloqueó realmente",
    waitingTitle: "Aún sin abrir",
    waitingDesc: "Pulsa un hueco entre frases para revelar el paso lógico oculto.",
    rootLabel: "Base necesaria",
    flowS1: "Frase A",
    flowGap: "Puente oculto",
    flowS2: "Frase B",
    flowRoot: "Regla base",
    prereqBtn: "Explicar esta base (30s)",
    prereqLoading: "Cargando...",
    prereqTag: "Resumen en 30s",
    analogy: "Analogía",
    rule: "Regla clave",
    example: "Ejemplo",
    transferTag: "Prueba de transferencia",
    transferLockedTitle: "Bloqueado",
    transferLockedDesc: "Desbloquea el Nivel 2 para probar la misma regla en un contexto nuevo.",
    transferReadyTitle: "Aplícalo en otro caso",
    transferOk: "Transferencia verificada.",
    transferBad: "Misma regla:",
    errShort: "Pega al menos 2 frases (25+ caracteres).",
    errLocal: "La IA en vivo funciona en Vercel. Los 3 ejemplos funcionan sin conexión."
  },
  de: {
    brandSub: "Verborgene Schritte aufdecken",
    depth: "Tiefe",
    examples: "Beispiele",
    pasteBtn: "+ Text einfügen",
    drawerKicker: "Live KI-Analyse",
    drawerTitle: "Schwierigen Absatz einfügen",
    drawerPlaceholder: "Füge einen komplizierten Absatz aus einem Lehrbuch oder einer KI-Antwort ein...",
    trySamplePrompt: "Quanten-Beispiel einfügen",
    samplePromptText: "Quantum computers use qubits in superposition, allowing them to explore many possibilities at once. However, measuring a qubit immediately collapses it back to a single 0 or 1, which is why quantum algorithms rely on interference to amplify the right answer before reading it.",
    close: "Schließen",
    scanBtn: "Lücken finden",
    scanning: "Analysiere...",
    badgeSample: "Interaktives Beispiel",
    badgeAI: "Live KI-Karte",
    hint: "Tippe auf markierte Begriffe oder Lücken",
    zoomPrompt: "Lücke öffnen",
    l1Tag: "Stufe 1 · Fehlender Schritt",
    intuitionLabel: "Kurzer Intuitions-Check:",
    tryAgain: "Nicht ganz — lies Stufe 1 noch einmal und wähle die andere Option.",
    l2Tag: "Stufe 2 · Voller Mechanismus",
    radarKicker: "Diagnosekarte",
    radarTitle: "Was dich wirklich blockiert",
    waitingTitle: "Noch nichts geöffnet",
    waitingDesc: "Tippe auf eine Lücke im Text, um den versteckten Denkschritt zu zeigen.",
    rootLabel: "Fehlende Grundlage",
    flowS1: "Satz A",
    flowGap: "Versteckte Brücke",
    flowS2: "Satz B",
    flowRoot: "Grundprinzip",
    prereqBtn: "Grundlage erklären (30s)",
    prereqLoading: "Lädt...",
    prereqTag: "30-Sekunden-Überblick",
    analogy: "Analogie",
    rule: "Kernregel",
    example: "Beispiel",
    transferTag: "Transfer-Check",
    transferLockedTitle: "Gesperrt",
    transferLockedDesc: "Schalte Stufe 2 frei, um dieselbe Regel in einem neuen Kontext zu testen.",
    transferReadyTitle: "Neu anwenden",
    transferOk: "Transfer bestätigt.",
    transferBad: "Gleiche Regel:",
    errShort: "Bitte mindestens 2 Sätze einfügen (25+ Zeichen).",
    errLocal: "Live-KI läuft auf Vercel. Die 3 Beispiele funktionieren lokal."
  }
};

const PRESETS = {
  en: [
    {
      id: "bio", pill: "Biology → Physics",
      data: {
        title: "How Salt Creates Brain Electricity",
        sentences: [
          "Neurons burn ATP energy to pump sodium ions out across the cell membrane.",
          "This creates an electrical voltage across the membrane that powers every signal in your brain."
        ],
        jargon: {
          "ATP": "A tiny rechargeable battery inside cells that donates energy to open molecular pumps.",
          "sodium ions": "Sodium atoms (like in table salt) carrying a positive +1 electric charge."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Why pumping sodium ions creates voltage",
          level1_bridge: "Every sodium ion carries a positive (+) charge. Pushing lots of (+) ions outside leaves the outside positive and the inside negative (−).",
          check_question: "If one side of a thin barrier is packed with (+) charges and the other side is (−), what builds up between them?",
          options: [
            { text: "Electrical voltage (potential difference)", correct: true },
            { text: "Friction heat between atoms", correct: false }
          ],
          level2_deep: "When a membrane channel opens, those outside (+) ions rush back inside—that rapid burst of moving charge is a neural signal firing.",
          root_cause: "Physics: Electric Charge (+ / −) & Voltage",
          root_tip: "Biology wasn't the blocker—the textbook assumed you link separated (+) and (−) charges to voltage."
        }],
        prereq_lesson: {
          analogy: "Crowding 50 positive magnets on one side of a thin door creates pressure to rush back through. That stored tension is voltage.",
          core_rule: "Whenever (+) and (−) charges are separated across a barrier, electrical voltage appears.",
          mini_example: "A 1.5V AA battery pushes electrons to the (−) pole until a wire lets them rush back toward (+)."
        },
        transfer_check: {
          question: "In a thundercloud, ice crystals push (+) charges to the top and (−) charges to the bottom. What happens as this grows extreme?",
          options: [
            { text: "Voltage builds until air breaks down as lightning", correct: true },
            { text: "The charges quietly cancel without any current", correct: false }
          ],
          explanation: "Same rule: separated (+) and (−) charges create voltage; lightning is those charges rushing back together."
        }
      }
    },
    {
      id: "eco", pill: "Economics",
      data: {
        title: "Why Bank Rates Cool Grocery Prices",
        sentences: [
          "Today the Central Bank raised interest rates by 1%.",
          "Within a few months, everyday prices in stores stop rising as fast."
        ],
        jargon: {
          "interest rates": "The price of borrowing money—higher rates make loans and mortgages more expensive."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "How a bank rate slows store prices",
          level1_bridge: "Higher rates raise monthly loan payments, leaving households with less spare cash to spend while saving becomes more attractive.",
          check_question: "When shoppers buy noticeably less, yet stores still need to move inventory, what happens to price hikes?",
          options: [
            { text: "Price hikes slow down or discounts appear", correct: true },
            { text: "Stores raise prices even faster", correct: false }
          ],
          level2_deep: "Lower consumer demand forces companies to compete for fewer buyers, gradually cooling inflation across the economy.",
          root_cause: "Economics: Supply, Demand & Cost of Money",
          root_tip: "Headlines skip the middle chain: higher rates → costlier borrowing → lower spending → slower price growth."
        }],
        prereq_lesson: {
          analogy: "If 10 people bid on 5 concert tickets and the entry fee doubles, half leave—so prices stop skyrocketing.",
          core_rule: "When less money chases the same amount of goods, upward pressure on prices drops.",
          mini_example: "If mortgages rise by $300/month, families cut back on dining out—forcing restaurants to hold menu prices steady."
        },
        transfer_check: {
          question: "If mortgage rates suddenly fell from 7% to 2%, what would likely happen to home prices?",
          options: [
            { text: "Cheaper loans bring more buyers, pushing prices up", correct: true },
            { text: "Home prices drop because loans cost less", correct: false }
          ],
          explanation: "More buyers able to borrow means more money chasing the same homes—pushing prices higher."
        }
      }
    },
    {
      id: "ai", pill: "AI & Linguistics",
      data: {
        title: "Why AI Fails to Count Letters",
        sentences: [
          "Language models read text as sub-word tokens rather than individual characters.",
          "That is why a powerful AI can write essays yet confidently miscount the 'r's in 'strawberry'."
        ],
        jargon: {
          "sub-word tokens": "Common chunks of letters glued together (like ['str', 'aw', 'berry']) stored as numeric IDs."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Why glued chunks blind letter counting",
          level1_bridge: "Before reaching the model, a tokenizer turns 'strawberry' into ~3 numeric IDs. The model never directly receives 10 separate letters.",
          check_question: "If you only see ID #19772 for the whole chunk 'berry', can you directly count the 'r's inside it?",
          options: [
            { text: "No — you have to guess from memorized patterns", correct: true },
            { text: "Yes — IDs store every letter count automatically", correct: false }
          ],
          level2_deep: "Unless the model explicitly spells the word letter by letter first, it guesses character counts from statistical memory.",
          root_cause: "CS: Representation & Tokenization Abstraction",
          root_tip: "The issue isn't intelligence—the input representation hides individual characters behind numeric chunk IDs."
        }],
        prereq_lesson: {
          analogy: "Like reading a menu where dishes are replaced by barcode numbers: #42 means 'Burger', but staring at '42' hides its spelling.",
          core_rule: "Compression speeds up processing, but hides fine-grained details underneath.",
          mini_example: "'playing' splits into ['play', 'ing']—2 tokens instead of 7 separate characters."
        },
        transfer_check: {
          question: "An MP3 strips out ultrasonic frequencies humans can't hear. If a bat-research app checks that MP3 for high squeaks, what happens?",
          options: [
            { text: "It fails because those details were stripped upfront", correct: true },
            { text: "It recovers them since the file is digital", correct: false }
          ],
          explanation: "Same abstraction rule: once encoding drops raw details, downstream tools cannot inspect them."
        }
      }
    }
  ],
  pl: [
    {
      id: "bio", pill: "Biologia → Fizyka",
      data: {
        title: "Jak sól tworzy prąd w mózgu",
        sentences: [
          "Komórki nerwowe zużywają energię ATP, aby wypompowywać jony sodu na zewnątrz błony komórkowej.",
          "W ten sposób powstaje napięcie elektryczne, które napędza każdy impuls w Twoim mózgu."
        ],
        jargon: {
          "ATP": "Mała „bateryjka” w komórce, która oddaje energię, żeby otworzyć białkową pompkę.",
          "jony sodu": "Atomy sodu (jak w soli kuchennej), ale z dodatnim ładunkiem elektrycznym +1."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Dlaczego wyrzucanie sodu tworzy napięcie",
          level1_bridge: "Każdy jon sodu ma ładunek dodatni (+). Wypompowując ich dużo na zewnątrz, sprawiasz, że na zewnątrz jest plus (+), a w środku zostaje minus (−).",
          check_question: "Gdy po jednej stronie cienkiej błony są same plusy (+), a po drugiej minusy (−), co powstaje między nimi?",
          options: [
            { text: "Napięcie elektryczne (jak w baterii)", correct: true },
            { text: "Ciepło z tarcia atomów", correct: false }
          ],
          level2_deep: "Gdy kanał się otworzy, plusy z zewnątrz gwałtownie wracają do środka — ten ruch ładunków to właśnie impuls nerwowy.",
          root_cause: "Fizyka: Ładunek elektryczny (+ / −) i napięcie",
          root_tip: "To nie biologia była trudna — podręcznik pominął fakt, że rozdzielenie (+) i (−) tworzy napięcie."
        }],
        prereq_lesson: {
          analogy: "Gdy upchniesz 50 dodatnich magnesów po jednej stronie drzwi, powstaje parcie, żeby wrócić. To właśnie napięcie.",
          core_rule: "Zawsze gdy rozdzielisz ładunki (+) i (−) barierą, pojawia się napięcie elektryczne.",
          mini_example: "Zwykła bateria AA działa tak samo: wypycha elektrony na biegun (−), aż przewód pozwoli im wrócić do (+)."
        },
        transfer_check: {
          question: "W chmurze burzowej kryształki lodu rozdzielają (+) na górze i (−) na dole. Co stanie się, gdy różnica urośnie ogromnie?",
          options: [
            { text: "Powstanie potężne napięcie i uderzy piorun", correct: true },
            { text: "Ładunki po cichu znikną bez żadnego prądu", correct: false }
          ],
          explanation: "Ta sama zasada co w neuronie: rozdzielenie (+) i (−) tworzy napięcie, a piorun to gwałtowny powrót ładunków."
        }
      }
    },
    {
      id: "eco", pill: "Ekonomia",
      data: {
        title: "Dlaczego stopy bankowe hamują ceny",
        sentences: [
          "Bank centralny podniósł dziś stopy procentowe o 1%.",
          "Dzięki temu za kilka miesięcy ceny w sklepach przestaną tak szybko rosnąć."
        ],
        jargon: {
          "stopy procentowe": "Cena pożyczania pieniędzy — gdy rosną, rosną raty kredytów i zysk z lokat."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Co procent w banku ma do ceny chleba",
          level1_bridge: "Wyższe stopy oznaczają droższe raty kredytów. Ludzie i firmy mają mniej wolnej gotówki na zakupy i częściej oszczędzają.",
          check_question: "Gdy klienci kupują mniej, ale sklepy dalej muszą sprzedać towar — co dzieje się z podwyżkami cen?",
          options: [
            { text: "Podwyżki hamują lub pojawiają się promocje", correct: true },
            { text: "Sklepy podnoszą ceny jeszcze szybciej", correct: false }
          ],
          level2_deep: "Spadek popytu zmusza firmy do walki o mniejszą liczbę kupujących, co stopniowo schładza inflację.",
          root_cause: "Ekonomia: Popyt, podaż i koszt pieniądza",
          root_tip: "Wiadomości pomijają środkowy łańcuch: wyższe stopy → droższe raty → mniej zakupów → wolniejsze podwyżki."
        }],
        prereq_lesson: {
          analogy: "Gdy 10 osób licytuje 5 biletów na koncert, a opłata za wejście wzrośnie dwukrotnie, połowa rezygnuje i ceny przestają szaleć.",
          core_rule: "Gdy mniej pieniędzy goni tę samą liczbę towarów, presja na wzrost cen spada.",
          mini_example: "Gdy rata mieszkania rośnie o 600 zł, rodzina rzadziej chodzi do restauracji — a lokale muszą trzymać ceny."
        },
        transfer_check: {
          question: "Gdyby oprocentowanie kredytów nagle spadło z 7% na 2%, co najpewniej stałoby się z cenami mieszkań?",
          options: [
            { text: "Tańszy kredyt przyciągnie więcej kupujących i ceny wzrosną", correct: true },
            { text: "Mieszkania stanieją, bo kredyt jest tańszy", correct: false }
          ],
          explanation: "Więcej pieniędzy z tanich kredytów goni tę samą liczbę mieszkań, więc ceny idą w górę."
        }
      }
    },
    {
      id: "ai", pill: "AI i język",
      data: {
        title: "Dlaczego AI źle liczy litery",
        sentences: [
          "Modele językowe czytają tekst jako tokeny sylabowe, a nie pojedyncze litery.",
          "Dlatego potężne AI potrafi pisać eseje, a myli się w liczbie liter 'r' w słowie 'strawberry'."
        ],
        jargon: {
          "tokeny sylabowe": "Sklejone kawałki wyrazów (np. ['str', 'aw', 'berry']) zapisane jako zwykłe liczby ID."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Czemu sklejone kawałki oślepiają model",
          level1_bridge: "Zanim tekst trafi do AI, tokenizer zamienia 'strawberry' na ~3 numery ID. Model w ogóle nie dostaje 10 osobnych liter.",
          check_question: "Widząc wyłącznie numer ID #19772 oznaczający całe 'berry', czy da się wprost policzyć litery 'r'?",
          options: [
            { text: "Nie — trzeba zgadywać z zapamiętanych wzorców", correct: true },
            { text: "Tak — ID zawsze zawiera liczbę każdej litery", correct: false }
          ],
          level2_deep: "Dopóki AI najpierw nie przeliteruje słowa znak po znaku, po prostu zgaduje wynik na podstawie statystyki.",
          root_cause: "Informatyka: Reprezentacja danych i tokenizacja",
          root_tip: "Problem nie leży w „głupocie” AI, tylko w sposobie zapisu wejścia, który ukrywa pojedyncze znaki."
        }],
        prereq_lesson: {
          analogy: "Jak czytanie menu, w którym zamiast nazw dań są same kody kreskowe. Wiesz, że #42 to Burger, ale z liczby 42 nie policzysz liter.",
          core_rule: "Kompresja przyspiesza przetwarzanie, ale chowa drobne szczegóły pod spodem.",
          mini_example: "Słowo 'programowanie' rozpada się na kilka tokenów zamiast 13 osobnych znaków."
        },
        transfer_check: {
          question: "Plik MP3 usuwa ultradźwięki niesłyszalne dla człowieka. Co się stanie, gdy aplikacja do badania nietoperzy sprawdzi taki MP3?",
          options: [
            { text: "Nie zadziała, bo zapis usunął te szczegóły na starcie", correct: true },
            { text: "Odzyska je bez problemu, bo to plik cyfrowy", correct: false }
          ],
          explanation: "Ta sama zasada: jeśli format danych wyrzuci detal na wejściu, dalszy program już go nie zobaczy."
        }
      }
    }
  ],
  es: [
    {
      id: "bio", pill: "Biología → Física",
      data: {
        title: "Cómo la sal crea electricidad cerebral",
        sentences: [
          "Las neuronas usan energía ATP para bombear iones de sodio hacia el exterior de la membrana.",
          "Esto genera un voltaje eléctrico que impulsa cada señal de tu cerebro."
        ],
        jargon: {
          "ATP": "Una mini batería celular que libera energía para abrir bombas moleculares.",
          "iones de sodio": "Átomos de sodio con carga eléctrica positiva (+1)."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Por qué bombear sodio genera voltaje",
          level1_bridge: "Cada ion de sodio tiene carga positiva (+). Al expulsarlos fuera, el exterior queda positivo y el interior negativo (−).",
          check_question: "Si un lado de una barrera tiene (+) y el otro (−), ¿qué se forma entre ambos?",
          options: [
            { text: "Voltaje eléctrico (diferencia de potencial)", correct: true },
            { text: "Calor por fricción molecular", correct: false }
          ],
          level2_deep: "Al abrirse un canal, las cargas (+) entran de golpe: ese flujo rápido es el impulso nervioso.",
          root_cause: "Física: Carga eléctrica (+ / −) y voltaje",
          root_tip: "El bloqueo no era la biología, sino conectar cargas separadas con voltaje."
        }],
        prereq_lesson: {
          analogy: "Acumular imanes positivos tras una puerta genera presión para volver. Esa tensión es el voltaje.",
          core_rule: "Separar cargas (+) y (−) tras una barrera siempre produce voltaje.",
          mini_example: "Una pila AA funciona igual: empuja electrones al polo (−) hasta que un cable los devuelve al (+)."
        },
        transfer_check: {
          question: "En una nube de tormenta se separan cargas (+) arriba y (−) abajo. ¿Qué ocurre cuando crece demasiado?",
          options: [
            { text: "Se acumula voltaje hasta descargar un rayo", correct: true },
            { text: "Se anulan en silencio sin corriente", correct: false }
          ],
          explanation: "La misma regla: cargas separadas crean voltaje y el rayo es su retorno brusco."
        }
      }
    },
    {
      id: "eco", pill: "Economía",
      data: {
        title: "Por qué las tasas frenan los precios",
        sentences: [
          "El banco central subió hoy los tipos de interés un 1%.",
          "En unos meses, los precios en las tiendas dejan de subir tan rápido."
        ],
        jargon: {
          "tipos de interés": "El precio de pedir dinero prestado; al subir, encarecen hipotecas y préstamos."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Cómo una tasa bancaria afecta al pan",
          level1_bridge: "Tipos más altos encarecen las cuotas de crédito. Las familias disponen de menos dinero para gastar.",
          check_question: "Si la gente compra menos pero las tiendas necesitan vender, ¿qué ocurre con los precios?",
          options: [
            { text: "Se frenan las subidas o bajan con ofertas", correct: true },
            { text: "Suben aún más rápido", correct: false }
          ],
          level2_deep: "La menor demanda obliga a competir por menos compradores, enfriando la inflación.",
          root_cause: "Economía: Oferta, demanda y costo del dinero",
          root_tip: "Las noticias omiten la cadena intermedia: tasas altas → crédito caro → menos gasto → precios más lentos."
        }],
        prereq_lesson: {
          analogy: "Si la entrada a una subasta se duplica, menos gente puja y el precio deja de dispararse.",
          core_rule: "Menos dinero persiguiendo los mismos bienes reduce la presión sobre los precios.",
          mini_example: "Si una hipoteca sube 300 al mes, las familias salen menos a cenar."
        },
        transfer_check: {
          question: "Si las hipotecas bajaran del 7% al 2%, ¿qué pasaría probablemente con el precio de la vivienda?",
          options: [
            { text: "Más compradores podrían pedir crédito y los precios subirían", correct: true },
            { text: "Bajarían porque el préstamo es barato", correct: false }
          ],
          explanation: "Más crédito barato inyecta demanda por las mismas casas, empujando el precio arriba."
        }
      }
    },
    {
      id: "ai", pill: "IA y lingüística",
      data: {
        title: "Por qué la IA falla contando letras",
        sentences: [
          "Los modelos de lenguaje leen el texto como tokens y no como letras sueltas.",
          "Por eso una IA puede escribir ensayos pero contar mal las 'r' en 'strawberry'."
        ],
        jargon: {
          "tokens": "Fragmentos de palabras agrupados (ej. ['str', 'aw', 'berry']) guardados como números ID."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Por qué los bloques ocultan las letras",
          level1_bridge: "El tokenizador convierte 'strawberry' en unos pocos números ID; el modelo nunca recibe 10 letras separadas.",
          check_question: "Si solo ves el ID #19772 para 'berry', ¿puedes contar directamente cuántas 'r' tiene?",
          options: [
            { text: "No — debes adivinar por memoria estadística", correct: true },
            { text: "Sí — el ID contiene el conteo automático", correct: false }
          ],
          level2_deep: "Si no deletrea primero la palabra paso a paso, estima el conteo por patrones memorizados.",
          root_cause: "Computación: Representación y tokenización",
          root_tip: "No es falta de inteligencia, sino una representación que oculta los caracteres individuales."
        }],
        prereq_lesson: {
          analogy: "Como ver códigos de barras en un menú: sabes qué plato es #42, pero el número oculta sus letras.",
          core_rule: "Comprimir datos acelera el proceso pero esconde detalles internos.",
          mini_example: "'playing' se divide en ['play', 'ing']: 2 tokens en lugar de 7 letras."
        },
        transfer_check: {
          question: "Un MP3 elimina ultrasonidos inaudibles. Si una app estudia murciélagos usando ese MP3, ¿qué pasa?",
          options: [
            { text: "Falla porque el formato descartó esos datos al inicio", correct: true },
            { text: "Los recupera porque es un archivo digital", correct: false }
          ],
          explanation: "La misma abstracción: si la codificación borra el detalle, nadie puede analizarlo después."
        }
      }
    }
  ],
  de: [
    {
      id: "bio", pill: "Biologie → Physik",
      data: {
        title: "Wie Salz Strom im Gehirn erzeugt",
        sentences: [
          "Neuronen verbrauchen ATP-Energie, um Natriumionen aus der Zellmembran zu pumpen.",
          "Dadurch entsteht eine elektrische Spannung, die jedes Signal im Gehirn antreibt."
        ],
        jargon: {
          "ATP": "Eine kleine Zellbatterie, die Energie liefert, um molekulare Pumpen anzutreiben.",
          "Natriumionen": "Natriumatome mit positiver elektrischer Ladung (+1)."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Warum Natriumpumpen Spannung erzeugen",
          level1_bridge: "Jedes Natriumion trägt eine (+)-Ladung. Werden viele nach außen gepumpt, wird außen positiv (+) und innen negativ (−).",
          check_question: "Wenn eine dünne Membran (+) und (−) trennt, was entsteht dazwischen?",
          options: [
            { text: "Elektrische Spannung (Potenzialdifferenz)", correct: true },
            { text: "Reibungswärme zwischen Molekülen", correct: false }
          ],
          level2_deep: "Öffnet sich ein Kanal, strömen die (+)-Ionen zurück hinein — diese Bewegung ist der Nervenimpuls.",
          root_cause: "Physik: Elektrische Ladung (+ / −) & Spannung",
          root_tip: "Nicht Biologie war das Problem, sondern die Verbindung von getrennten Ladungen zu Spannung."
        }],
        prereq_lesson: {
          analogy: "50 Plus-Magnete hinter einer Tür erzeugen Druck, zurückzuströmen — das entspricht Spannung.",
          core_rule: "Werden (+) und (−) durch eine Barriere getrennt, entsteht Spannung.",
          mini_example: "Eine AA-Batterie trennt Elektronen, bis ein Draht sie zurückfließen lässt."
        },
        transfer_check: {
          question: "In einer Gewitterwolke sammeln sich (+) oben und (−) unten. Was passiert bei extremer Trennung?",
          options: [
            { text: "Es baut sich Spannung auf bis ein Blitz entsteht", correct: true },
            { text: "Sie löschen sich lautlos ohne Strom aus", correct: false }
          ],
          explanation: "Gleiches Prinzip: Ladungstrennung erzeugt Spannung, der Blitz ist der Ausgleich."
        }
      }
    },
    {
      id: "eco", pill: "Wirtschaft",
      data: {
        title: "Warum Zinsen Preise bremsen",
        sentences: [
          "Die Zentralbank hat heute die Leitzinsen um 1 % erhöht.",
          "Innerhalb weniger Monate steigen die Preise in Geschäften langsamer."
        ],
        jargon: {
          "Leitzinsen": "Der Preis fürs Geldleihen — höhere Zinsen verteuern Kredite und Hypotheken."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Wie der Leitzins Brotpreise beeinflusst",
          level1_bridge: "Höhere Zinsen erhöhen Kreditraten. Haushalte haben weniger freies Geld zum Ausgeben.",
          check_question: "Wenn Kunden weniger kaufen, Läden aber verkaufen müssen — was passiert mit Preiserhöhungen?",
          options: [
            { text: "Preise steigen langsamer oder es gibt Rabatte", correct: true },
            { text: "Läden erhöhen Preise noch schneller", correct: false }
          ],
          level2_deep: "Geringere Nachfrage zwingt Firmen, um weniger Käufer zu konkurrieren — die Inflation kühlt ab.",
          root_cause: "Wirtschaft: Angebot, Nachfrage & Geldpreis",
          root_tip: "Schlagzeilen lassen die Kette weg: höhere Zinsen → teure Kredite → weniger Konsum → langsamere Preise."
        }],
        prereq_lesson: {
          analogy: "Verdoppelt sich der Eintritt zu einer Auktion, bieten weniger Leute mit — Preise steigen nicht mehr stark.",
          core_rule: "Wenn weniger Geld auf dieselbe Warenmenge trifft, sinkt der Preisdruck.",
          mini_example: "Steigen Hypothekenraten, verzichten Familien eher auf Restaurantbesuche."
        },
        transfer_check: {
          question: "Wenn Bauzinsen plötzlich von 7 % auf 2 % fallen, was passiert meist mit Immobilienpreisen?",
          options: [
            { text: "Günstige Kredite bringen mehr Käufer, Preise steigen", correct: true },
            { text: "Preise fallen, weil Kredite billiger sind", correct: false }
          ],
          explanation: "Mehr günstiges Geld trifft auf dasselbe Wohnungsangebot."
        }
      }
    },
    {
      id: "ai", pill: "KI & Sprache",
      data: {
        title: "Warum KI Buchstaben falsch zählt",
        sentences: [
          "Sprachmodelle lesen Text als Tokens statt als einzelne Buchstaben.",
          "Darum kann eine KI Aufsätze schreiben, aber die 'r' in 'strawberry' falsch zählen."
        ],
        jargon: {
          "Tokens": "Zusammengefasste Wortstücke (wie ['str', 'aw', 'berry']), gespeichert als Zahlen-IDs."
        },
        gaps: [{
          after_sentence: 0,
          gap_label: "Warum Blöcke das Zählen erschweren",
          level1_bridge: "Ein Tokenizer verwandelt 'strawberry' in wenige Zahlen-IDs. Das Modell sieht gar keine 10 einzelnen Zeichen.",
          check_question: "Wenn du nur ID #19772 für 'berry' siehst, kannst du die 'r' direkt zählen?",
          options: [
            { text: "Nein — du musst aus gelernten Mustern schätzen", correct: true },
            { text: "Ja — jede ID enthält alle Buchstabenzahlen", correct: false }
          ],
          level2_deep: "Ohne das Wort erst Buchstabe für Buchstabe auszuschreiben, schätzt die KI nur statistisch.",
          root_cause: "Informatik: Datenrepräsentation & Tokenisierung",
          root_tip: "Es liegt nicht an fehlender Intelligenz, sondern daran, dass IDs Einzelzeichen verstecken."
        }],
        prereq_lesson: {
          analogy: "Wie Barcodes statt Namen auf der Speisekarte: #42 bedeutet Burger, versteckt aber die Buchstaben.",
          core_rule: "Kompression macht Verarbeitung schneller, verbirgt aber feine Details.",
          mini_example: "'playing' wird zu ['play', 'ing'] — 2 Tokens statt 7 Buchstaben."
        },
        transfer_check: {
          question: "Ein MP3 entfernt unhörbaren Ultraschall. Was passiert, wenn eine Fledermaus-App das MP3 prüft?",
          options: [
            { text: "Es scheitert, weil die Details vorher entfernt wurden", correct: true },
            { text: "Es stellt sie wieder her, weil es digital ist", correct: false }
          ],
          explanation: "Gleiches Prinzip: Einmal entfernte Rohdaten sind für spätere Analysen weg."
        }
      }
    }
  ]
};

// Language & Theme
let lang = localStorage.getItem("gz_lang") || (navigator.language?.startsWith("pl") ? "pl" : navigator.language?.startsWith("es") ? "es" : navigator.language?.startsWith("de") ? "de" : "en");
const langSelect = document.getElementById("lang-select");
langSelect.value = lang;

const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeIcon.innerHTML = t === "dark"
    ? `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`
    : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;
}
const savedTheme = localStorage.getItem("gz_theme");
applyTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.onclick = () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("gz_theme", next);
  applyTheme(next);
};

// State
let activePresetId = "bio";
let currentData = PRESETS[lang][0].data;
const state = {
  openGaps: new Set(),
  deepGaps: new Set(),
  wrongTries: {},
  openJargon: new Set(),
  prereqLoaded: null,
  prereqLoading: false,
  transferChoice: null
};

const pillsEl = document.getElementById("preset-pills");
const drawer = document.getElementById("custom-drawer");
const customText = document.getElementById("custom-text");
const analyzeBtn = document.getElementById("analyze-btn");
const analyzeStatus = document.getElementById("analyze-status");

const t = () => I18N[lang] || I18N.en;

function resetState() {
  state.openGaps.clear();
  state.deepGaps.clear();
  state.wrongTries = {};
  state.openJargon.clear();
  state.prereqLoaded = null;
  state.prereqLoading = false;
  state.transferChoice = null;
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderSentenceWithJargon(sentence, jargonMap) {
  const keys = Object.keys(jargonMap || {}).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!keys.length) return escapeHtml(sentence);
  const re = new RegExp(`(${keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return sentence.split(re).map((part, idx) => {
    if (idx % 2 === 1) {
      const canonical = keys.find(k => k.toLowerCase() === part.toLowerCase()) || part;
      const isOpen = state.openJargon.has(canonical);
      return `<button type="button" class="jargon-chip ${isOpen ? "open" : ""}" data-jargon="${escapeHtml(canonical)}">${escapeHtml(part)}</button>`;
    }
    return escapeHtml(part);
  }).join("");
}

function applyStaticLabels() {
  const s = t();
  document.getElementById("brand-sub").textContent = s.brandSub;
  document.getElementById("depth-label").textContent = s.depth;
  document.getElementById("samples-label").textContent = s.examples;
  document.getElementById("custom-toggle-btn").textContent = s.pasteBtn;
  document.getElementById("drawer-kicker").textContent = s.drawerKicker;
  document.getElementById("drawer-title").textContent = s.drawerTitle;
  customText.placeholder = s.drawerPlaceholder;
  document.getElementById("sample-prompt-btn").textContent = s.trySamplePrompt;
  document.getElementById("cancel-custom-btn").textContent = s.close;
  if (!analyzeBtn.disabled) analyzeBtn.textContent = s.scanBtn;
  document.getElementById("doc-hint").textContent = s.hint;
  document.getElementById("radar-kicker").textContent = s.radarKicker;
  document.getElementById("radar-title").textContent = s.radarTitle;
  document.documentElement.lang = lang;
}

function renderPills() {
  const list = PRESETS[lang] || PRESETS.en;
  pillsEl.innerHTML = list.map(p =>
    `<button class="sample-pill ${activePresetId === p.id ? "active" : ""}" data-id="${p.id}">${escapeHtml(p.pill)}</button>`
  ).join("");
  pillsEl.querySelectorAll(".sample-pill").forEach(btn => {
    btn.onclick = () => {
      const found = list.find(x => x.id === btn.dataset.id);
      if (!found) return;
      activePresetId = found.id;
      currentData = found.data;
      resetState();
      drawer.classList.add("hidden");
      render();
    };
  });
}

function render() {
  applyStaticLabels();
  renderPills();

  const depth = 1.0 + state.openGaps.size * 0.5 + state.deepGaps.size * 1.0 + (state.prereqLoaded ? 0.5 : 0);
  document.getElementById("zoom-meter").textContent = `${depth.toFixed(1)}x`;

  const s = t();
  document.getElementById("doc-badge").textContent = activePresetId === "custom" ? s.badgeAI : s.badgeSample;
  document.getElementById("doc-title").textContent = currentData.title || "";

  const stream = document.getElementById("doc-stream");
  const gapsByAfter = new Map();
  (currentData.gaps || []).forEach((g, idx) => {
    const pos = Math.min(Math.max(0, g.after_sentence || 0), (currentData.sentences || []).length - 1);
    if (!gapsByAfter.has(pos)) gapsByAfter.set(pos, []);
    gapsByAfter.get(pos).push({ ...g, idx });
  });

  let html = "";
  (currentData.sentences || []).forEach((sent, sIdx) => {
    html += `
      <div class="sentence-row">
        <span class="s-idx">0${sIdx + 1}</span>
        <div>${renderSentenceWithJargon(sent, currentData.jargon)}</div>
      </div>`;

    Object.entries(currentData.jargon || {}).forEach(([term, def]) => {
      if (state.openJargon.has(term) && sent.toLowerCase().includes(term.toLowerCase())) {
        html += `<div class="jargon-note"><strong>${escapeHtml(term)}:</strong> ${escapeHtml(def)}</div>`;
      }
    });

    (gapsByAfter.get(sIdx) || []).forEach(g => {
      if (!state.openGaps.has(g.idx)) {
        html += `
          <button class="gap-trigger" data-open-gap="${g.idx}">
            <span>+ ${escapeHtml(s.zoomPrompt)}: ${escapeHtml(g.gap_label)}</span>
            <span class="gap-pill">1.5x</span>
          </button>`;
      } else {
        const isDeep = state.deepGaps.has(g.idx);
        const wrongIdx = state.wrongTries[g.idx];
        html += `
          <div class="zoom-card">
            <span class="kicker">${escapeHtml(s.l1Tag)}</span>
            <div>${escapeHtml(g.level1_bridge)}</div>
            <div class="check-area">
              <strong>${escapeHtml(s.intuitionLabel)}</strong> ${escapeHtml(g.check_question)}
              <div class="opt-grid">
                ${(g.options || []).map((o, oIdx) => {
                  let cls = "opt-btn";
                  if (isDeep && o.correct) cls += " right";
                  else if (wrongIdx === oIdx) cls += " wrong";
                  return `<button class="${cls}" data-gap="${g.idx}" data-opt="${oIdx}" ${isDeep ? "disabled" : ""}>${escapeHtml(o.text)}</button>`;
                }).join("")}
              </div>
              ${!isDeep && wrongIdx !== undefined ? `<div class="inline-msg">${escapeHtml(s.tryAgain)}</div>` : ""}
            </div>
            ${isDeep ? `
              <div class="zoom-deep">
                <span class="kicker">${escapeHtml(s.l2Tag)}</span>
                <div>${escapeHtml(g.level2_deep)}</div>
              </div>` : ""}
          </div>`;
      }
    });
  });

  stream.innerHTML = html;

  stream.querySelectorAll(".jargon-chip").forEach(btn => {
    btn.onclick = () => {
      const term = btn.dataset.jargon;
      state.openJargon.has(term) ? state.openJargon.delete(term) : state.openJargon.add(term);
      render();
    };
  });

  stream.querySelectorAll("[data-open-gap]").forEach(btn => {
    btn.onclick = () => { state.openGaps.add(Number(btn.dataset.openGap)); render(); };
  });

  stream.querySelectorAll("[data-gap][data-opt]").forEach(btn => {
    btn.onclick = () => {
      const gIdx = Number(btn.dataset.gap);
      const oIdx = Number(btn.dataset.opt);
      if (currentData.gaps[gIdx].options[oIdx]?.correct) {
        state.deepGaps.add(gIdx);
        delete state.wrongTries[gIdx];
      } else {
        state.wrongTries[gIdx] = oIdx;
      }
      render();
    };
  });

  renderSidebar();
}

function renderSidebar() {
  const s = t();
  const mapPanel = document.getElementById("map-panel");
  const prereqBox = document.getElementById("prereq-box");
  const transferBox = document.getElementById("transfer-box");

  const opened = Array.from(state.openGaps);
  const unlocked = state.deepGaps.size > 0;

  const flowHtml = `
    <div class="mini-flow">
      <div class="flow-node"><span>01</span><strong>${escapeHtml(s.flowS1)}</strong></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-node ${opened.length ? (unlocked ? "done" : "active") : ""}"><span>L1</span><strong>${escapeHtml(s.flowGap)}</strong></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-node ${unlocked ? "done" : ""}"><span>L2</span><strong>${escapeHtml(s.flowRoot)}</strong></div>
    </div>`;

  if (!opened.length) {
    mapPanel.innerHTML = `${flowHtml}<div class="diag-box"><strong>${escapeHtml(s.waitingTitle)}</strong><p>${escapeHtml(s.waitingDesc)}</p></div>`;
    prereqBox.innerHTML = "";
  } else {
    const gap = currentData.gaps[opened[0]];
    mapPanel.innerHTML = `
      ${flowHtml}
      <div class="diag-box ${unlocked ? "solved" : "found"}">
        <span class="kicker" style="color:${unlocked ? "var(--success)" : "var(--accent)"}">${escapeHtml(s.rootLabel)}</span>
        <strong>${escapeHtml(gap.root_cause)}</strong>
        <p>${escapeHtml(gap.root_tip)}</p>
      </div>
      ${!state.prereqLoaded ? `
        <button id="load-prereq-btn" class="btn secondary full" ${state.prereqLoading ? "disabled" : ""}>
          ${state.prereqLoading ? escapeHtml(s.prereqLoading) : escapeHtml(s.prereqBtn)}
        </button>` : ""}`;

    const pBtn = document.getElementById("load-prereq-btn");
    if (pBtn) pBtn.onclick = () => loadPrereq(gap.root_cause);

    if (state.prereqLoaded) {
      const pr = state.prereqLoaded;
      prereqBox.innerHTML = `
        <div class="prereq-card">
          <span class="kicker">${escapeHtml(s.prereqTag)}</span>
          <p><strong>${escapeHtml(s.analogy)}:</strong> ${escapeHtml(pr.analogy)}</p>
          <p><strong>${escapeHtml(s.rule)}:</strong> ${escapeHtml(pr.core_rule)}</p>
          <p><strong>${escapeHtml(s.example)}:</strong> ${escapeHtml(pr.mini_example)}</p>
        </div>`;
    } else {
      prereqBox.innerHTML = "";
    }
  }

  const tc = currentData.transfer_check;
  const ready = unlocked && tc;
  transferBox.className = `surface side-card transfer-card ${ready ? "ready" : ""}`;
  if (!ready) {
    transferBox.innerHTML = `
      <span class="kicker">${escapeHtml(s.transferTag)}</span>
      <h3 class="side-title">${escapeHtml(s.transferLockedTitle)}</h3>
      <p class="muted small" style="margin:0">${escapeHtml(s.transferLockedDesc)}</p>`;
  } else {
    const chosen = state.transferChoice;
    const isRight = chosen !== null && tc.options[chosen]?.correct;
    transferBox.innerHTML = `
      <span class="kicker">${escapeHtml(s.transferTag)}</span>
      <h3 class="side-title">${escapeHtml(s.transferReadyTitle)}</h3>
      <p style="margin:0 0 8px; font-size:0.89rem; color:var(--text-secondary)">${escapeHtml(tc.question)}</p>
      <div class="opt-stack">
        ${tc.options.map((o, idx) => {
          let cls = "opt-btn";
          if (chosen !== null) {
            if (o.correct) cls += " right";
            else if (chosen === idx) cls += " wrong";
          }
          return `<button class="${cls}" data-tr="${idx}" ${chosen !== null ? "disabled" : ""}>${escapeHtml(o.text)}</button>`;
        }).join("")}
      </div>
      ${chosen !== null ? `<div class="inline-msg ${isRight ? "ok" : ""}">${escapeHtml(isRight ? s.transferOk : s.transferBad)} ${escapeHtml(tc.explanation)}</div>` : ""}`;

    transferBox.querySelectorAll("[data-tr]").forEach(btn => {
      btn.onclick = () => { state.transferChoice = Number(btn.dataset.tr); renderSidebar(); };
    });
  }
}

async function loadPrereq(rootCause) {
  if (activePresetId !== "custom" && currentData.prereq_lesson) {
    state.prereqLoaded = currentData.prereq_lesson;
    render();
    return;
  }
  state.prereqLoading = true;
  renderSidebar();
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "prereq",
        lang,
        rootCause,
        context: (currentData.sentences || []).join(" ")
      })
    });
    const json = await res.json();
    if (json.ok && json.data) state.prereqLoaded = json.data;
    else alert(json.error || "Request failed.");
  } catch {
    alert(t().errLocal);
  } finally {
    state.prereqLoading = false;
    render();
  }
}

langSelect.onchange = () => {
  lang = langSelect.value;
  localStorage.setItem("gz_lang", lang);
  if (activePresetId !== "custom") {
    const list = PRESETS[lang] || PRESETS.en;
    const match = list.find(p => p.id === activePresetId) || list[0];
    currentData = match.data;
    resetState();
  }
  render();
};

document.getElementById("custom-toggle-btn").onclick = () => drawer.classList.toggle("hidden");
document.getElementById("cancel-custom-btn").onclick = () => drawer.classList.add("hidden");
document.getElementById("sample-prompt-btn").onclick = () => { customText.value = t().samplePromptText; analyzeStatus.textContent = ""; };

analyzeBtn.onclick = async () => {
  const s = t();
  const text = customText.value.trim();
  analyzeStatus.textContent = "";
  if (text.length < 25) {
    analyzeStatus.textContent = s.errShort;
    return;
  }
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = s.scanning;
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "analyze", lang, text })
    });
    if (res.status === 404) throw new Error(s.errLocal);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Analysis failed.");
    activePresetId = "custom";
    currentData = json.data;
    resetState();
    drawer.classList.add("hidden");
    render();
  } catch (err) {
    analyzeStatus.textContent = err.message;
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = s.scanBtn;
  }
};

render();