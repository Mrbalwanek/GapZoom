const PRESETS = [
  {
    id: "bio",
    pill: "Biology → Physics",
    data: {
      title: "How Salt Creates Brain Electricity",
      sentences: [
        "Neurons burn ATP energy to pump sodium ions out across the cell membrane.",
        "This creates an electrical voltage across the membrane that powers every signal in your brain."
      ],
      jargon: {
        "ATP": "A tiny rechargeable battery inside cells that donates energy to open molecular pumps.",
        "sodium ions": "Sodium atoms (just like in table salt) carrying a positive +1 electric charge."
      },
      gaps: [
        {
          after_sentence: 0,
          gap_label: "Why pumping sodium ions creates electrical voltage",
          level1_bridge: "Every sodium ion carries a positive (+) charge. When the cell pushes lots of (+) ions outside, the outside becomes positively charged while the inside is left negative (−).",
          check_question: "If one side of a barrier is packed with (+) charges and the other side is (−), it acts like a battery. What forms between them?",
          options: [
            { text: "Electrical voltage (potential difference)", correct: true },
            { text: "Friction heat between molecules", correct: false }
          ],
          level2_deep: "When a channel suddenly opens, those outside (+) ions rush back inside—that rapid burst of moving charge is literally a neural impulse firing.",
          root_cause: "Physics: Electric Charge (+ / −) & Potential Difference",
          root_tip: "Biology wasn't the blocker here—the textbook assumed you immediately connect separated (+) and (−) charges with voltage."
        }
      ],
      prereq_lesson: {
        analogy: "Think of crowding 50 positive magnets on one side of a thin door and leaving empty space on the other. The tension pushing to rush back through the door is voltage.",
        core_rule: "Whenever (+) and (−) charges are separated across a barrier, stored electrical voltage appears.",
        mini_example: "A 1.5V AA battery works the exact same way: chemical energy pushes electrons to the (−) end until a wire lets them rush back to (+)."
      },
      transfer_check: {
        question: "New Context (Cloud Physics): Inside a thundercloud, ice crystals carry (+) charges to the top and (−) charges to the bottom. What happens when the charge separation grows huge?",
        options: [
          { text: "A massive voltage builds up until air breaks down as lightning", correct: true },
          { text: "The opposing charges cancel out quietly without current", correct: false }
        ],
        explanation: "Same rule as neurons! Separated (+) and (−) charges create voltage; lightning is just charges rushing back together through air."
      }
    }
  },
  {
    id: "eco",
    pill: "Economics",
    data: {
      title: "Why Bank Rates Cool Grocery Prices",
      sentences: [
        "Today the Central Bank raised interest rates by 1%.",
        "Within a few months, everyday prices in stores stop rising as fast."
      ],
      jargon: {
        "interest rates": "The price of borrowing money—higher rates make loans and mortgages more expensive."
      },
      gaps: [
        {
          after_sentence: 0,
          gap_label: "How a bank rate in the capital affects bread prices",
          level1_bridge: "Higher interest rates make car loans, mortgages, and business credit costlier. Households have less spare cash to spend, and businesses delay expansion.",
          check_question: "When shoppers buy noticeably less, but stores still need to sell their inventory, what happens to price hikes?",
          options: [
            { text: "Stores slow down price hikes or offer discounts", correct: true },
            { text: "Stores raise prices even faster to compensate", correct: false }
          ],
          level2_deep: "Cooler consumer demand forces companies to compete for fewer buyers—slowing inflation across the whole economy.",
          root_cause: "Economics: Supply, Demand & Cost of Money",
          root_tip: "News headlines skip the 3-step chain: higher rates → costlier borrowing → lower spending → slower price growth."
        }
      ],
      prereq_lesson: {
        analogy: "Imagine an auction with 10 people bidding for 5 concert tickets. If the entry fee doubles, half the bidders leave—so ticket prices stop skyrocketing.",
        core_rule: "When less money chases the same amount of goods, upward pressure on prices drops.",
        mini_example: "If mortgage payments jump by $300/month, a family skips dining out—forcing local restaurants to keep menu prices steady."
      },
      transfer_check: {
        question: "New Context (Housing Market): Suppose mortgage rates suddenly drop from 7% down to 2%. Using the same rule, what likely happens to home prices?",
        options: [
          { text: "More buyers can borrow cheaply, pushing home prices up", correct: true },
          { text: "Home prices drop because loans are cheaper", correct: false }
        ],
        explanation: "Cheaper loans inject more buyers into the market—more money chasing the same houses pushes prices higher."
      }
    }
  },
  {
    id: "ai",
    pill: "AI / Linguistics",
    data: {
      title: "Why AI Fails to Count Letters",
      sentences: [
        "Language models read text as sub-word tokens rather than individual characters.",
        "That is why a powerful AI can write essays yet confidently miscount the 'r's in 'strawberry'."
      ],
      jargon: {
        "sub-word tokens": "Common chunks of letters glued together (like ['str', 'aw', 'berry']) stored as single ID numbers."
      },
      gaps: [
        {
          after_sentence: 0,
          gap_label: "Why glued chunks make letter-counting blind",
          level1_bridge: "Before the model sees 'strawberry', a tokenizer turns it into 3 integer IDs like [496, 675, 19772]. The model never actually receives the 10 separate letters s-t-r-a-w-b-e-r-r-y.",
          check_question: "If you only see token ID #19772 representing the whole chunk 'berry', can you directly see how many 'r's are inside it?",
          options: [
            { text: "No—you have to guess from memorized spelling patterns", correct: true },
            { text: "Yes—token IDs automatically list every character count", correct: false }
          ],
          level2_deep: "Unless the model spells the word out letter-by-letter first, it is basically guessing character counts from statistical memory.",
          root_cause: "CS: Text Representation & Tokenization Abstraction",
          root_tip: "The issue isn't 'dumb AI'—it's that the input layer hides individual characters behind numeric chunk IDs."
        }
      ],
      prereq_lesson: {
        analogy: "Imagine reading a menu where every dish is replaced by a barcode number. You know #42 means 'Burger', but staring at '42' doesn't tell you how many 'r's are in the word.",
        core_rule: "Compression/abstraction speeds up processing, but hides fine-grained details underneath.",
        mini_example: "In BPE tokenization, 'playing' splits into ['play', 'ing']—2 tokens instead of 7 characters."
      },
      transfer_check: {
        question: "New Context (Digital Audio): An MP3 file compresses a song by removing super high frequencies humans barely hear. If a bat-science app analyzes that MP3 for ultrasonic squeaks, what happens?",
        options: [
          { text: "It fails because the representation discarded those details upfront", correct: true },
          { text: "It recovers them cleanly because the file is digital", correct: false }
        ],
        explanation: "Exact same abstraction rule: once an encoding strips raw details (letters in tokens, frequencies in MP3), downstream tools can't see them."
      }
    }
  }
];

