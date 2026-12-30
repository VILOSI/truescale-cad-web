// =========================================================================
// TRUESCALE CAD — UNCOMPRESSED 9-IN-1 ROUTER, HASH SYNC & UNIFIED PDF HOOKS
// =========================================================================
const _prevExportBeforeWp = exportCompletePdf;
exportCompletePdf = async function() {
  if ("wall-panel-planner" !== activeTool) return _prevExportBeforeWp();
  const t = document.getElementById("btn-download-pdf"), e = t ? t.textContent : "";
  t && (t.textContent = "⏳ Generating Wall Panel PDF...", t.disabled = !0);
  try {
    const a = window.WPStudio, i = a.getProject(), s = a.getActiveGeom(), n = a.getCutPlan(), o = a.getChecks(), l = i.walls.find((t => t.id === i.activeWallId)) || i.walls[0], r = l.isStaircase ? 180 * Math.atan2(l.staircase.stepHeightMm, Math.max(1, l.staircase.stepDepthMm)) / Math.PI : 0, d = 1240, c = 1754, p = 50, m = d - 2 * p, h = (new Date).toISOString().slice(0, 10), u = "metric" === unitSystem ? "METRIC (mm)" : 'IMPERIAL (1/16")', g = t => {
      const e = document.createElement("canvas");
      e.width = d, e.height = c;
      const a = e.getContext("2d");
      a.fillStyle = "#fff", a.fillRect(0, 0, d, c), a.fillStyle = "#0F4C81", a.fillRect(p, 36, m, 90), 
      a.fillStyle = "#fff", a.font = "800 24px Inter, system-ui, sans-serif", a.fillText("Wall Panel & Staircase Moulding Blueprint", p + 20, 74), 
      a.fillStyle = "#DBEAFE", a.font = "600 14.5px ui-monospace, Menlo, monospace", a.fillText(`${l.name} · ${Math.round(s.W)} × ${Math.round(s.H)} mm · ${n.totalPieces} Cuts · ${n.packedBoards.length} Stock Boards (${i.cutSettings.stockLengthMm} mm)`, p + 20, 105), 
      a.textAlign = "right", a.fillStyle = "#fff", a.font = "700 15px ui-monospace, Menlo, monospace", 
      a.fillText(`${u} · ${h}`, d - p - 20, 72);
      const r = o.summary.slice(0, 44);
      a.font = "800 12.5px Inter, system-ui, sans-serif";
      const g = Math.min(390, Math.max(230, a.measureText(r).width + 28));
      return a.fillStyle = "pass" === o.level ? "#16A34A" : "warn" === o.level ? "#D97706" : "#DC2626", 
      a.fillRect(d - p - g - 18, 86, g, 28), a.fillStyle = "#fff", a.textAlign = "center", 
      a.fillText(r, d - p - g / 2 - 18, 105), a.textAlign = "left", a.strokeStyle = "#E2E8F0", 
      a.lineWidth = 1.5, a.beginPath(), a.moveTo(p, c - 50), a.lineTo(d - p, c - 50), 
      a.stroke(), a.fillStyle = "#64748B", a.font = "500 14px Inter, system-ui, sans-serif", 
      a.fillText("TrueScale CAD Wall Panel Planner · Verify site wall plumbness and actual stock width before cutting.", p, c - 24), 
      a.textAlign = "right", a.fillText(`Page ${t} of 2`, d - p, c - 24), a.textAlign = "left", 
      {
        c: e,
        ctx: a
      };
    }, f = (t, e, a, i, s, n, o) => {
      if (t.fillStyle = "#F8FAFC", t.strokeStyle = "#CBD5E1", t.lineWidth = 1.5, t.fillRect(a, i, s, n), 
      t.strokeRect(a, i, s, n), t.fillStyle = "#0F4C81", t.font = "800 14.5px Inter, system-ui, sans-serif", 
      t.fillText(o, a + 12, i + 23), !e) return;
      const l = Math.min((s - 20) / e.width, (n - 40) / e.height);
      t.drawImage(e, a + (s - e.width * l) / 2, i + 32 + (n - 40 - e.height * l) / 2, e.width * l, e.height * l);
    }, x = a.getLast2DSvg(), b = a.getNestingSvg(), [v, $] = await Promise.all([ x ? svgMarkupToImage(x.innerSvg, x.vbW, x.vbH, x.vbX, x.vbY) : null, b ? svgMarkupToImage(b.innerSvg, b.vbW, b.vbH, 0, 0) : null ]), y = g(1);
    f(y.ctx, v, p, 146, m, 820, "1. 2D WALL PANEL ELEVATION, DIMENSIONS & MITERED LAYOUT"), 
    f(y.ctx, $, p, 984, m, 696, "2. VISUAL STOCK BOARD CUTTING PLAN (FFD BIN PACKING)");
    const M = g(2), w = (m - 18) / 2;
    let S = 160;
    M.ctx.fillStyle = "#0F4C81", M.ctx.font = "800 17px Inter, system-ui, sans-serif", 
    M.ctx.fillText("3. COMPLETE WALL, TRIM & SAW-ANGLE SPECIFICATIONS", p, S), S += 16;
    const F = [ [ "Wall Dimensions", `${Math.round(s.W)} × ${Math.round(s.H)} mm` ], [ "Panelling Mode", l.isStaircase ? l.isBoardBatten ? "Staircase B&B" : "Staircase Framed" : l.isBoardBatten ? "Board & Batten" : `Framed (${l.placement})` ], [ "4-Side Margins", `T${Math.round(l.margins.topMm)} / B${Math.round(l.margins.bottomMm)} / L${Math.round(l.margins.leftMm)} / R${Math.round(l.margins.rightMm)} mm` ], [ "Col / Row Gaps", `Col ${Math.round(l.margins.colGapMm)} / Row ${Math.round(l.margins.rowGapMm)} mm` ], [ "Batten / Strip Width", `${l.isBoardBatten ? l.boardBatten.stripWidthMm : l.battenWidthMm} mm` ], [ "Chair Rail / Dado", l.chairRail.enabled ? `${l.isStaircase ? "Above " + l.chairRail.aboveStepsMm : l.chairRail.heightMm} mm · W ${l.chairRail.widthMm}` : "Disabled" ], [ "Baseboard / String", l.baseboard.enabled ? `H ${l.baseboard.heightMm} mm` : "Disabled" ], [ "Inner Raised Frame", l.innerPanels.enabled ? `W ${l.innerPanels.battenWidthMm} · Gap ${l.innerPanels.gapMm} mm` : "Single Frame" ], [ "Stair Pitch & Mitres", l.isStaircase ? `Ends ${r.toFixed(1)}° · Knee ${(r / 2).toFixed(1)}°` : "Orthogonal 90° / 45°" ], [ "Obstacles Count", `${l.obstacles.length} fixture(s)` ], [ "Joint / Stock / Kerf", `${i.cutSettings.jointType} · ${i.cutSettings.stockLengthMm} mm · ${i.cutSettings.kerfMm} mm` ], [ "Total Material Cost", `${(n.totalLinearM || 0).toFixed(2)} m · $${(n.totalCost || 0).toFixed(2)}` ] ];
    for (let t = 0; t < F.length; t += 2) {
      for (let e = 0; e < 2; e++) {
        const a = F[t + e];
        if (!a) continue;
        const i = p + e * (w + 18);
        M.ctx.fillStyle = t / 2 % 2 == 0 ? "#F8FAFC" : "#fff", M.ctx.strokeStyle = "#E2E8F0", 
        M.ctx.fillRect(i, S, w, 32), M.ctx.strokeRect(i, S, w, 32), M.ctx.fillStyle = "#475569", 
        M.ctx.font = "600 12.5px Inter, system-ui, sans-serif", M.ctx.fillText(a[0], i + 10, S + 21), 
        M.ctx.fillStyle = "#0F172A", M.ctx.font = "800 12.5px ui-monospace, Menlo, monospace", 
        M.ctx.textAlign = "right", M.ctx.fillText(a[1], i + w - 10, S + 21), M.ctx.textAlign = "left";
      }
      S += 33;
    }
    S += 18, M.ctx.fillStyle = "#0F4C81", M.ctx.font = "800 17px Inter, system-ui, sans-serif", 
    M.ctx.fillText("4. GEOMETRY, CLEARANCE & STOCK CHECKS", p, S), S += 14;
    for (const t of o.checks) M.ctx.fillStyle = "fail" === t.st ? "#FEF2F2" : "warning" === t.st ? "#FFFBEB" : "#fff", 
    M.ctx.strokeStyle = "#E2E8F0", M.ctx.fillRect(p, S, m, 31), M.ctx.strokeRect(p, S, m, 31), 
    M.ctx.fillStyle = "#0F172A", M.ctx.font = "700 13px Inter, system-ui, sans-serif", 
    M.ctx.fillText(t.lbl, p + 12, S + 20), M.ctx.fillStyle = "fail" === t.st ? "#DC2626" : "warning" === t.st ? "#D97706" : "#059669", 
    M.ctx.font = "800 12px ui-monospace, Menlo, monospace", M.ctx.fillText(t.st.toUpperCase(), p + 250, S + 20), 
    M.ctx.fillStyle = "#0F172A", M.ctx.fillText(String(t.act).slice(0, 30), p + 340, S + 20), 
    M.ctx.fillStyle = "#475569", M.ctx.fillText(t.req, p + 610, S + 20), M.ctx.fillStyle = "#0F4C81", 
    M.ctx.fillText(`← ${t.src}`, p + 840, S + 20), S += 32;
    S += 22, M.ctx.fillStyle = "#0F4C81", M.ctx.font = "800 17px Inter, system-ui, sans-serif", 
    M.ctx.fillText(`5. GROUPED CUT LIST & COST SUMMARY (${n.grouped.length} groups · ${n.packedBoards.length} boards · $${(n.totalCost || 0).toFixed(2)})`, p, S), 
    S += 14, M.ctx.fillStyle = "#F1F5F9", M.ctx.strokeStyle = "#CBD5E1", M.ctx.fillRect(p, S, m, 30), 
    M.ctx.strokeRect(p, S, m, 30), M.ctx.fillStyle = "#334155", M.ctx.font = "800 12px Inter, system-ui, sans-serif", 
    M.ctx.fillText("COMPONENT", p + 12, S + 19), M.ctx.fillText("PROFILE", p + 390, S + 19), 
    M.ctx.fillText("CUT LENGTH", p + 520, S + 19), M.ctx.fillText("ENDS / ANGLE", p + 690, S + 19), 
    M.ctx.fillText("QTY", p + 930, S + 19), M.ctx.fillText("TOTAL (m)", p + 1020, S + 19), 
    S += 30;
    for (let t = 0; t < Math.min(n.grouped.length, 24); t++) {
      const e = n.grouped[t];
      M.ctx.fillStyle = t % 2 == 0 ? "#FFFFFF" : "#F8FAFC", M.ctx.strokeStyle = "#E2E8F0", 
      M.ctx.fillRect(p, S, m, 27), M.ctx.strokeRect(p, S, m, 27), M.ctx.fillStyle = "#0F172A", 
      M.ctx.font = "600 12px Inter, system-ui, sans-serif", M.ctx.fillText(String(e.category).slice(0, 38), p + 12, S + 18), 
      M.ctx.font = "700 12px ui-monospace, Menlo, monospace", M.ctx.fillText(`${e.profileMm} mm`, p + 390, S + 18), 
      M.ctx.fillStyle = "#0F4C81", M.ctx.fillText(`${Math.round(e.lengthMm)} mm`, p + 520, S + 18), 
      M.ctx.fillStyle = "#475569", M.ctx.fillText(String(e.ends).slice(0, 22), p + 690, S + 18), 
      M.ctx.fillStyle = "#0F172A", M.ctx.fillText(String(e.qty), p + 930, S + 18), M.ctx.fillText((e.lengthMm * e.qty / 1e3).toFixed(2), p + 1020, S + 18), 
      S += 27;
    }
    const k = [ y.c, M.c ].map((t => ({
      w: t.width,
      h: t.height,
      bytes: dataUrlToUint8Array(t.toDataURL("image/jpeg", .92))
    }))), T = new Blob([ buildPdfFromJpegPages(k) ], {
      type: "application/pdf"
    }), P = URL.createObjectURL(T), C = document.createElement("a");
    C.href = P, C.download = `TrueScale-Wall-Panel-Planner-${Math.round(s.W)}x${Math.round(s.H)}mm-${unitSystem}.pdf`, 
    document.body.appendChild(C), C.click(), C.remove(), setTimeout((() => URL.revokeObjectURL(P)), 4e3), 
    t && (t.textContent = "✓ PDF Downloaded!", setTimeout((() => {
      t.textContent = e, t.disabled = !1;
    }), 2200));
  } catch (a) {
    console.error("Wall Panel PDF export failed:", a), t && (t.textContent = e, t.disabled = !1);
  }
};

