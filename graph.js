export function mountKnowledgeGraph(wrapEl, { nodes, edges, onSelectNode, getFilter, keyboardHelp = "Interactive knowledge graph. Use arrow keys to move between nodes and Enter to select." }) {
  wrapEl.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  canvas.style.cursor = "grab";
  canvas.style.touchAction = "none";
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "application");
  canvas.setAttribute("aria-label", keyboardHelp);
  wrapEl.appendChild(canvas);

  const liveRegion = document.createElement("div");
  liveRegion.className = "sr-only";
  liveRegion.setAttribute("aria-live", "polite");
  wrapEl.appendChild(liveRegion);

  const ctx = canvas.getContext("2d");
  let width = 800, height = 540;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let camX = 0, camY = 0, zoom = 0.85;

  const simNodes = nodes.map((n, i) => {
    const angle = (i / Math.max(nodes.length, 1)) * Math.PI * 2;
    const radius = n.kind === "domain" ? 190 : n.kind === "prereq" ? 295 : 400;
    return {
      ...n,
      x: n.x ?? Math.cos(angle) * radius + (Math.random() - 0.5) * 30,
      y: n.y ?? Math.sin(angle) * radius + (Math.random() - 0.5) * 30,
      vx: 0, vy: 0
    };
  });

  const nodeMap = new Map(simNodes.map(n => [n.id, n]));
  const simEdges = edges
    .map(e => ({ source: nodeMap.get(e.source), target: nodeMap.get(e.target), label: e.label || "", isBridge: !!e.isBridge }))
    .filter(e => e.source && e.target);

  let selectedId = null, keyboardId = null, hoveredId = null, dragged = null;
  let interactionActive = false;
  let panning = false, panStartX = 0, panStartY = 0, camStartX = 0, camStartY = 0, pointerMoved = false;
  let rafId = null, alpha = 1;

  function tickPhysics() {
    if (alpha < 0.015 && !dragged) return;
    alpha *= 0.99;
    const repulsion = 18500, springLen = 175, springK = 0.028, centerK = 0.0022, minDist = 92;

    for (let i = 0; i < simNodes.length; i++) {
      const a = simNodes[i];
      for (let j = i + 1; j < simNodes.length; j++) {
        const b = simNodes[j];
        let dx = b.x - a.x, dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) { dx = 1; dy = 0.5; d2 = 1.25; }
        const dist = Math.sqrt(d2);
        let f = (repulsion / d2) * Math.max(alpha, 0.28);
        if (dist < minDist) f += (minDist - dist) * 0.48;
        const fx = (dx / dist) * f, fy = (dy / dist) * f;
        if (a !== dragged) { a.vx -= fx; a.vy -= fy; }
        if (b !== dragged) { b.vx += fx; b.vy += fy; }
      }
    }
    for (const e of simEdges) {
      const a = e.source, b = e.target;
      const dx = b.x - a.x, dy = b.y - a.y;
      const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      const len = e.isBridge ? 220 : springLen;
      const diff = (dist - len) * springK;
      const fx = (dx / dist) * diff, fy = (dy / dist) * diff;
      if (a !== dragged) { a.vx += fx; a.vy += fy; }
      if (b !== dragged) { b.vx -= fx; b.vy -= fy; }
    }
    for (const n of simNodes) {
      if (n === dragged) { n.vx = 0; n.vy = 0; continue; }
      n.vx = (n.vx - n.x * centerK) * 0.82;
      n.vy = (n.vy - n.y * centerK) * 0.82;
      n.x += n.vx; n.y += n.vy;
    }
  }

  for (let step = 0; step < 115; step++) tickPhysics();
  alpha = 0.25;

  function resize() {
    const rect = wrapEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    width = rect.width; height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  function autoFit() {
    if (!simNodes.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of simNodes) {
      if (n.x < minX) minX = n.x; if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y; if (n.y > maxY) maxY = n.y;
    }
    const spanX = Math.max(200, maxX - minX + 180), spanY = Math.max(200, maxY - minY + 140);
    camX = -(minX + maxX) / 2; camY = -(minY + maxY) / 2;
    zoom = Math.max(0.42, Math.min(1.1, Math.min(width / spanX, height / spanY)));
  }

  const ro = new ResizeObserver(resize);
  ro.observe(wrapEl);
  resize();
  autoFit();

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--card").trim() || "#191316",
      panel: cs.getPropertyValue("--panel").trim() || "#241b1f",
      ink: cs.getPropertyValue("--ink").trim() || "#f5ede9",
      muted: cs.getPropertyValue("--muted").trim() || "#ab959b",
      line: cs.getPropertyValue("--line").trim() || "#37282e",
      burg: cs.getPropertyValue("--burg").trim() || "#c22e4f",
      teal: cs.getPropertyValue("--teal").trim() || cs.getPropertyValue("--sec").trim() || "#40aab3",
      ok: cs.getPropertyValue("--ok").trim() || "#46be8e",
      body: cs.getPropertyValue("--body").trim() || "sans-serif"
    };
  }

  function worldPos(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return { x: (clientX - rect.left - width / 2) / zoom - camX, y: (clientY - rect.top - height / 2) / zoom - camY };
  }
  function isVisible(n) {
    const { type, query } = getFilter();
    if (query && !n.label.toLowerCase().includes(query) && !(n.domain || "").toLowerCase().includes(query)) return false;
    if (type === "topics") return n.kind === "topic";
    if (type === "prereqs") return n.kind === "prereq";
    if (type === "review") return n.status === "review";
    if (type === "mastered") return n.status === "done";
    return true;
  }
  function visibleNodes() { return simNodes.filter(isVisible); }
  function announceNode(target) { if (target) liveRegion.textContent = target.label; }
  function selectNode(target, center = false) {
    if (!target) return;
    keyboardId = target.id;
    selectedId = target.id;
    if (center) { camX = -target.x; camY = -target.y; }
    announceNode(target);
    onSelectNode(target);
  }
  function moveKeyboardFocus(direction) {
    const visible = visibleNodes();
    if (!visible.length) return;
    let index = visible.findIndex(n => n.id === keyboardId);
    if (index < 0) index = direction > 0 ? -1 : 0;
    index = (index + direction + visible.length) % visible.length;
    const target = visible[index];
    keyboardId = target.id;
    camX = -target.x; camY = -target.y;
    announceNode(target);
    draw();
  }
  // #4 Dynamic prerequisite size based on blocker count / weight
  function nodeRadius(n) {
    if (n.kind === "domain") return 17;
    if (n.kind === "prereq") return 11 + Math.min(11, Math.max(0, (n.weight || 1) - 1) * 3.5);
    return 10;
  }
  function hitTest(wx, wy) {
    for (let i = simNodes.length - 1; i >= 0; i--) {
      const n = simNodes[i];
      if (!isVisible(n)) continue;
      const r = nodeRadius(n) + 8, dx = wx - n.x, dy = wy - n.y;
      if (dx * dx + dy * dy <= r * r) return n;
    }
    return null;
  }

  // #3 Compute 1 → 2 → 3 learning path when a topic node is selected
  function computePathOrder(activeId) {
    const order = new Map();
    const target = nodeMap.get(activeId);
    if (!target || target.kind !== "topic") return order;
    const neighbors = [];
    for (const e of simEdges) {
      if (e.source.id === activeId) neighbors.push(e.target);
      else if (e.target.id === activeId) neighbors.push(e.source);
    }
    const dom = neighbors.find(n => n.kind === "domain");
    const pre = neighbors.find(n => n.kind === "prereq");
    let step = 1;
    if (dom) order.set(dom.id, step++);
    if (pre) order.set(pre.id, step++);
    order.set(target.id, step);
    return order;
  }

  function draw() {
    const pal = getPalette();
    const filter = getFilter();
    const bridgeStartId = filter.bridgeStartId || null;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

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
    const pathOrder = computePathOrder(activeId);

    for (const e of simEdges) {
      const aVis = isVisible(e.source), bVis = isVisible(e.target);
      if (!aVis && !bVis) continue;
      const isHot = activeId && (e.source.id === activeId || e.target.id === activeId);
      ctx.beginPath();
      if (e.isBridge) ctx.setLineDash([6, 5]); else ctx.setLineDash([]);
      ctx.moveTo(e.source.x, e.source.y);
      ctx.lineTo(e.target.x, e.target.y);
      ctx.strokeStyle = e.isBridge ? pal.teal : (isHot ? pal.teal : pal.line);
      ctx.lineWidth = (e.isBridge ? 2.4 : (isHot ? 2.2 : 1.15)) / Math.sqrt(zoom);
      ctx.globalAlpha = activeId ? (isHot || e.isBridge ? 0.95 : 0.14) : (aVis && bVis ? 0.72 : 0.15);
      ctx.stroke();
      ctx.setLineDash([]);

      if (e.isBridge && e.label) {
        const mx = (e.source.x + e.target.x) / 2;
        const my = (e.source.y + e.target.y) / 2;
        ctx.font = `600 9.5px ${pal.body}`;
        const tw = ctx.measureText(e.label).width + 10;
        ctx.fillStyle = pal.teal;
        ctx.globalAlpha = 0.92;
        ctx.beginPath();
        ctx.roundRect(mx - tw / 2, my - 8, tw, 16, 4);
        ctx.fill();
        ctx.fillStyle = pal.bg;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(e.label, mx, my);
      }
    }
    ctx.globalAlpha = 1;

    for (const n of simNodes) {
      const vis = isVisible(n);
      const dimmed = !vis || (activeId && !connected.has(n.id) && n.id !== bridgeStartId);
      const r = nodeRadius(n);
      const isSel = n.id === selectedId || n.id === hoveredId || n.id === bridgeStartId;

      ctx.globalAlpha = dimmed ? 0.16 : 1;

      if (isSel) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = n.id === bridgeStartId ? pal.burg : (n.status === "done" ? pal.ok : pal.teal);
        ctx.globalAlpha = 0.24;
        ctx.fill();
        ctx.globalAlpha = dimmed ? 0.16 : 1;
      }

      if (n.id === keyboardId && document.activeElement === canvas) {
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 9, 0, Math.PI * 2);
        ctx.strokeStyle = pal.teal;
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = dimmed ? 0.16 : 1;
      }

      ctx.beginPath();
      if (n.kind === "prereq") {
        ctx.moveTo(n.x, n.y - r); ctx.lineTo(n.x + r, n.y);
        ctx.lineTo(n.x, n.y + r); ctx.lineTo(n.x - r, n.y);
        ctx.closePath();
        ctx.fillStyle = n.weight > 1 ? pal.burg : pal.teal;
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
        ctx.fill(); ctx.stroke();
        if (n.weight > 1) {
          ctx.font = `700 9.5px ${pal.body}`;
          ctx.fillStyle = "#fff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(`×${n.weight}`, n.x, n.y + 0.5);
        }
      } else if (n.kind === "domain") {
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 2.2;
        ctx.fill(); ctx.stroke();
        const code = (n.code || n.label.slice(0, 3)).toUpperCase();
        ctx.font = `700 8.8px ${pal.body}`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = pal.ink;
        ctx.fillText(code, n.x, n.y + 0.5);
      } else {
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = n.status === "done" ? pal.ok : (n.status === "review" ? pal.burg : pal.muted);
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
        ctx.fill(); ctx.stroke();
      }

      // #3 Small numbered badge on selected learning path
      if (pathOrder.has(n.id)) {
        const bx = n.x + r * 0.85, by = n.y - r * 0.85;
        ctx.beginPath();
        ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = pal.ink;
        ctx.fill();
        ctx.font = `700 9px ${pal.body}`;
        ctx.fillStyle = pal.bg;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(String(pathOrder.get(n.id)), bx, by + 0.5);
      }
    }

    for (const n of simNodes) {
      const vis = isVisible(n);
      const dimmed = !vis || (activeId && !connected.has(n.id) && n.id !== bridgeStartId);
      if (dimmed && !vis) continue;
      const r = nodeRadius(n);
      ctx.font = n.kind === "domain" ? `700 12px ${pal.body}` : `600 10.5px ${pal.body}`;
      const label = n.label.length > 24 ? n.label.slice(0, 23) + "…" : n.label;
      const tw = ctx.measureText(label).width + 10;
      const ly = n.y + r + 5;

      ctx.fillStyle = pal.bg;
      ctx.globalAlpha = dimmed ? 0.12 : 0.9;
      ctx.beginPath();
      ctx.roundRect(n.x - tw / 2, ly - 1, tw, 16, 4);
      ctx.fill();

      ctx.globalAlpha = dimmed ? 0.18 : 1;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillStyle = n.kind === "prereq" ? (n.weight > 1 ? pal.burg : pal.teal) : pal.ink;
      ctx.fillText(label, n.x, ly + 1);
    }

    ctx.restore();
  }

  function loop() { tickPhysics(); draw(); rafId = requestAnimationFrame(loop); }
  loop();

  function onDown(e) {
    interactionActive = true;
    const pt = e.touches ? e.touches[0] : e;
    const wp = worldPos(pt.clientX, pt.clientY);
    const hit = hitTest(wp.x, wp.y);
    pointerMoved = false;
    if (hit) { dragged = hit; keyboardId = hit.id; alpha = Math.max(alpha, 0.35); canvas.style.cursor = "grabbing"; }
    else { panning = true; panStartX = pt.clientX; panStartY = pt.clientY; camStartX = camX; camStartY = camY; canvas.style.cursor = "grabbing"; }
  }
  function onMove(e) {
    if (!interactionActive && e.target !== canvas) return;
    const pt = e.touches ? e.touches[0] : e;
    if (dragged) { const wp = worldPos(pt.clientX, pt.clientY); dragged.x = wp.x; dragged.y = wp.y; pointerMoved = true; return; }
    if (panning) {
      const dx = (pt.clientX - panStartX) / zoom, dy = (pt.clientY - panStartY) / zoom;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) pointerMoved = true;
      camX = camStartX + dx; camY = camStartY + dy; return;
    }
    const wp = worldPos(pt.clientX, pt.clientY);
    const hit = hitTest(wp.x, wp.y);
    hoveredId = hit ? hit.id : null;
    canvas.style.cursor = hit ? "pointer" : "grab";
  }
  function onUp(e) {
    if (!interactionActive) return;
    interactionActive = false;
    const pt = e.changedTouches ? e.changedTouches[0] : e;
    if (!pointerMoved) {
      const wp = worldPos(pt.clientX, pt.clientY);
      const hit = hitTest(wp.x, wp.y);
      selectedId = hit ? hit.id : null;
      if (hit) keyboardId = hit.id;
      announceNode(hit);
      onSelectNode(hit || null);
    }
    dragged = null; panning = false;
    canvas.style.cursor = hoveredId ? "pointer" : "grab";
  }
  function onWheel(e) {
    e.preventDefault();
    zoom = Math.max(0.38, Math.min(2.4, zoom * (e.deltaY < 0 ? 1.12 : 0.89)));
  }
  function onKeyDown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const visible = visibleNodes();
    if (!visible.length) return;
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      moveKeyboardFocus(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      selectNode(nodeMap.get(keyboardId) || visible[0], true);
    }
  }
  function onCanvasFocus() {
    if (!keyboardId) {
      const visible = visibleNodes();
      if (visible.length) {
        keyboardId = visible[0].id;
        announceNode(visible[0]);
        draw();
      }
    }
  }

  canvas.addEventListener("mousedown", onDown);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });
  canvas.addEventListener("touchstart", onDown, { passive: true });
  window.addEventListener("touchmove", onMove, { passive: true });
  window.addEventListener("touchend", onUp);
  canvas.addEventListener("keydown", onKeyDown);
  canvas.addEventListener("focus", onCanvasFocus);

  return {
    focusNode(id) {
      const target = nodeMap.get(id); if (!target) return;
      keyboardId = target.id; selectedId = target.id; camX = -target.x; camY = -target.y; zoom = 1.15;
      announceNode(target); onSelectNode(target);
    },
    resetView() { autoFit(); alpha = 0.35; },
    zoomBy(f) { zoom = Math.max(0.38, Math.min(2.4, zoom * f)); },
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
      canvas.removeEventListener("keydown", onKeyDown);
      canvas.removeEventListener("focus", onCanvasFocus);
      liveRegion.remove();
    }
  };
}