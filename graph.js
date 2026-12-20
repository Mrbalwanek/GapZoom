// Interactive force-directed Knowledge Graph on HiDPI Canvas (spacious, non-overlapping)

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
  let height = 540;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let camX = 0;
  let camY = 0;
  let zoom = 0.85;

  // Spread nodes cleanly in wide concentric rings
  const simNodes = nodes.map((n, i) => {
    const angle = (i / Math.max(nodes.length, 1)) * Math.PI * 2;
    const radius = n.kind === "domain" ? 190 : n.kind === "prereq" ? 290 : 390;
    return {
      ...n,
      x: n.x ?? Math.cos(angle) * radius + (Math.random() - 0.5) * 30,
      y: n.y ?? Math.sin(angle) * radius + (Math.random() - 0.5) * 30,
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

  function tickPhysics() {
    if (alpha < 0.015 && !dragged) return;
    alpha *= 0.99;

    const repulsion = 18000;
    const springLen = 175;
    const springK = 0.028;
    const centerK = 0.0022;
    const minDist = 88; // prevents label & node pile-ups

    for (let i = 0; i < simNodes.length; i++) {
      const a = simNodes[i];
      for (let j = i + 1; j < simNodes.length; j++) {
        const b = simNodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) { dx = 1; dy = 0.5; d2 = 1.25; }
        const dist = Math.sqrt(d2);

        let f = (repulsion / d2) * Math.max(alpha, 0.28);
        if (dist < minDist) {
          f += (minDist - dist) * 0.45;
        }
        const fx = (dx / dist) * f;
        const fy = (dy / dist) * f;
        if (a !== dragged) { a.vx -= fx; a.vy -= fy; }
        if (b !== dragged) { b.vx += fx; b.vy += fy; }
      }
    }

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

    for (const n of simNodes) {
      if (n === dragged) { n.vx = 0; n.vy = 0; continue; }
      n.vx = (n.vx - n.x * centerK) * 0.82;
      n.vy = (n.vy - n.y * centerK) * 0.82;
      n.x += n.vx;
      n.y += n.vy;
    }
  }

  // Pre-warm layout 110 steps so graph opens already cleanly separated
  for (let step = 0; step < 110; step++) tickPhysics();
  alpha = 0.25;

  function resize() {
    const rect = wrapEl.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }

  function autoFit() {
    if (!simNodes.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of simNodes) {
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }
    const spanX = Math.max(200, maxX - minX + 180);
    const spanY = Math.max(200, maxY - minY + 140);
    camX = -(minX + maxX) / 2;
    camY = -(minY + maxY) / 2;
    zoom = Math.max(0.45, Math.min(1.1, Math.min(width / spanX, height / spanY)));
  }

  const ro = new ResizeObserver(resize);
  ro.observe(wrapEl);
  resize();
  autoFit();

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--card").trim() || "#fffdf9",
      ink: cs.getPropertyValue("--ink").trim() || "#1d1215",
      muted: cs.getPropertyValue("--muted").trim() || "#66575c",
      line: cs.getPropertyValue("--line").trim() || "#d6cbc2",
      burg: cs.getPropertyValue("--burg").trim() || "#741529",
      teal: cs.getPropertyValue("--teal").trim() || "#175b61",
      ok: cs.getPropertyValue("--ok").trim() || "#1b6b4c",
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
    if (n.kind === "domain") return 14;
    if (n.kind === "prereq") return 11;
    return 9;
  }

  function hitTest(wx, wy) {
    for (let i = simNodes.length - 1; i >= 0; i--) {
      const n = simNodes[i];
      if (!isVisible(n)) continue;
      const r = nodeRadius(n) + 8;
      const dx = wx - n.x;
      const dy = wy - n.y;
      if (dx * dx + dy * dy <= r * r) return n;
    }
    return null;
  }

  function draw() {
    const pal = getPalette();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = pal.line;
    const step = 36;
    const ox = ((width / 2 + camX * zoom) % step + step) % step;
    const oy = ((height / 2 + camY * zoom) % step + step) % step;
    for (let x = ox; x < width; x += step) {
      for (let y = oy; y < height; y += step) {
        ctx.globalAlpha = 0.28;
        ctx.fillRect(x, y, 1.4, 1.4);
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

    for (const e of simEdges) {
      const aVis = isVisible(e.source);
      const bVis = isVisible(e.target);
      if (!aVis && !bVis) continue;
      const isHot = activeId && (e.source.id === activeId || e.target.id === activeId);
      ctx.beginPath();
      ctx.moveTo(e.source.x, e.source.y);
      ctx.lineTo(e.target.x, e.target.y);
      ctx.strokeStyle = isHot ? pal.teal : pal.line;
      ctx.lineWidth = isHot ? 2.2 / Math.sqrt(zoom) : 1.15 / Math.sqrt(zoom);
      ctx.globalAlpha = activeId ? (isHot ? 0.95 : 0.14) : (aVis && bVis ? 0.65 : 0.15);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Nodes
    for (const n of simNodes) {
      const vis = isVisible(n);
      const dimmed = !vis || (activeId && !connected.has(n.id));
      const r = nodeRadius(n);
      const isSel = n.id === selectedId || n.id === hoveredId;

      ctx.globalAlpha = dimmed ? 0.16 : 1;

      if (isSel) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = n.kind === "prereq" ? pal.teal : n.status === "done" ? pal.ok : pal.burg;
        ctx.globalAlpha = 0.22;
        ctx.fill();
        ctx.globalAlpha = dimmed ? 0.16 : 1;
      }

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

      ctx.fillStyle = n.kind === "domain" ? pal.ink : n.kind === "prereq" ? pal.teal : n.status === "done" ? pal.ok : pal.burg;
      ctx.strokeStyle = pal.bg;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Labels drawn on top with subtle backdrop pill for clean readability
    for (const n of simNodes) {
      const vis = isVisible(n);
      const dimmed = !vis || (activeId && !connected.has(n.id));
      if (dimmed && !vis) continue;
      const r = nodeRadius(n);
      ctx.globalAlpha = dimmed ? 0.16 : 1;
      ctx.font = n.kind === "domain" ? `700 12px ${pal.body}` : `600 10.5px ${pal.body}`;
      const label = n.label.length > 24 ? n.label.slice(0, 23) + "…" : n.label;
      const tw = ctx.measureText(label).width + 10;
      const ly = n.y + r + 5;

      ctx.fillStyle = pal.bg;
      ctx.globalAlpha = dimmed ? 0.12 : 0.86;
      ctx.beginPath();
      ctx.roundRect(n.x - tw / 2, ly - 1, tw, 16, 4);
      ctx.fill();

      ctx.globalAlpha = dimmed ? 0.18 : 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = n.kind === "domain" ? pal.ink : n.kind === "prereq" ? pal.teal : pal.ink;
      ctx.fillText(label, n.x, ly + 1);
    }

    ctx.restore();
  }

  function loop() {
    tickPhysics();
    draw();
    rafId = requestAnimationFrame(loop);
  }
  loop();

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
    zoom = Math.max(0.38, Math.min(2.4, zoom * factor));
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
      zoom = 1.15;
      onSelectNode(target);
    },
    resetView() {
      autoFit();
      alpha = 0.35;
    },
    zoomBy(f) {
      zoom = Math.max(0.38, Math.min(2.4, zoom * f));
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