const _prevExportBeforeExtra = exportCompletePdf;
exportCompletePdf = async function () {
  if (['rafter-birdsmouth-calculator', 'deck-plans-cost-calculator', 'pipe-notching-fishmouth', 'pipe-notching-calculator', 'hip-roof-framing-calculator'].includes(activeTool)) {
    return window.ExtraCalcs.exportExtraPdf(activeTool);
  }
  return _prevExportBeforeExtra();
};

const _origSetTool = setTool;
setTool = function (id) {
  const normId = id === 'pipe-notching-calculator' ? 'pipe-notching-fishmouth' : id;
  if (window.BlueprintShell) {
    if (normId === 'home') {
      window.BlueprintShell.state.view = 'home';
      window.BlueprintShell.state.category = null;
      window.BlueprintShell.state.subGroup = '';
    } else if (window.BlueprintShell.BP_TOOL_MAP[normId]) {
      window.BlueprintShell.state.view = 'tool';
      window.BlueprintShell.state.category = window.BlueprintShell.BP_TOOL_MAP[normId].category;
      window.BlueprintShell.state.subGroup = '';
    }
  }
  try {
    if (window.location && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + normId);
    }
  } catch (_) {}
  return _origSetTool(normId);
};

const _origToggleCodeDetails = toggleCodeDetails;
toggleCodeDetails = function () {
  if (['rafter-birdsmouth-calculator', 'deck-plans-cost-calculator', 'pipe-notching-fishmouth', 'pipe-notching-calculator', 'hip-roof-framing-calculator'].includes(activeTool)) {
    showCodeDetails = !showCodeDetails;
    renderFull();
    return;
  }
  return _origToggleCodeDetails();
};

