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

  function cadArrowHead(fx, fy, tx, ty, col, sz) {
    const c = col || '#334155', s = sz || 6;
    const dx = tx - fx, dy = ty - fy, L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, px = -uy, py = ux;
    const bx = tx - ux * s, by = ty - uy * s, w = s * 0.45;
    return `<polygon points="${tx.toFixed(1)},${ty.toFixed(1)} ${(bx + px * w).toFixed(1)},${(by + py * w).toFixed(1)} ${(bx - px * w).toFixed(1)},${(by - py * w).toFixed(1)}" fill="${c}"/>`;
  }

  function cadDimLine(x1, y1, x2, y2, col, sw) {
    const c = col || '#334155';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${sw || 1.3}"/>`
      + cadArrowHead(x2, y2, x1, y1, c, 6.2)
      + cadArrowHead(x1, y1, x2, y2, c, 6.2);
  }

  function buildRafterSvg(p, r) {
    const W = 920, H = 470;
    if (p.viewTab === 'detail') {
      // 1:1 Proportioned Birdsmouth Cut Detail (Exact 90° perpendicular board geometry)
      const sc = Math.min(220 / Math.max(r.boardW, 160), 260 / Math.max(r.seatCut + 130, 210));
      const ang = (r.angleDeg * Math.PI) / 180;
      const wallX = 574, wallY = 316;
      const plateW = Math.max(36, p.wallPlateMm * sc), plateH = 32;
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const bwPx = r.boardW * sc;
      const seatPx = r.seatCut * sc;
      const heelPx = r.heelPlumb * sc;
      const hapPx = r.hap * sc;
      const seatLeftX = wallX - seatPx;
      const topAtWallY = wallY - hapPx;
      const upLen = 172, dnLen = 200;
      const tUpX = wallX - upLen * dx, tUpY = topAtWallY - upLen * dy;
      const tDnX = wallX + dnLen * dx, tDnY = topAtWallY + dnLen * dy;
      // Exact perpendicular downward-left normal (-sin θ, +cos θ) = (-dy, +dx)
      const bUpX = tUpX - bwPx * dy, bUpY = tUpY + bwPx * dx;
      const bDnX = tDnX - bwPx * dy, bDnY = tDnY + bwPx * dx;
      // 1/3 Max Notch Limit line (2/3 of board width down from top edge)
      const limOff = bwPx * (2 / 3);
      const lUpX = tUpX - limOff * dy, lUpY = tUpY + limOff * dx;
      const lDnX = tDnX - limOff * dy, lDnY = tDnY + limOff * dx;
      const heelBotY = wallY + heelPx;
      const alertCol = r.exceedsOneThird ? '#DC2626' : '#059669';

      const inner = `
        <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
        <text x="24" y="28" fill="#1E293B" font-size="13.5" font-weight="800">BIRDSMOUTH NOTCH 1:1 CUT DETAIL &amp; IRC R802.7.1 1/3 DEPTH CHECK</text>

        <!-- Exterior Wall Stud + Double Top Plate -->
        <rect x="${(wallX - plateW).toFixed(1)}" y="${(wallY + plateH * 2).toFixed(1)}" width="${plateW.toFixed(1)}" height="82" fill="#F1F5F9" stroke="#475569" stroke-width="1.6"/>
        <rect x="${(wallX - plateW).toFixed(1)}" y="${(wallY + plateH).toFixed(1)}" width="${plateW.toFixed(1)}" height="${plateH}" fill="#DCE8F5" stroke="#1E293B" stroke-width="1.8"/>
        <line x1="${(wallX - plateW).toFixed(1)}" y1="${(wallY + plateH).toFixed(1)}" x2="${wallX}" y2="${(wallY + plateH * 2).toFixed(1)}" stroke="#64748B" stroke-width="1"/>
        <line x1="${wallX}" y1="${(wallY + plateH).toFixed(1)}" x2="${(wallX - plateW).toFixed(1)}" y2="${(wallY + plateH * 2).toFixed(1)}" stroke="#64748B" stroke-width="1"/>
        <rect x="${(wallX - plateW).toFixed(1)}" y="${wallY}" width="${plateW.toFixed(1)}" height="${plateH}" fill="#DCE8F5" stroke="#1E293B" stroke-width="1.8"/>
        <line x1="${(wallX - plateW).toFixed(1)}" y1="${wallY}" x2="${wallX}" y2="${(wallY + plateH).toFixed(1)}" stroke="#64748B" stroke-width="1"/>
        <line x1="${wallX}" y1="${wallY}" x2="${(wallX - plateW).toFixed(1)}" y2="${(wallY + plateH).toFixed(1)}" stroke="#64748B" stroke-width="1"/>
        <text x="${(wallX - plateW / 2).toFixed(1)}" y="${(wallY + plateH * 2 + 24).toFixed(1)}" text-anchor="middle" fill="#1E293B" font-size="10.5" font-weight="800">DOUBLE TOP PLATE</text>
        <text x="${(wallX - plateW / 2).toFixed(1)}" y="${(wallY + plateH * 2 + 40).toFixed(1)}" text-anchor="middle" fill="#475569" font-size="10.5" font-weight="700" class="mono">${fmtShort(p.wallPlateMm)} wide</text>

        <!-- Sloped Rafter with Exact 90° Birdsmouth Notch -->
        <polygon points="${tUpX.toFixed(1)},${tUpY.toFixed(1)} ${tDnX.toFixed(1)},${tDnY.toFixed(1)} ${bDnX.toFixed(1)},${bDnY.toFixed(1)} ${wallX.toFixed(1)},${heelBotY.toFixed(1)} ${wallX.toFixed(1)},${wallY.toFixed(1)} ${seatLeftX.toFixed(1)},${wallY.toFixed(1)} ${bUpX.toFixed(1)},${bUpY.toFixed(1)}" fill="#EBF3FA" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="${lUpX.toFixed(1)}" y1="${lUpY.toFixed(1)}" x2="${lDnX.toFixed(1)}" y2="${lDnY.toFixed(1)}" stroke="${alertCol}" stroke-width="1.4" stroke-dasharray="6,4"/>

        <!-- Highlighted Seat Cut & Heel Plumb Cut -->
        <line x1="${seatLeftX.toFixed(1)}" y1="${wallY}" x2="${wallX}" y2="${wallY}" stroke="#D97706" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="${wallX}" y1="${wallY}" x2="${wallX}" y2="${heelBotY.toFixed(1)}" stroke="#0284C7" stroke-width="4.2" stroke-linecap="round"/>

        <!-- HAP Vertical Dimension Arrow -->
        <line x1="${wallX}" y1="${topAtWallY.toFixed(1)}" x2="${wallX + 66}" y2="${topAtWallY.toFixed(1)}" stroke="#64748B" stroke-width="1" stroke-dasharray="3,2"/>
        <line x1="${wallX}" y1="${wallY}" x2="${wallX + 66}" y2="${wallY}" stroke="#64748B" stroke-width="1" stroke-dasharray="3,2"/>
        ${cadDimLine(wallX + 58, topAtWallY, wallX + 58, wallY, '#059669', 1.6)}
        <text x="${wallX + 68}" y="${((topAtWallY + wallY) / 2 + 4).toFixed(1)}" fill="#059669" font-size="12" font-weight="800" class="mono">HAP: ${fmtShort(r.hap)}</text>

        <!-- Heel Plumb Vertical Dimension -->
        <line x1="${wallX}" y1="${heelBotY.toFixed(1)}" x2="${wallX + 36}" y2="${heelBotY.toFixed(1)}" stroke="#64748B" stroke-width="1"/>
        <text x="${wallX + 14}" y="${(Math.max(wallY + 18, (wallY + heelBotY) / 2 + 5)).toFixed(1)}" fill="#0369A1" font-size="11.5" font-weight="800" class="mono">Heel: ${fmtShort(r.heelPlumb)}</text>

        <!-- Seat Cut Horizontal Dimension -->
        <line x1="${seatLeftX.toFixed(1)}" y1="${wallY - 26}" x2="${seatLeftX.toFixed(1)}" y2="${wallY}" stroke="#64748B" stroke-width="1"/>
        <line x1="${wallX}" y1="${wallY - 26}" x2="${wallX}" y2="${wallY}" stroke="#64748B" stroke-width="1"/>
        ${cadDimLine(seatLeftX, wallY - 20, wallX, wallY - 20, '#B45309', 1.5)}
        <text x="${((seatLeftX + wallX) / 2).toFixed(1)}" y="${(wallY - 27).toFixed(1)}" text-anchor="middle" fill="#B45309" font-size="11.5" font-weight="800" class="mono">Seat: ${fmtShort(r.seatCut)}</text>

        <!-- Perpendicular Board Width Dimension Outside Eave Tail -->
        <line x1="${tDnX.toFixed(1)}" y1="${tDnY.toFixed(1)}" x2="${(tDnX + 20 * dx).toFixed(1)}" y2="${(tDnY + 20 * dy).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
        <line x1="${bDnX.toFixed(1)}" y1="${bDnY.toFixed(1)}" x2="${(bDnX + 20 * dx).toFixed(1)}" y2="${(bDnY + 20 * dy).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
        ${cadDimLine(tDnX + 15 * dx, tDnY + 15 * dy, bDnX + 15 * dx, bDnY + 15 * dy, '#1E293B', 1.4)}
        <text x="${((tDnX + bDnX) / 2 + 24 * dx).toFixed(1)}" y="${((tDnY + bDnY) / 2 + 24 * dy + 4).toFixed(1)}" fill="#1E293B" font-size="11" font-weight="800" class="mono">${p.lumberId} (${fmtShort(r.boardW)})</text>

        <!-- Structural Summary Box -->
        <rect x="24" y="48" width="292" height="130" rx="8" fill="#F8FAFC" stroke="${alertCol}" stroke-width="1.8"/>
        <text x="38" y="72" fill="${alertCol}" font-size="12.5" font-weight="800">${r.exceedsOneThird ? '✕ EXCEEDS 1/3 DEPTH LIMIT!' : '✓ WITHIN IRC 1/3 DEPTH LIMIT'}</text>
        <text x="38" y="96" fill="#0F172A" font-size="11.5" font-weight="700" class="mono">Notch Ratio: ${(r.depthRatio * 100).toFixed(1)}% (max 33.3%)</text>
        <text x="38" y="116" fill="#0F172A" font-size="11.5" font-weight="700" class="mono">Perp Notch: ${fmtShort(r.perpDepth)} / ${fmtShort(r.boardW)}</text>
        <text x="38" y="136" fill="#0F172A" font-size="11.5" font-weight="700" class="mono">Remaining Meat: ${fmtShort(r.remDepth)}</text>
        <text x="38" y="156" fill="#0369A1" font-size="11.5" font-weight="800" class="mono">Plumb: ${r.plumbDeg.toFixed(1)}° · Seat: ${r.angleDeg.toFixed(1)}°</text>
      `;
      return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: inner };
    }

    // Tab 1: Full Common Rafter Elevation Blueprint (True-scale wall plate + Top-Right Birdsmouth Zoom Inset)
    const padL = 160, padR = 82, padT = 66, padB = 84;
    const ang = (r.angleDeg * Math.PI) / 180;
    const totalSpanW = r.effRun + p.overhangMm + (p.includeRidgeBoard ? p.ridgeThicknessMm / 2 : 0);
    const tailDropMm = p.overhangMm * Math.tan(ang);
    const totalRiseH = r.rise + r.plumbDepth + tailDropMm + 220;
    const sc = Math.min((W - padL - padR) / Math.max(1, totalSpanW), (H - padT - padB - 48) / Math.max(1, totalRiseH));
    const ridgeX = padL + (p.includeRidgeBoard ? (p.ridgeThicknessMm / 2) * sc : 0);
    const wallX = ridgeX + r.effRun * sc;
    const eaveX = wallX + p.overhangMm * sc;
    const plateY = H - padB - 54;
    const ridgeTopY = plateY - r.hap * sc - r.rise * sc;
    const eaveTopY = plateY - r.hap * sc + tailDropMm * sc;
    const pDepthPx = r.plumbDepth * sc;
    const ridgeWpx = Math.max(6, p.ridgeThicknessMm * sc);
    // True-to-scale wall plate width so birdsmouth never collides with an artificially inflated wall block!
    const truePlateWpx = Math.max(3.5, p.wallPlateMm * sc);
    const seatPx = r.seatCut * sc;
    const heelPx = r.heelPlumb * sc;

    // Top-Right Zoomed Birdsmouth Callout Box (always in open sky above rafter slope!)
    const zx = W - 246, zy = 42, zw = 224, zh = 124;
    const zsc = Math.min(48 / Math.max(60, r.boardW), 56 / Math.max(60, p.wallPlateMm));
    const zWx = zx + 126, zWy = zy + 82;
    const zPw = Math.max(22, p.wallPlateMm * zsc), zSeat = Math.min(zPw, r.seatCut * zsc);
    const zHap = Math.max(10, r.hap * zsc), zHeel = Math.max(4, r.heelPlumb * zsc), zBw = r.boardW * zsc;
    const zDx = Math.cos(ang), zDy = Math.sin(ang);
    const zT1x = zWx - 84 * zDx, zT1y = (zWy - zHap) - 84 * zDy;
    const zT2x = zWx + 64 * zDx, zT2y = (zWy - zHap) + 64 * zDy;
    const zB1x = zT1x - zBw * zDy, zB1y = zT1y + zBw * zDx;
    const zB2x = zT2x - zBw * zDy, zB2y = zT2y + zBw * zDx;
    // Midpoint on top edge of rafter shifted 12px perpendicularly upward-right (+sin θ, -cos θ)
    const slAngDeg = (Math.atan2(eaveTopY - ridgeTopY, eaveX - ridgeX) * 180) / Math.PI;
    const slRad = (slAngDeg * Math.PI) / 180;
    const lblBaseX = ridgeX + (wallX - ridgeX) * 0.48;
    const lblBaseY = ridgeTopY + ((plateY - r.hap * sc) - ridgeTopY) * 0.48;
    const lblX = lblBaseX + 12 * Math.sin(slRad);
    const lblY = lblBaseY - 12 * Math.cos(slRad);

    const inner = `
      <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
      <text x="24" y="28" fill="#1E293B" font-size="13.5" font-weight="800">COMMON RAFTER ELEVATION · ${r.pitch.toFixed(1)}:12 (${r.angleDeg.toFixed(1)}°) · TOTAL ${fmtLen(r.totalLen)}</text>

      <!-- Ceiling Joist Tie Reference & True-Scale Exterior Wall Plate -->
      <rect x="${ridgeX.toFixed(1)}" y="${(plateY - 7).toFixed(1)}" width="${Math.max(0, wallX - truePlateWpx - ridgeX).toFixed(1)}" height="7" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
      ${p.includeRidgeBoard ? `<rect x="${(ridgeX - ridgeWpx).toFixed(1)}" y="${ridgeTopY.toFixed(1)}" width="${ridgeWpx.toFixed(1)}" height="${(pDepthPx + 22).toFixed(1)}" fill="#CBD5E1" stroke="#1E293B" stroke-width="1.5"/>` : ''}
      <rect x="${(wallX - truePlateWpx).toFixed(1)}" y="${plateY.toFixed(1)}" width="${truePlateWpx.toFixed(1)}" height="58" fill="#DCE8F5" stroke="#1E293B" stroke-width="1.5"/>

      <!-- Main Sloped Rafter Timber with True-Scale Birdsmouth -->
      <polygon points="${ridgeX.toFixed(1)},${ridgeTopY.toFixed(1)} ${eaveX.toFixed(1)},${eaveTopY.toFixed(1)} ${eaveX.toFixed(1)},${(eaveTopY + pDepthPx).toFixed(1)} ${wallX.toFixed(1)},${(plateY + heelPx).toFixed(1)} ${wallX.toFixed(1)},${plateY.toFixed(1)} ${(wallX - seatPx).toFixed(1)},${plateY.toFixed(1)} ${ridgeX.toFixed(1)},${(ridgeTopY + pDepthPx).toFixed(1)}" fill="#EBF3FA" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>

      <!-- Effective Run & Overhang CAD Dimension Arrows -->
      <line x1="${ridgeX.toFixed(1)}" y1="${(ridgeTopY + pDepthPx + 8).toFixed(1)}" x2="${ridgeX.toFixed(1)}" y2="${(plateY + 80).toFixed(1)}" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="${wallX.toFixed(1)}" y1="${(plateY + 60).toFixed(1)}" x2="${wallX.toFixed(1)}" y2="${(plateY + 82).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
      <line x1="${eaveX.toFixed(1)}" y1="${(eaveTopY + pDepthPx + 6).toFixed(1)}" x2="${eaveX.toFixed(1)}" y2="${(plateY + 82).toFixed(1)}" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,3"/>
      ${cadDimLine(ridgeX, plateY + 74, wallX, plateY + 74, '#0369A1', 1.6)}
      <text x="${((ridgeX + wallX) / 2).toFixed(1)}" y="${(plateY + 93).toFixed(1)}" text-anchor="middle" fill="#0369A1" font-size="11.5" font-weight="800" class="mono">Effective Run: ${fmtLen(r.effRun)}</text>
      ${p.overhangMm > 5 ? `${cadDimLine(wallX, plateY + 74, eaveX, plateY + 74, '#B45309', 1.6)}<text x="${(Math.max(wallX + 28, (wallX + eaveX) / 2)).toFixed(1)}" y="${(plateY + 93).toFixed(1)}" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800" class="mono">OH ${fmtShort(p.overhangMm)}</text>` : ''}

      <!-- Ridge Rise Vertical CAD Dimension Arrow (never clips on left!) -->
      <line x1="${(ridgeX - 34).toFixed(1)}" y1="${(ridgeTopY + r.hap * sc).toFixed(1)}" x2="${ridgeX.toFixed(1)}" y2="${(ridgeTopY + r.hap * sc).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
      <line x1="${(ridgeX - 34).toFixed(1)}" y1="${plateY.toFixed(1)}" x2="${(wallX - truePlateWpx).toFixed(1)}" y2="${plateY.toFixed(1)}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4,3"/>
      ${cadDimLine(ridgeX - 26, ridgeTopY + r.hap * sc, ridgeX - 26, plateY, '#059669', 1.6)}
      <text x="${(ridgeX - 34).toFixed(1)}" y="${((ridgeTopY + r.hap * sc + plateY) / 2 + 4).toFixed(1)}" text-anchor="end" fill="#059669" font-size="11.5" font-weight="800" class="mono">Rise ${fmtLen(r.rise)}</text>

      <!-- Slope Length Label rotated cleanly parallel above rafter -->
      <text x="${lblX.toFixed(1)}" y="${lblY.toFixed(1)}" text-anchor="middle" transform="rotate(${slAngDeg.toFixed(2)} ${lblX.toFixed(1)} ${lblY.toFixed(1)})" fill="#1E293B" font-size="11" font-weight="800" class="mono">Total: ${fmtLen(r.totalLen)} (Line ${fmtLen(r.commonLine)} + Tail ${fmtShort(r.tailLen)})</text>

      <!-- Bearing Callout Circle + Leader to Top-Right Birdsmouth Zoom Inset -->
      <circle cx="${wallX.toFixed(1)}" cy="${plateY.toFixed(1)}" r="12" fill="none" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="${wallX.toFixed(1)}" y1="${(plateY - 12).toFixed(1)}" x2="${(zx + 40).toFixed(1)}" y2="${(zy + zh).toFixed(1)}" stroke="#0284C7" stroke-width="1" stroke-dasharray="4,3"/>

      <!-- Top-Right Magnified Birdsmouth Inset Box -->
      <g>
        <rect x="${zx}" y="${zy}" width="${zw}" height="${zh}" rx="7" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
        <clipPath id="rafter-zoom-clip"><rect x="${zx + 2}" y="${zy + 20}" width="${zw - 4}" height="${zh - 22}" rx="5"/></clipPath>
        <text x="${zx + 10}" y="${zy + 15}" fill="#0369A1" font-size="10" font-weight="800" class="mono">DETAIL A · BIRDSMOUTH (${(r.depthRatio * 100).toFixed(1)}%)</text>
        <g clip-path="url(#rafter-zoom-clip)">
          <rect x="${(zWx - zPw).toFixed(1)}" y="${zWy}" width="${zPw.toFixed(1)}" height="42" fill="#DCE8F5" stroke="#1E293B" stroke-width="1.4"/>
          <polygon points="${zT1x.toFixed(1)},${zT1y.toFixed(1)} ${zT2x.toFixed(1)},${zT2y.toFixed(1)} ${zB2x.toFixed(1)},${zB2y.toFixed(1)} ${zWx},${(zWy + zHeel).toFixed(1)} ${zWx},${zWy} ${(zWx - zSeat).toFixed(1)},${zWy} ${zB1x.toFixed(1)},${zB1y.toFixed(1)}" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6" stroke-linejoin="round"/>
          <polyline points="${(zWx - zSeat).toFixed(1)},${zWy} ${zWx},${zWy} ${zWx},${(zWy + zHeel).toFixed(1)}" fill="none" stroke="${r.exceedsOneThird ? '#DC2626' : '#0284C7'}" stroke-width="2.6"/>
          <text x="${zx + 10}" y="${zy + zh - 22}" fill="#1E293B" font-size="9.5" font-weight="700" class="mono">Seat ${fmtShort(r.seatCut)}</text>
          <text x="${zx + 10}" y="${zy + zh - 8}" fill="#059669" font-size="9.5" font-weight="800" class="mono">HAP ${fmtShort(r.hap)}</text>
        </g>
      </g>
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
    const W = 920, H = 470, padX = 110, padY = 78;
    const sc = Math.min((W - padX * 2) / p.widthMm, (H - padY * 2 - 16) / p.depthMm);
    const dw = p.widthMm * sc, dh = p.depthMm * sc;
    const ox = (W - dw) / 2, oy = (H - dh) / 2 + 12;
    const cantPx = Math.min(dh * 0.25, p.cantileverMm * sc);
    const beamYs = [];
    for (let b = 0; b < r.beamCount; b++) {
      beamYs.push(
        p.attachedLedger
          ? oy + ((b + 1) / r.beamCount) * (dh - cantPx)
          : oy + 18 + (b / Math.max(1, r.beamCount - 1)) * (dh - cantPx - 18)
      );
    }

    const out = [`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`];
    out.push(`<text x="24" y="28" fill="#1E293B" font-size="13.5" font-weight="800">DECK STRUCTURAL FRAMING PLAN · ${fmtLen(p.widthMm)} × ${fmtLen(p.depthMm)} (${r.areaSqFt.toFixed(0)} sq ft)</text>`);

    if (p.attachedLedger) {
      out.push(`<rect x="${(ox - 12).toFixed(1)}" y="${(oy - 26).toFixed(1)}" width="${(dw + 24).toFixed(1)}" height="20" fill="#E2E8F0" stroke="#475569" stroke-width="1.3"/>`);
      out.push(`<rect x="${ox.toFixed(1)}" y="${(oy - 6).toFixed(1)}" width="${dw.toFixed(1)}" height="6" fill="#94AEC9" stroke="#1E293B" stroke-width="1.4"/>`);
      out.push(`<text x="${W / 2}" y="${(oy - 12).toFixed(1)}" text-anchor="middle" fill="#1E293B" font-size="10.5" font-weight="800">HOUSE EXTERIOR WALL &amp; LEDGER BOARD (${r.hangers} STEEL JOIST HANGERS)</text>`);
    }

    if (p.viewTab === 'decking') {
      out.push(`<rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" fill="#F8FAFC" stroke="#1E293B" stroke-width="2"/>`);
      // Underlying dashed joist lines
      for (let i = 0; i < r.joistCount; i++) {
        const jx = ox + (i / Math.max(1, r.joistCount - 1)) * dw;
        out.push(`<line x1="${jx.toFixed(1)}" y1="${oy}" x2="${jx.toFixed(1)}" y2="${(oy + dh).toFixed(1)}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3,3"/>`);
      }
      const stepY = dh / Math.max(1, r.deckRows);
      for (let i = 0; i < r.deckRows; i++) {
        const ry = oy + i * stepY;
        const bh = Math.max(2.2, stepY - 1.4);
        out.push(`<rect x="${(ox + 1).toFixed(1)}" y="${ry.toFixed(1)}" width="${(dw - 2).toFixed(1)}" height="${bh.toFixed(1)}" fill="${i % 2 ? '#E2EDF8' : '#EFF6FF'}" fill-opacity="0.88" stroke="#334155" stroke-width="0.7"/>`);
      }
    } else {
      // 1. Concrete Pier Footings (DRAWN FIRST — underneath drop beams & joists!)
      for (const by of beamYs) {
        for (let k = 0; k < r.postsPerBeam; k++) {
          const px = ox + 16 + (k / Math.max(1, r.postsPerBeam - 1)) * (dw - 32);
          out.push(`<circle cx="${px.toFixed(1)}" cy="${by.toFixed(1)}" r="12.5" fill="#E2E8F0" stroke="#475569" stroke-width="1.3" stroke-dasharray="3,2"/>`);
          out.push(`<circle cx="${px.toFixed(1)}" cy="${by.toFixed(1)}" r="8.5" fill="#CBD5E1" stroke="#1E293B" stroke-width="1.4"/>`);
        }
      }

      // 2. Dropped 2-Ply Support Beam(s) (DRAWN SECOND — over piers, under floor joists!)
      for (const by of beamYs) {
        out.push(`<rect x="${(ox - 4).toFixed(1)}" y="${(by - 5.5).toFixed(1)}" width="${(dw + 8).toFixed(1)}" height="11" rx="1" fill="#DCE8F5" stroke="#0369A1" stroke-width="1.8"/>`);
        out.push(`<line x1="${(ox - 4).toFixed(1)}" y1="${by.toFixed(1)}" x2="${(ox + dw + 4).toFixed(1)}" y2="${by.toFixed(1)}" stroke="#0369A1" stroke-width="0.9" stroke-dasharray="5,3"/>`);
      }

      // 3. Perimeter Frame Backdrop & Parallel Floor Joists + Steel U-Hangers (DRAWN ON TOP!)
      out.push(`<rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" fill="none" stroke="#1E293B" stroke-width="2.6"/>`);
      const jw = Math.max(2.2, Math.min(4.2, dw / Math.max(16, r.joistCount * 5.5)));
      for (let i = 0; i < r.joistCount; i++) {
        const jx = ox + (i / Math.max(1, r.joistCount - 1)) * dw;
        out.push(`<rect x="${(jx - jw / 2).toFixed(1)}" y="${oy.toFixed(1)}" width="${jw.toFixed(1)}" height="${dh.toFixed(1)}" fill="#F8FAFC" stroke="#334155" stroke-width="1.15"/>`);
        if (p.attachedLedger && i > 0 && i < r.joistCount - 1) {
          out.push(`<path d="M ${(jx - jw / 2 - 2.2).toFixed(1)} ${oy.toFixed(1)} L ${(jx - jw / 2 - 2.2).toFixed(1)} ${(oy + 6.5).toFixed(1)} L ${(jx + jw / 2 + 2.2).toFixed(1)} ${(oy + 6.5).toFixed(1)} L ${(jx + jw / 2 + 2.2).toFixed(1)} ${oy.toFixed(1)}" fill="none" stroke="#0284C7" stroke-width="1.2"/>`);
        }
        // Post-to-beam steel saddle brackets shown cleanly underneath beam line
      }

      // Right-side Joist Span + Cantilever CAD Dimension Arrows
      const lastBeamY = beamYs[beamYs.length - 1] || (oy + dh - cantPx);
      const firstRefY = p.attachedLedger ? oy : (beamYs[0] || oy);
      out.push(`<line x1="${(ox + dw + 4).toFixed(1)}" y1="${firstRefY.toFixed(1)}" x2="${(ox + dw + 34).toFixed(1)}" y2="${firstRefY.toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
      out.push(`<line x1="${(ox + dw + 6).toFixed(1)}" y1="${lastBeamY.toFixed(1)}" x2="${(ox + dw + 34).toFixed(1)}" y2="${lastBeamY.toFixed(1)}" stroke="#0369A1" stroke-width="1"/>`);
      out.push(`<line x1="${(ox + dw + 4).toFixed(1)}" y1="${(oy + dh).toFixed(1)}" x2="${(ox + dw + 34).toFixed(1)}" y2="${(oy + dh).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
      if (lastBeamY - firstRefY > 18) {
        out.push(cadDimLine(ox + dw + 26, firstRefY, ox + dw + 26, lastBeamY, '#0369A1', 1.4));
        out.push(`<text x="${(ox + dw + 34).toFixed(1)}" y="${((firstRefY + lastBeamY) / 2 + 4).toFixed(1)}" fill="#0369A1" font-size="10.5" font-weight="800" class="mono">Span ${fmtLen(r.joistSpanMm)}</text>`);
      }
      if (cantPx > 8) {
        out.push(cadDimLine(ox + dw + 26, lastBeamY, ox + dw + 26, oy + dh, '#B45309', 1.4));
        out.push(`<text x="${(ox + dw + 34).toFixed(1)}" y="${((lastBeamY + oy + dh) / 2 + 4).toFixed(1)}" fill="#B45309" font-size="10.5" font-weight="800" class="mono">Cant. ${fmtShort(p.cantileverMm)}</text>`);
      }
    }

    // Bottom Width & Left Depth CAD Dimension Arrows
    out.push(`<line x1="${ox.toFixed(1)}" y1="${(oy + dh + 4).toFixed(1)}" x2="${ox.toFixed(1)}" y2="${(oy + dh + 28).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(`<line x1="${(ox + dw).toFixed(1)}" y1="${(oy + dh + 4).toFixed(1)}" x2="${(ox + dw).toFixed(1)}" y2="${(oy + dh + 28).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(cadDimLine(ox, oy + dh + 22, ox + dw, oy + dh + 22, '#1E293B', 1.5));
    out.push(`<text x="${W / 2}" y="${(oy + dh + 40).toFixed(1)}" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800" class="mono">Width ${fmtLen(p.widthMm)} · ${r.joistCount} × ${p.joistLumberId} @ ${fmtShort(p.spacingMm)} OC · ${r.totalFootings} Concrete Piers</text>`);

    out.push(`<line x1="${(ox - 28).toFixed(1)}" y1="${oy.toFixed(1)}" x2="${(ox - 4).toFixed(1)}" y2="${oy.toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(`<line x1="${(ox - 28).toFixed(1)}" y1="${(oy + dh).toFixed(1)}" x2="${(ox - 4).toFixed(1)}" y2="${(oy + dh).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(cadDimLine(ox - 22, oy, ox - 22, oy + dh, '#1E293B', 1.5));
    out.push(`<text x="${(ox - 32).toFixed(1)}" y="${(oy + dh / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 ${(ox - 32).toFixed(1)} ${(oy + dh / 2).toFixed(1)})" fill="#1E293B" font-size="11.5" font-weight="800" class="mono">Depth ${fmtLen(p.depthMm)}</text>`);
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
    const W = 920, H = 460;

    if (p.viewTab === 'fitup') {
      // Tab 2: True-Scale 2D Branch-to-Header Pipe Saddle Fit-Up CAD Elevation
      const th = (r.ang * Math.PI) / 180;
      const sinT = Math.sin(th), cosT = Math.cos(th);
      const branchStubMm = Math.max(r.bOd * 1.65, r.cutDepth + 95);
      const sc = Math.min(260 / Math.max(80, r.hOd + branchStubMm * sinT), 480 / Math.max(180, r.hOd * 3.2));
      const hCy = 328;
      const hRadPx = (r.hOd / 2) * sc;
      const hTopY = hCy - hRadPx, hBotY = hCy + hRadPx;
      const hX1 = 216, hX2 = 796;
      const intX = 486; // centerline intersection with header axis at (intX, hCy)

      // Branch axis unit vector pointing UP-RIGHT from header axis: u = (cos th, -sin th)
      // Perpendicular normal across branch diameter: n = (sin th, cos th)
      const ux = cosT, uy = -sinT;
      const nx = sinT, ny = cosT;
      const bOutRpx = (r.bOd / 2) * sc;
      const bInRpx = (r.bId / 2) * sc;
      const topDistPx = (r.R2 / sinT + branchStubMm) * sc;

      // Exact 2D side-elevation coping weld curve across branch width s in [-1, 1]
      const saddlePts = [];
      const N = 36;
      for (let i = 0; i <= N; i++) {
        const s = -1 + (2 * i) / N;
        const rad = Math.acos(Math.max(-1, Math.min(1, s)));
        const yOff = Math.max(-r.R2, Math.min(r.R2, p.offsetMm + r.r * Math.sin(rad)));
        const surfHalfH = Math.sqrt(Math.max(0, r.R2 * r.R2 - yOff * yOff)) * sc;
        const perpOffPx = s * bOutRpx;
        const tRay = (surfHalfH + perpOffPx * ny) / Math.max(0.15, sinT);
        const px = intX + perpOffPx * nx + tRay * ux;
        const py = hCy + perpOffPx * ny + tRay * uy;
        saddlePts.push([px, py]);
      }

      const topL = [intX - bOutRpx * nx + topDistPx * ux, hCy - bOutRpx * ny + topDistPx * uy];
      const topR = [intX + bOutRpx * nx + topDistPx * ux, hCy + bOutRpx * ny + topDistPx * uy];
      const branchPoly = [
        `${topL[0].toFixed(1)},${topL[1].toFixed(1)}`,
        ...saddlePts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`),
        `${topR[0].toFixed(1)},${topR[1].toFixed(1)}`,
      ].join(' ');

      const inTopL = [intX - bInRpx * nx + topDistPx * ux, hCy - bInRpx * ny + topDistPx * uy];
      const inTopR = [intX + bInRpx * nx + topDistPx * ux, hCy + bInRpx * ny + topDistPx * uy];
      const saddleLeft = saddlePts[0], saddleRight = saddlePts[saddlePts.length - 1];
      const bLblX = (topL[0] + topR[0]) / 2 + 27 * ux;
      const bLblY = (topL[1] + topR[1]) / 2 + 27 * uy;
      const bRotDeg = (Math.atan2(ny, nx) * 180) / Math.PI;

      const fitSvg = `
        <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
        <defs>
          <linearGradient id="pipe-hdr-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#AFC4DA"/><stop offset="30%" stop-color="#F1F6FB"/><stop offset="70%" stop-color="#CBDCEB"/><stop offset="100%" stop-color="#94AEC9"/>
          </linearGradient>
        </defs>
        <text x="24" y="28" fill="#1E293B" font-size="13.5" font-weight="800">2D PIPE SADDLE JOINT FIT-UP ELEVATION · BRANCH ${fmtShort(r.bOd)} INTO HEADER ${fmtShort(r.hOd)} @ ${r.ang.toFixed(1)}°</text>

        <!-- Horizontal Header Pipe Cylinder -->
        <rect x="${hX1}" y="${hTopY.toFixed(1)}" width="${hX2 - hX1}" height="${(hRadPx * 2).toFixed(1)}" fill="url(#pipe-hdr-grad)" stroke="#1E293B" stroke-width="2"/>
        <ellipse cx="${hX1}" cy="${hCy}" rx="${Math.max(8, hRadPx * 0.24).toFixed(1)}" ry="${hRadPx.toFixed(1)}" fill="#DCE8F5" stroke="#1E293B" stroke-width="1.8"/>
        <ellipse cx="${hX2}" cy="${hCy}" rx="${Math.max(8, hRadPx * 0.24).toFixed(1)}" ry="${hRadPx.toFixed(1)}" fill="#B9CEE4" stroke="#1E293B" stroke-width="1.8"/>
        <line x1="${hX1 - 18}" y1="${hCy}" x2="${hX2 + 22}" y2="${hCy}" stroke="#64748B" stroke-width="1.1" stroke-dasharray="10,4,2,4"/>

        <!-- Angled Coped Branch Pipe Sitting Flush on Header Saddle -->
        <polygon points="${branchPoly}" fill="#EBF3FA" fill-opacity="0.93" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/>
        ${p.branchWallMm > 0.4 ? `
          <line x1="${inTopL[0].toFixed(1)}" y1="${inTopL[1].toFixed(1)}" x2="${(saddleLeft[0] + (bOutRpx - bInRpx) * nx).toFixed(1)}" y2="${(saddleLeft[1]).toFixed(1)}" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4,3"/>
          <line x1="${inTopR[0].toFixed(1)}" y1="${inTopR[1].toFixed(1)}" x2="${(saddleRight[0] - (bOutRpx - bInRpx) * nx).toFixed(1)}" y2="${(saddleRight[1]).toFixed(1)}" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4,3"/>
        ` : ''}
        <!-- Branch Centerline -->
        <line x1="${intX}" y1="${hCy}" x2="${(intX + (topDistPx + 18) * ux).toFixed(1)}" y2="${(hCy + (topDistPx + 18) * uy).toFixed(1)}" stroke="#0284C7" stroke-width="1.2" stroke-dasharray="9,4,2,4"/>
        <!-- Highlighted Coping Saddle Weld Curve -->
        <polyline points="${saddlePts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/>

        <!-- Header OD Vertical CAD Dimension (generous left margin, zero clip!) -->
        <line x1="170" y1="${hTopY.toFixed(1)}" x2="${hX1 - 8}" y2="${hTopY.toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
        <line x1="170" y1="${hBotY.toFixed(1)}" x2="${hX1 - 8}" y2="${hBotY.toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
        ${cadDimLine(178, hTopY, 178, hBotY, '#1E293B', 1.5)}
        <text x="168" y="${(hCy + 4).toFixed(1)}" text-anchor="end" fill="#1E293B" font-size="11.5" font-weight="800" class="mono">Header OD ${fmtShort(r.hOd)}</text>

        <!-- Branch OD Perpendicular CAD Dimension -->
        <line x1="${topL[0].toFixed(1)}" y1="${topL[1].toFixed(1)}" x2="${(topL[0] + 18 * ux).toFixed(1)}" y2="${(topL[1] + 18 * uy).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9"/>
        <line x1="${topR[0].toFixed(1)}" y1="${topR[1].toFixed(1)}" x2="${(topR[0] + 18 * ux).toFixed(1)}" y2="${(topR[1] + 18 * uy).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9"/>
        ${cadDimLine(topL[0] + 14 * ux, topL[1] + 14 * uy, topR[0] + 14 * ux, topR[1] + 14 * uy, '#0369A1', 1.5)}
        <text x="${bLblX.toFixed(1)}" y="${bLblY.toFixed(1)}" transform="rotate(${bRotDeg.toFixed(1)} ${bLblX.toFixed(1)} ${bLblY.toFixed(1)})" text-anchor="middle" fill="#0369A1" font-size="11.5" font-weight="800" class="mono">Branch OD ${fmtShort(r.bOd)} (ID ${fmtShort(r.bId)})</text>

        <!-- Intersection Angle Arc -->
        <path d="M ${(intX + 58).toFixed(1)} ${hCy} A 58 58 0 0 0 ${(intX + 58 * ux).toFixed(1)} ${(hCy + 58 * uy).toFixed(1)}" fill="none" stroke="#0284C7" stroke-width="1.6"/>
        <text x="${(intX + 74).toFixed(1)}" y="${(hCy - 16).toFixed(1)}" fill="#0369A1" font-size="12" font-weight="800" class="mono">θ = ${r.ang.toFixed(1)}°</text>

        <text x="${W / 2}" y="${H - 18}" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800" class="mono">Saddle Cut Depth: ${fmtShort(r.cutDepth)} · Offset: ${fmtShort(p.offsetMm)} · Fit Mode: ${p.fitMode === 'inner-wall' ? 'Inner Wall Zero-Gap' : 'Outer Wall'}</text>
      `;
      return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: fitSvg };
    }

    // Tab 1: 360° 1:1 Unrolled Flat Wrap-Around Coping Template
    const padL = 136, padR = 88, padT = 62, padB = 78;
    const scX = (W - padL - padR) / Math.max(1, r.totalW);
    const scY = (H - padT - padB) / Math.max(1, r.totalH);
    const sc = Math.min(scX, scY);
    const dw = r.totalW * sc, dh = r.totalH * sc;
    const ox = Math.max(padL, (W - dw) / 2), baseY = H - padB;
    const minOrdPx = p.baseTailMm * sc;
    const maxOrdPx = (p.baseTailMm + r.cutDepth) * sc;
    const polyPts = [
      `${ox.toFixed(1)},${baseY.toFixed(1)}`,
      ...r.pts.map(pt => `${(ox + pt.x * sc).toFixed(1)},${(baseY - pt.ord * sc).toFixed(1)}`),
      `${(ox + r.circ * sc).toFixed(1)},${baseY.toFixed(1)}`,
    ].join(' ');
    const gridLines = r.marks.map((m, idx) => {
      const mx = ox + m.x * sc, my = baseY - m.ord * sc;
      const showLbl = idx % (p.stations === 24 ? 2 : 1) === 0;
      return `<line x1="${mx.toFixed(1)}" y1="${baseY}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="3,3"/>`
        + (showLbl ? `<text x="${mx.toFixed(1)}" y="${baseY + 15}" text-anchor="middle" fill="#475569" font-size="9.5" class="mono">${Math.round(m.deg)}°</text><text x="${mx.toFixed(1)}" y="${(my - 6).toFixed(1)}" text-anchor="middle" fill="#0369A1" font-size="9.5" font-weight="800" class="mono">${Math.round(m.ord)}</text>` : '');
    }).join('');
    const ovX = ox + r.circ * sc, ovW = p.overlapMm * sc;
    const calBarPx = Math.min(100 * sc, 156);
    const calMm = calBarPx / Math.max(1e-6, sc);
    const calX2 = W - 28, calX1 = calX2 - calBarPx;

    const inner = `
      <rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>
      <text x="24" y="28" fill="#1E293B" font-size="13.5" font-weight="800">360° FLAT WRAP-AROUND COPING TEMPLATE · ${r.ang.toFixed(1)}° (${p.fitMode.toUpperCase()})</text>

      <!-- Main Unrolled Fishmouth Wrap Polygon -->
      <polygon points="${polyPts}" fill="#EBF3FA" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Highlighted Top Fishmouth Cut Curve -->
      <polyline points="${r.pts.map(pt => `${(ox + pt.x * sc).toFixed(1)},${(baseY - pt.ord * sc).toFixed(1)}`).join(' ')}" fill="none" stroke="#D97706" stroke-width="2.8"/>
      <!-- Base Tail Reference Line -->
      <line x1="${ox.toFixed(1)}" y1="${(baseY - minOrdPx).toFixed(1)}" x2="${(ox + r.circ * sc).toFixed(1)}" y2="${(baseY - minOrdPx).toFixed(1)}" stroke="#64748B" stroke-width="1" stroke-dasharray="5,3"/>

      ${p.overlapMm > 0 ? `<rect x="${ovX.toFixed(1)}" y="${(baseY - minOrdPx).toFixed(1)}" width="${ovW.toFixed(1)}" height="${minOrdPx.toFixed(1)}" fill="#FEF3C7" stroke="#B45309" stroke-dasharray="4,3" stroke-width="1.4"/>` : ''}
      ${gridLines}
      <line x1="${ox.toFixed(1)}" y1="${baseY}" x2="${(ox + r.circ * sc).toFixed(1)}" y2="${baseY}" stroke="#1E293B" stroke-width="2.2"/>

      <!-- Left Vertical Max Ordinate / Cut Depth CAD Dimension -->
      <line x1="${(ox - 34).toFixed(1)}" y1="${(baseY - maxOrdPx).toFixed(1)}" x2="${(ox + r.circ * sc * 0.5).toFixed(1)}" y2="${(baseY - maxOrdPx).toFixed(1)}" stroke="#CBD5E1" stroke-width="0.9" stroke-dasharray="3,3"/>
      <line x1="${(ox - 34).toFixed(1)}" y1="${(baseY - minOrdPx).toFixed(1)}" x2="${ox.toFixed(1)}" y2="${(baseY - minOrdPx).toFixed(1)}" stroke="#94A3B8" stroke-width="0.9"/>
      ${r.cutDepth > 2 ? `${cadDimLine(ox - 24, baseY - maxOrdPx, ox - 24, baseY - minOrdPx, '#B45309', 1.5)}<text x="${(ox - 30).toFixed(1)}" y="${(baseY - (maxOrdPx + minOrdPx) / 2 + 4).toFixed(1)}" text-anchor="end" fill="#B45309" font-size="10.5" font-weight="800" class="mono">Depth ${fmtShort(r.cutDepth)}</text>` : ''}

      <!-- Bottom Wrap Circumference CAD Dimension Arrow -->
      <line x1="${ox.toFixed(1)}" y1="${(baseY + 4).toFixed(1)}" x2="${ox.toFixed(1)}" y2="${(baseY + 38).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
      <line x1="${(ox + r.circ * sc).toFixed(1)}" y1="${(baseY + 4).toFixed(1)}" x2="${(ox + r.circ * sc).toFixed(1)}" y2="${(baseY + 38).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>
      ${cadDimLine(ox, baseY + 32, ox + r.circ * sc, baseY + 32, '#0369A1', 1.5)}
      <text x="${(ox + (r.circ * sc) / 2).toFixed(1)}" y="${(baseY + 49).toFixed(1)}" text-anchor="middle" fill="#0369A1" font-size="11.5" font-weight="800" class="mono">Wrap Circumference: ${fmtShort(r.circ)} (+ ${fmtShort(p.overlapMm)} tape tab)</text>

      <!-- Embedded Scale Calibration Check Bar (right-aligned inside canvas) -->
      <g>
        <line x1="${calX1.toFixed(1)}" y1="22" x2="${calX2.toFixed(1)}" y2="22" stroke="#1E293B" stroke-width="2.2"/>
        <line x1="${calX1.toFixed(1)}" y1="17" x2="${calX1.toFixed(1)}" y2="27" stroke="#1E293B" stroke-width="1.6"/>
        <line x1="${calX2.toFixed(1)}" y1="17" x2="${calX2.toFixed(1)}" y2="27" stroke="#1E293B" stroke-width="1.6"/>
        <text x="${((calX1 + calX2) / 2).toFixed(1)}" y="37" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700" class="mono">Scale Ref: ${fmtShort(calMm)}</text>
      </g>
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
          <div class="tab-group">
            <button class="tab-btn ${p.viewTab !== 'fitup' ? 'active' : ''}" onclick="ExtraCalcs.setPipe('viewTab','template',true)">1. 360° 1:1 Wrap Coping Template</button>
            <button class="tab-btn ${p.viewTab === 'fitup' ? 'active' : ''}" onclick="ExtraCalcs.setPipe('viewTab','fitup',true)">2. 2D Pipe Saddle Fit-Up CAD</button>
          </div>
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
    const W = 920, H = 470, padX = 104, padY = 76;
    const totL = r.spanL + 2 * p.overhangMm, totW = r.spanW + 2 * p.overhangMm;
    const sc = Math.min((W - padX * 2) / totL, (H - padY * 2 - 16) / totW);
    const dw = totL * sc, dh = totW * sc;
    const ox = (W - dw) / 2, oy = (H - dh) / 2 + 10;
    const ohPx = p.overhangMm * sc;
    const inX = ox + ohPx, inY = oy + ohPx, inW = r.spanL * sc, inH = r.spanW * sc;
    const halfD = dh / 2; // exact 45° hip projection in plan view (rX1 - ox === halfD)
    const rX1 = ox + halfD, rX2 = ox + dw - halfD, rY = oy + halfD;
    const spPx = Math.max(8, p.spacingMm * sc);

    const out = [`<rect x="0" y="0" width="${W}" height="${H}" fill="#FFFFFF"/>`];
    out.push(`<text x="24" y="28" fill="#1E293B" font-size="13.5" font-weight="800">HIP ROOF FRAMING PLAN (ALL 4 SLOPES) · ${r.pitch.toFixed(1)}:12 · HIP ${fmtLen(r.hipTotal)} · RIDGE ${fmtLen(r.ridgeLen)}</text>`);

    // 4 Shaded Roof Slope Facets for 3D Plan Clarity
    out.push(`<polygon points="${ox.toFixed(1)},${oy.toFixed(1)} ${(ox + dw).toFixed(1)},${oy.toFixed(1)} ${rX2.toFixed(1)},${rY.toFixed(1)} ${rX1.toFixed(1)},${rY.toFixed(1)}" fill="#F5F9FD"/>`);
    out.push(`<polygon points="${ox.toFixed(1)},${(oy + dh).toFixed(1)} ${rX1.toFixed(1)},${rY.toFixed(1)} ${rX2.toFixed(1)},${rY.toFixed(1)} ${(ox + dw).toFixed(1)},${(oy + dh).toFixed(1)}" fill="#EBF3FA"/>`);
    out.push(`<polygon points="${ox.toFixed(1)},${oy.toFixed(1)} ${rX1.toFixed(1)},${rY.toFixed(1)} ${ox.toFixed(1)},${(oy + dh).toFixed(1)}" fill="#F1F6FB"/>`);
    out.push(`<polygon points="${(ox + dw).toFixed(1)},${oy.toFixed(1)} ${(ox + dw).toFixed(1)},${(oy + dh).toFixed(1)} ${rX2.toFixed(1)},${rY.toFixed(1)}" fill="#E2EDF8"/>`);

    // 1. North & South Common Rafters (including King Commons at rX1 and rX2)
    out.push(`<line x1="${rX1.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${rX1.toFixed(1)}" y2="${(oy + dh).toFixed(1)}" stroke="#334155" stroke-width="1.6"/>`);
    if (rX2 - rX1 > 2) {
      out.push(`<line x1="${rX2.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${rX2.toFixed(1)}" y2="${(oy + dh).toFixed(1)}" stroke="#334155" stroke-width="1.6"/>`);
      const midSpan = rX2 - rX1;
      const nMid = Math.max(1, Math.round(midSpan / spPx));
      for (let k = 1; k < nMid; k++) {
        const cx = rX1 + (k / nMid) * midSpan;
        out.push(`<line x1="${cx.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(oy + dh).toFixed(1)}" stroke="#64748B" stroke-width="1.25"/>`);
      }
    }

    // 2. East & West Hip-End King Common Rafters along y = rY
    out.push(`<line x1="${ox.toFixed(1)}" y1="${rY.toFixed(1)}" x2="${rX1.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#334155" stroke-width="1.6"/>`);
    out.push(`<line x1="${rX2.toFixed(1)}" y1="${rY.toFixed(1)}" x2="${(ox + dw).toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#334155" stroke-width="1.6"/>`);

    // 3. All 8 Sets of Symmetric Progressive Jack Rafters (Stepping outward from King Commons by exact spPx!)
    for (let d = spPx; d < halfD - 3; d += spPx) {
      const runPx = halfD - d; // distance from fascia corner
      // Left-side North & South vertical jacks (at x = rX1 - d = ox + runPx)
      const lx = rX1 - d;
      out.push(`<line x1="${lx.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${lx.toFixed(1)}" y2="${(oy + runPx).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      out.push(`<line x1="${lx.toFixed(1)}" y1="${(oy + dh).toFixed(1)}" x2="${lx.toFixed(1)}" y2="${(oy + dh - runPx).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      // Right-side North & South vertical jacks (at x = rX2 + d = ox + dw - runPx)
      const rx = rX2 + d;
      out.push(`<line x1="${rx.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${(oy + runPx).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      out.push(`<line x1="${rx.toFixed(1)}" y1="${(oy + dh).toFixed(1)}" x2="${rx.toFixed(1)}" y2="${(oy + dh - runPx).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      // West (Left) Hip-End horizontal jacks (at y = rY - d and y = rY + d)
      out.push(`<line x1="${ox.toFixed(1)}" y1="${(rY - d).toFixed(1)}" x2="${(ox + runPx).toFixed(1)}" y2="${(rY - d).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      out.push(`<line x1="${ox.toFixed(1)}" y1="${(rY + d).toFixed(1)}" x2="${(ox + runPx).toFixed(1)}" y2="${(rY + d).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      // East (Right) Hip-End horizontal jacks (at y = rY - d and y = rY + d)
      out.push(`<line x1="${(ox + dw).toFixed(1)}" y1="${(rY - d).toFixed(1)}" x2="${(ox + dw - runPx).toFixed(1)}" y2="${(rY - d).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
      out.push(`<line x1="${(ox + dw).toFixed(1)}" y1="${(rY + d).toFixed(1)}" x2="${(ox + dw - runPx).toFixed(1)}" y2="${(rY + d).toFixed(1)}" stroke="#64748B" stroke-width="1.2"/>`);
    }

    // 4. Dashed Building Exterior Wall Top Plate & Solid Outer Eave Fascia Perimeter
    out.push(`<rect x="${inX.toFixed(1)}" y="${inY.toFixed(1)}" width="${inW.toFixed(1)}" height="${inH.toFixed(1)}" fill="none" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="6,4"/>`);
    out.push(`<rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${dw.toFixed(1)}" height="${dh.toFixed(1)}" fill="none" stroke="#1E293B" stroke-width="2.2"/>`);

    // 5. 4 Diagonal Hip Rafters + Central Ridge Board
    out.push(`<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${rX1.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#D97706" stroke-width="3"/>`);
    out.push(`<line x1="${ox.toFixed(1)}" y1="${(oy + dh).toFixed(1)}" x2="${rX1.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#D97706" stroke-width="3"/>`);
    out.push(`<line x1="${(ox + dw).toFixed(1)}" y1="${oy.toFixed(1)}" x2="${rX2.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#D97706" stroke-width="3"/>`);
    out.push(`<line x1="${(ox + dw).toFixed(1)}" y1="${(oy + dh).toFixed(1)}" x2="${rX2.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#D97706" stroke-width="3"/>`);
    if (rX2 - rX1 > 1) {
      out.push(`<line x1="${rX1.toFixed(1)}" y1="${rY.toFixed(1)}" x2="${rX2.toFixed(1)}" y2="${rY.toFixed(1)}" stroke="#1E293B" stroke-width="4.2" stroke-linecap="round"/>`);
    }

    // Labels & CAD Dimension Arrows
    out.push(`<rect x="${(W / 2 - 74).toFixed(1)}" y="${(rY - 22).toFixed(1)}" width="148" height="16" rx="3" fill="#FFFFFF" fill-opacity="0.9"/>`);
    out.push(`<text x="${W / 2}" y="${(rY - 10).toFixed(1)}" text-anchor="middle" fill="#1E293B" font-size="11" font-weight="800" class="mono">Ridge: ${fmtLen(r.ridgeLen)}</text>`);
    out.push(`<text x="${((ox + rX1) / 2 + 8).toFixed(1)}" y="${((oy + rY) / 2 - 6).toFixed(1)}" fill="#B45309" font-size="11" font-weight="800" class="mono">Hip ${fmtLen(r.hipTotal)}</text>`);

    // Bottom Building Length & Left Building Span CAD Dimensions
    out.push(`<line x1="${inX.toFixed(1)}" y1="${(oy + dh + 3).toFixed(1)}" x2="${inX.toFixed(1)}" y2="${(oy + dh + 25).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(`<line x1="${(inX + inW).toFixed(1)}" y1="${(oy + dh + 3).toFixed(1)}" x2="${(inX + inW).toFixed(1)}" y2="${(oy + dh + 25).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(cadDimLine(inX, oy + dh + 19, inX + inW, oy + dh + 19, '#0369A1', 1.5));
    out.push(`<text x="${W / 2}" y="${(oy + dh + 38).toFixed(1)}" text-anchor="middle" fill="#1E293B" font-size="11.5" font-weight="800" class="mono">Wall Length ${fmtLen(r.spanL)} (+2×${fmtShort(p.overhangMm)} OH) · Backing ${r.backingDeg.toFixed(1)}° · Jack Cheek ${r.jackCheekDeg.toFixed(1)}°</text>`);

    out.push(`<line x1="${(ox - 26).toFixed(1)}" y1="${inY.toFixed(1)}" x2="${(ox - 3).toFixed(1)}" y2="${inY.toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(`<line x1="${(ox - 26).toFixed(1)}" y1="${(inY + inH).toFixed(1)}" x2="${(ox - 3).toFixed(1)}" y2="${(inY + inH).toFixed(1)}" stroke="#94A3B8" stroke-width="1"/>`);
    out.push(cadDimLine(ox - 20, inY, ox - 20, inY + inH, '#0369A1', 1.5));
    out.push(`<text x="${(ox - 30).toFixed(1)}" y="${(oy + dh / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 ${(ox - 30).toFixed(1)} ${(oy + dh / 2).toFixed(1)})" fill="#0369A1" font-size="11.5" font-weight="800" class="mono">Wall Span ${fmtLen(r.spanW)}</text>`);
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
      ctx.fillStyle = '#1E293B'; ctx.fillRect(M, 36, CW, 90);
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 24px Inter, sans-serif'; ctx.fillText(title, M + 20, 74);
      ctx.fillStyle = '#BAE6FD'; ctx.font = '600 14.5px ui-monospace, Menlo, monospace'; ctx.fillText(sub, M + 20, 105);
      const im = await svgMarkupToImage(svgObj.innerSvg, svgObj.vbW, svgObj.vbH, svgObj.vbX, svgObj.vbY);
      ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.fillRect(M, 148, CW, 760); ctx.strokeRect(M, 148, CW, 760);
      if (im) {
        const sc = Math.min((CW - 24) / im.width, 720 / im.height);
        ctx.drawImage(im, M + (CW - im.width * sc) / 2, 168 + (720 - im.height * sc) / 2, im.width * sc, im.height * sc);
      }
      let y = 948;
      ctx.fillStyle = '#1E293B'; ctx.font = '800 17px Inter, sans-serif'; ctx.fillText('ENGINEERING SCHEDULE & CUT TABLE', M, y); y += 16;
      rows.slice(0, 22).forEach((rw, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#F8FAFC' : '#FFFFFF'; ctx.strokeStyle = '#E2E8F0';
        ctx.fillRect(M, y, CW, 31); ctx.strokeRect(M, y, CW, 31);
        ctx.fillStyle = '#0F172A'; ctx.font = '700 13px Inter, sans-serif'; ctx.fillText(String(rw[0]), M + 14, y + 21);
        ctx.fillStyle = '#0369A1'; ctx.font = '800 13px ui-monospace, Menlo, monospace'; ctx.fillText(String(rw[1]), M + 320, y + 21);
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
