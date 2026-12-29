// =========================================================================
// TRUESCALE CAD — 4 COMPLETE INTERACTIVE ENGINEERING MODULES (UNCOMPRESSED)
// 1. Common Rafter & Birdsmouth Calculator (IRC R802.7.1 / R802.6)
// 2. Deck Plans & Cost Calculator (IRC R507.6)
// 3. Pipe Notching & Coping Calculator (AWS D1.1 3D Cylinder Unrolling)
// 4. Hip Roof Framing Calculator (IRC R802.3 3D Compound Miters & Jacks)
// =========================================================================
(function () {
  const IN = 25.4;
  const LUMBER_ACTUAL = {
    '2x6': { w: 5.5 * IN, t: 1.5 * IN, label: '2x6 (1.5"×5.5")' },
    '2x8': { w: 7.25 * IN, t: 1.5 * IN, label: '2x8 (1.5"×7.25")' },
    '2x10': { w: 9.25 * IN, t: 1.5 * IN, label: '2x10 (1.5"×9.25")' },
    '2x12': { w: 11.25 * IN, t: 1.5 * IN, label: '2x12 (1.5"×11.25")' },
  };
  const STD_STOCK_FT = [8, 10, 12, 14, 16, 18, 20, 22, 24];

  function fmtLen(mm) {
    if (typeof unitSystem !== 'undefined' && unitSystem === 'imperial') {
      const totalIn = mm / IN;
      const sign = totalIn < 0 ? '-' : '';
      const absIn = Math.abs(totalIn);
      const ft = Math.floor(absIn / 12);
      const rem = absIn - ft * 12;
      const sixteenths = Math.round(rem * 16);
      const wholeIn = Math.floor(sixteenths / 16);
      let fracNum = sixteenths % 16;
      let fracDen = 16;
      while (fracNum > 0 && fracNum % 2 === 0) { fracNum /= 2; fracDen /= 2; }
      const inPart = fracNum > 0 ? `${wholeIn} ${fracNum}/${fracDen}"` : `${wholeIn}"`;
      return ft > 0 ? `${sign}${ft}'-${inPart}` : `${sign}${inPart}`;
    }
    return `${Math.round(mm * 10) / 10} mm`;
  }

  function fmtShort(mm) {
    if (typeof unitSystem !== 'undefined' && unitSystem === 'imperial') {
      return `${(mm / IN).toFixed(2)}"`;
    }
    return `${Math.round(mm)} mm`;
  }

  function pickStockFt(mm) {
    const needFt = mm / (12 * IN);
    return STD_STOCK_FT.find(f => f >= needFt) || Math.ceil(needFt / 2) * 2;
  }

  function renderCodeStrip(level, summary, subline, checks) {
    const cls = level === 'pass' ? 'code-pass' : level === 'warn' ? 'code-warn' : 'code-fail';
    const issues = checks.filter(c => c.st !== 'pass').map(c =>
      `<button class="src-tag ${c.st}" onclick="event.stopPropagation();highlightCell('${c.cell}')">${c.st === 'fail' ? '✕' : '⚠'} ${c.lbl} (${c.act}) ← ${c.src}</button>`
    ).join(' ');
    const details = showCodeDetails ? `<div class="code-details">${checks.map(c => `
      <div class="code-check-item ${c.st === 'pass' ? '' : 'is-' + c.st}">
        <div class="code-check-top"><span style="display:inline-flex;align-items:center;gap:5px"><span class="dot ${c.st}"></span><strong>${c.lbl}</strong></span><span class="mono">${c.act}</span></div>
        <div class="code-check-bot"><span style="opacity:.78">${c.req}</span><button class="src-tag ${c.st}" onclick="event.stopPropagation();highlightCell('${c.cell}')">← ${c.src}</button></div>
      </div>`).join('')}</div>` : '';
    return `<div class="code-strip ${cls}" style="margin-bottom:8px">
      <div class="code-strip-head" onclick="toggleCodeDetails()">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <strong>${summary}</strong>
          <span class="mono" style="opacity:.85">${subline}</span>
          ${issues}
        </div>
        <span style="font-size:10.5px;white-space:nowrap">${showCodeDetails ? 'Hide Checks ▴' : 'Check Details ▾'}</span>
      </div>${details}</div>`;
  }

  // =========================================================================
  // MODULE A: COMMON RAFTER & BIRDSMOUTH CALCULATOR
  // =========================================================================
  const rafterState = {
    runInputMode: 'span',
    spanOrRunMm: 7315, // 24' span -> 12' nominal run
    pitchRisePer12: 6,
    includeRidgeBoard: true,
    ridgeThicknessMm: 38.1,
    lumberId: '2x8',
    wallPlateMm: 88.9,
    seatCutMm: 88.9,
    overhangMm: 406.4,
    roofLengthMm: 8534,
    spacingMm: 406.4,
    wastePct: 10,
    viewTab: 'elevation',
  };

  function calcRafter(p) {
    const lum = LUMBER_ACTUAL[p.lumberId] || LUMBER_ACTUAL['2x8'];
    const pitch = Math.max(0.5, Math.min(24, p.pitchRisePer12));
    const angleRad = Math.atan(pitch / 12);
    const angleDeg = (angleRad * 180) / Math.PI;
    const plumbDeg = 90 - angleDeg;
    const cosT = Math.cos(angleRad), sinT = Math.sin(angleRad), tanT = Math.tan(angleRad);
    const nomRun = p.runInputMode === 'span' ? p.spanOrRunMm / 2 : p.spanOrRunMm;
    const ridgeDedH = p.includeRidgeBoard ? p.ridgeThicknessMm / 2 : 0;
    const effRun = Math.max(150, nomRun - ridgeDedH);
    const rise = effRun * tanT;
    const commonLine = effRun / cosT;
    const tailLen = p.overhangMm / cosT;
    const totalLen = commonLine + tailLen;
    const boardW = lum.w;
    const plumbDepth = boardW / cosT;
    const seatCut = Math.max(0, p.seatCutMm);
    const heelPlumb = seatCut * tanT;
    const perpDepth = seatCut * sinT;
    const remDepth = Math.max(0, boardW - perpDepth);
    const depthRatio = boardW > 0 ? perpDepth / boardW : 1;
    const hap = Math.max(0, plumbDepth - heelPlumb);
    const exceedsOneThird = depthRatio > (1 / 3 + 1e-6);

    const raftersPerSide = Math.ceil(p.roofLengthMm / Math.max(300, p.spacingMm)) + 1;
    const totalNet = p.runInputMode === 'span' ? raftersPerSide * 2 : raftersPerSide;
    const totalOrder = Math.ceil(totalNet * (1 + p.wastePct / 100));
    const stockFt = pickStockFt(totalLen + 76);

    const checks = [
      {
        lbl: 'Birdsmouth 1/3 Rule (IRC R802.7.1)',
        act: `${(depthRatio * 100).toFixed(1)}% (${fmtShort(perpDepth)})`,
        req: `≤ 33.3% (max ${fmtShort(boardW / 3)})`,
        st: exceedsOneThird ? 'fail' : depthRatio > 0.28 ? 'warning' : 'pass',
        src: 'Lumber / Seat Cut',
        cell: 'rcell-bird',
      },
      {
        lbl: 'Wall Plate Bearing (IRC R802.6)',
        act: fmtShort(seatCut),
        req: `≥ ${fmtShort(38.1)} (1-1/2")`,
        st: seatCut < 37.8 ? 'fail' : seatCut > p.wallPlateMm + 1 ? 'warning' : 'pass',
        src: 'Seat Cut',
        cell: 'rcell-bird',
      },
      {
        lbl: 'Roof Pitch Drainage',
        act: `${pitch.toFixed(1)}:12 (${angleDeg.toFixed(1)}°)`,
        req: '≥ 2:12 standard shingles',
        st: pitch < 2 ? 'warning' : 'pass',
        src: 'Pitch / Angle',
        cell: 'rcell-pitch',
      },
      {
        lbl: 'Ridge Board Deduction',
        act: p.includeRidgeBoard ? `-${fmtShort(ridgeDedH)}` : 'None (0)',
        req: p.includeRidgeBoard ? `Half of ${fmtShort(p.ridgeThicknessMm)}` : 'Butt joint',
        st: 'pass',
        src: 'Ridge Board',
        cell: 'rcell-span',
      },
    ];
    const fails = checks.filter(c => c.st === 'fail').length;
    const warns = checks.filter(c => c.st === 'warning').length;
    const level = fails > 0 ? 'fail' : warns > 0 ? 'warn' : 'pass';
    const summary = exceedsOneThird
      ? `✕ IRC R802.7.1 Alert · Birdsmouth (${(depthRatio * 100).toFixed(0)}%) exceeds 1/3 rafter depth!`
      : level === 'fail' ? `✕ Structural Code Issue (${fails} fail)`
      : level === 'warn' ? `⚠ IRC R802 Advisory (${warns} warning)`
      : `✓ IRC R802 Compliant · Birdsmouth ${(depthRatio * 100).toFixed(1)}% of depth`;

    const seatInnerMark = Math.max(0, commonLine - seatCut / cosT);
    const marks = [
      { st: 'Ridge Peak', mm: 0, note: `Plumb Cut ${plumbDeg.toFixed(1)}° (${fmtShort(plumbDepth)} face)` },
      { st: 'Mid-Span', mm: commonLine / 2, note: `Run ${fmtLen(effRun / 2)} · Rise ${fmtLen(rise / 2)}` },
      { st: 'Seat Inner Corner', mm: seatInnerMark, note: `Level Seat ${fmtShort(seatCut)} (${angleDeg.toFixed(1)}°)` },
      { st: 'Birdsmouth Heel', mm: commonLine, note: `Heel Plumb ${fmtShort(heelPlumb)} · HAP ${fmtShort(hap)}` },
      { st: 'Eave Tail Cut', mm: totalLen, note: `Overhang ${fmtShort(p.overhangMm)} horiz (${fmtShort(tailLen)} diag)` },
    ];
    return { lum, pitch, angleDeg, plumbDeg, effRun, rise, commonLine, tailLen, totalLen, boardW, plumbDepth, seatCut, heelPlumb, perpDepth, remDepth, depthRatio, hap, exceedsOneThird, raftersPerSide, totalNet, totalOrder, stockFt, checks, level, summary, marks };
  }

  function buildRafterSvg(p, r) {
    const W = 920, H = 470;
    if (p.viewTab === 'detail') {
      // 1:1 Proportioned Birdsmouth Cut Detail
      const sc = Math.min(280 / Math.max(r.boardW, 180), 320 / Math.max(r.seatCut + 140, 220));
      const ang = (r.angleDeg * Math.PI) / 180;
      const wallX = 480, wallY = 310;
      const plateW = p.wallPlateMm * sc, plateH = 78;
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const nx = -dy, ny = dx; // perpendicular downward-left
      const bwPx = r.boardW * sc;
      const seatPx = r.seatCut * sc;
      const heelPx = r.heelPlumb * sc;
      const hapPx = r.hap * sc;
      // Heel point on outer wall face: (wallX, wallY) is top of wall plate; seat rests on wallY from wallX - seatPx to wallX
      const seatLeftX = wallX - seatPx;
      const topAtWallY = wallY - hapPx;
      const upLen = 360, dnLen = 280;
      const tUpX = wallX - upLen * dx, tUpY = topAtWallY - upLen * dy;
      const tDnX = wallX + dnLen * dx, tDnY = topAtWallY + dnLen * dy;
      const bUpX = tUpX - bwPx * (-dy), bUpY = tUpY + bwPx * dx;
      const bDnX = tDnX - bwPx * (-dy), bDnY = tDnY + bwPx * dx;
      const heelBotY = wallY + heelPx;
      const alertCol = r.exceedsOneThird ? '#DC2626' : '#059669';
      const inner = `
        <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
        <text x="24" y="28" fill="#0F4C81" font-size="14" font-weight="800">BIRDSMOUTH NOTCH 1:1 DETAIL &amp; STRUCTURAL 1/3 DEPTH CHECK</text>
        <rect x="${wallX - plateW}" y="${wallY}" width="${plateW}" height="${plateH}" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>
        <rect x="${wallX - plateW}" y="${wallY + plateH}" width="${plateW}" height="52" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5"/>
        <text x="${wallX - plateW / 2}" y="${wallY + 42}" text-anchor="middle" fill="#334155" font-size="11" font-weight="800">TOP PLATE (${fmtShort(p.wallPlateMm)})</text>
        <polygon points="${tUpX.toFixed(1)},${tUpY.toFixed(1)} ${tDnX.toFixed(1)},${tDnY.toFixed(1)} ${bDnX.toFixed(1)},${bDnY.toFixed(1)} ${wallX.toFixed(1)},${heelBotY.toFixed(1)} ${wallX.toFixed(1)},${wallY.toFixed(1)} ${seatLeftX.toFixed(1)},${wallY.toFixed(1)} ${bUpX.toFixed(1)},${bUpY.toFixed(1)}" fill="#FEF3C7" stroke="#92400E" stroke-width="2.4" stroke-linejoin="round"/>
        <line x1="${seatLeftX.toFixed(1)}" y1="${wallY}" x2="${wallX}" y2="${wallY}" stroke="#EA580C" stroke-width="4"/>
        <line x1="${wallX}" y1="${wallY}" x2="${wallX}" y2="${heelBotY.toFixed(1)}" stroke="#0F4C81" stroke-width="4"/>
        <line x1="${wallX + 26}" y1="${topAtWallY.toFixed(1)}" x2="${wallX + 26}" y2="${wallY}" stroke="#059669" stroke-width="2" stroke-dasharray="5,3"/>
        <text x="${wallX + 34}" y="${((topAtWallY + wallY) / 2 + 4).toFixed(1)}" fill="#059669" font-size="12" font-weight="800" class="mono">HAP: ${fmtShort(r.hap)}</text>
        <text x="${(seatLeftX + wallX) / 2}" y="${wallY - 8}" text-anchor="middle" fill="#C2410C" font-size="12" font-weight="800" class="mono">Seat: ${fmtShort(r.seatCut)}</text>
        <text x="${wallX + 10}" y="${((wallY + heelBotY) / 2 + 5).toFixed(1)}" fill="#0F4C81" font-size="12" font-weight="800" class="mono">Heel: ${fmtShort(r.heelPlumb)}</text>
        <rect x="24" y="48" width="290" height="128" rx="8" fill="#F8FAFC" stroke="${alertCol}" stroke-width="2"/>
        <text x="38" y="72" fill="${alertCol}" font-size="13" font-weight="800">${r.exceedsOneThird ? '✕ EXCEEDS 1/3 DEPTH LIMIT!' : '✓ WITHIN IRC 1/3 DEPTH LIMIT'}</text>
        <text x="38" y="96" fill="#0F172A" font-size="11.5" font-weight="700" class="mono">Notch Ratio: ${(r.depthRatio * 100).toFixed(1)}% (max 33.3%)</text>
        <text x="38" y="116" fill="#0F172A" font-size="11.5" font-weight="700" class="mono">Perp Notch: ${fmtShort(r.perpDepth)} / ${fmtShort(r.boardW)}</text>
        <text x="38" y="136" fill="#0F172A" font-size="11.5" font-weight="700" class="mono">Remaining Meat: ${fmtShort(r.remDepth)}</text>
        <text x="38" y="156" fill="#0F4C81" font-size="11.5" font-weight="800" class="mono">Plumb: ${r.plumbDeg.toFixed(1)}° · Seat: ${r.angleDeg.toFixed(1)}°</text>
      `;
      return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: inner };
    }

    // Full Rafter Elevation Blueprint
    const padL = 118, padR = 70, padT = 65, padB = 72;
    const totalSpanW = r.effRun + p.overhangMm + (p.includeRidgeBoard ? p.ridgeThicknessMm / 2 : 0);
    const totalRiseH = r.rise + r.plumbDepth + 240;
    const sc = Math.min((W - padL - padR) / Math.max(1, totalSpanW), (H - padT - padB) / Math.max(1, totalRiseH));
    const ridgeX = padL + (p.includeRidgeBoard ? (p.ridgeThicknessMm / 2) * sc : 0);
    const wallX = ridgeX + r.effRun * sc;
    const eaveX = wallX + p.overhangMm * sc;
    const plateY = H - padB - 60;
    const ridgeTopY = plateY - r.hap * sc - r.rise * sc;
    const eaveTopY = plateY - r.hap * sc + p.overhangMm * Math.tan((r.angleDeg * Math.PI) / 180) * sc;
    const pDepthPx = r.plumbDepth * sc;
    const ridgeWpx = Math.max(10, p.ridgeThicknessMm * sc);

    const inner = `
      <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
      <text x="24" y="28" fill="#0F4C81" font-size="14" font-weight="800">COMMON RAFTER ELEVATION · ${r.pitch.toFixed(1)}:12 (${r.angleDeg.toFixed(1)}°) · TOTAL ${fmtLen(r.totalLen)}</text>
      ${p.includeRidgeBoard ? `<rect x="${(ridgeX - ridgeWpx / 2).toFixed(1)}" y="${ridgeTopY.toFixed(1)}" width="${ridgeWpx.toFixed(1)}" height="${(pDepthPx + 30).toFixed(1)}" fill="#CBD5E1" stroke="#334155" stroke-width="1.5"/>` : ''}
      <rect x="${(wallX - Math.max(24, p.wallPlateMm * sc)).toFixed(1)}" y="${plateY.toFixed(1)}" width="${Math.max(24, p.wallPlateMm * sc).toFixed(1)}" height="68" fill="#E2E8F0" stroke="#475569" stroke-width="1.6"/>
      <polygon points="${ridgeX.toFixed(1)},${ridgeTopY.toFixed(1)} ${eaveX.toFixed(1)},${eaveTopY.toFixed(1)} ${eaveX.toFixed(1)},${(eaveTopY + pDepthPx).toFixed(1)} ${wallX.toFixed(1)},${(plateY + r.heelPlumb * sc).toFixed(1)} ${wallX.toFixed(1)},${plateY.toFixed(1)} ${(wallX - r.seatCut * sc).toFixed(1)},${plateY.toFixed(1)} ${ridgeX.toFixed(1)},${(ridgeTopY + pDepthPx).toFixed(1)}" fill="#FEF3C7" stroke="#92400E" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="${ridgeX.toFixed(1)}" y1="${(plateY + 86).toFixed(1)}" x2="${wallX.toFixed(1)}" y2="${(plateY + 86).toFixed(1)}" stroke="#0F4C81" stroke-width="1.8"/>
      <text x="${((ridgeX + wallX) / 2).toFixed(1)}" y="${(plateY + 104).toFixed(1)}" text-anchor="middle" fill="#0F4C81" font-size="11.5" font-weight="800" class="mono">Eff Run: ${fmtLen(r.effRun)}</text>
      <line x1="${wallX.toFixed(1)}" y1="${(plateY + 86).toFixed(1)}" x2="${eaveX.toFixed(1)}" y2="${(plateY + 86).toFixed(1)}" stroke="#EA580C" stroke-width="1.8"/>
      <text x="${((wallX + eaveX) / 2).toFixed(1)}" y="${(plateY + 104).toFixed(1)}" text-anchor="middle" fill="#C2410C" font-size="11" font-weight="800" class="mono">OH ${fmtShort(p.overhangMm)}</text>
      <line x1="${(ridgeX - 24).toFixed(1)}" y1="${ridgeTopY.toFixed(1)}" x2="${(ridgeX - 24).toFixed(1)}" y2="${plateY.toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="${(ridgeX - 30).toFixed(1)}" y="${((ridgeTopY + plateY) / 2).toFixed(1)}" text-anchor="end" fill="#059669" font-size="11" font-weight="800" class="mono">Rise ${fmtLen(r.rise)}</text>
      <text x="${((ridgeX + eaveX) / 2 + 56).toFixed(1)}" y="${(Math.max(54, (ridgeTopY + eaveTopY) / 2 - 36)).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="800" class="mono">Total Rafter: ${fmtLen(r.totalLen)} (Common ${fmtLen(r.commonLine)} + Tail ${fmtShort(r.tailLen)})</text>
      <circle cx="${wallX.toFixed(1)}" cy="${plateY.toFixed(1)}" r="5" fill="${r.exceedsOneThird ? '#DC2626' : '#EA580C'}"/>
      <text x="${(wallX - 10).toFixed(1)}" y="${(plateY - 12).toFixed(1)}" text-anchor="end" fill="${r.exceedsOneThird ? '#DC2626' : '#0F4C81'}" font-size="11" font-weight="800">Birdsmouth ${(r.depthRatio * 100).toFixed(1)}%</text>
    `;
    return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: inner };
  }

  function buildRafterShell() {
    const p = rafterState, r = calcRafter(p);
    return `
      <div class="param-deck">
        <div class="deck-topbar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="color:var(--blue)">Common Rafter &amp; Birdsmouth Calculator</strong>
            <span class="badge badge-blue">US IRC R802.7.1</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="ctrl-btn" onclick="ExtraCalcs.reset('rafter')">Reset Default</button>
          </div>
        </div>
        <div class="param-matrix">
          <div class="p-cell" id="rcell-span">
            <div class="p-cell-title"><span>1. Building Span / Run &amp; Ridge Board</span><span class="mono" style="color:var(--blue)">${fmtLen(r.effRun)} run</span></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <div class="seg-group">
                <button class="seg-item ${p.runInputMode === 'span' ? 'active' : ''}" onclick="ExtraCalcs.setRafter('runInputMode','span',true)">Full Span</button>
                <button class="seg-item ${p.runInputMode === 'run' ? 'active' : ''}" onclick="ExtraCalcs.setRafter('runInputMode','run',true)">Single Run</button>
              </div>
              <label class="chk"><input type="checkbox" ${p.includeRidgeBoard ? 'checked' : ''} onchange="ExtraCalcs.setRafter('includeRidgeBoard',this.checked,true)"/> Deduct Ridge (${fmtShort(p.ridgeThicknessMm)})</label>
            </div>
            <div class="s-row">
              <div class="s-head"><span>${p.runInputMode === 'span' ? 'Building Span' : 'Nominal Run'}</span><span class="s-val mono">${fmtLen(p.spanOrRunMm)}</span></div>
              <input type="range" class="cad-slider" min="1800" max="14000" step="50" value="${Math.round(p.spanOrRunMm)}" oninput="ExtraCalcs.setRafter('spanOrRunMm',Number(this.value),false)"/>
            </div>
          </div>

          <div class="p-cell" id="rcell-pitch">
            <div class="p-cell-title"><span>2. Roof Pitch (x:12) ↔ Angle (°) Sync</span><span class="mono" style="color:var(--blue)">${r.pitch.toFixed(1)}:12 · ${r.angleDeg.toFixed(1)}°</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row">
                <div class="s-head"><span>Pitch (Rise/12)</span><span class="s-val mono">${r.pitch.toFixed(1)}:12</span></div>
                <input type="range" class="cad-slider" min="1" max="18" step="0.5" value="${p.pitchRisePer12}" oninput="ExtraCalcs.setRafter('pitchRisePer12',Number(this.value),false)"/>
              </div>
              <div class="s-row">
                <div class="s-head"><span>Roof Angle (°)</span><span class="s-val mono">${r.angleDeg.toFixed(1)}°</span></div>
                <input type="range" class="cad-slider" min="5" max="60" step="0.5" value="${r.angleDeg.toFixed(1)}" oninput="ExtraCalcs.setRafterAngle(Number(this.value))"/>
              </div>
            </div>
          </div>

          <div class="p-cell" id="rcell-bird">
            <div class="p-cell-title"><span>3. Lumber Size &amp; Birdsmouth Seat Cut</span><span class="mono" style="color:${r.exceedsOneThird ? '#DC2626' : '#059669'}">${(r.depthRatio * 100).toFixed(1)}% depth</span></div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
              <div class="seg-group">
                ${['2x6', '2x8', '2x10', '2x12'].map(id => `<button class="seg-item ${p.lumberId === id ? 'active' : ''}" onclick="ExtraCalcs.setRafter('lumberId','${id}',true)">${id}</button>`).join('')}
              </div>
              <span class="mono" style="font-size:10px;color:#475569">${r.lum.label}</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row">
                <div class="s-head"><span>Seat Cut</span><span class="s-val mono">${fmtShort(p.seatCutMm)}</span></div>
                <input type="range" class="cad-slider" min="38" max="180" step="2" value="${Math.round(p.seatCutMm)}" oninput="ExtraCalcs.setRafter('seatCutMm',Number(this.value),false)"/>
              </div>
              <div class="s-row">
                <div class="s-head"><span>Eave Overhang</span><span class="s-val mono">${fmtShort(p.overhangMm)}</span></div>
                <input type="range" class="cad-slider" min="0" max="900" step="10" value="${Math.round(p.overhangMm)}" oninput="ExtraCalcs.setRafter('overhangMm',Number(this.value),false)"/>
              </div>
            </div>
          </div>

          <div class="p-cell" id="rcell-bom">
            <div class="p-cell-title"><span>4. Roof Length, Spacing &amp; Order BOM</span><span class="mono" style="color:var(--blue)">${r.totalOrder} × ${p.lumberId}×${r.stockFt}'</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row">
                <div class="s-head"><span>Roof Length</span><span class="s-val mono">${fmtLen(p.roofLengthMm)}</span></div>
                <input type="range" class="cad-slider" min="2400" max="18000" step="100" value="${Math.round(p.roofLengthMm)}" oninput="ExtraCalcs.setRafter('roofLengthMm',Number(this.value),false)"/>
              </div>
              <div class="s-row">
                <div class="s-head"><span>Rafter OC</span><span class="s-val mono">${fmtShort(p.spacingMm)}</span></div>
                <div class="seg-group" style="margin-top:2px">
                  ${[[304.8, '12"'], [406.4, '16"'], [609.6, '24"']].map(([mm, lb]) => `<button class="seg-item ${Math.abs(p.spacingMm - mm) < 5 ? 'active' : ''}" onclick="ExtraCalcs.setRafter('spacingMm',${mm},true)">${lb}</button>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      ${renderCodeStrip(r.level, r.summary, `Total ${fmtLen(r.totalLen)} · HAP ${fmtShort(r.hap)} · Plumb ${r.plumbDeg.toFixed(1)}°`, r.checks)}

      <div class="card">
        <div class="stage-bar">
          <div class="tab-group">
            <button class="tab-btn ${p.viewTab === 'elevation' ? 'active' : ''}" onclick="ExtraCalcs.setRafter('viewTab','elevation',true)">1. Full Rafter Elevation</button>
            <button class="tab-btn ${p.viewTab === 'detail' ? 'active' : ''}" onclick="ExtraCalcs.setRafter('viewTab','detail',true)">2. Birdsmouth 1:1 Cut Detail</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="pill-btn ${magEnabled ? 'active' : ''}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? 'Circular Lens ON' : 'Circular Lens OFF'}</button>
            <button class="pill-btn" onclick="exportActiveSvg()">⬇ SVG</button>
            <button class="pill-btn orange-solid" id="btn-download-pdf" onclick="exportCompletePdf()">⬇ Download Complete PDF</button>
          </div>
        </div>
        <div id="mag-bar-mount"></div>
        <div class="svg-stage-wrap" id="extra-stage-mount"></div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-lbl">Total Rafter Length</div><div class="kpi-val mono">${fmtLen(r.totalLen)}</div><div class="kpi-sub">Order ${r.totalOrder} pcs (${p.lumberId} × ${r.stockFt}')</div></div>
          <div class="kpi"><div class="kpi-lbl">Seat / Heel Plumb Cut</div><div class="kpi-val mono">${fmtShort(r.seatCut)} / ${fmtShort(r.heelPlumb)}</div><div class="kpi-sub">HAP: ${fmtShort(r.hap)}</div></div>
          <div class="kpi"><div class="kpi-lbl">Birdsmouth Depth Ratio</div><div class="kpi-val mono" style="color:${r.exceedsOneThird ? '#DC2626' : '#059669'}">${(r.depthRatio * 100).toFixed(1)}%</div><div class="kpi-sub">Remaining meat: ${fmtShort(r.remDepth)}</div></div>
          <div class="kpi"><div class="kpi-lbl">Plumb / Seat Saw Angles</div><div class="kpi-val mono">${r.plumbDeg.toFixed(1)}° / ${r.angleDeg.toFixed(1)}°</div><div class="kpi-sub">Pitch ${r.pitch.toFixed(1)}:12</div></div>
        </div>
        <table><thead><tr><th>Tape Station</th><th>Cumulative Mark</th><th>Cut / Layout Reference</th></tr></thead><tbody>
          ${r.marks.map(m => `<tr><td><strong>${m.st}</strong></td><td class="mono" style="color:var(--blue);font-weight:800">${fmtLen(m.mm)}</td><td>${m.note}</td></tr>`).join('')}
        </tbody></table>
      </div>`;
  }

  // =========================================================================
  // MODULE B: DECK PLANS & COST CALCULATOR
  // =========================================================================
  const deckState = {
    widthMm: 4877, // 16'
    depthMm: 3658, // 12'
    attachedLedger: true,
    joistLumberId: '2x8',
    spacingMm: 406.4,
    cantileverMm: 457,
    boardWmm: 139.7,
    boardGapMm: 4.8,
    joistUsd: 24,
    deckingSqFtUsd: 4.75,
    footingUsd: 55,
    viewTab: 'framing',
  };

  function calcDeck(p) {
    const MAX_SPAN_FT = { '2x6': 9.0, '2x8': 11.83, '2x10': 14.0, '2x12': 16.5 };
    const areaSqM = (p.widthMm / 1000) * (p.depthMm / 1000);
    const areaSqFt = areaSqM * 10.76391;
    const joistCount = Math.ceil(p.widthMm / Math.max(300, p.spacingMm)) + 1;
    const ocFactor = p.spacingMm <= 318 ? 1.12 : p.spacingMm >= 585 ? 0.84 : 1.0;
    const maxSpanMm = (MAX_SPAN_FT[p.joistLumberId] || 11.83) * ocFactor * 12 * IN;
    const cantMm = Math.min(p.depthMm * 0.25, p.cantileverMm);
    const netSpan = Math.max(600, p.depthMm - cantMm);
    const spansNeeded = Math.max(1, Math.ceil(netSpan / maxSpanMm));
    const beamCount = p.attachedLedger ? spansNeeded : spansNeeded + 1;
    const joistSpanMm = netSpan / spansNeeded;
    const postsPerBeam = Math.max(2, Math.ceil(p.widthMm / (8 * 12 * IN)) + 1);
    const totalFootings = beamCount * postsPerBeam;
    const deckRows = Math.ceil(p.depthMm / Math.max(60, p.boardWmm + p.boardGapMm));
    const hangers = p.attachedLedger ? joistCount : 0;
    const screws = Math.ceil(deckRows * joistCount * 2 * 1.1);
    const framingUsd = Math.ceil((joistCount + 2) * 1.1) * p.joistUsd + beamCount * 2 * Math.ceil(p.widthMm / (12 * 12 * IN)) * 38;
    const deckingUsd = areaSqFt * 1.1 * p.deckingSqFtUsd;
    const footingsUsd = totalFootings * p.footingUsd;
    const hardwareUsd = 220 + hangers * 3.5;
    const totalUsd = framingUsd + deckingUsd + footingsUsd + hardwareUsd;
    const maxCantMm = Math.min(joistSpanMm * 0.25, 24 * IN);
    const cantOk = p.cantileverMm <= maxCantMm + 2;
    const spanOk = joistSpanMm <= maxSpanMm + 2;
    const checks = [
      { lbl: `IRC R507.6 Joist Span (${p.joistLumberId})`, act: fmtLen(joistSpanMm), req: `≤ ${fmtLen(maxSpanMm)}`, st: spanOk ? 'pass' : 'fail', src: 'Joist Size', cell: 'dcell-frame' },
      { lbl: 'IRC R507.6 Cantilever (≤ L/4)', act: fmtShort(p.cantileverMm), req: `≤ ${fmtShort(maxCantMm)}`, st: cantOk ? 'pass' : 'warning', src: 'Cantilever', cell: 'dcell-frame' },
      { lbl: 'Concrete Footings Layout', act: `${totalFootings} piers (${beamCount} beam${beamCount > 1 ? 's' : ''})`, req: '≤ 8\' post spacing', st: 'pass', src: 'Deck Size', cell: 'dcell-size' },
    ];
    const level = !spanOk ? 'fail' : !cantOk ? 'warning' : 'pass';
    const summary = level === 'pass' ? `✓ IRC R507 Deck Plan OK · ${areaSqFt.toFixed(0)} sq ft · Est. $${Math.round(totalUsd).toLocaleString()}` : `⚠ IRC R507 Advisory · Check Joist Span / Cantilever`;
    return { areaSqM, areaSqFt, joistCount, joistSpanMm, maxSpanMm, beamCount, postsPerBeam, totalFootings, deckRows, hangers, screws, framingUsd, deckingUsd, footingsUsd, hardwareUsd, totalUsd, checks, level, summary };
  }

  function buildDeckSvg(p, r) {
    const W = 920, H = 470, pad = 74;
    const sc = Math.min((W - pad * 2) / p.widthMm, (H - pad * 2 - 20) / p.depthMm);
    const dw = p.widthMm * sc, dh = p.depthMm * sc;
    const ox = (W - dw) / 2, oy = (H - dh) / 2 + 12;
    const out = [`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`];
    out.push(`<text x="24" y="28" fill="#0F4C81" font-size="14" font-weight="800">DECK STRUCTURAL FRAMING PLAN · ${fmtLen(p.widthMm)} × ${fmtLen(p.depthMm)} (${r.areaSqFt.toFixed(0)} sq ft)</text>`);
    if (p.attachedLedger) {
      out.push(`<rect x="${ox - 10}" y="${oy - 22}" width="${dw + 20}" height="22" fill="#CBD5E1" stroke="#334155" stroke-width="1.5"/>`);
      out.push(`<text x="${W / 2}" y="${oy - 7}" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="800">HOUSE LEDGER BOARD (${r.hangers} JOIST HANGERS)</text>`);
    }
    out.push(`<rect x="${ox}" y="${oy}" width="${dw}" height="${dh}" fill="#F8FAFC" stroke="#0F4C81" stroke-width="2.4"/>`);
    if (p.viewTab === 'decking') {
      const stepY = dh / Math.max(1, r.deckRows);
      for (let i = 0; i < r.deckRows; i++) {
        out.push(`<rect x="${ox + 1}" y="${(oy + i * stepY).toFixed(1)}" width="${dw - 2}" height="${Math.max(2, stepY - 1.5).toFixed(1)}" fill="${i % 2 ? '#FEF3C7' : '#FDE68A'}" stroke="#B45309" stroke-width="0.6"/>`);
      }
    } else {
      for (let i = 0; i < r.joistCount; i++) {
        const jx = ox + (i / Math.max(1, r.joistCount - 1)) * dw;
        out.push(`<line x1="${jx.toFixed(1)}" y1="${oy}" x2="${jx.toFixed(1)}" y2="${oy + dh}" stroke="#64748B" stroke-width="1.6"/>`);
      }
      // Drop Beams & Footing Piers
      const cantPx = Math.min(dh * 0.25, p.cantileverMm * sc);
      for (let b = 0; b < r.beamCount; b++) {
        const by = p.attachedLedger
          ? oy + ((b + 1) / r.beamCount) * (dh - cantPx)
          : oy + 20 + (b / Math.max(1, r.beamCount - 1)) * (dh - cantPx - 20);
        out.push(`<rect x="${ox}" y="${(by - 5).toFixed(1)}" width="${dw}" height="10" fill="#0F4C81" opacity="0.88"/>`);
        for (let k = 0; k < r.postsPerBeam; k++) {
          const px = ox + 16 + (k / Math.max(1, r.postsPerBeam - 1)) * (dw - 32);
          out.push(`<circle cx="${px.toFixed(1)}" cy="${by.toFixed(1)}" r="9" fill="#EA580C" stroke="#FFFFFF" stroke-width="2"/>`);
        }
      }
    }
    out.push(`<text x="${W / 2}" y="${(oy + dh + 26).toFixed(1)}" text-anchor="middle" fill="#0F4C81" font-size="12" font-weight="800" class="mono">Width ${fmtLen(p.widthMm)} · ${r.joistCount} Joists (${p.joistLumberId} @ ${fmtShort(p.spacingMm)} OC)</text>`);
    out.push(`<text x="${(ox - 16).toFixed(1)}" y="${(oy + dh / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 ${(ox - 16).toFixed(1)} ${(oy + dh / 2).toFixed(1)})" fill="#0F172A" font-size="12" font-weight="800" class="mono">Depth ${fmtLen(p.depthMm)}</text>`);
    return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: out.join('') };
  }

  function buildDeckShell() {
    const p = deckState, r = calcDeck(p);
    return `
      <div class="param-deck">
        <div class="deck-topbar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="color:var(--blue)">Deck Plans &amp; Cost Calculator</strong>
            <span class="badge badge-blue">US IRC R507.6</span>
          </div>
          <button class="ctrl-btn" onclick="ExtraCalcs.reset('deck')">Reset Default</button>
        </div>
        <div class="param-matrix">
          <div class="p-cell" id="dcell-size">
            <div class="p-cell-title"><span>1. Deck Footprint &amp; Attachment</span><span class="mono" style="color:var(--blue)">${r.areaSqFt.toFixed(0)} sq ft</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row"><div class="s-head"><span>Width</span><span class="s-val mono">${fmtLen(p.widthMm)}</span></div><input type="range" class="cad-slider" min="2400" max="12000" step="100" value="${Math.round(p.widthMm)}" oninput="ExtraCalcs.setDeck('widthMm',Number(this.value),false)"/></div>
              <div class="s-row"><div class="s-head"><span>Depth</span><span class="s-val mono">${fmtLen(p.depthMm)}</span></div><input type="range" class="cad-slider" min="1800" max="8000" step="100" value="${Math.round(p.depthMm)}" oninput="ExtraCalcs.setDeck('depthMm',Number(this.value),false)"/></div>
            </div>
            <label class="chk"><input type="checkbox" ${p.attachedLedger ? 'checked' : ''} onchange="ExtraCalcs.setDeck('attachedLedger',this.checked,true)"/> Attached to House Ledger (vs Freestanding)</label>
          </div>
          <div class="p-cell" id="dcell-frame">
            <div class="p-cell-title"><span>2. Joist Size, OC Spacing &amp; Cantilever</span><span class="mono" style="color:var(--blue)">${r.joistCount} joists</span></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <div class="seg-group">${['2x6', '2x8', '2x10', '2x12'].map(id => `<button class="seg-item ${p.joistLumberId === id ? 'active' : ''}" onclick="ExtraCalcs.setDeck('joistLumberId','${id}',true)">${id}</button>`).join('')}</div>
              <div class="seg-group">${[[304.8, '12"'], [406.4, '16"'], [609.6, '24"']].map(([mm, lb]) => `<button class="seg-item ${Math.abs(p.spacingMm - mm) < 5 ? 'active' : ''}" onclick="ExtraCalcs.setDeck('spacingMm',${mm},true)">${lb}</button>`).join('')}</div>
            </div>
            <div class="s-row"><div class="s-head"><span>Joist Cantilever</span><span class="s-val mono">${fmtShort(p.cantileverMm)}</span></div><input type="range" class="cad-slider" min="0" max="900" step="20" value="${Math.round(p.cantileverMm)}" oninput="ExtraCalcs.setDeck('cantileverMm',Number(this.value),false)"/></div>
          </div>
          <div class="p-cell">
            <div class="p-cell-title"><span>3. Decking Board Profile</span><span class="mono" style="color:var(--blue)">${r.deckRows} rows</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row"><div class="s-head"><span>Board Width</span><span class="s-val mono">${fmtShort(p.boardWmm)}</span></div><input type="range" class="cad-slider" min="89" max="184" step="2" value="${Math.round(p.boardWmm)}" oninput="ExtraCalcs.setDeck('boardWmm',Number(this.value),false)"/></div>
              <div class="s-row"><div class="s-head"><span>Drain Gap</span><span class="s-val mono">${p.boardGapMm.toFixed(1)} mm</span></div><input type="range" class="cad-slider" min="2" max="10" step="0.5" value="${p.boardGapMm}" oninput="ExtraCalcs.setDeck('boardGapMm',Number(this.value),false)"/></div>
            </div>
          </div>
          <div class="p-cell">
            <div class="p-cell-title"><span>4. Material Cost Rates (USD)</span><span class="mono" style="color:var(--orange)">$${Math.round(r.totalUsd).toLocaleString()}</span></div>
            <div class="wp-mini-grid-3">
              <label class="wp-num-wrap"><span>$/Joist</span><input class="wp-num-inp" type="number" value="${p.joistUsd}" onchange="ExtraCalcs.setDeck('joistUsd',Number(this.value)||20,false)"/></label>
              <label class="wp-num-wrap"><span>$/Sq Ft</span><input class="wp-num-inp" type="number" step="0.25" value="${p.deckingSqFtUsd}" onchange="ExtraCalcs.setDeck('deckingSqFtUsd',Number(this.value)||4.5,false)"/></label>
              <label class="wp-num-wrap"><span>$/Pier</span><input class="wp-num-inp" type="number" value="${p.footingUsd}" onchange="ExtraCalcs.setDeck('footingUsd',Number(this.value)||50,false)"/></label>
            </div>
          </div>
        </div>
      </div>

      ${renderCodeStrip(r.level, r.summary, `${r.beamCount} Beam(s) · ${r.totalFootings} Concrete Piers · ${r.screws} Screws`, r.checks)}

      <div class="card">
        <div class="stage-bar">
          <div class="tab-group">
            <button class="tab-btn ${p.viewTab === 'framing' ? 'active' : ''}" onclick="ExtraCalcs.setDeck('viewTab','framing',true)">1. Structural Framing Plan</button>
            <button class="tab-btn ${p.viewTab === 'decking' ? 'active' : ''}" onclick="ExtraCalcs.setDeck('viewTab','decking',true)">2. Decking Board Layout</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="pill-btn ${magEnabled ? 'active' : ''}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? 'Circular Lens ON' : 'Circular Lens OFF'}</button>
            <button class="pill-btn" onclick="exportActiveSvg()">⬇ SVG</button>
            <button class="pill-btn orange-solid" id="btn-download-pdf" onclick="exportCompletePdf()">⬇ Download Complete PDF</button>
          </div>
        </div>
        <div id="mag-bar-mount"></div>
        <div class="svg-stage-wrap" id="extra-stage-mount"></div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-lbl">Total Est. Cost</div><div class="kpi-val mono" style="color:var(--orange)">$${Math.round(r.totalUsd).toLocaleString()}</div><div class="kpi-sub">$${(r.totalUsd / Math.max(1, r.areaSqFt)).toFixed(2)} / sq ft</div></div>
          <div class="kpi"><div class="kpi-lbl">Joists &amp; Hangers</div><div class="kpi-val mono">${r.joistCount} pcs (${p.joistLumberId})</div><div class="kpi-sub">${r.hangers} hangers · ${r.screws} screws</div></div>
          <div class="kpi"><div class="kpi-lbl">Beams &amp; Footings</div><div class="kpi-val mono">${r.beamCount} beams / ${r.totalFootings} piers</div><div class="kpi-sub">Max joist span ${fmtLen(r.joistSpanMm)}</div></div>
          <div class="kpi"><div class="kpi-lbl">Decking Area</div><div class="kpi-val mono">${r.areaSqFt.toFixed(0)} sq ft</div><div class="kpi-sub">${r.deckRows} board rows (${r.areaSqM.toFixed(1)} m²)</div></div>
        </div>
      </div>`;
  }

  // =========================================================================
  // MODULE C: PIPE NOTCHING & COPING CALCULATOR
  // =========================================================================
  const pipeState = {
    branchOdMm: 88.9,
    branchWallMm: 5.49,
    headerOdMm: 114.3,
    angleDeg: 45,
    offsetMm: 0,
    fitMode: 'inner-wall',
    baseTailMm: 40,
    overlapMm: 15,
    stations: 12,
    viewTab: 'template',
  };

  function calcPipe(p) {
    const bOd = Math.max(15, p.branchOdMm);
    const bWall = Math.max(0, Math.min(bOd * 0.4, p.branchWallMm));
    const bId = Math.max(4, bOd - 2 * bWall);
    const hOd = Math.max(15, p.headerOdMm);
    const R2 = hOd / 2;
    const r = p.fitMode === 'inner-wall' ? bId / 2 : bOd / 2;
    const ang = Math.max(15, Math.min(90, p.angleDeg));
    const th = (ang * Math.PI) / 180;
    const sinT = Math.sin(th), cotT = Math.abs(ang - 90) < 1e-6 ? 0 : Math.cos(th) / sinT;
    const valid = Math.abs(p.offsetMm) + r <= R2 + 1e-4;
    const circ = Math.PI * bOd;
    const zOf = (rad) => {
      const y = Math.max(-R2, Math.min(R2, p.offsetMm + r * Math.sin(rad)));
      return Math.sqrt(Math.max(0, R2 * R2 - y * y)) / sinT + r * Math.cos(rad) * cotT;
    };
    const raw = [];
    let zMax = -Infinity, zMin = Infinity;
    for (let i = 0; i <= 180; i++) {
      const deg = i * 2, z = zOf((deg * Math.PI) / 180);
      if (z > zMax) zMax = z;
      if (z < zMin) zMin = z;
      raw.push({ deg, x: (deg / 360) * circ, z });
    }
    const cutDepth = Math.max(0, zMax - zMin);
    const pts = raw.map(s => ({ deg: s.deg, x: s.x, ord: p.baseTailMm + (zMax - s.z) }));
    const marks = [];
    for (let i = 0; i <= p.stations; i++) {
      const deg = (i / p.stations) * 360, z = zOf((deg * Math.PI) / 180);
      marks.push({ deg, x: (deg / 360) * circ, ord: p.baseTailMm + (zMax - z) });
    }
    const checks = [
      { lbl: 'Branch / Header Geometry', act: `${fmtShort(r * 2)} into ${fmtShort(hOd)}`, req: '|Offset|+r ≤ Header R', st: valid ? 'pass' : 'fail', src: 'Pipe ODs / Offset', cell: 'pcell-dims' },
      { lbl: 'Intersection Angle (AWS D1.1)', act: `${ang.toFixed(1)}°`, req: '30° – 90° ideal', st: ang < 25 ? 'warning' : 'pass', src: 'Angle', cell: 'pcell-ang' },
      { lbl: 'Weld Fit-Up Profile', act: p.fitMode === 'inner-wall' ? 'Inner Zero-Gap' : 'Outer Wall', req: 'Inner recommended for thick wall', st: p.fitMode === 'outer-wall' && bWall > 3.2 ? 'warning' : 'pass', src: 'Fit Mode', cell: 'pcell-fit' },
    ];
    const level = !valid ? 'fail' : checks.some(c => c.st === 'warning') ? 'warn' : 'pass';
    const summary = !valid ? '✕ Geometry Error · Branch exceeds Header OD' : `✓ Zero-Gap 1:1 Wrap Ready · Circumference ${fmtShort(circ)}`;
    return { bOd, bId, hOd, R2, r, ang, valid, circ, cutDepth, totalW: circ + p.overlapMm, totalH: p.baseTailMm + cutDepth, pts, marks, checks, level, summary };
  }

  function buildPipeSvg(p, r) {
    const W = 920, H = 460, padL = 68, padR = 54, padT = 56, padB = 68;
    const scX = (W - padL - padR) / Math.max(1, r.totalW);
    const scY = (H - padT - padB) / Math.max(1, r.totalH);
    const sc = Math.min(scX, scY);
    const dw = r.totalW * sc, dh = r.totalH * sc;
    const ox = (W - dw) / 2, baseY = H - padB;
    const polyPts = [
      `${ox.toFixed(1)},${baseY.toFixed(1)}`,
      ...r.pts.map(pt => `${(ox + pt.x * sc).toFixed(1)},${(baseY - pt.ord * sc).toFixed(1)}`),
      `${(ox + r.circ * sc).toFixed(1)},${baseY.toFixed(1)}`,
    ].join(' ');
    const gridLines = r.marks.map((m, idx) => {
      const mx = ox + m.x * sc, my = baseY - m.ord * sc;
      const showLbl = idx % (p.stations === 24 ? 2 : 1) === 0;
      return `<line x1="${mx.toFixed(1)}" y1="${baseY}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="3,3"/>`
        + (showLbl ? `<text x="${mx.toFixed(1)}" y="${baseY + 16}" text-anchor="middle" fill="#475569" font-size="9.5" class="mono">${Math.round(m.deg)}°</text><text x="${mx.toFixed(1)}" y="${(my - 6).toFixed(1)}" text-anchor="middle" fill="#0F4C81" font-size="9.5" font-weight="800" class="mono">${Math.round(m.ord)}</text>` : '');
    }).join('');
    const ovX = ox + r.circ * sc, ovW = p.overlapMm * sc;
    const inner = `
      <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
      <text x="24" y="28" fill="#0F4C81" font-size="14" font-weight="800">360° FLAT WRAP-AROUND COPING TEMPLATE · ${r.ang.toFixed(1)}° (${p.fitMode.toUpperCase()})</text>
      <polygon points="${polyPts}" fill="#EFF6FF" stroke="#0F4C81" stroke-width="2.4" stroke-linejoin="round"/>
      ${p.overlapMm > 0 ? `<rect x="${ovX.toFixed(1)}" y="${(baseY - p.baseTailMm * sc).toFixed(1)}" width="${ovW.toFixed(1)}" height="${(p.baseTailMm * sc).toFixed(1)}" fill="#FFF7ED" stroke="#EA580C" stroke-dasharray="4,3" stroke-width="1.4"/>` : ''}
      ${gridLines}
      <line x1="${ox}" y1="${baseY}" x2="${(ox + r.circ * sc).toFixed(1)}" y2="${baseY}" stroke="#0F172A" stroke-width="2.2"/>
      <text x="${W / 2}" y="${H - 18}" text-anchor="middle" fill="#0F4C81" font-size="12" font-weight="800" class="mono">Wrap Circumference: ${fmtShort(r.circ)} (+ ${fmtShort(p.overlapMm)} overlap) · Cut Depth: ${fmtShort(r.cutDepth)}</text>
    `;
    return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: inner };
  }

  function buildPipeShell() {
    const p = pipeState, r = calcPipe(p);
    return `
      <div class="param-deck">
        <div class="deck-topbar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="color:var(--blue)">Pipe Notching &amp; Coping Template Generator</strong>
            <span class="badge badge-blue">AWS D1.1 · 1:1 Wrap</span>
          </div>
          <button class="ctrl-btn" onclick="ExtraCalcs.reset('pipe')">Reset Default</button>
        </div>
        <div class="param-matrix">
          <div class="p-cell" id="pcell-dims">
            <div class="p-cell-title"><span>1. Branch &amp; Header Pipe Diameters</span><span class="mono" style="color:var(--blue)">Wrap ${fmtShort(r.circ)}</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row"><div class="s-head"><span>Branch OD</span><span class="s-val mono">${fmtShort(p.branchOdMm)}</span></div><input type="range" class="cad-slider" min="25" max="220" step="1" value="${p.branchOdMm}" oninput="ExtraCalcs.setPipe('branchOdMm',Number(this.value),false)"/></div>
              <div class="s-row"><div class="s-head"><span>Header OD</span><span class="s-val mono">${fmtShort(p.headerOdMm)}</span></div><input type="range" class="cad-slider" min="30" max="320" step="1" value="${p.headerOdMm}" oninput="ExtraCalcs.setPipe('headerOdMm',Number(this.value),false)"/></div>
            </div>
          </div>
          <div class="p-cell" id="pcell-ang">
            <div class="p-cell-title"><span>2. Intersection Angle &amp; Offset</span><span class="mono" style="color:var(--blue)">${r.ang.toFixed(1)}°</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row"><div class="s-head"><span>Angle (°)</span><span class="s-val mono">${p.angleDeg}°</span></div><input type="range" class="cad-slider" min="15" max="90" step="1" value="${p.angleDeg}" oninput="ExtraCalcs.setPipe('angleDeg',Number(this.value),false)"/></div>
              <div class="s-row"><div class="s-head"><span>Center Offset</span><span class="s-val mono">${fmtShort(p.offsetMm)}</span></div><input type="range" class="cad-slider" min="-50" max="50" step="1" value="${p.offsetMm}" oninput="ExtraCalcs.setPipe('offsetMm',Number(this.value),false)"/></div>
            </div>
          </div>
          <div class="p-cell" id="pcell-fit">
            <div class="p-cell-title"><span>3. Wall Thickness &amp; Fit Mode</span><span class="mono" style="color:var(--blue)">ID ${fmtShort(r.bId)}</span></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <div class="seg-group">
                <button class="seg-item ${p.fitMode === 'inner-wall' ? 'active' : ''}" onclick="ExtraCalcs.setPipe('fitMode','inner-wall',true)">Inner Zero-Gap</button>
                <button class="seg-item ${p.fitMode === 'outer-wall' ? 'active' : ''}" onclick="ExtraCalcs.setPipe('fitMode','outer-wall',true)">Outer Wall</button>
              </div>
              <div class="s-row" style="flex:1;min-width:110px"><div class="s-head"><span>Wall</span><span class="s-val mono">${p.branchWallMm.toFixed(1)} mm</span></div><input type="range" class="cad-slider" min="0" max="16" step="0.5" value="${p.branchWallMm}" oninput="ExtraCalcs.setPipe('branchWallMm',Number(this.value),false)"/></div>
            </div>
          </div>
          <div class="p-cell">
            <div class="p-cell-title"><span>4. Template Tail, Overlap &amp; Stations</span><span class="mono" style="color:var(--blue)">${p.stations} divs</span></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <div class="seg-group">
                <button class="seg-item ${p.stations === 12 ? 'active' : ''}" onclick="ExtraCalcs.setPipe('stations',12,true)">12 Divs (30°)</button>
                <button class="seg-item ${p.stations === 24 ? 'active' : ''}" onclick="ExtraCalcs.setPipe('stations',24,true)">24 Divs (15°)</button>
              </div>
              <label class="wp-num-wrap" style="width:62px"><span>Tail mm</span><input class="wp-num-inp" type="number" value="${p.baseTailMm}" onchange="ExtraCalcs.setPipe('baseTailMm',Math.max(10,Number(this.value)||40),false)"/></label>
              <label class="wp-num-wrap" style="width:62px"><span>Overlap</span><input class="wp-num-inp" type="number" value="${p.overlapMm}" onchange="ExtraCalcs.setPipe('overlapMm',Math.max(0,Number(this.value)||0),false)"/></label>
            </div>
          </div>
        </div>
      </div>

      ${renderCodeStrip(r.level, r.summary, `Cut Depth ${fmtShort(r.cutDepth)} · Template ${fmtShort(r.totalW)} × ${fmtShort(r.totalH)}`, r.checks)}

      <div class="card">
        <div class="stage-bar">
          <div class="tab-group"><button class="tab-btn active">1. 360° 1:1 Wrap-Around Coping Template</button></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="pill-btn ${magEnabled ? 'active' : ''}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? 'Circular Lens ON' : 'Circular Lens OFF'}</button>
            <button class="pill-btn" onclick="exportActiveSvg()">⬇ SVG</button>
            <button class="pill-btn orange-solid" id="btn-download-pdf" onclick="exportCompletePdf()">⬇ Download Complete PDF</button>
          </div>
        </div>
        <div id="mag-bar-mount"></div>
        <div class="svg-stage-wrap" id="extra-stage-mount"></div>
        <table><thead><tr><th>Angle</th><th>Wrap X</th><th>Cut Ordinate</th><th>Angle</th><th>Wrap X</th><th>Cut Ordinate</th></tr></thead><tbody>
          ${Array.from({ length: Math.ceil(r.marks.length / 2) }, (_, i) => {
            const a = r.marks[i], b = r.marks[i + Math.ceil(r.marks.length / 2)];
            return `<tr><td class="mono">${Math.round(a.deg)}°</td><td class="mono">${fmtShort(a.x)}</td><td class="mono" style="color:var(--blue);font-weight:800">${fmtShort(a.ord)}</td>${b ? `<td class="mono">${Math.round(b.deg)}°</td><td class="mono">${fmtShort(b.x)}</td><td class="mono" style="color:var(--blue);font-weight:800">${fmtShort(b.ord)}</td>` : '<td colspan="3"></td>'}</tr>`;
          }).join('')}
        </tbody></table>
      </div>`;
  }

  // =========================================================================
  // MODULE D: HIP ROOF FRAMING CALCULATOR
  // =========================================================================
  const hipState = {
    widthMm: 7315, // 24'
    lengthMm: 10973, // 36'
    pitchRisePer12: 6,
    overhangMm: 406.4,
    spacingMm: 406.4,
    ridgeThicknessMm: 38.1,
    lumberId: '2x8',
    viewTab: 'plan',
  };

  function calcHip(p) {
    const spanW = Math.min(p.widthMm, p.lengthMm);
    const spanL = Math.max(p.widthMm, p.lengthMm);
    const pitch = Math.max(1, Math.min(18, p.pitchRisePer12));
    const cRad = Math.atan(pitch / 12), cDeg = (cRad * 180) / Math.PI;
    const cosC = Math.cos(cRad), tanC = Math.tan(cRad);
    const cRun = spanW / 2, rise = cRun * tanC;
    const ridgeLen = Math.abs(spanL - spanW) < 1 ? 0 : (spanL - spanW + p.ridgeThicknessMm);
    const cLine = cRun / cosC, cTail = p.overhangMm / cosC, cTotal = cLine + cTail;
    const hipRun = cRun * Math.SQRT2;
    const hipLine = Math.hypot(hipRun, rise);
    const hipRad = Math.atan2(rise, hipRun);
    const hipDeg = (hipRad * 180) / Math.PI;
    const hipPlumbDeg = 90 - hipDeg;
    const hipTail = (p.overhangMm * Math.SQRT2) / Math.cos(hipRad);
    const hipTotal = hipLine + hipTail;
    const backingDeg = (Math.atan(Math.sin(hipRad)) * 180) / Math.PI;
    const hipCheekDeg = (Math.atan(Math.cos(hipRad)) * 180) / Math.PI;
    const jackCheekDeg = (Math.atan(cosC) * 180) / Math.PI;
    const jackDec = p.spacingMm / cosC;
    const jackCount = Math.max(1, Math.floor((cRun - 1) / Math.max(300, p.spacingMm)));
    const jacks = Array.from({ length: jackCount }, (_, i) => {
      const run = (i + 1) * p.spacingMm;
      const cut = run / cosC;
      return { i: i + 1, run, cut, total: cut + cTail };
    });
    const fpSqM = ((spanL + 2 * p.overhangMm) / 1000) * ((spanW + 2 * p.overhangMm) / 1000);
    const areaSqFt = (fpSqM / cosC) * 10.76391;
    const squares = (areaSqFt * 1.1) / 100;
    const sheets = Math.ceil((areaSqFt * 1.1) / 32);
    const checks = [
      { lbl: 'IRC R802.3 Hip Rafter Depth', act: `${p.lumberId} common → hip 1 size deeper`, req: 'Hip depth ≥ common plumb cut', st: 'pass', src: 'Lumber', cell: 'hcell-pitch' },
      { lbl: 'Roof Slope Minimum', act: `${pitch.toFixed(1)}:12 (${cDeg.toFixed(1)}°)`, req: '≥ 3:12 for hip roofs', st: pitch < 3 ? 'warning' : 'pass', src: 'Pitch', cell: 'hcell-pitch' },
      { lbl: 'Hip Diagonal Length', act: fmtLen(hipTotal), req: '≤ 20\' standard lumber', st: hipTotal > 20 * 12 * IN ? 'warning' : 'pass', src: 'Span', cell: 'hcell-span' },
    ];
    const warns = checks.filter(c => c.st !== 'pass').length;
    const level = warns > 0 ? 'warn' : 'pass';
    const summary = level === 'pass' ? `✓ Hip Roof Layout Ready · Hip ${fmtLen(hipTotal)} · ${jackCount} Jacks/Slope` : `⚠ Framing Advisory (${warns} note)`;
    return { spanW, spanL, pitch, cDeg, cRun, rise, ridgeLen, cLine, cTotal, hipRun, hipLine, hipTotal, hipDeg, hipPlumbDeg, backingDeg, hipCheekDeg, jackCheekDeg, jackDec, jackCount, jacks, areaSqFt, squares, sheets, checks, level, summary };
  }

  function buildHipSvg(p, r) {
    const W = 920, H = 470, pad = 68;
    const totL = r.spanL + 2 * p.overhangMm, totW = r.spanW + 2 * p.overhangMm;
    const sc = Math.min((W - pad * 2) / totL, (H - pad * 2 - 20) / totW);
    const dw = totL * sc, dh = totW * sc;
    const ox = (W - dw) / 2, oy = (H - dh) / 2 + 12;
    const ohPx = p.overhangMm * sc;
    const inX = ox + ohPx, inY = oy + ohPx, inW = r.spanL * sc, inH = r.spanW * sc;
    const rLenPx = Math.max(0, (r.spanL - r.spanW) * sc);
    const rX1 = ox + dw / 2 - rLenPx / 2, rX2 = ox + dw / 2 + rLenPx / 2, rY = oy + dh / 2;
    const out = [`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`];
    out.push(`<text x="24" y="28" fill="#0F4C81" font-size="14" font-weight="800">HIP ROOF FRAMING PLAN · ${r.pitch.toFixed(1)}:12 · HIP ${fmtLen(r.hipTotal)} · RIDGE ${fmtLen(r.ridgeLen)}</text>`);
    out.push(`<rect x="${ox}" y="${oy}" width="${dw}" height="${dh}" fill="#F8FAFC" stroke="#0F4C81" stroke-width="2"/>`);
    out.push(`<rect x="${inX}" y="${inY}" width="${inW}" height="${inH}" fill="none" stroke="#64748B" stroke-width="1.4" stroke-dasharray="6,4"/>`);
    // 4 Hips + Ridge
    out.push(`<line x1="${ox}" y1="${oy}" x2="${rX1}" y2="${rY}" stroke="#EA580C" stroke-width="3.2"/>`);
    out.push(`<line x1="${ox}" y1="${oy + dh}" x2="${rX1}" y2="${rY}" stroke="#EA580C" stroke-width="3.2"/>`);
    out.push(`<line x1="${ox + dw}" y1="${oy}" x2="${rX2}" y2="${rY}" stroke="#EA580C" stroke-width="3.2"/>`);
    out.push(`<line x1="${ox + dw}" y1="${oy + dh}" x2="${rX2}" y2="${rY}" stroke="#EA580C" stroke-width="3.2"/>`);
    if (rLenPx > 1) out.push(`<line x1="${rX1}" y1="${rY}" x2="${rX2}" y2="${rY}" stroke="#0F4C81" stroke-width="4.2"/>`);
    // Jack rafters along left & right hip corners
    const spPx = p.spacingMm * sc;
    for (let x = ox + spPx; x < rX1; x += spPx) {
      const t = (x - ox) / Math.max(1, rX1 - ox);
      const yTop = oy + t * (dh / 2), yBot = oy + dh - t * (dh / 2);
      out.push(`<line x1="${x.toFixed(1)}" y1="${oy}" x2="${x.toFixed(1)}" y2="${yTop.toFixed(1)}" stroke="#94A3B8" stroke-width="1.1"/>`);
      out.push(`<line x1="${x.toFixed(1)}" y1="${oy + dh}" x2="${x.toFixed(1)}" y2="${yBot.toFixed(1)}" stroke="#94A3B8" stroke-width="1.1"/>`);
    }
    for (let x = rX1; x <= rX2; x += spPx) {
      out.push(`<line x1="${x.toFixed(1)}" y1="${oy}" x2="${x.toFixed(1)}" y2="${oy + dh}" stroke="#CBD5E1" stroke-width="1.1"/>`);
    }
    out.push(`<text x="${W / 2}" y="${(rY - 10).toFixed(1)}" text-anchor="middle" fill="#0F4C81" font-size="11.5" font-weight="800" class="mono">Ridge: ${fmtLen(r.ridgeLen)}</text>`);
    out.push(`<text x="${((ox + rX1) / 2).toFixed(1)}" y="${((oy + rY) / 2 - 8).toFixed(1)}" fill="#C2410C" font-size="11" font-weight="800" class="mono">Hip ${fmtLen(r.hipTotal)}</text>`);
    out.push(`<text x="${W / 2}" y="${(oy + dh + 26).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="800" class="mono">Backing Bevel ${r.backingDeg.toFixed(1)}° · Hip Cheek ${r.hipCheekDeg.toFixed(1)}° · Jack Cheek ${r.jackCheekDeg.toFixed(1)}°</text>`);
    return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: out.join('') };
  }

  function buildHipShell() {
    const p = hipState, r = calcHip(p);
    return `
      <div class="param-deck">
        <div class="deck-topbar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="color:var(--blue)">Hip Roof Framing &amp; Jack Rafter Calculator</strong>
            <span class="badge badge-blue">US IRC R802.3 · 3D Compound Miters</span>
          </div>
          <button class="ctrl-btn" onclick="ExtraCalcs.reset('hip')">Reset Default</button>
        </div>
        <div class="param-matrix">
          <div class="p-cell" id="hcell-span">
            <div class="p-cell-title"><span>1. Building Footprint (Width × Length)</span><span class="mono" style="color:var(--blue)">Ridge ${fmtLen(r.ridgeLen)}</span></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="s-row"><div class="s-head"><span>Width (Span)</span><span class="s-val mono">${fmtLen(p.widthMm)}</span></div><input type="range" class="cad-slider" min="3000" max="14000" step="100" value="${Math.round(p.widthMm)}" oninput="ExtraCalcs.setHip('widthMm',Number(this.value),false)"/></div>
              <div class="s-row"><div class="s-head"><span>Length</span><span class="s-val mono">${fmtLen(p.lengthMm)}</span></div><input type="range" class="cad-slider" min="3000" max="20000" step="100" value="${Math.round(p.lengthMm)}" oninput="ExtraCalcs.setHip('lengthMm',Number(this.value),false)"/></div>
            </div>
          </div>
          <div class="p-cell" id="hcell-pitch">
            <div class="p-cell-title"><span>2. Roof Pitch &amp; Lumber Size</span><span class="mono" style="color:var(--blue)">${r.pitch.toFixed(1)}:12 (${r.cDeg.toFixed(1)}°)</span></div>
            <div class="s-row"><div class="s-head"><span>Pitch (x:12)</span><span class="s-val mono">${p.pitchRisePer12}:12</span></div><input type="range" class="cad-slider" min="2" max="16" step="0.5" value="${p.pitchRisePer12}" oninput="ExtraCalcs.setHip('pitchRisePer12',Number(this.value),false)"/></div>
            <div class="seg-group">${['2x6', '2x8', '2x10', '2x12'].map(id => `<button class="seg-item ${p.lumberId === id ? 'active' : ''}" onclick="ExtraCalcs.setHip('lumberId','${id}',true)">${id}</button>`).join('')}</div>
          </div>
          <div class="p-cell">
            <div class="p-cell-title"><span>3. Overhang &amp; Rafter Spacing</span><span class="mono" style="color:var(--blue)">Jack Dec ${fmtShort(r.jackDec)}</span></div>
            <div style="display:flex;gap:8px;align-items:center">
              <div class="s-row" style="flex:1"><div class="s-head"><span>Overhang</span><span class="s-val mono">${fmtShort(p.overhangMm)}</span></div><input type="range" class="cad-slider" min="0" max="900" step="20" value="${Math.round(p.overhangMm)}" oninput="ExtraCalcs.setHip('overhangMm',Number(this.value),false)"/></div>
              <div class="seg-group">${[[304.8, '12"'], [406.4, '16"'], [609.6, '24"']].map(([mm, lb]) => `<button class="seg-item ${Math.abs(p.spacingMm - mm) < 5 ? 'active' : ''}" onclick="ExtraCalcs.setHip('spacingMm',${mm},true)">${lb}</button>`).join('')}</div>
            </div>
          </div>
          <div class="p-cell">
            <div class="p-cell-title"><span>4. Roofing Area &amp; Sheathing Estimate</span><span class="mono" style="color:var(--orange)">${r.squares.toFixed(1)} squares</span></div>
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;padding-top:4px">
              <span>Sloped Area: <strong class="mono">${Math.round(r.areaSqFt)} sq ft</strong></span>
              <span>4×8 Sheets: <strong class="mono">${r.sheets}</strong></span>
            </div>
          </div>
        </div>
      </div>

      ${renderCodeStrip(r.level, r.summary, `Hip ${fmtLen(r.hipTotal)} · Common ${fmtLen(r.cTotal)} · Backing ${r.backingDeg.toFixed(1)}°`, r.checks)}

      <div class="card">
        <div class="stage-bar">
          <div class="tab-group"><button class="tab-btn active">1. Hip Roof Framing Plan &amp; Compound Miters</button></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button class="pill-btn ${magEnabled ? 'active' : ''}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? 'Circular Lens ON' : 'Circular Lens OFF'}</button>
            <button class="pill-btn" onclick="exportActiveSvg()">⬇ SVG</button>
            <button class="pill-btn orange-solid" id="btn-download-pdf" onclick="exportCompletePdf()">⬇ Download Complete PDF</button>
          </div>
        </div>
        <div id="mag-bar-mount"></div>
        <div class="svg-stage-wrap" id="extra-stage-mount"></div>
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-lbl">Hip Rafter Total</div><div class="kpi-val mono">${fmtLen(r.hipTotal)}</div><div class="kpi-sub">Slope ${r.hipDeg.toFixed(1)}° · Plumb ${r.hipPlumbDeg.toFixed(1)}°</div></div>
          <div class="kpi"><div class="kpi-lbl">Common Rafter Total</div><div class="kpi-val mono">${fmtLen(r.cTotal)}</div><div class="kpi-sub">Ridge Rise ${fmtLen(r.rise)}</div></div>
          <div class="kpi"><div class="kpi-lbl">Hip Backing / Cheek</div><div class="kpi-val mono">${r.backingDeg.toFixed(1)}° / ${r.hipCheekDeg.toFixed(1)}°</div><div class="kpi-sub">Jack Cheek: ${r.jackCheekDeg.toFixed(1)}°</div></div>
          <div class="kpi"><div class="kpi-lbl">Jack Decrement</div><div class="kpi-val mono">${fmtShort(r.jackDec)}</div><div class="kpi-sub">${r.jackCount} progressive jacks per hip side</div></div>
        </div>
        <table><thead><tr><th>Jack #</th><th>Horizontal Run</th><th>Cut Length (Line)</th><th>Total w/ Overhang</th><th>Cheek Bevel</th></tr></thead><tbody>
          ${r.jacks.map(j => `<tr><td class="mono">Jack #${j.i}</td><td class="mono">${fmtLen(j.run)}</td><td class="mono" style="color:var(--blue);font-weight:800">${fmtLen(j.cut)}</td><td class="mono">${fmtLen(j.total)}</td><td class="mono">${r.jackCheekDeg.toFixed(1)}°</td></tr>`).join('')}
        </tbody></table>
      </div>`;
  }

  // ===== SHARED STAGE MOUNTER & COMPLETE PDF GENERATOR FOR ALL 4 EXTRA TOOLS =====
  function mountExtraStage(svgData) {
    const mount = document.getElementById('extra-stage-mount');
    if (!mount) return;
    lastStageRender = svgData;
    mount.innerHTML = `<div class="svg-frame" id="stage-canvas">
      <svg id="active-cad-svg" viewBox="${svgData.vbX} ${svgData.vbY} ${svgData.vbW} ${svgData.vbH}" style="width:100%;height:auto;display:block;cursor:${magEnabled ? 'none' : 'default'}" onmousemove="onSvgMove(event)" onmouseleave="onSvgLeave()" onclick="onSvgClick(event)">${svgData.innerSvg}</svg>
      <div id="mag-loupe-mount"></div></div>`;
    updateMagnifierOnly();
  }

  function renderExtraTool(toolId) {
    const app = document.getElementById('app');
    if (toolId === 'rafter-birdsmouth-calculator') {
      app.innerHTML = buildRafterShell();
      mountExtraStage(buildRafterSvg(rafterState, calcRafter(rafterState)));
      return true;
    }
    if (toolId === 'deck-plans-cost-calculator') {
      app.innerHTML = buildDeckShell();
      mountExtraStage(buildDeckSvg(deckState, calcDeck(deckState)));
      return true;
    }
    if (toolId === 'pipe-notching-fishmouth' || toolId === 'pipe-notching-calculator') {
      app.innerHTML = buildPipeShell();
      mountExtraStage(buildPipeSvg(pipeState, calcPipe(pipeState)));
      return true;
    }
    if (toolId === 'hip-roof-framing-calculator') {
      app.innerHTML = buildHipShell();
      mountExtraStage(buildHipSvg(hipState, calcHip(hipState)));
      return true;
    }
    return false;
  }

  async function exportExtraPdf(toolId) {
    const btn = document.getElementById('btn-download-pdf');
    const orig = btn ? btn.textContent : '';
    if (btn) { btn.textContent = '⏳ Generating PDF...'; btn.disabled = true; }
    try {
      let title = '', sub = '', svgObj = null, rows = [], fname = `TrueScale-${toolId}.pdf`;
      if (toolId === 'rafter-birdsmouth-calculator') {
        const r = calcRafter(rafterState);
        title = 'Common Rafter & Birdsmouth Engineering Blueprint';
        sub = `${r.pitch.toFixed(1)}:12 (${r.angleDeg.toFixed(1)}°) · Total ${fmtLen(r.totalLen)} · ${rafterState.lumberId}`;
        svgObj = buildRafterSvg(rafterState, r);
        rows = r.marks.map(m => [m.st, fmtLen(m.mm), m.note]);
      } else if (toolId === 'deck-plans-cost-calculator') {
        const r = calcDeck(deckState);
        title = 'Deck Structural Framing & Cost Estimate';
        sub = `${fmtLen(deckState.widthMm)} × ${fmtLen(deckState.depthMm)} (${r.areaSqFt.toFixed(0)} sq ft) · Est. $${Math.round(r.totalUsd).toLocaleString()}`;
        svgObj = buildDeckSvg(deckState, r);
        rows = [
          ['Framing Lumber', `${r.joistCount} joists (${deckState.joistLumberId}) + ${r.beamCount} beams`, `$${Math.round(r.framingUsd)}`],
          ['Decking Surface', `${r.deckRows} rows (${r.areaSqFt.toFixed(0)} sq ft)`, `$${Math.round(r.deckingUsd)}`],
          ['Concrete Footings', `${r.totalFootings} piers`, `$${Math.round(r.footingsUsd)}`],
          ['Hardware & Hangers', `${r.hangers} hangers · ${r.screws} screws`, `$${Math.round(r.hardwareUsd)}`],
        ];
      } else if (toolId === 'pipe-notching-fishmouth' || toolId === 'pipe-notching-calculator') {
        const r = calcPipe(pipeState);
        title = 'Pipe Notching 1:1 Wrap-Around Coping Template';
        sub = `Branch ${fmtShort(r.bOd)} into Header ${fmtShort(r.hOd)} @ ${r.ang.toFixed(1)}° · Wrap ${fmtShort(r.circ)}`;
        svgObj = buildPipeSvg(pipeState, r);
        rows = r.marks.map(m => [`${Math.round(m.deg)}°`, `Wrap X: ${fmtShort(m.x)}`, `Ordinate: ${fmtShort(m.ord)}`]);
      } else if (toolId === 'hip-roof-framing-calculator') {
        const r = calcHip(hipState);
        title = 'Hip Roof Framing & Progressive Jack Schedule';
        sub = `${fmtLen(r.spanW)} × ${fmtLen(r.spanL)} · ${r.pitch.toFixed(1)}:12 · Hip ${fmtLen(r.hipTotal)}`;
        svgObj = buildHipSvg(hipState, r);
        rows = r.jacks.map(j => [`Jack #${j.i}`, `Cut ${fmtLen(j.cut)}`, `Total ${fmtLen(j.total)} · Cheek ${r.jackCheekDeg.toFixed(1)}°`]);
      }
      const PW = 1240, PH = 1754, M = 50, CW = PW - M * 2;
      const c = document.createElement('canvas'); c.width = PW; c.height = PH;
      const ctx = c.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, PW, PH);
      ctx.fillStyle = '#0F4C81'; ctx.fillRect(M, 36, CW, 90);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 24px Inter, sans-serif'; ctx.fillText(title, M + 20, 74);
      ctx.fillStyle = '#DBEAFE'; ctx.font = '600 14.5px ui-monospace, Menlo, monospace'; ctx.fillText(sub, M + 20, 105);
      const im = await svgMarkupToImage(svgObj.innerSvg, svgObj.vbW, svgObj.vbH, svgObj.vbX, svgObj.vbY);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.fillRect(M, 148, CW, 760); ctx.strokeRect(M, 148, CW, 760);
      if (im) {
        const sc = Math.min((CW - 24) / im.width, 720 / im.height);
        ctx.drawImage(im, M + (CW - im.width * sc) / 2, 168 + (720 - im.height * sc) / 2, im.width * sc, im.height * sc);
      }
      let y = 948;
      ctx.fillStyle = '#0F4C81'; ctx.font = '800 17px Inter, sans-serif'; ctx.fillText('ENGINEERING SCHEDULE & CUT TABLE', M, y); y += 16;
      rows.slice(0, 22).forEach((rw, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#F8FAFC' : '#FFFFFF'; ctx.strokeStyle = '#E2E8F0';
        ctx.fillRect(M, y, CW, 31); ctx.strokeRect(M, y, CW, 31);
        ctx.fillStyle = '#0F172A'; ctx.font = '700 13px Inter, sans-serif'; ctx.fillText(String(rw[0]), M + 14, y + 21);
        ctx.fillStyle = '#0F4C81'; ctx.font = '800 13px ui-monospace, Menlo, monospace'; ctx.fillText(String(rw[1]), M + 320, y + 21);
        ctx.fillStyle = '#334155'; ctx.font = '600 12.5px Inter, sans-serif'; ctx.fillText(String(rw[2]), M + 620, y + 21);
        y += 32;
      });
      const bytes = dataUrlToUint8Array(c.toDataURL('image/jpeg', 0.92));
      const blob = new Blob([buildPdfFromJpegPages([{ w: PW, h: PH, bytes }])], { type: 'application/pdf' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; a.click();
      if (btn) { btn.textContent = '✓ PDF Downloaded!'; setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 1800); }
    } catch (e) {
      console.error('Extra PDF export failed:', e);
      if (btn) { btn.textContent = orig; btn.disabled = false; }
    }
  }

  window.ExtraCalcs = {
    renderExtraTool,
    exportExtraPdf,
    setRafter(k, v) { rafterState[k] = v; renderFull(); },
    setRafterAngle(deg) { rafterState.pitchRisePer12 = Math.max(0.5, Math.min(24, Number((12 * Math.tan((deg * Math.PI) / 180)).toFixed(2)))); renderFull(); },
    setDeck(k, v) { deckState[k] = v; renderFull(); },
    setPipe(k, v) { pipeState[k] = v; renderFull(); },
    setHip(k, v) { hipState[k] = v; renderFull(); },
    reset(which) {
      if (which === 'rafter') Object.assign(rafterState, { runInputMode: 'span', spanOrRunMm: 7315, pitchRisePer12: 6, includeRidgeBoard: true, lumberId: '2x8', seatCutMm: 88.9, overhangMm: 406.4, roofLengthMm: 8534, spacingMm: 406.4 });
      if (which === 'deck') Object.assign(deckState, { widthMm: 4877, depthMm: 3658, attachedLedger: true, joistLumberId: '2x8', spacingMm: 406.4, cantileverMm: 457, boardWmm: 139.7, boardGapMm: 4.8 });
      if (which === 'pipe') Object.assign(pipeState, { branchOdMm: 88.9, branchWallMm: 5.49, headerOdMm: 114.3, angleDeg: 45, offsetMm: 0, fitMode: 'inner-wall', baseTailMm: 40, overlapMm: 15, stations: 12 });
      if (which === 'hip') Object.assign(hipState, { widthMm: 7315, lengthMm: 10973, pitchRisePer12: 6, overhangMm: 406.4, spacingMm: 406.4, lumberId: '2x8' });
      renderFull();
    },
  };
})();