function applyRightSidebarLayout(toolId) {
  const app = document.getElementById('app');
  if (!app) return;
  const deck = app.querySelector(':scope > .param-deck');
  const mainEl = app.tagName === 'MAIN' ? app : app.closest('main');
  if (!deck) {
    if (mainEl) mainEl.classList.remove('ts-split-active');
    return;
  }
  if (mainEl) mainEl.classList.add('ts-split-active');
  const grid = document.createElement('div');
  grid.className = 'ts-studio-grid';
  const left = document.createElement('div');
  left.className = 'ts-workspace-left';
  const right = document.createElement('aside');
  right.className = 'ts-sidebar-right';

  // Insert Scheme 3 Shape Variants Strip + Compact Industrial Header at top of workspace
  if (window.BlueprintShell && toolId && window.BlueprintShell.BP_TOOL_MAP[toolId]) {
    const prefixWrap = document.createElement('div');
    prefixWrap.innerHTML = window.BlueprintShell.renderToolShellHeader(toolId);
    while (prefixWrap.firstChild) left.appendChild(prefixWrap.firstChild);
  }

  const floating = [];
  const rightBanners = [];
  Array.from(app.children).forEach(child => {
    if (child === deck) {
      right.appendChild(child);
    } else if (child.id === 'wp-banner-mount' || child.classList.contains('code-strip') || child.classList.contains('banner')) {
      rightBanners.push(child);
    } else if (child.classList.contains('wp-modal-backdrop') || child.classList.contains('wp-paint-pop')) {
      floating.push(child);
    } else {
      left.appendChild(child);
    }
  });
  rightBanners.forEach(el => right.appendChild(el));
  grid.appendChild(left);
  grid.appendChild(right);
  app.appendChild(grid);
  floating.forEach(el => app.appendChild(el));

  const hdr = document.getElementById('s3-topbar') || document.querySelector('header');
  const ch = document.getElementById('s3-channelbar');
  const topPx = (hdr ? hdr.offsetHeight : 56) + (ch ? ch.offsetHeight : 44);
  right.style.top = topPx + 'px';
  right.style.height = 'calc(100vh - ' + topPx + 'px)';
}