// Theme setup (Auto system + manual toggle)
const themeBtn = document.getElementById("theme-toggle");
const applyTheme = (t) => document.documentElement.setAttribute("data-theme", t);
const saved = localStorage.getItem("gz_theme");
applyTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.onclick = () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("gz_theme", next);
  applyTheme(next);
};

// App state
let currentData = PRESETS[0].data;
let activePresetId = PRESETS[0].id;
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

function updateZoomMeter() {
  const depth = 1.0 + state.openGaps.size * 0.5 + state.deepGaps.size * 1.0 + (state.prereqLoaded ? 0.5 : 0);
  document.getElementById("zoom-meter").textContent = `${depth.toFixed(1)}x`;
}

function renderPills() {
  pillsEl.innerHTML = PRESETS.map(p =>
    `<button class="sample-pill ${activePresetId === p.id ? "active" : ""}" data-id="${p.id}">${escapeHtml(p.pill)}</button>`
  ).join("");
  pillsEl.querySelectorAll(".sample-pill").forEach(btn => {
    btn.onclick = () => {
      const found = PRESETS.find(x => x.id === btn.dataset.id);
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
  renderPills();
  updateZoomMeter();

  document.getElementById("doc-badge").textContent = activePresetId === "custom" ? "LIVE AI MAP" : "INTERACTIVE SAMPLE";
  document.getElementById("doc-title").textContent = currentData.title || "Reasoning Map";

  const stream = document.getElementById("doc-stream");
  const gapsByAfter = new Map();
  (currentData.gaps || []).forEach((g, idx) => {
    if (!gapsByAfter.has(g.after_sentence)) gapsByAfter.set(g.after_sentence, []);
    gapsByAfter.get(g.after_sentence).push({ ...g, idx });
  });

  let html = "";
  (currentData.sentences || []).forEach((sent, sIdx) => {
    html += `
      <div class="sentence-card">
        <span class="s-num">0${sIdx + 1}</span>
        <div>${renderSentenceWithJargon(sent, currentData.jargon)}</div>
      </div>`;

    // Show opened jargon bubbles belonging to words in this sentence
    Object.entries(currentData.jargon || {}).forEach(([term, def]) => {
      if (state.openJargon.has(term) && sent.toLowerCase().includes(term.toLowerCase())) {
        html += `<div class="jargon-drawer"><strong>${escapeHtml(term)}:</strong> ${escapeHtml(def)}</div>`;
      }
    });

    // Show gap trigger or expanded zoom layers
    const gapsHere = gapsByAfter.get(sIdx) || [];
    gapsHere.forEach(g => {
      if (!state.openGaps.has(g.idx)) {
        html += `
          <button class="gap-bar" data-open-gap="${g.idx}">
            <span>⊕ Zoom into gap: ${escapeHtml(g.gap_label)}</span>
            <span class="badge">+1.5x</span>
          </button>`;
      } else {
        const isDeep = state.deepGaps.has(g.idx);
        const wrongIdx = state.wrongTries[g.idx];
        html += `
          <div class="zoom-block">
            <span class="zoom-tag">ZOOM LEVEL 1 • SKIPPED REASONING STEP</span>
            <div>${escapeHtml(g.level1_bridge)}</div>
            <div class="check-box">
              <strong>Intuition Check:</strong> ${escapeHtml(g.check_question)}
              <div class="opt-row">
                ${(g.options || []).map((o, oIdx) => {
                  let cls = "opt-btn";
                  if (isDeep && o.correct) cls += " right";
                  else if (wrongIdx === oIdx) cls += " wrong";
                  return `<button class="${cls}" data-gap="${g.idx}" data-opt="${oIdx}" ${isDeep ? "disabled" : ""}>${escapeHtml(o.text)}</button>`;
                }).join("")}
              </div>
              ${!isDeep && wrongIdx !== undefined ? `<div class="inline-note">Not quite — re-read the Level 1 step above and try the other reasoning path!</div>` : ""}
            </div>
            ${isDeep ? `
              <div class="zoom-block deep">
                <span class="zoom-tag">ZOOM LEVEL 2 • FULL MECHANISM UNLOCKED</span>
                <div>${escapeHtml(g.level2_deep)}</div>
              </div>` : ""}
          </div>`;
      }
    });
  });

  stream.innerHTML = html;

  // Bind jargon chips
  stream.querySelectorAll(".jargon-chip").forEach(btn => {
    btn.onclick = () => {
      const term = btn.dataset.jargon;
      if (state.openJargon.has(term)) state.openJargon.delete(term);
      else state.openJargon.add(term);
      render();
    };
  });

  // Bind gap openers
  stream.querySelectorAll("[data-open-gap]").forEach(btn => {
    btn.onclick = () => {
      state.openGaps.add(Number(btn.dataset.openGap));
      render();
    };
  });

  // Bind intuition check options
  stream.querySelectorAll("[data-gap][data-opt]").forEach(btn => {
    btn.onclick = () => {
      const gIdx = Number(btn.dataset.gap);
      const oIdx = Number(btn.dataset.opt);
      const gap = currentData.gaps[gIdx];
      if (gap.options[oIdx]?.correct) {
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
  const mapPanel = document.getElementById("map-panel");
  const prereqBox = document.getElementById("prereq-box");
  const transferBox = document.getElementById("transfer-box");

  const openedGapIndices = Array.from(state.openGaps);
  if (openedGapIndices.length === 0) {
    mapPanel.innerHTML = `
      <div class="diag-card">
        <strong>Waiting for your zoom...</strong><br>
        <span style="color:var(--muted)">Click an orange gap bar in the text to uncover what hidden concept is blocking comprehension.</span>
      </div>`;
    prereqBox.innerHTML = "";
  } else {
    const primaryGap = currentData.gaps[openedGapIndices[0]];
    const unlocked = state.deepGaps.size > 0;
    mapPanel.innerHTML = `
      <div class="diag-card ${unlocked ? "unlocked" : "active"}">
        <span class="micro-label">ROOT BLOCKER DETECTED</span>
        <strong>${escapeHtml(primaryGap.root_cause)}</strong>
        <p style="margin:6px 0 0; font-size:0.86rem; color:var(--muted)">${escapeHtml(primaryGap.root_tip)}</p>
      </div>
      ${!state.prereqLoaded ? `
        <button id="load-prereq-btn" class="action-btn" style="width:100%;" ${state.prereqLoading ? "disabled" : ""}>
          ${state.prereqLoading ? "Loading 30s Micro-Lesson..." : "Teach Me This Prerequisite (30s) →"}
        </button>` : ""}`;

    const pBtn = document.getElementById("load-prereq-btn");
    if (pBtn) pBtn.onclick = () => loadPrereq(primaryGap.root_cause);

    if (state.prereqLoaded) {
      const pr = state.prereqLoaded;
      prereqBox.innerHTML = `
        <div class="prereq-card">
          <span class="micro-label" style="color:var(--cobalt)">30-SECOND PREREQUISITE BRIEF</span>
          <p><strong>Analogy:</strong> ${escapeHtml(pr.analogy)}</p>
          <p><strong>Rule:</strong> ${escapeHtml(pr.core_rule)}</p>
          <p><strong>Example:</strong> ${escapeHtml(pr.mini_example)}</p>
        </div>`;
    } else {
      prereqBox.innerHTML = "";
    }
  }

  // Transfer Check
  const tc = currentData.transfer_check;
  const readyForTransfer = state.deepGaps.size > 0 && tc;
  transferBox.className = `panel transfer-panel ${readyForTransfer ? "ready" : ""}`;
  if (!readyForTransfer) {
    transferBox.innerHTML = `
      <span class="micro-label">FINAL TRANSFER CHECK</span>
      <h3 style="margin:4px 0 6px;">Locked</h3>
      <p style="margin:0; font-size:0.88rem; color:var(--muted)">Zoom into a gap and pass the intuition check to unlock a brand-new scenario testing the same core rule.</p>`;
  } else {
    const chosen = state.transferChoice;
    const isCorrect = chosen !== null && tc.options[chosen]?.correct;
    transferBox.innerHTML = `
      <span class="micro-label">FINAL TRANSFER CHECK</span>
      <h3 style="margin:4px 0 8px;">Apply It Somewhere New</h3>
      <p style="margin:0 0 10px; font-size:0.9rem;">${escapeHtml(tc.question)}</p>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${tc.options.map((o, idx) => {
          let cls = "opt-btn";
          if (chosen !== null) {
            if (o.correct) cls += " right";
            else if (chosen === idx) cls += " wrong";
          }
          return `<button class="${cls}" data-tr="${idx}" ${chosen !== null ? "disabled" : ""}>${escapeHtml(o.text)}</button>`;
        }).join("")}
      </div>
      ${chosen !== null ? `
        <div class="inline-note" style="color:${isCorrect ? "var(--mint)" : "var(--orange)"}">
          ${isCorrect ? "✓ Transfer Verified!" : "✕ Watch the rule:"} ${escapeHtml(tc.explanation)}
        </div>` : ""}`;

    transferBox.querySelectorAll("[data-tr]").forEach(btn => {
      btn.onclick = () => {
        state.transferChoice = Number(btn.dataset.tr);
        renderSidebar();
      };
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
        rootCause,
        context: (currentData.sentences || []).join(" ")
      })
    });
    const json = await res.json();
    if (json.ok && json.data) state.prereqLoaded = json.data;
    else alert(json.error || "Could not load prerequisite lesson.");
  } catch (e) {
    alert("Live AI backend works once deployed to Vercel (or via `vercel dev`). Offline samples work without it!");
  } finally {
    state.prereqLoading = false;
    render();
  }
}

// Custom AI drawer controls
document.getElementById("custom-toggle-btn").onclick = () => drawer.classList.toggle("hidden");
document.getElementById("cancel-custom-btn").onclick = () => drawer.classList.add("hidden");

analyzeBtn.onclick = async () => {
  const text = customText.value.trim();
  analyzeStatus.textContent = "";
  if (text.length < 25) {
    analyzeStatus.textContent = "Please paste at least 2 sentences (25+ characters).";
    return;
  }
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = "Mapping Gaps with Gemini...";
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "analyze", text })
    });
    if (res.status === 404) {
      throw new Error("API route not found locally. Deploy to Vercel (or run `vercel dev`) for live custom text!");
    }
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
    analyzeBtn.textContent = "Scan & Map Reasoning Gaps →";
  }
};

render();