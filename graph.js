// Interactive force-directed Knowledge Graph on HiDPI Canvas (zero dependencies)

export function mountKnowledgeGraph(wrapEl, { nodes, edges, onSelectNode, getFilter }) {
  wrapEl.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  canvas.style.cursor = "grab";
  wrapEl.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let width = 800;
  let height = 520;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Camera state
  let camX = 0;
  let camY = 0;
  let zoom = 1;

  // Initialize node positions smoothly in a circle around center
  const simNodes = nodes.map((n, i) => {
    const angle = (i / Math.max(nodes.length, 1)) * Math.PI * 2;
    const radius = n.kind === "domain" ? 90 : n.kind === "prereq" ? 165 : 230;
    return {
      ...n,
      x: n.x ?? Math.cos(angle) * radius + (Math.random() - 0.5) * 20,
      y: n.y ?? Math.sin(angle) * radius + (Math.random() - 0.5) * 20,
      vx: 0,
      vy: 0
    };
  });

  const nodeMap = new Map(simNodes.map(n => [n.id, n]));
  const simEdges = edges
    .map(e => ({ source: nodeMap.get(e.source), target: nodeMap.get(e.target), label: e.label || "" }))
    .filter(e => e.source && e.target);

  let selectedId = null;
  let hoveredId = null;
  let dragged = null;
  let panning = false;
  let panStartX = 0;
  let panStartY = 0;
  let camStartX = 0;
  let camStartY = 0;
  let pointerMoved = false;
  let rafId = null;
  let alpha = 1;

  function resize() {
    const rect = wrapEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(wrapEl);
  resize();

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--card").trim() || "#fffdf9",
      panel: cs.getPropertyValue("--panel").trim() || "#eae2da",
      ink: cs.getPropertyValue("--ink").trim() || "#1d1215",
      muted: cs.getPropertyValue("--muted").trim() || "#6c5a5f",
      line: cs.getPropertyValue("--line").trim() || "#d6cbc2",
      burg: cs.getPropertyValue("--burg").trim() || "#741529",
      teal: cs.getPropertyValue("--teal").trim() || "#175b61",
      ok: cs.getPropertyValue("--ok").trim() || "#1b6b4c",
      mono: cs.getPropertyValue("--mono").trim() || "monospace",
      body: cs.getPropertyValue("--body").trim() || "sans-serif"
    };
  }

  function worldPos(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    return {
      x: (sx - width / 2) / zoom - camX,
      y: (sy - height / 2) / zoom - camY
    };
  }

  function isVisible(n) {
    const { type, query } = getFilter();
    if (query && !n.label.toLowerCase().includes(query) && !(n.domain || "").toLowerCase().includes(query)) {
      return false;
    }
    if (type === "topics") return n.kind === "topic";
    if (type === "prereqs") return n.kind === "prereq";
    if (type === "mastered") return n.status === "done";
    return true;
  }

  function nodeRadius(n) {
    if (n.kind === "domain") return 22;
    if (n.kind === "prereq") return 16;
    return 14;
  }

  function hitTest(wx, wy) {
    for (let i = simNodes.length - 1; i >= 0; i--) {
      const n = simNodes[i];
      if (!isVisible(n)) continue;
      const r = nodeRadius(n) + 6;
      const dx = wx - n.x;
      const dy = wy - n.y;
      if (dx * dx + dy * dy <= r * r) return n;
    }
    return null;
  }

  function tickPhysics() {
    if (alpha < 0.015 && !dragged) return;
    alpha *= 0.992;

    const repulsion = 3600;
    const springLen = 112;
    const springK = 0.032;
    const centerK = 0.008;

    // Pairwise repulsion
    for (let i = 0; i < simNodes.length; i++) {
      const a = simNodes[i];
      for (let j = i + 1; j < simNodes.length; j++) {
        const b = simNodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) { dx = 0.5; dy = 0.5; d2 = 0.5; }
        const dist = Math.sqrt(d2);
        const f = (repulsion / d2) * alpha;
        const fx = (dx / dist) * f;
        const fy = (dy / dist) * f;
        if (a !== dragged) { a.vx -= fx; a.vy -= fy; }
        if (b !== dragged) { b.vx += fx; b.vy += fy; }
      }
    }

    // Spring edges
    for (const e of simEdges) {
      const a = e.source, b = e.target;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      const diff = (dist - springLen) * springK;
      const fx = (dx / dist) * diff;
      const fy = (dy / dist) * diff;
      if (a !== dragged) { a.vx += fx; a.vy += fy; }
      if (b !== dragged) { b.vx -= fx; b.vy -= fy; }
    }

    // Center pull & damping
    for (const n of simNodes) {
      if (n === dragged) { n.vx = 0; n.vy = 0; continue; }
      n.vx = (n.vx - n.x * centerK) * 0.84;
      n.vy = (n.vy - n.y * centerK) * 0.84;
      n.x += n.vx;
      n.y += n.vy;
    }
  }

  function draw() {
    const pal = getPalette();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Subtle background dot grid
    ctx.fillStyle = pal.line;
    const step = 32;
    const ox = ((width / 2 + camX * zoom) % step + step) % step;
    const oy = ((height / 2 + camY * zoom) % step + step) % step;
    for (let x = ox; x < width; x += step) {
      for (let y = oy; y < height; y += step) {
        ctx.globalAlpha = 0.35;
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(camX, camY);

    const activeId = hoveredId || selectedId;
    const connected = new Set();
    if (activeId) {
      connected.add(activeId);
      for (const e of simEdges) {
        if (e.source.id === activeId) connected.add(e.target.id);
        if (e.target.id === activeId) connected.add(e.source.id);
      }
    }

    // Draw edges
    for (const e of simEdges) {
      const aVis = isVisible(e.source);
      const bVis = isVisible(e.target);
      if (!aVis && !bVis) continue;
      const isHot = activeId && (e.source.id === activeId || e.target.id === activeId);
      ctx.beginPath();
      ctx.moveTo(e.source.x, e.source.y);
      ctx.lineTo(e.target.x, e.target.y);
      ctx.strokeStyle = isHot ? pal.teal : pal.line;
      ctx.lineWidth = isHot ? 2.4 / Math.sqrt(zoom) : 1.35 / Math.sqrt(zoom);
      ctx.globalAlpha = activeId ? (isHot ? 0.95 : 0.16) : (aVis && bVis ? 0.72 : 0.18);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Draw nodes
    for (const n of simNodes) {
      const vis = isVisible(n);
      const dimmed = !vis || (activeId && !connected.has(n.id));
      const r = nodeRadius(n);
      const isSel = n.id === selectedId || n.id === hoveredId;

      ctx.globalAlpha = dimmed ? 0.18 : 1;

      // Halo on selected / hovered
      if (isSel) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 7, 0, Math.PI * 2);
        ctx.fillStyle = n.kind === "prereq" ? pal.teal : n.status === "done" ? pal.ok : pal.burg;
        ctx.globalAlpha = 0.2;
        ctx.fill();
        ctx.globalAlpha = dimmed ? 0.18 : 1;
      }

      // Node shape: diamond for prereq, circle for domain/topic
      ctx.beginPath();
      if (n.kind === "prereq") {
        ctx.moveTo(n.x, n.y - r);
        ctx.lineTo(n.x + r, n.y);
        ctx.lineTo(n.x, n.y + r);
        ctx.lineTo(n.x - r, n.y);
        ctx.closePath();
      } else {
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      }

      if (n.kind === "domain") {
        ctx.fillStyle = pal.ink;
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2.5;
      } else if (n.kind === "prereq") {
        ctx.fillStyle = pal.teal;
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
      } else if (n.status === "done") {
        ctx.fillStyle = pal.ok;
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
      } else {
        ctx.fillStyle = pal.burg;
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
      }
      ctx.fill();
      ctx.stroke();

      // Label below node
      ctx.font = n.kind === "domain" ? `700 12.5px ${pal.body}` : `600 11px ${pal.body}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = pal.ink;
      const label = n.label.length > 26 ? n.label.slice(0, 25) + "…" : n.label;
      ctx.fillText(label, n.x, n.y + r + 6);
    }

    ctx.restore();
  }

  function loop() {
    tickPhysics();
    draw();
    rafId = requestAnimationFrame(loop);
  }
  loop();

  // Pointer interactions
  function onDown(e) {
    const pt = e.touches ? e.touches[0] : e;
    const wp = worldPos(pt.clientX, pt.clientY);
    const hit = hitTest(wp.x, wp.y);
    pointerMoved = false;
    if (hit) {
      dragged = hit;
      alpha = Math.max(alpha, 0.35);
      canvas.style.cursor = "grabbing";
    } else {
      panning = true;
      panStartX = pt.clientX;
      panStartY = pt.clientY;
      camStartX = camX;
      camStartY = camY;
      canvas.style.cursor = "grabbing";
    }
  }

  function onMove(e) {
    const pt = e.touches ? e.touches[0] : e;
    if (dragged) {
      const wp = worldPos(pt.clientX, pt.clientY);
      dragged.x = wp.x;
      dragged.y = wp.y;
      pointerMoved = true;
      return;
    }
    if (panning) {
      const dx = (pt.clientX - panStartX) / zoom;
      const dy = (pt.clientY - panStartY) / zoom;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) pointerMoved = true;
      camX = camStartX + dx;
      camY = camStartY + dy;
      return;
    }
    const wp = worldPos(pt.clientX, pt.clientY);
    const hit = hitTest(wp.x, wp.y);
    hoveredId = hit ? hit.id : null;
    canvas.style.cursor = hit ? "pointer" : "grab";
  }

  function onUp(e) {
    const pt = e.changedTouches ? e.changedTouches[0] : e;
    if (!pointerMoved) {
      const wp = worldPos(pt.clientX, pt.clientY);
      const hit = hitTest(wp.x, wp.y);
      selectedId = hit ? hit.id : null;
      onSelectNode(hit || null);
    }
    dragged = null;
    panning = false;
    canvas.style.cursor = hoveredId ? "pointer" : "grab";
  }

  function onWheel(e) {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    zoom = Math.max(0.45, Math.min(2.4, zoom * factor));
  }

  canvas.addEventListener("mousedown", onDown);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("touchstart", onDown, { passive: true });
  window.addEventListener("touchmove", onMove, { passive: true });
  window.addEventListener("touchend", onUp);

  return {
    focusNode(id) {
      const target = nodeMap.get(id);
      if (!target) return;
      selectedId = target.id;
      camX = -target.x;
      camY = -target.y;
      zoom = 1.25;
      onSelectNode(target);
    },
    resetView() {
      camX = 0; camY = 0; zoom = 1; alpha = 0.8;
    },
    zoomBy(f) {
      zoom = Math.max(0.45, Math.min(2.4, zoom * f));
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("touchstart", onDown);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    }
  };
}