function renderFull() {
  if (window.BlueprintShell) {
    window.BlueprintShell.syncChrome();
  }
  const mBtn = document.getElementById('btn-metric');
  const iBtn = document.getElementById('btn-imperial');
  const jBtn = document.getElementById('btn-jobsite');
  if (mBtn) {
    mBtn.classList.toggle('active', unitSystem === 'metric');
    mBtn.classList.toggle('active-metric', unitSystem === 'metric');
  }
  if (iBtn) {
    iBtn.classList.toggle('active', unitSystem === 'imperial');
    iBtn.classList.toggle('active-imperial', unitSystem === 'imperial');
  }
  if (jBtn) jBtn.classList.toggle('active', document.body.classList.contains('jobsite'));

  const app = document.getElementById('app');
  if (!app) return;

  if (window.BlueprintShell) {
    const view = window.BlueprintShell.state.view;
    if (view === 'home' || activeTool === 'home') {
      window.BlueprintShell.state.view = 'home';
      app.innerHTML = window.BlueprintShell.renderCatalogHome();
      applyRightSidebarLayout(null);
      return;
    }
    if (view === 'category' || activeTool === 'category') {
      app.innerHTML = window.BlueprintShell.renderCategoryView(window.BlueprintShell.state.category);
      applyRightSidebarLayout(null);
      return;
    }
  }

  if (activeTool === 'stair-stringer-irc') { app.innerHTML = buildStraightStairShell(); applyRightSidebarLayout(activeTool); updateStairOutputsOnly(); return; }
  if (activeTool === 'steel-spine-stairs') { app.innerHTML = buildSteelSpineShell(); applyRightSidebarLayout(activeTool); updateSteelOutputsOnly(); return; }
  if (activeTool === 'spiral-stairs-calculator') { app.innerHTML = buildSpiralStairsShell(); applyRightSidebarLayout(activeTool); updateSpiralOutputsOnly(); return; }
  if (activeTool === 'baluster-spacing-calculator') { app.innerHTML = buildBalusterShell(); applyRightSidebarLayout(activeTool); updateBalusterOutputsOnly(); return; }
  if (activeTool === 'wall-panel-planner') { app.innerHTML = window.WPStudio.buildShell(); applyRightSidebarLayout(activeTool); window.WPStudio.mountShell(); return; }
  if (window.ExtraCalcs && window.ExtraCalcs.renderExtraTool(activeTool)) { applyRightSidebarLayout(activeTool); return; }

  if (window.BlueprintShell) {
    window.BlueprintShell.state.view = 'home';
    app.innerHTML = window.BlueprintShell.renderCatalogHome();
    applyRightSidebarLayout(null);
  } else {
    app.innerHTML = renderHomeView();
    applyRightSidebarLayout(null);
  }
}

// Parse initial URL hash (#home, #category/carpentry?group=straight-stairs, #<toolId>)
if (window.BlueprintShell) {
  activeTool = window.BlueprintShell.parseInitialHash();
}
renderFull();

