// TrueScale CAD Core + Straight Stairs, Steel Spine, Spiral Stairs, Baluster Spacing & PDF 1.4 Engine (Uncompressed)
const IN_TO_MM = 25.4;

let unitSystem = "metric", activeTool = "wall-panel-planner", stairViewTab = "elevation", steelViewTab = "elevation", spiralViewTab = "plan", spiralResultTab = "running", balusterViewTab = "main", balusterResultTab = "running", wpViewTab = "2d", wpResultTab = "specs", resultTab = "specs", showCodeDetails = !1, measureMode = !1, mStart = null, mEnd = null, mLocked = !1, lastElevGeom = null, magEnabled = !0, magZoom = 3, magPinned = !1, magHovering = !1, magNormX = .52, magNormY = .56, magPosXpx = 460, magPosYpx = 260, magFocusLabel = "Cursor";

function gcd(t, e) {
  return e ? gcd(e, t % e) : t;
}

function fmtLen(t, e = !1) {
  if (!Number.isFinite(t)) return "—";
  if ("metric" === unitSystem) return `${Number(t.toFixed(1))} mm`;
  const a = t / IN_TO_MM, i = Math.round(16 * a), s = Math.floor(i / 16), n = i - 16 * s;
  let o = "";
  if (n > 0) {
    const t = gcd(n, 16);
    o = ` ${n / t}/${16 / t}`;
  }
  return e && s >= 12 ? `${Math.floor(s / 12)}' ${s % 12}${o}"` : `${s}${o}"`;
}

function fmtShort(t) {
  return "metric" === unitSystem ? `${Math.round(t)}` : fmtLen(t, !1);
}

function fmtArea(t) {
  return "metric" === unitSystem ? `${t.toFixed(2)} m²` : `${(10.76391 * t).toFixed(1)} sq ft`;
}

function fmtVol(t) {
  return "metric" === unitSystem ? `${t.toFixed(2)} m³` : `${(35.31467 * t).toFixed(1)} cu ft`;
}

function clamp(t, e, a) {
  return Math.max(e, Math.min(a, t));
}

const LUMBER_PRESETS = [ {
  id: "custom",
  label: "Custom Width",
  widthMm: 300
}, {
  id: "2x10",
  label: "2x10 (235 mm)",
  widthMm: 234.95
}, {
  id: "2x12",
  label: "2x12 (286 mm)",
  widthMm: 285.75
}, {
  id: "lvl-11-7/8",
  label: 'LVL 11-7/8"',
  widthMm: 301.625
}, {
  id: "lvl-14",
  label: 'LVL 14"',
  widthMm: 355.6
} ], CODE_LIMITS = {
  "us-irc": {
    name: "US IRC R311.7",
    maxR: 196.85,
    minR: 101.6,
    minT: 254,
    minW: 914.4,
    maxPitch: 38,
    minHead: 2032,
    minThroatFail: 88.9,
    minThroatWarn: 127,
    maxGap: 101.6
  },
  "us-ibc": {
    name: "US IBC 1011.5",
    maxR: 177.8,
    minR: 101.6,
    minT: 279.4,
    minW: 1117.6,
    maxPitch: 34,
    minHead: 2032,
    minThroatFail: 101.6,
    minThroatWarn: 139.7,
    maxGap: 101.6
  },
  "uk-part-k": {
    name: "UK Part K",
    maxR: 220,
    minR: 150,
    minT: 220,
    minW: 800,
    maxPitch: 42,
    minHead: 2e3,
    minThroatFail: 100,
    minThroatWarn: 125,
    maxGap: 100
  }
}, stairParams = {
  mountType: "below-landing",
  structureType: "wood-stringer",
  codePreset: "us-irc",
  totalRiseMm: 2600,
  idealRiseMm: 170,
  selectedRiserCount: null,
  runMode: "ideal-run",
  idealRunMm: 250,
  targetTotalRunMm: 3500,
  targetAngleDeg: 34.7,
  stringerLumberId: "custom",
  stringerWidthMm: 300,
  concreteThroatMm: 150,
  stairWidthMm: 1200,
  showHeadroom: !0,
  headroomMm: 2100,
  floorThicknessMm: 180,
  treadThicknessMm: 40,
  riserThicknessMm: 20,
  nosingMm: 20,
  showBalusters: !0,
  balusterWidthMm: 25,
  balustersPerTread: 2,
  restrictExtremes: !0,
  colorMode: !0,
  angleStringerView: !1,
  diagramLabel: "",
  wastePct: 10
};

function calcStraightStair(t) {
  const e = CODE_LIMITS[t.codePreset], a = "concrete" === t.structureType, i = "below-landing" === t.mountType, s = t.restrictExtremes, n = clamp(t.totalRiseMm || 2600, 500, 6e3), o = clamp(t.stairWidthMm || 1200, 600, 4e3), l = clamp(t.idealRiseMm || 170, 115, 220), r = a ? 0 : clamp(t.treadThicknessMm || 0, 0, 90), d = a ? 0 : clamp(t.riserThicknessMm || 0, 0, 50), c = a ? 0 : clamp(t.nosingMm || 0, 0, 30), p = !a && r > 0, m = p ? r : 0, h = p ? d : 0, u = p ? c : 0, g = t.selectedRiserCount ? clamp(Math.round(t.selectedRiserCount), 2, 40) : clamp(Math.round(n / l), 2, 40), f = n / g, x = i ? g - 1 : g, b = [];
  let v = Math.max(2, Math.ceil(n / 190));
  for (;v <= 52; ) {
    const t = n / v;
    if (t < 115) break;
    b.push({
      count: v,
      rise: t
    }), v++;
  }
  b.some((t => t.count === g)) || (b.push({
    count: g,
    rise: f
  }), b.sort(((t, e) => t.count - e.count)));
  let $, y, M = "";
  if ("ideal-run" === t.runMode) $ = clamp(t.idealRunMm || 250, s ? 200 : 100, s ? 400 : 1e3), 
  y = Math.atan2(f, $); else if ("total-run" === t.runMode) {
    const e = clamp(t.targetTotalRunMm || 3500, 600, 1e4);
    $ = e / x, s && ($ < 240 || $ > 355) && (M = $ < 240 ? "Total Run too short (< 240 mm/step)" : "Total Run too long (> 355 mm/step)", 
    $ = clamp($, 240, 355)), y = Math.atan2(f, $);
  } else y = clamp(t.targetAngleDeg || 34.7, s ? 30 : 10, s ? 42 : 50) * Math.PI / 180, 
  $ = f / Math.tan(y);
  const w = x * $, S = w + $, F = S + u, k = Math.tan(y), T = Math.sin(y), P = Math.cos(y), C = 180 * y / Math.PI, R = $ / P, L = Math.max(0, f - m), E = $ * T, B = LUMBER_PRESETS.find((e => e.id === t.stringerLumberId)), A = "custom" !== t.stringerLumberId && B ? B.widthMm : clamp(t.stringerWidthMm || 300, 100, 1e3);
  let W, I;
  a ? (I = clamp(t.concreteThroatMm || 150, 100, 1e3), W = I + E) : (W = Math.max(A, E), 
  I = Math.max(0, W - E));
  const D = clamp(t.headroomMm || 2100, s ? 1800 : 1200, 5e3), O = clamp(t.floorThicknessMm || 180, 40, 1e3);
  let z, H, N, G, U, j, V = 0, K = null, q = 0, _ = 0, Y = [];
  if (i) {
    z = S / P;
    const e = w - h + L / k, i = k * e, s = e / P, l = W / k, r = W * k, d = L / T, c = d - L * T, p = (i - (n - f - m)) * T, b = s - (c + p);
    H = Math.max(0, s - l - r);
    const v = n - i + W / P, y = Math.max(0, n - v), M = S - e + W / T, C = Math.max(0, S - M);
    if (N = C, G = y, U = C * y / 2 * o * 1e-9, a) {
      let t = H * o * I;
      t += I * (I / k) / 2 * o, t += I * (I * k) / 2 * o, t += f * $ / 2 * o * x, V = Math.max(0, 1e-9 * t);
    }
    const E = [], B = [];
    let A = L / T, X = d - c;
    for (let t = 0; t < x; t++) E.push(A), B.push(X), A += R, X += R;
    j = {
      len: s,
      base: H,
      botCut: l,
      topCut: r,
      botH: 0,
      topH: 0,
      pts: E
    };
    const J = (d - c) / k, Z = Math.max(0, p / k);
    K = {
      len: b,
      base: H,
      da: J,
      va: Math.max(0, W - J),
      ka: Math.max(0, l - c),
      sa: Z,
      wa: Math.max(0, W - Z),
      la: Math.max(0, r - p),
      pts: B
    }, t.showHeadroom && D + O < n && (q = u + (D + O) / k, _ = q - u);
    const Q = $ + h + u, tt = F, et = Math.min(tt, Math.max(Q, M + u));
    let at = Q, it = L;
    Y.push([ at, 0 ], [ at, it ]), at += $, Y.push([ at, it ]);
    for (let t = 0; t < g - 3; t++) it += f, Y.push([ at, it ]), at += $, Y.push([ at, it ]);
    g >= 3 && (it += f, Y.push([ at, it ])), Y.push([ tt, it ], [ tt, y ], [ et, 0 ]);
  } else {
    z = w / P;
    const e = w - h, i = Math.max(0, w - h + L / k - W / T), s = i * k;
    if (H = i / P, N = i, G = s, U = i * s / 2 * o * 1e-9, a) {
      let t = H * o * I;
      t += I * (I / k) / 2 * o, t += I * (I * k) / 2 * o, t += f * $ / 2 * o * g, V = Math.max(0, 1e-9 * t);
    }
    const l = Math.max(0, (e - i) * P), r = Math.max(0, (n - m - s) * T), d = H + l + r, c = [];
    let p = L * T;
    for (let t = 0; t < x; t++) c.push(p), p += R;
    j = {
      len: d,
      base: H,
      botCut: l,
      topCut: r,
      botH: L * P,
      topH: Math.max(0, W - r / k),
      pts: c
    }, t.showHeadroom && D + O < n && (q = (D + O) / k + $ + u, _ = q - $ - u);
    const b = $ + h + u, v = F, y = Math.min(v, Math.max(b, v - i));
    let M = b, S = L;
    Y.push([ M, 0 ], [ M, S ]), M += $, Y.push([ M, S ]);
    for (let t = 0; t < x - 2; t++) S += f, Y.push([ M, S ]), M += $, Y.push([ M, S ]);
    Y.push([ M, n - m ], [ v, n - m ], [ v, s ], [ y, 0 ]);
  }
  const X = t.showHeadroom && (D >= 1800 || !s) && D + O < n, J = ($ + u) * x + n, Z = J * o / 1e6, Q = 2 * f + $, tt = !a && p && 0 === h ? Math.max(0, f - m) : null, et = [], at = i ? x : Math.max(1, x - 1), it = i ? (x - 1) / 2 : (x - 2) / 2;
  for (let t = 0; t < at; t++) {
    const e = (t + 1) * f;
    et.push({
      step: t + 1,
      h: e,
      toTop: Math.max(0, n - e),
      isMid: t > it - 1 && t < it + 1
    });
  }
  const st = !a && t.showBalusters, nt = m > 0 && h > 0 && u > 0, ot = clamp(t.balusterWidthMm || 25, 6, 50), lt = clamp(t.balustersPerTread || 2, 2, 4), rt = ($ - ot * lt) / lt, dt = rt + ot, ct = k * dt, pt = Array.from({
    length: lt
  }, ((t, e) => $ - ot / 2 - e * dt)), mt = "ideal-run" === t.runMode ? "2. Ideal Run" : "total-run" === t.runMode ? "2. Total Run" : "2. Stair Angle", ht = [ {
    id: "riser",
    lbl: "Riser",
    act: fmtLen(f),
    req: `${fmtLen(e.minR)}–${fmtLen(e.maxR)}`,
    src: "1. Total Rise / ± Rise",
    cellId: "cell-rise",
    paramKey: "totalRise",
    st: f > e.maxR + .25 || f < e.minR - .25 ? "fail" : f > e.maxR - 4 ? "warning" : "pass"
  }, {
    id: "run",
    lbl: "Run",
    act: fmtLen($),
    req: `>= ${fmtLen(e.minT)}`,
    src: mt,
    cellId: "cell-run",
    paramKey: "run",
    st: $ < e.minT - .25 ? "fail" : "pass"
  }, {
    id: "throat",
    lbl: a ? "Waist" : "Throat",
    act: fmtLen(I),
    req: `>= ${fmtLen(e.minThroatFail)}`,
    src: a ? "3. Concrete Waist" : "3. Stringer Width",
    cellId: "cell-struct",
    paramKey: "stringer",
    st: I < e.minThroatFail ? "fail" : I < e.minThroatWarn ? "warning" : "pass"
  }, {
    id: "width",
    lbl: "Width",
    act: fmtLen(o),
    req: `>= ${fmtLen(e.minW)}`,
    src: "3. Stair Width",
    cellId: "cell-struct",
    paramKey: "width",
    st: o < e.minW - .5 ? "fail" : "pass"
  }, {
    id: "pitch",
    lbl: "Pitch / 2R+G",
    act: `${C.toFixed(1)}°`,
    req: `<= ${e.maxPitch}°`,
    src: `1. Rise + ${mt}`,
    cellId: "cell-run",
    paramKey: "pitch",
    st: C > e.maxPitch ? "fail" : Q < 584 || Q > 660 ? "warning" : "pass"
  } ];
  t.showHeadroom && ht.push({
    id: "headroom",
    lbl: "Headroom",
    act: X ? fmtLen(D) : "Out of range",
    req: `>= ${fmtLen(e.minHead)}`,
    src: "4. Headroom / Floor",
    cellId: "cell-head",
    paramKey: "headroom",
    st: X ? D < e.minHead - .5 ? "fail" : "pass" : "warning"
  }), null !== tt && ht.push({
    id: "open-gap",
    lbl: "Open Gap",
    act: fmtLen(tt),
    req: `<= ${fmtLen(e.maxGap)}`,
    src: "4. Tread / Riser",
    cellId: "cell-head",
    paramKey: "tread",
    st: tt > e.maxGap + .25 ? "fail" : "pass"
  }), st && nt && rt > 0 && ht.push({
    id: "bal-gap",
    lbl: "Baluster Gap",
    act: fmtLen(rt),
    req: `<= ${fmtLen(e.maxGap)}`,
    src: "4. Balusters (W / Per T)",
    cellId: "cell-head",
    paramKey: "baluster",
    st: rt > e.maxGap + .25 ? "fail" : "pass"
  });
  const ut = ht.filter((t => "fail" === t.st)).length, gt = ht.filter((t => "warning" === t.st)).length, ft = ut > 0 ? "fail" : gt > 0 ? "warning" : "pass", xt = {};
  return ht.forEach((t => {
    "fail" === t.st ? xt[t.paramKey] = "fail" : "warning" === t.st && "fail" !== xt[t.paramKey] && (xt[t.paramKey] = "warning");
  })), {
    isConc: a,
    isTopDown: i,
    lim: e,
    totalRise: n,
    stairW: o,
    rises: g,
    runs: x,
    rise: f,
    run: $,
    treadDepth: $ + u,
    totalRun: w,
    outRun: S,
    outRunNos: F,
    angleDeg: C,
    rangle: y,
    sinA: T,
    cosA: P,
    tanA: k,
    stepHyp: R,
    overallSlope: z,
    firstRiserCut: L,
    treadT: m,
    riserT: h,
    nosing: u,
    restrictWarn: M,
    boardW: W,
    throat: I,
    notchAlt: E,
    baseLen: H,
    voidH: N,
    voidV: G,
    voidVolM3: U,
    concVolM3: V,
    concCuYd: 1.30795 * V,
    concBags80: Math.ceil(1.30795 * V * (1 + t.wastePct / 100) / .0222222),
    possibleRises: b,
    housed: j,
    notched: K,
    poly: Y,
    headInRange: X,
    headRoom: D,
    floorThick: O,
    floorOpen: q,
    floorOpenNos: _,
    linearLen: J,
    totalAreaM2: Z,
    blondel: Q,
    openGap: tt,
    vertHeights: et,
    bal: {
      enabled: st,
      valid: st && nt && rt > 0,
      balW: ot,
      balPer: lt,
      gap: Math.max(0, rt),
      centres: dt,
      heightInc: ct,
      posFromBack: pt,
      exceeds: rt > e.maxGap + .25
    },
    checks: ht,
    paramStatus: xt,
    codeLevel: ft,
    codeSummary: "pass" === ft ? `${e.name} Pass (${ht.length}/${ht.length})` : "warning" === ft ? `${e.name} Advisory (${gt} warn)` : `${e.name} Violation (${ut} fail)`
  };
}

const TOOLS = [ {
  id: "home",
  cat: "Suite",
  short: "All 9 Tools",
  title: "TrueScale CAD Directory",
  badge: "9 Tools"
}, {
  id: "wall-panel-planner",
  cat: "Carpentry",
  short: "Wall Panel Planner",
  title: "Wall Panel, Wainscoting & Staircase Moulding Planner",
  badge: "2D + 3D WebGL",
  desc: "Shaker, Board & Batten, Wainscoting & Raked Staircase panelling with 45 templates, watertight miter engine, 2D drag + magnetic snap, 3D hollow cutouts, 8 obstacles & FFD stock cut planner."
}, {
  id: "stair-stringer-irc",
  cat: "Carpentry",
  short: "Straight Stairs & IRC",
  title: "Straight Stair Stringer, Concrete & US IRC Calculator",
  badge: "Blocklayer + IRC",
  full1to1: !0,
  desc: "Top Tread Down/Level, Possible Rises, 3 Run/Angle modes, Concrete Volume, Headroom & Floor Opening, Dual Housed/Notched Stringers, Balusters & Circular Magnifier."
}, {
  id: "rafter-birdsmouth-calculator",
  cat: "Roofing",
  short: "Rafter & Birdsmouth",
  title: "Common Rafter & Birdsmouth Calculator",
  badge: "IRC 1/3 Rule",
  full1to1: !0,
  desc: "Pitch/angle dual input, ridge deduction, 2x6–2x12 lumber, HAP & 1:1 birdsmouth template."
}, {
  id: "deck-plans-cost-calculator",
  cat: "Framing",
  short: "Deck Plans & Cost",
  title: "Deck Framing Plans & Cost Estimator",
  badge: "IRC R507",
  desc: "Joist/beam/footing layout, overhang spacing & editable cost BOM."
}, {
  id: "spiral-stairs-calculator",
  cat: "Carpentry",
  short: "Spiral Stairs",
  title: "Spiral Staircase & 1:1 Wedge Tread Calculator",
  badge: "Blocklayer + IRC",
  full1to1: !0,
  desc: "Full Blocklayer spiral geometry, 1:1 wedge tread, 4-col running measurements, handrail rolling radius, IRC R311.7.10.1 checks & 340px circular lens."
}, {
  id: "baluster-spacing-calculator",
  cat: "Carpentry",
  short: "Baluster Spacing",
  title: 'Baluster & Spindle Spacing Calculator (IRC 4" Rule)',
  badge: "Blocklayer + IRC",
  desc: 'Level/angled spacing + infill block, multi-panel fixed-gap end adjustment, stairs on treads & IRC R312.1.3 4" sphere checks.'
}, {
  id: "steel-spine-stairs",
  cat: "Metalworking",
  short: "Steel Spine Stairs",
  title: "Central Steel Spine Mono-Stringer Calculator",
  badge: "HSS Tube",
  desc: "HSS steel spine miters, carrier plates & estimated steel weight."
}, {
  id: "pipe-notching-fishmouth",
  cat: "Metalworking",
  short: "Pipe Notching",
  title: "Pipe Notching & Fishmouth Wrap Calculator",
  badge: "1:1 Wrap",
  full1to1: !0,
  desc: "360° cylindrical saddle intersection curve for TIG/MIG coping."
}, {
  id: "hip-roof-framing-calculator",
  cat: "Roofing",
  short: "Hip Roof Framing",
  title: "Hip Roof & Progressive Jack Rafter Calculator",
  badge: "Hip/Jacks",
  desc: "Diagonal hip rafter, cheek bevel & progressive jack cut table."
} ];

function renderElevationSvg(t) {
  const e = stairParams.diagramLabel ? 88 : 68, a = Math.min(736 / Math.max(800, t.outRunNos), (515 - e - 98) / Math.max(500, t.totalRise)), i = t.outRunNos * a, s = t.totalRise * a, n = 52 + Math.max(0, (736 - i) / 2), o = e + s, l = t => n + t * a, r = t => o - t * a;
  lastElevGeom = {
    W: 920,
    H: 515,
    ox: n,
    fy: o,
    sc: a
  };
  const d = t.poly.map(((t, e) => `${0 === e ? "M" : "L"} ${l(t[0]).toFixed(1)} ${r(t[1]).toFixed(1)}`)).join(" ") + " Z";
  let c = "";
  if (stairParams.showHeadroom && t.headInRange) {
    const s = Math.max(0, (t.outRunNos - t.floorOpen) * a), l = Math.max(4, t.floorThick * a), r = n + s, d = e + l, p = Math.min(o, d + t.headRoom * a), m = t.headRoom < t.lim.minHead ? "#DC2626" : "#0284C7", h = (d + p) / 2;
    c = `<rect x="${n}" y="${e}" width="${s}" height="${l}" fill="${stairParams.colorMode ? t.isConc ? "url(#concPat)" : "url(#woodPat)" : "#F8FAFC"}" stroke="#0F4C81" stroke-width="1.4"/><rect x="${r + 4}" y="${e + Math.max(3, l / 2 - 7)}" width="50" height="14" rx="3" fill="#fff" fill-opacity="0.92"/><text x="${r + 7}" y="${e + Math.max(13, l / 2 + 3.5)}" font-size="10" font-weight="700" fill="#334155" class="mono">↕ ${fmtShort(t.floorThick)}</text><line x1="${r}" y1="${e - 24}" x2="${n + i}" y2="${e - 24}" stroke="#EA580C" stroke-width="1.3"/><line x1="${r}" y1="${e}" x2="${r}" y2="${e - 30}" stroke="#EA580C" stroke-width="1"/><line x1="${n + i}" y1="${e}" x2="${n + i}" y2="${e - 30}" stroke="#EA580C" stroke-width="1"/><rect x="${(r + n + i) / 2 - 96}" y="${e - 35}" width="192" height="16" rx="3" fill="#fff"/><text x="${(r + n + i) / 2}" y="${e - 23}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#EA580C" class="mono">Floor Opening ${fmtLen(t.floorOpen)}</text>${t.nosing > 0 ? `<text x="${(r + n + i) / 2}" y="${e - 5}" text-anchor="middle" font-size="9" font-weight="700" fill="#DC2626" class="mono">* ${fmtLen(t.floorOpenNos)} to nosing</text>` : ""}<line x1="${r}" y1="${d}" x2="${r}" y2="${p}" stroke="${m}" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="${r}" cy="${d}" r="3" fill="${m}"/><circle cx="${r}" cy="${p}" r="3" fill="${m}"/><rect x="${r + 6}" y="${h - 9}" width="136" height="16" rx="3" fill="#fff" fill-opacity="0.92"/><text x="${r + 10}" y="${h + 3}" font-size="10.5" font-weight="800" fill="${m}" class="mono">↕ Headroom ${fmtLen(t.headRoom)}</text>`;
  } else stairParams.showHeadroom && (c = `<text x="${n + 6}" y="${e + 14}" font-size="10.5" font-weight="700" fill="#DC2626" class="mono">⚠ Headroom + Floor Thick &gt; Total Rise</text>`);
  let p = "";
  if (!t.isConc && t.treadT > 0) {
    for (let e = 0; e < t.runs; e++) {
      const i = l(t.run + e * t.run), s = r((e + 1) * t.rise), n = (t.run + t.nosing) * a, o = Math.max(2, t.treadT * a), d = (0 === e ? t.firstRiserCut : t.rise) * a, c = Math.max(1.5, t.riserT * a);
      p += `<rect x="${i}" y="${s}" width="${n}" height="${o}" fill="${stairParams.colorMode ? "#CBD5E1" : "#fff"}" stroke="#0F172A" stroke-width="1"/>`, 
      t.riserT > 0 && (p += `<rect x="${i + t.nosing * a}" y="${s + o}" width="${c}" height="${Math.max(1, d)}" fill="${stairParams.colorMode ? "#94A3B8" : "#fff"}" stroke="#0F172A" stroke-width="0.9"/>`);
    }
    t.isTopDown && t.nosing > 0 && (p += `<rect x="${n + i - t.nosing * a}" y="${e}" width="${t.nosing * a}" height="${Math.max(2, t.treadT * a)}" fill="${stairParams.colorMode ? "#CBD5E1" : "#fff"}" stroke="#0F172A" stroke-width="1"/>`);
  }
  const m = Math.max(1, Math.floor(t.runs / 2)), h = l(t.outRunNos - m * t.run + t.riserT), u = r((t.isTopDown ? Math.floor(t.rises / 2) : Math.floor((t.rises + 1) / 2)) * t.rise - t.treadT), g = h + t.throat * a * t.sinA, f = u + t.throat * a * t.cosA, x = Math.min(f + 4, o - 96);
  let b = "";
  if (null !== t.openGap && t.openGap * a > 4) {
    const e = t.runs > 4 ? Math.ceil(t.runs / 3) : 2, i = l(e * t.run + t.nosing), s = t.openGap * a, n = r(e * t.rise - t.treadT) + s / 2, o = t.openGap > t.lim.maxGap;
    b = `<circle cx="${i}" cy="${n}" r="${s / 2}" fill="${o ? "#EF4444" : "#10B981"}" fill-opacity="0.24" stroke="${o ? "#DC2626" : "#059669"}" stroke-width="1.2"/><text x="${i + s / 2 + 6}" y="${n + 3}" font-size="9.5" font-weight="700" fill="${o ? "#DC2626" : "#047857"}" class="mono">Gap ${fmtLen(t.openGap)}</text>`;
  }
  let v = "";
  if (measureMode && mStart && mEnd) {
    const t = l(mStart[0]), e = r(mStart[1]), a = l(mEnd[0]), i = r(mEnd[1]), s = Math.abs(mEnd[0] - mStart[0]), n = Math.abs(mEnd[1] - mStart[1]), o = Math.hypot(s, n), d = (t + a) / 2, c = (e + i) / 2;
    v = `<rect x="${Math.min(t, a)}" y="${Math.min(e, i)}" width="${Math.abs(a - t)}" height="${Math.abs(i - e)}" fill="#06B6D4" fill-opacity="0.18" stroke="#0E7490" stroke-width="1.2"/><line x1="${t}" y1="${e}" x2="${a}" y2="${i}" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="${t}" cy="${e}" r="3.5" fill="#DC2626"/><circle cx="${a}" cy="${i}" r="3.5" fill="#DC2626"/><g transform="translate(${d},${c})"><rect x="-86" y="-24" width="172" height="46" rx="5" fill="#0F172A" fill-opacity="0.92"/><text x="0" y="-8" text-anchor="middle" font-size="10" font-weight="700" fill="#38BDF8" class="mono">W: ${fmtLen(s)} · H: ${fmtLen(n)}</text><text x="0" y="7" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FB923C" class="mono">Diag: ${fmtLen(o)}</text><text x="0" y="18" text-anchor="middle" font-size="8" fill="#CBD5E1">${mLocked ? "Click for new measure" : "Click to lock"}</text></g>`;
  }
  const $ = n + .54 * i, y = e + .42 * s - 14, M = `<defs><pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" stroke-width="0.9"/></pattern><pattern id="woodPat" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="12" height="12" fill="#E8D3B3"/><line x1="0" y1="0" x2="12" y2="0" stroke="#C6A677" stroke-width="1.2"/></pattern><pattern id="concPat" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#CBD5E1"/><circle cx="3" cy="4" r="0.9" fill="#64748B"/><circle cx="10" cy="9" r="1.1" fill="#475569"/></pattern></defs><rect width="920" height="515" fill="url(#cadGrid)"/>${stairParams.diagramLabel ? `<text x="460" y="20" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A" class="mono">${stairParams.diagramLabel.replace(/</g, "&lt;")}</text>` : ""}<line x1="${n - 24}" y1="${o}" x2="${n + i + 84}" y2="${o}" stroke="#334155" stroke-width="1.5"/>${c}<path d="${d}" fill="${stairParams.colorMode ? t.isConc ? "url(#concPat)" : "url(#woodPat)" : "#fff"}" stroke="#0F4C81" stroke-width="1.8" stroke-linejoin="round"/>${p}<line x1="${n}" y1="${o}" x2="${l(t.isTopDown ? t.outRun : t.totalRun)}" y2="${e}" stroke="#0284C7" stroke-width="1.2" stroke-dasharray="6 3"/><g transform="translate(${n + 44},${o - 11})"><rect x="-24" y="-12" width="52" height="17" rx="4" fill="#ECFDF5" stroke="#10B981"/><text x="2" y="0" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857" class="mono">${t.angleDeg.toFixed(1)}°</text></g><g transform="translate(${$},${y}) rotate(${-t.angleDeg})"><rect x="-54" y="-10" width="108" height="15" rx="3" fill="#fff" fill-opacity="0.94"/><text x="0" y="1" text-anchor="middle" font-size="10" font-weight="700" fill="#0F4C81" class="mono">← ${fmtLen(t.overallSlope)} →</text></g><line x1="${h}" y1="${u}" x2="${g}" y2="${f}" stroke="${t.throat < 100 ? "#DC2626" : "#EA580C"}" stroke-width="2"/><g transform="translate(${g + 10},${x})"><rect x="-4" y="-11" width="${t.isConc ? 174 : 150}" height="32" rx="4" fill="#fff" fill-opacity="0.95" stroke="${t.throat < 100 ? "#DC2626" : "#CBD5E1"}"/><text x="4" y="0" font-size="10" font-weight="800" fill="${t.throat < 100 ? "#DC2626" : "#0F172A"}" class="mono">${t.isConc ? `Waist ${fmtLen(t.throat)}` : `Throat ${fmtLen(t.throat)}`}</text><text x="4" y="13" font-size="9.5" font-weight="700" fill="#0F4C81" class="mono">${t.isConc ? `Conc: ${t.concVolM3.toFixed(2)}m³ (${t.concCuYd.toFixed(2)}yd³)` : `Stringer W: ${fmtLen(t.boardW)}`}</text></g>${b}<g transform="translate(${n + i - 10},${o - 40})"><text x="0" y="0" text-anchor="end" font-size="9.5" font-weight="700" fill="#334155" class="mono">Base: ${fmtLen(t.baseLen)}</text><text x="0" y="13" text-anchor="end" font-size="9.5" fill="#475569" class="mono">Width: ${fmtLen(t.stairW)}</text><text x="0" y="26" text-anchor="end" font-size="9.5" fill="#475569" class="mono">Void: ${fmtVol(t.voidVolM3)}</text></g><line x1="${n + i + 58}" y1="${e}" x2="${n + i + 58}" y2="${o}" stroke="#0F4C81" stroke-width="1.2"/><line x1="${n + i}" y1="${e}" x2="${n + i + 64}" y2="${e}" stroke="#94A3B8" stroke-width="0.9"/><text x="${n + i + 68}" y="${(e + o) / 2}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono" transform="rotate(90 ${n + i + 68} ${(e + o) / 2})">Rise ${fmtLen(t.totalRise, !0)}</text><line x1="${l(t.run + t.nosing)}" y1="${o + 38}" x2="${n + i}" y2="${o + 38}" stroke="#0F4C81" stroke-width="1.2"/><text x="${(l(t.run + t.nosing) + n + i) / 2}" y="${o + 34}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono">Total Run ${fmtLen(t.totalRun, !0)}</text><line x1="${n}" y1="${o + 64}" x2="${n + i}" y2="${o + 64}" stroke="#334155" stroke-width="1"/><text x="${n + i / 2}" y="${o + 78}" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" class="mono">Overall Footprint ${fmtLen(t.outRunNos, !0)} · 2R+G = ${fmtLen(t.blondel)}</text>${v}\n  `;
  return {
    vbW: 920,
    vbH: 515,
    innerSvg: M,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">${stairParams.diagramLabel || "ELEVATION · HEADROOM & FLOOR OPENING"}</span><span class="mono" style="color:#475569;font-weight:700">${t.rises}R @ ${fmtLen(t.rise)} · ${t.runs}T @ ${fmtLen(t.run)} · ${t.angleDeg.toFixed(1)}°</span></div><svg id="active-cad-svg" viewBox="0 0 920 515" style="width:100%;height:auto;display:block;cursor:${measureMode ? "crosshair" : magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${M}</svg></div>`
  };
}

function renderStringerSvgs(t) {
  const e = 56, a = 108, i = 808 / Math.max(400, t.housed.len), s = t.boardW * i, n = stairParams.angleStringerView ? Math.max(430, s + 175 + t.housed.len * i * t.sinA * .5) : Math.max(245, s + 168), o = t.run * t.cosA * i, l = t.run * t.sinA * i, r = t.housed.len * i, d = t.housed.botCut * i, c = t.housed.topCut * i, p = t.isTopDown ? `56,108 ${e + r},108 ${e + r - c},${a + s} ${e + d},${a + s}` : `56,${a + t.housed.botH * i} ${e + t.housed.pts[0] * i},108 ${e + t.housed.pts[t.housed.pts.length - 1] * i},108 ${e + r},${a + t.housed.topH * i} ${e + r - c},${a + s} ${e + d},${a + s}`, m = stairParams.angleStringerView ? `transform="translate(111,${n - 115}) rotate(${.6 * -t.angleDeg}) scale(0.86) translate(-56,-108)"` : "";
  let h = "";
  t.housed.pts.forEach(((s, n) => {
    const r = e + s * i, d = n === t.housed.pts.length - 1, c = d && t.isTopDown ? (t.run - t.riserT) * t.cosA * i : o, p = d && t.isTopDown ? (t.run - t.riserT) * t.sinA * i : l, m = d ? r + c : e + t.housed.pts[n + 1] * i;
    h += `<polyline points="${r},108 ${r + c},${a + p} ${m},${d ? a + p : a}" fill="none" stroke="${stairParams.colorMode ? "#fff" : "#0F172A"}" stroke-width="1.4"/>`, 
    h += `<line x1="${r}" y1="100" x2="${r}" y2="108" stroke="#EA580C" stroke-width="1.2"/>`, 
    (t.housed.pts.length <= 18 || n % 2 == 0 || d) && (h += `<text x="${r}" y="97" font-size="9.5" font-weight="700" fill="#0F172A" class="mono" transform="rotate(-58 ${r} 97)">${fmtShort(s)}</text>`);
  }));
  const u = `<g ${m}><line x1="56" y1="24" x2="${e + r}" y2="24" stroke="#0F4C81" stroke-width="1.1"/><text x="${e + r / 2}" y="19" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono">Overall Stock Length: ${fmtLen(t.housed.len, !0)}</text><polygon points="${p}" fill="${stairParams.colorMode ? t.isConc ? "#CBD5E1" : "#E8D3B3" : "#fff"}" stroke="#0F4C81" stroke-width="1.6"/><line x1="56" y1="${a + t.notchAlt * i}" x2="${e + r}" y2="${a + t.notchAlt * i}" stroke="#EA580C" stroke-width="1" stroke-dasharray="4 3"/>${h}<text x="${e + Math.max(18, d / 2)}" y="${a + s + 18}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569" class="mono">${fmtShort(t.housed.botCut)}</text><text x="${e + r / 2}" y="${a + s + 22}" text-anchor="middle" font-size="11" font-weight="800" fill="#0F4C81" class="mono">← Base ${fmtLen(t.housed.base)} →</text><text x="${e + r - Math.max(18, c / 2)}" y="${a + s + 18}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569" class="mono">${fmtShort(t.housed.topCut)}</text><text x="46" y="${a + s / 2}" text-anchor="end" font-size="9.5" font-weight="700" fill="#0F172A" class="mono">${fmtShort(t.boardW)}</text></g>`;
  let g = "";
  if (t.notched) {
    const n = t.notched, d = n.len * i, c = e + (r - d) / 2, p = stairParams.angleStringerView ? Math.max(415, s + 168 + d * t.sinA * .5) : Math.max(235, s + 162), m = stairParams.angleStringerView ? `transform="translate(${c + 55},${p - 110}) rotate(${.6 * -t.angleDeg}) scale(0.86) translate(${-c},-108)"` : "", h = [ `${c},${a + n.da * i}` ];
    let u = "";
    n.pts.forEach(((t, e) => {
      const s = c + t * i, r = e === n.pts.length - 1;
      h.push(`${s},108`), r || h.push(`${s + o},${a + l}`), u += `<line x1="${s}" y1="100" x2="${s}" y2="108" stroke="#EA580C" stroke-width="1.2"/>`, 
      (n.pts.length <= 18 || e % 2 == 0 || r) && (u += `<text x="${s}" y="97" font-size="9.5" font-weight="700" fill="#0F172A" class="mono" transform="rotate(-58 ${s} 97)">${fmtShort(t)}</text>`);
    })), h.push(`${c + d},${a + n.sa * i}`, `${c + d - n.la * i},${a + s}`, `${c + n.ka * i},${a + s}`), 
    g = `<div class="svg-frame" style="margin-top:10px"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--orange)">2. NOTCHED STRINGER · LEN ${fmtLen(n.len, !0)}</span><button class="pill-btn" onclick="copyText('${n.pts.map(fmtShort).join(", ")}')">Copy ${n.pts.length} Pts</button></div><svg viewBox="0 0 920 ${p}" style="width:100%;height:auto;display:block"><g ${m}><line x1="${c}" y1="24" x2="${c + d}" y2="24" stroke="#EA580C" stroke-width="1.1"/><text x="${c + d / 2}" y="19" text-anchor="middle" font-size="10.5" font-weight="800" fill="#EA580C" class="mono">Notched Length: ${fmtLen(n.len, !0)}</text><polygon points="${h.join(" ")}" fill="${stairParams.colorMode ? t.isConc ? "#CBD5E1" : "#E8D3B3" : "#fff"}" stroke="#0F4C81" stroke-width="1.6" stroke-linejoin="round"/>${u}<text x="${c - 8}" y="${a + n.da * i / 2 + 3}" text-anchor="end" font-size="9.5" font-weight="700" fill="#0F4C81" class="mono">${fmtShort(n.da)}</text><text x="${c - 8}" y="${a + s - n.va * i / 2 + 3}" text-anchor="end" font-size="9.5" fill="#64748B" class="mono">${fmtShort(n.va)}</text><text x="${c + d + 8}" y="${a + s - n.wa * i / 2 + 3}" font-size="9.5" fill="#64748B" class="mono">${fmtShort(n.wa)}</text><text x="${c + d / 2}" y="${a + s + 22}" text-anchor="middle" font-size="11" font-weight="800" fill="#0F4C81" class="mono">← Base ${fmtLen(n.base)} →</text></g></svg><div style="padding:6px 12px;background:#FFF7ED;font-size:11px"><strong>Notched Points:</strong> <span class="mono">${n.pts.map(fmtShort).join(", ")}</span></div></div>`;
  }
  return {
    vbW: 920,
    vbH: n,
    innerSvg: u,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">1. ${t.isTopDown ? "HOUSED STRINGER" : "TOP-LEVEL STRINGER"} · LEN ${fmtLen(t.housed.len, !0)}</span><button class="pill-btn" onclick="copyText('${t.housed.pts.map(fmtShort).join(", ")}')">Copy ${t.housed.pts.length} Pts</button></div><svg id="active-cad-svg" viewBox="0 0 920 ${n}" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${u}</svg><div style="padding:6px 12px;background:#F8FAFC;font-size:11px"><strong>Housed Points:</strong> <span class="mono">${t.housed.pts.map(fmtShort).join(", ")}</span></div></div>${g}<div style="display:flex;flex-direction:column;gap:10px;margin-top:10px"><div class="card"><div class="p-cell-title" style="margin-bottom:6px">Vertical Running Heights (Blue = Mid Landing)</div><div>${t.vertHeights.map((t => `<span class="chip mono ${t.isMid ? "mid" : ""}" title="${fmtLen(t.toTop)} to Upper Floor">#${t.step}: ${fmtShort(t.h)}</span>`)).join("")}</div></div>${(() => {
      const e = Math.min(210 / Math.max(120, t.run), 130 / Math.max(80, t.rise)), a = t.run * e, i = 282, s = 186, n = i - a, o = s - t.rise * e, l = (n + i) / 2, r = (o + s) / 2, d = (90 - t.angleDeg).toFixed(1), c = Math.min(34, .28 * a), p = n + c * Math.cos(t.angleRad), m = s - c * Math.sin(t.angleRad);
      return `<div class="card" style="display:grid;grid-template-columns:minmax(220px,1fr) minmax(280px,420px);align-items:center;gap:14px;border:1.5px dashed var(--blue);background:#F8FBFF"><div><span class="badge badge-orange" style="font-size:11px;padding:3px 9px">1:1 STEP NOTCHING JIG</span><div style="font-size:15px;font-weight:800;color:#0F172A;margin-top:6px">Full-Scale Stringer Notching Template</div><div style="font-size:11.5px;color:#64748B;margin-top:2px">True-proportion framing square / step notch layout for marking timber stringer edge</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px"><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B;text-transform:uppercase">Unit Run (Seat)</div><div class="mono" style="font-size:13.5px;font-weight:800;color:#0F4C81">${fmtLen(t.run)}</div></div><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B;text-transform:uppercase">Unit Rise (Plumb)</div><div class="mono" style="font-size:13.5px;font-weight:800;color:#0F4C81">${fmtLen(t.rise)}</div></div><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B;text-transform:uppercase">Step Hypotenuse</div><div class="mono" style="font-size:13.5px;font-weight:800;color:#EA580C">${fmtLen(t.stepHyp)}</div></div><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B;text-transform:uppercase">Seat / Plumb Angle</div><div class="mono" style="font-size:13.5px;font-weight:800;color:#047857">${t.angleDeg.toFixed(1)}° / ${d}°</div></div></div></div><div style="background:#fff;border:1px solid #CBD5E1;border-radius:9px;padding:6px"><svg viewBox="0 0 420 240" style="width:100%;height:auto;display:block"><defs><pattern id="jigGrid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M 16 0 L 0 0 0 16" fill="none" stroke="#F1F5F9" stroke-width="0.9"/></pattern></defs><rect width="420" height="240" fill="url(#jigGrid)"/>\x3c!-- Stringer edge reference line along hypotenuse --\x3e<line x1="${n - 18 * Math.cos(t.angleRad)}" y1="${s + 18 * Math.sin(t.angleRad)}" x2="${i + 18 * Math.cos(t.angleRad)}" y2="${o - 18 * Math.sin(t.angleRad)}" stroke="#EA580C" stroke-width="1.2" stroke-dasharray="5 3" opacity="0.7"/>\x3c!-- Main Notching Triangle --\x3e<polygon points="${n},186 282,186 282,${o}" fill="#EFF6FF" fill-opacity="0.75" stroke="#0F4C81" stroke-width="2.4" stroke-linejoin="round"/>\x3c!-- 90 deg right angle corner marker --\x3e<polyline points="268,186 268,172 282,172" fill="none" stroke="#475569" stroke-width="1.4"/>\x3c!-- Pitch Angle Arc & Label --\x3e<path d="M ${n + c},186 A ${c},${c} 0 0 0 ${p.toFixed(1)},${m.toFixed(1)}" fill="none" stroke="#059669" stroke-width="1.5"/><rect x="${n + c + 6}" y="164" width="46" height="17" rx="4" fill="#ECFDF5" stroke="#10B981" stroke-width="1"/><text x="${n + c + 29}" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" class="mono">${t.angleDeg.toFixed(1)}°</text>\x3c!-- Plumb Angle Pill cleanly above top-right vertex (zero hypotenuse overlap at any pitch) --\x3e<rect x="260" y="${o - 24}" width="46" height="17" rx="4" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1"/><text x="283" y="${o - 12}" text-anchor="middle" font-size="11" font-weight="800" fill="#334155" class="mono">${d}°</text>\x3c!-- Hypotenuse Dimension Label --\x3e<g transform="translate(${(l - 10).toFixed(1)},${(r - 14).toFixed(1)}) rotate(${(-t.angleDeg).toFixed(2)})"><rect x="-56" y="-12" width="112" height="18" rx="4" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1"/><text x="0" y="1" text-anchor="middle" font-size="11.5" font-weight="800" fill="#EA580C" class="mono">Hyp ${fmtLen(t.stepHyp)}</text></g>\x3c!-- Bottom Run CAD Dimension Line --\x3e<line x1="${n}" y1="189" x2="${n}" y2="214" stroke="#0F4C81" stroke-width="1" stroke-dasharray="2 2"/><line x1="282" y1="189" x2="282" y2="214" stroke="#0F4C81" stroke-width="1" stroke-dasharray="2 2"/><line x1="${n}" y1="206" x2="282" y2="206" stroke="#0F4C81" stroke-width="1.5"/><polygon points="${n},206 ${n + 7},202.5 ${n + 7},209.5" fill="#0F4C81"/><polygon points="282,206 275,202.5 275,209.5" fill="#0F4C81"/><text x="${(n + i) / 2}" y="224" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F4C81" class="mono">Run ${fmtLen(t.run)}</text>\x3c!-- Right Rise CAD Dimension Line (upright horizontal text!) --\x3e<line x1="285" y1="${o}" x2="310" y2="${o}" stroke="#0F4C81" stroke-width="1" stroke-dasharray="2 2"/><line x1="285" y1="186" x2="310" y2="186" stroke="#0F4C81" stroke-width="1" stroke-dasharray="2 2"/><line x1="302" y1="${o}" x2="302" y2="186" stroke="#0F4C81" stroke-width="1.5"/><polygon points="302,${o} 298.5,${o + 7} 305.5,${o + 7}" fill="#0F4C81"/><polygon points="302,186 298.5,179 305.5,179" fill="#0F4C81"/><rect x="309" y="${(o + s) / 2 - 15}" width="102" height="30" rx="4" fill="#FFFFFF" fill-opacity="0.95" stroke="#E2E8F0" stroke-width="1"/><text x="315" y="${(o + s) / 2 - 2}" font-size="10.5" font-weight="700" fill="#64748B" class="mono">Rise</text><text x="315" y="${(o + s) / 2 + 11}" font-size="12" font-weight="800" fill="#0F4C81" class="mono">${fmtLen(t.rise)}</text></svg></div></div>`;
    })()}</div>`
  };
}

function renderDetailLoupeSvg(t) {
  if (t.isConc || t.treadT <= 0) return {
    vbW: 480,
    vbH: 480,
    innerSvg: "",
    html: '<div class="card" style="text-align:center;padding:36px"><strong>Switch to Wood Stringer with Tread Thick &gt; 0 to inspect Tread &amp; Riser Detail.</strong></div>'
  };
  const e = 1.12 * 216 / (2.1 * t.run + t.nosing), a = t.run * e, i = t.rise * e, s = t.nosing * e, n = t.treadT * e, o = t.riserT * e, l = a + s, r = 240 - 1.24 * a, d = 240 + .96 * i;
  let c = "";
  for (let t = 0; t < 3; t++) {
    const e = r + t * a, p = d - t * i;
    o > 0 && (c += `<rect x="${e}" y="${p - i + n}" width="${o}" height="${i}" fill="${stairParams.colorMode ? "#D4B483" : "#fff"}" stroke="#0F172A" stroke-width="1.4"/>`), 
    c += `<rect x="${e - s}" y="${p - i}" width="${l}" height="${n}" fill="${stairParams.colorMode ? "#C29B61" : "#fff"}" stroke="#0F172A" stroke-width="1.4"/>`;
  }
  const p = r + a, m = d - i, h = m - i, u = m - i + n, g = m + n, f = p + a + o + 10, x = g + 16, b = `<defs><clipPath id="loupeClip"><circle cx="240" cy="240" r="216"/></clipPath></defs><circle cx="240" cy="240" r="216" fill="#F8FAFC" stroke="#0F4C81" stroke-width="2.4"/><g clip-path="url(#loupeClip)">${c}\n\x3c!-- 1. UNIT RUN (TOP: exact riser-face to riser-face with witness lines & arrows) --\x3e<line x1="${p}" y1="${h - 36}" x2="${p}" y2="${h}" stroke="#0F4C81" stroke-width="0.9" stroke-dasharray="2 2"/><line x1="${p + a}" y1="${h - 36}" x2="${p + a}" y2="${h}" stroke="#0F4C81" stroke-width="0.9" stroke-dasharray="2 2"/><line x1="${p}" y1="${h - 30}" x2="${p + a}" y2="${h - 30}" stroke="#0F4C81" stroke-width="1.3"/><polygon points="${p},${h - 30} ${p + 6},${h - 33} ${p + 6},${h - 27}" fill="#0F4C81"/><polygon points="${p + a},${h - 30} ${p + a - 6},${h - 33} ${p + a - 6},${h - 27}" fill="#0F4C81"/><rect x="${p + a / 2 - 48}" y="${h - 47}" width="96" height="14" rx="3" fill="#F8FAFC" fill-opacity="0.96"/><text x="${p + a / 2}" y="${h - 36}" text-anchor="middle" font-size="10" font-weight="800" fill="#0F4C81" class="mono">Run ${fmtLen(t.run)}</text>\n\x3c!-- 2. NOSING OVERHANG (TOP-LEFT: exact tread nose to riser face with inward CAD arrows) --\x3e${t.nosing > 0 ? `<line x1="${p - s}" y1="${h - 16}" x2="${p - s}" y2="${h}" stroke="#EA580C" stroke-width="1.1"/><line x1="${p}" y1="${h - 16}" x2="${p}" y2="${h}" stroke="#EA580C" stroke-width="1.1"/><line x1="${p - s - 12}" y1="${h - 10}" x2="${p + 10}" y2="${h - 10}" stroke="#EA580C" stroke-width="1.3"/><polygon points="${p - s},${h - 10} ${p - s - 6},${h - 13} ${p - s - 6},${h - 7}" fill="#EA580C"/><polygon points="${p},${h - 10} ${p + 6},${h - 13} ${p + 6},${h - 7}" fill="#EA580C"/><rect x="${p - s - 104}" y="${h - 18}" width="90" height="14" rx="3" fill="#F8FAFC" fill-opacity="0.96"/><text x="${p - s - 15}" y="${h - 7}" text-anchor="end" font-size="9.5" font-weight="800" fill="#EA580C" class="mono">Nosing ${fmtLen(t.nosing)}</text>` : ""}\n\x3c!-- 3. FULL TREAD DEPTH (centered inside middle tread board) --\x3e<text x="${p + a / 2 - s / 2}" y="${h + n / 2 + 3.5}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A" class="mono">Tread ${fmtLen(t.treadDepth)}</text>\n\x3c!-- 4. UNIT RISE (LEFT: exact lower-tread-top to middle-tread-top with witness lines & arrows) --\x3e<line x1="${p - s - 20}" y1="${m}" x2="${p - s}" y2="${m}" stroke="#0F4C81" stroke-width="0.9" stroke-dasharray="2 2"/><line x1="${p - s - 20}" y1="${h}" x2="${p - s}" y2="${h}" stroke="#0F4C81" stroke-width="0.9" stroke-dasharray="2 2"/><line x1="${p - s - 15}" y1="${m}" x2="${p - s - 15}" y2="${h}" stroke="#0F4C81" stroke-width="1.3"/><polygon points="${p - s - 15},${h} ${p - s - 18},${h + 6} ${p - s - 12},${h + 6}" fill="#0F4C81"/><polygon points="${p - s - 15},${m} ${p - s - 18},${m - 6} ${p - s - 12},${m - 6}" fill="#0F4C81"/><rect x="${p - s - 108}" y="${m - i / 2 - 6}" width="86" height="15" rx="3" fill="#F8FAFC" fill-opacity="0.96"/><text x="${p - s - 23}" y="${m - i / 2 + 5}" text-anchor="end" font-size="9.5" font-weight="800" fill="#0F4C81" class="mono">Rise ${fmtLen(t.rise)}</text>\n\x3c!-- 5. TREAD THICKNESS (RIGHT OF TREAD: 2-line stacked label safely inside circular border) --\x3e<line x1="${p + a}" y1="${h}" x2="${f + 5}" y2="${h}" stroke="#0D9488" stroke-width="1.1" stroke-dasharray="2 2"/><line x1="${p + a}" y1="${u}" x2="${f + 5}" y2="${u}" stroke="#0D9488" stroke-width="1.1" stroke-dasharray="2 2"/><line x1="${f}" y1="${h - 12}" x2="${f}" y2="${u + 12}" stroke="#0D9488" stroke-width="1.3"/><polygon points="${f},${h} ${f - 3},${h - 6} ${f + 3},${h - 6}" fill="#0D9488"/><polygon points="${f},${u} ${f - 3},${u + 6} ${f + 3},${u + 6}" fill="#0D9488"/><rect x="${f + 5}" y="${h + n / 2 - 12}" width="64" height="24" rx="3" fill="#F8FAFC" fill-opacity="0.96"/><text x="${f + 7}" y="${h + n / 2 - 1}" text-anchor="start" font-size="8.5" font-weight="800" fill="#0D9488" class="mono">Tread Thick</text><text x="${f + 7}" y="${h + n / 2 + 10}" text-anchor="start" font-size="9.5" font-weight="800" fill="#0D9488" class="mono">${fmtLen(t.treadT)}</text>\n\x3c!-- 6. RISER THICKNESS (BELOW RISER: exact front & back riser-face witness lines + opposing horizontal arrows) --\x3e${t.riserT > 0 ? `<line x1="${p}" y1="${g}" x2="${p}" y2="${x + 6}" stroke="#7C3AED" stroke-width="1.1"/><line x1="${p + o}" y1="${g}" x2="${p + o}" y2="${x + 6}" stroke="#7C3AED" stroke-width="1.1"/><line x1="${p - 12}" y1="${x}" x2="${p + o + 14}" y2="${x}" stroke="#7C3AED" stroke-width="1.3"/><polygon points="${p},${x} ${p - 6},${x - 3} ${p - 6},${x + 3}" fill="#7C3AED"/><polygon points="${p + o},${x} ${p + o + 6},${x - 3} ${p + o + 6},${x + 3}" fill="#7C3AED"/><rect x="${p + o + 14}" y="${x - 8}" width="108" height="15" rx="3" fill="#F8FAFC" fill-opacity="0.96"/><text x="${p + o + 16}" y="${x + 3.5}" text-anchor="start" font-size="9" font-weight="800" fill="#7C3AED" class="mono">Riser Thick ${fmtLen(t.riserT)}</text>` : ""}\n<text x="240" y="412" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">Tread &amp; Riser Detail (Riser in First)</text><text x="240" y="430" text-anchor="middle" font-size="10" font-weight="700" fill="#0F4C81" class="mono">Angle ${t.angleDeg.toFixed(1)}° · 2R+G = ${fmtLen(t.blondel)}</text></g>`;
  return {
    vbW: 480,
    vbH: 480,
    innerSvg: b,
    html: `<div class="svg-frame" style="text-align:center;padding:10px"><svg id="active-cad-svg" viewBox="0 0 480 480" style="max-width:480px;width:100%;height:auto;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${b}</svg></div>`
  };
}

function renderBalustersSvg(t) {
  if (!t.bal.enabled || !t.bal.valid) return {
    vbW: 860,
    vbH: 415,
    innerSvg: "",
    html: '<div class="card" style="text-align:center;padding:36px"><strong>Enable "Balusters" in Wood mode with Tread, Riser &amp; Nosing &gt; 0.</strong></div>'
  };
  const e = t.bal, a = Math.min(756 / (2 * t.run + t.nosing + t.riserT), 268 / (2.1 * t.rise + t.treadT)), i = t.run * a, s = t.rise * a, n = t.nosing * a, o = t.treadT * a, l = t.riserT * a, r = e.balW * a, d = e.gap * a, c = e.centres * a, p = 52 + n, m = 330 - .55 * s, h = m - s;
  let u = "";
  for (let t = 0; t < e.balPer; t++) {
    const a = p + t * c, s = 16 + 14 * (e.balPer - t), n = a + r + d / 2;
    u += `<rect x="${a}" y="62" width="${r}" height="${m - 62}" fill="${stairParams.colorMode ? "url(#balGrad)" : "#fff"}" stroke="#0F172A" stroke-width="1.3"/>`, 
    u += `<rect x="${n - 25}" y="${m - 21}" width="50" height="14" rx="3" fill="#fff" fill-opacity="0.96"/>`, 
    u += `<text x="${n}" y="${m - 11}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${e.exceeds ? "#DC2626" : "#047857"}" class="mono">${fmtShort(e.gap)}</text>`, 
    u += `<line x1="${a + r / 2}" y1="${m}" x2="${a + r / 2}" y2="${m + o + s}" stroke="#0F4C81" stroke-dasharray="3 2"/>`, 
    u += `<line x1="${a + r / 2}" y1="${m + o + s}" x2="${p + i}" y2="${m + o + s}" stroke="#0F4C81"/>`, 
    u += `<text x="${a + r / 2 + 4}" y="${m + o + s - 3}" font-size="9.5" font-weight="700" fill="#0F4C81" class="mono">${fmtLen(e.posFromBack[t])} to riser →</text>`, 
    u += `<rect x="${a + i}" y="62" width="${r}" height="${Math.max(20, h - 62)}" fill="${stairParams.colorMode ? "url(#balGrad)" : "#fff"}" stroke="#0F172A" stroke-width="1.3"/>`;
  }
  const g = `<defs><linearGradient id="balGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#64748B"/><stop offset="50%" stop-color="#F8FAFC"/><stop offset="100%" stop-color="#64748B"/></linearGradient></defs><rect x="${p}" y="${m + o}" width="${l}" height="${.55 * s}" fill="${stairParams.colorMode ? "#D4B483" : "#fff"}" stroke="#0F172A"/><rect x="${p - n}" y="${m}" width="${i + n}" height="${o}" fill="${stairParams.colorMode ? "#C29B61" : "#fff"}" stroke="#0F172A"/><rect x="${p + i}" y="${h + o}" width="${l}" height="${s}" fill="${stairParams.colorMode ? "#D4B483" : "#fff"}" stroke="#0F172A"/><rect x="${p + i - n}" y="${h}" width="${i + n}" height="${o}" fill="${stairParams.colorMode ? "#C29B61" : "#fff"}" stroke="#0F172A"/><rect x="${p + 2 * i}" y="${h - .45 * s}" width="${l}" height="${.45 * s + o}" fill="${stairParams.colorMode ? "#D4B483" : "#fff"}" stroke="#0F172A"/>${u}<line x1="${p + r / 2}" y1="46" x2="${p + r / 2 + c}" y2="46" stroke="#0F4C81" stroke-width="1.3"/><text x="${p + r / 2 + c / 2}" y="40" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono">← Centres ${fmtLen(e.centres)} →</text><g transform="translate(644,255)" class="mono"><rect width="202" height="142" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/><text x="11" y="21" font-size="10.5" font-weight="800" fill="#0F4C81">BALUSTER SPECS</text><text x="11" y="40" font-size="10" fill="#334155">Unit Run: ${fmtLen(t.run)}</text><text x="11" y="57" font-size="10" fill="#334155">Nosing: ${fmtLen(t.nosing)}</text><text x="11" y="74" font-size="10" fill="#334155">Baluster W: ${fmtLen(e.balW)}</text><text x="11" y="91" font-size="10" font-weight="700" fill="#0F172A">Centres: ${fmtLen(e.centres)}</text><text x="11" y="108" font-size="10" font-weight="800" fill="${e.exceeds ? "#DC2626" : "#047857"}">Clear Gap: ${fmtLen(e.gap)}</text><text x="11" y="125" font-size="9.5" font-weight="700" fill="#EA580C">Height Inc: +${fmtLen(e.heightInc)}/spindle</text></g><text x="${p}" y="398" font-size="10" font-weight="600" fill="#475569">Front edge of Baluster #1 aligns flush with Riser below · Height increment +${fmtLen(e.heightInc)}</text>${e.exceeds ? `<text x="${p}" y="413" font-size="11" font-weight="800" fill="#DC2626">⚠ GAP (${fmtLen(e.gap)}) EXCEEDS 4" (100 mm) LIMIT — INCREASE BALUSTERS PER TREAD</text>` : ""}\n  `;
  return {
    vbW: 860,
    vbH: 420,
    innerSvg: g,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">BALUSTERS ON TREADS · ${e.balPer}/TREAD · CENTRES ${fmtLen(e.centres)}</span><span class="mono" style="font-weight:800;color:${e.exceeds ? "#DC2626" : "#047857"}">Clear Gap: ${fmtLen(e.gap)} ${e.exceeds ? '(EXCEEDS 4")' : "(PASS)"}</span></div><svg id="active-cad-svg" viewBox="0 0 860 420" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${g}</svg></div>`
  };
}

function buildStraightStairShell() {
  const t = calcStraightStair(stairParams), e = Array.from({
    length: 22
  }, ((t, e) => 115 + 5 * e)), a = "ideal-run" === stairParams.runMode ? stairParams.restrictExtremes ? 200 : 100 : "total-run" === stairParams.runMode ? stairParams.restrictExtremes ? Math.ceil(240 * t.runs) : 600 : stairParams.restrictExtremes ? 30 : 10, i = "ideal-run" === stairParams.runMode ? stairParams.restrictExtremes ? 400 : 600 : "total-run" === stairParams.runMode ? stairParams.restrictExtremes ? Math.floor(355 * t.runs) : 1e4 : stairParams.restrictExtremes ? 42 : 50, s = "stair-angle" === stairParams.runMode ? .1 : "total-run" === stairParams.runMode ? 10 : 1, n = "ideal-run" === stairParams.runMode ? Math.round(stairParams.idealRunMm) : "total-run" === stairParams.runMode ? Math.round(stairParams.targetTotalRunMm) : stairParams.targetAngleDeg;
  return `<section class="param-deck" id="param-deck"><div class="deck-topbar"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><div class="seg-group"><button class="seg-item ${"below-landing" === stairParams.mountType ? "active" : ""}" onclick="rebuildStair('mountType','below-landing')">Top Tread Down</button><button class="seg-item ${"flush-top" === stairParams.mountType ? "active" : ""}" onclick="rebuildStair('mountType','flush-top')">Top Tread Level</button></div><div class="seg-group"><button class="seg-item orange ${"wood-stringer" === stairParams.structureType ? "active" : ""}" onclick="setStructure('wood-stringer')">Wood Stringer</button><button class="seg-item orange ${"concrete" === stairParams.structureType ? "active" : ""}" onclick="setStructure('concrete')">Concrete Stairs</button></div><div class="seg-group"><button class="seg-item ${"us-irc" === stairParams.codePreset ? "active" : ""}" onclick="rebuildStair('codePreset','us-irc')">US IRC</button><button class="seg-item ${"us-ibc" === stairParams.codePreset ? "active" : ""}" onclick="rebuildStair('codePreset','us-ibc')">US IBC</button><button class="seg-item ${"uk-part-k" === stairParams.codePreset ? "active" : ""}" onclick="rebuildStair('codePreset','uk-part-k')">UK Part K</button></div></div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px"><label class="chk"><input type="checkbox" ${stairParams.colorMode ? "checked" : ""} onchange="rebuildStair('colorMode', this.checked)"/> Colour</label><label class="chk"><input type="checkbox" ${stairParams.restrictExtremes ? "checked" : ""} onchange="rebuildStair('restrictExtremes', this.checked)"/> Restrict</label><label class="chk"><input type="checkbox" ${stairParams.angleStringerView ? "checked" : ""} onchange="rebuildStair('angleStringerView', this.checked)"/> Pitch Str</label><input class="ctrl-txt" type="text" placeholder="Label diagram..." value="${stairParams.diagramLabel.replace(/"/g, "&quot;")}" oninput="slideParam('diagramLabel', this.value)"/></div></div>\n<div class="param-matrix">\x3c!-- BOX 1: VERTICAL RISE --\x3e<div class="p-cell" id="cell-rise"><div class="p-cell-title"><span>1. Vertical Rise &amp; Possible Rises<span id="badge-totalRise"></span></span><span class="mono" id="lbl-rise-summary" style="color:var(--blue)">${t.rises} Rises @ ${fmtLen(t.rise)}</span></div><div class="s-row"><div class="s-head"><span>Total Rise (Floor to Floor)</span><span class="s-val mono" id="val-totalRiseMm">${fmtLen(t.totalRise, !0)}</span></div><input type="range" class="cad-slider" min="500" max="6000" step="10" value="${stairParams.totalRiseMm}" oninput="slideTotalRise(+this.value)"/></div><div style="display:grid;grid-template-columns:1fr 1.25fr auto;gap:7px;align-items:center"><select class="ctrl-select mono" id="sel-ideal-rise" title="Ideal Rise" onchange="stairParams.selectedRiserCount=null;rebuildStair('idealRiseMm', +this.value)">${e.map((t => `<option value="${t}" ${t === stairParams.idealRiseMm ? "selected" : ""}>Ideal ${fmtLen(t)}</option>`)).join("")}</select><select class="ctrl-select mono" id="sel-possible-rises" title="Possible Rises" onchange="pickPossibleRise(+this.value)">${t.possibleRises.map((e => `<option value="${e.count}" ${e.count === t.rises ? "selected" : ""}>${e.count} of ${fmtLen(e.rise)}</option>`)).join("")}</select><div style="display:flex;gap:4px"><button class="ctrl-btn" title="-1 Rise" onclick="adjRise(-1)">− Rise</button><button class="ctrl-btn" title="+1 Rise" onclick="adjRise(1)">+ Rise</button></div></div></div>\n\x3c!-- BOX 2: RUN & PITCH --\x3e<div class="p-cell" id="cell-run"><div class="p-cell-title"><span>2. Run &amp; Pitch Mode<span id="badge-run"></span></span><span class="mono" id="lbl-run-summary" style="color:var(--blue)">${t.runs} Runs · ${t.angleDeg.toFixed(1)}°</span></div><div class="seg-group" style="width:100%"><button style="flex:1" class="seg-item ${"ideal-run" === stairParams.runMode ? "active" : ""}" onclick="switchRunMode('ideal-run')">Use Ideal Run</button><button style="flex:1" class="seg-item ${"total-run" === stairParams.runMode ? "active" : ""}" onclick="switchRunMode('total-run')">Use Total Run</button><button style="flex:1" class="seg-item ${"stair-angle" === stairParams.runMode ? "active" : ""}" onclick="switchRunMode('stair-angle')">Use Stair Angle</button></div><div class="s-row"><div class="s-head"><span>${"ideal-run" === stairParams.runMode ? "Ideal Run (Unit Going)" : "total-run" === stairParams.runMode ? "Total Run (Floor Footprint)" : "Target Stair Pitch Angle"}<span id="badge-pitch"></span></span><span class="s-val mono" id="val-activeRun">${"ideal-run" === stairParams.runMode ? fmtLen(t.run) : "total-run" === stairParams.runMode ? fmtLen(t.totalRun, !0) : t.angleDeg.toFixed(1) + "°"}</span></div><input type="range" class="cad-slider" min="${a}" max="${i}" step="${s}" value="${n}" oninput="slideActiveRun(+this.value)"/></div></div>\n\x3c!-- BOX 3: STRUCTURE & WIDTH --\x3e<div class="p-cell" id="cell-struct"><div class="p-cell-title"><span>3. ${t.isConc ? "Concrete Waist Slab & Width" : "Stringer Lumber & Stair Width"}</span><span class="mono" id="lbl-struct-summary" style="color:var(--orange)">$${t.isConc ? t.concVolM3.toFixed(2) + " m³" : "Throat " + fmtLen(t.throat)}</span></div>${t.isConc ? `<div class="s-row"><div class="s-head"><span>Concrete Thick (Waist Slab)<span id="badge-stringer"></span></span><span class="s-val mono" id="val-concreteThroatMm">${fmtLen(t.throat)}</span></div><input type="range" class="cad-slider" min="100" max="400" step="5" value="${Math.round(stairParams.concreteThroatMm)}" oninput="slideParam('concreteThroatMm', +this.value)"/></div>` : `<div class="s-row"><div class="s-head"><div style="display:flex;align-items:center;gap:6px"><span>Stringer Width<span id="badge-stringer"></span></span><select class="ctrl-select mono" style="width:132px;height:26px;font-size:11.5px;padding:2px 6px" onchange="pickLumber(this.value)">${LUMBER_PRESETS.map((t => `<option value="${t.id}" ${t.id === stairParams.stringerLumberId ? "selected" : ""}>${t.label}</option>`)).join("")}</select></div><span class="s-val mono" id="val-stringerWidthMm">${fmtLen(t.boardW)}</span></div><input type="range" class="cad-slider" min="140" max="500" step="1" value="${Math.round(t.boardW)}" oninput="stairParams.stringerLumberId='custom';slideParam('stringerWidthMm', +this.value)"/></div>`}<div class="s-row"><div class="s-head"><span>Clear Stair Width<span id="badge-width"></span></span><span class="s-val mono" id="val-stairWidthMm">${fmtLen(t.stairW, !0)}</span></div><input type="range" class="cad-slider" min="600" max="4000" step="10" value="${Math.round(stairParams.stairWidthMm)}" oninput="slideParam('stairWidthMm', +this.value)"/></div></div>\n\x3c!-- BOX 4: HEADROOM, TREADS & BALUSTERS --\x3e<div class="p-cell" id="cell-head"><div class="p-cell-title"><label class="chk"><input type="checkbox" ${stairParams.showHeadroom ? "checked" : ""} onchange="rebuildStair('showHeadroom', this.checked)"/> 4. Headroom, Treads &amp; Balusters</label><span class="badge badge-orange mono" id="lbl-floor-open">${t.headInRange ? "Opening " + fmtLen(t.floorOpen) : "Headroom Off"}</span></div>${stairParams.showHeadroom ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div class="s-row"><div class="s-head"><span>Headroom<span id="badge-headroom"></span></span><span class="s-val mono" id="val-headroomMm">${fmtLen(t.headRoom)}</span></div><input type="range" class="cad-slider" min="${stairParams.restrictExtremes ? 1800 : 1400}" max="3000" step="10" value="${Math.round(stairParams.headroomMm)}" oninput="slideParam('headroomMm', +this.value)"/></div><div class="s-row"><div class="s-head"><span>Floor Thick</span><span class="s-val mono" id="val-floorThicknessMm">${fmtLen(t.floorThick)}</span></div><input type="range" class="cad-slider" min="40" max="600" step="5" value="${Math.round(stairParams.floorThicknessMm)}" oninput="slideParam('floorThicknessMm', +this.value)"/></div></div>` : ""}\n          ${t.isConc ? '<div style="font-size:12px;color:#64748B;padding-top:4px">Concrete mode active: treads, risers &amp; balusters omitted.</div>' : `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;border-top:1px solid #E2E8F0;padding-top:6px"><div class="s-row"><div class="s-head"><span>Tread<span id="badge-tread"></span></span><span class="s-val mono" id="val-treadThicknessMm">${fmtShort(stairParams.treadThicknessMm)}</span></div><input type="range" class="cad-slider" min="0" max="90" step="1" value="${stairParams.treadThicknessMm}" oninput="slideParam('treadThicknessMm', +this.value)"/></div><div class="s-row"><div class="s-head"><span>Riser</span><span class="s-val mono" id="val-riserThicknessMm">${fmtShort(stairParams.riserThicknessMm)}</span></div><input type="range" class="cad-slider" min="0" max="50" step="1" value="${stairParams.riserThicknessMm}" oninput="slideParam('riserThicknessMm', +this.value)"/></div><div class="s-row"><div class="s-head"><span>Nosing</span><span class="s-val mono" id="val-nosingMm">${fmtShort(stairParams.nosingMm)}</span></div><input type="range" class="cad-slider" min="0" max="30" step="1" value="${stairParams.nosingMm}" oninput="slideParam('nosingMm', +this.value)"/></div></div><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid #E2E8F0;padding-top:6px"><label class="chk"><input type="checkbox" ${stairParams.showBalusters ? "checked" : ""} onchange="rebuildStair('showBalusters', this.checked)"/> Balusters<span id="badge-baluster"></span></label>${stairParams.showBalusters ? `<div style="flex:1;display:flex;align-items:center;gap:8px"><input type="range" class="cad-slider" min="6" max="50" step="1" value="${stairParams.balusterWidthMm}" title="Baluster Width" oninput="slideParam('balusterWidthMm', +this.value)"/><span class="mono" id="val-balusterWidthMm" style="font-size:12px;font-weight:800;white-space:nowrap;color:var(--blue)">${fmtLen(stairParams.balusterWidthMm)}</span></div><div class="seg-group">${[ 2, 3, 4 ].map((t => `<button class="seg-item mono ${stairParams.balustersPerTread === t ? "active" : ""}" style="padding:3px 9px" onclick="rebuildStair('balustersPerTread', ${t})">${t}/T</button>`)).join("")}</div>` : '<span style="font-size:11.5px;color:#94A3B8">Disabled</span>'}</div>`}</div></div>\n\x3c!-- IRC VIOLATION PANEL WITH SOURCE PARAMETER TAGS --\x3e<div id="code-status-mount"></div></section>\n<div class="stage-bar"><div class="tab-group"><button class="tab-btn ${"elevation" === stairViewTab ? "active" : ""}" onclick="setStairTab('elevation')">Elevation &amp; Headroom</button><button class="tab-btn ${"stringer" === stairViewTab ? "active" : ""}" onclick="setStairTab('stringer')">Stringer Mark-Out &amp; 1:1 Jig</button><button class="tab-btn ${"detail" === stairViewTab ? "active" : ""}" onclick="setStairTab('detail')">Tread &amp; Riser Detail</button><button class="tab-btn ${"balusters" === stairViewTab ? "active" : ""}" onclick="setStairTab('balusters')">Balusters on Treads</button></div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><button class="pill-btn ${magEnabled ? "active" : ""}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? "Circular Lens ON" : "Circular Lens OFF"}</button>${"elevation" === stairViewTab ? `<button class="pill-btn ${measureMode ? "orange-solid" : ""}" id="btn-measure-toggle" onclick="toggleMeasure()">📏 ${measureMode ? "Measuring: Click 2 Pts" : "Click-to-Measure"}</button>` : ""}</div></div>\n<div id="mag-bar-mount"></div>\n<div class="svg-stage-wrap" id="svg-stage-wrap"><div id="stage-svg-mount"></div><div id="mag-loupe-mount"></div></div>\n<div class="card" style="margin-top:12px"><div class="tab-group"><button class="tab-btn ${"specs" === resultTab ? "active" : ""}" onclick="setResTab('specs')">Key Specs &amp; Areas</button><button class="tab-btn ${"running" === resultTab ? "active" : ""}" onclick="setResTab('running')">Running Stringer &amp; Heights</button><button class="tab-btn ${"bom" === resultTab ? "active" : ""}" onclick="setResTab('bom')">BOM &amp; Cut List</button></div><div id="results-mount"></div></div>`;
}

let lastStageRender = {
  vbW: 920,
  vbH: 515,
  innerSvg: ""
};

function updateMagnifierOnly() {
  const t = document.getElementById("mag-bar-mount"), e = document.getElementById("mag-loupe-mount"), a = document.getElementById("btn-mag-toggle");
  if (a && (a.className = "pill-btn " + (magEnabled ? "active" : ""), a.textContent = "🔍 " + (magEnabled ? "Circular Lens ON" : "Circular Lens OFF")), 
  !magEnabled || !lastStageRender.innerSvg || "wall-panel-planner" === activeTool && ("3d" === wpViewTab || "buildpack" === wpViewTab)) return t && (t.innerHTML = ""), 
  void (e && (e.innerHTML = ""));
  if (t && (t.innerHTML = `<div class="mag-bar"><strong style="color:#0F4C81">🔍 340px Circular Vector Magnifier:</strong><div class="seg-group">${[ 2, 3, 5 ].map((t => `<button class="seg-item mono ${magZoom === t ? "active" : ""}" style="padding:2px 8px;font-size:11px" onclick="setMagZoom(${t})">${t}×</button>`)).join("")}</div><button class="pill-btn ${magPinned ? "orange-solid" : "active"}" style="padding:3px 9px;font-size:11px" onclick="toggleMagPin()">${magPinned ? "📌 Pinned (Click to Follow Mouse)" : "🎯 Following Mouse (Click SVG to Pin)"}</button>${"stair-stringer-irc" === activeTool && "elevation" === stairViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.52,0.56,\'Throat\')">Throat</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.24,0.22,\'Headroom\')">Headroom</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.24,0.78,\'Bottom Step\')">Bottom</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.76,0.24,\'Top Step\')">Top</button>' : "steel-spine-stairs" === activeTool && "elevation" === steelViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.48,0.52,\'Spine & Bracket\')">Spine &amp; Bracket</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.80,0.20,\'Top Anchor\')">Top Anchor</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.22,0.82,\'Floor Base\')">Floor Base</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.55,0.40,\'Tread Overlap\')">Overlap</button>' : "spiral-stairs-calculator" === activeTool && "plan" === spiralViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.48,\'Center Pole\')">Center Pole</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.72,0.42,\'Tread #1\')">Tread #1</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.64,0.30,\'Walkline\')">Walkline</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.88,\'Outside Dia\')">Outside Dia</button>' : "spiral-stairs-calculator" === activeTool && "tread" === spiralViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.16,0.50,\'Inner End\')">Inner End</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.50,\'Centerline\')">Centerline</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.86,0.50,\'Outer Curve\')">Outer Curve</button>' : "spiral-stairs-calculator" === activeTool && "elevation" === spiralViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.52,0.16,\'Upper Floor\')">Upper Floor</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.45,0.52,\'Center Pole\')">Center Pole</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.90,0.50,\'Total Rise\')">Total Rise</button>' : "baluster-spacing-calculator" === activeTool && "main" === balusterViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.10,0.55,\'Left Post\')">Left Post</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.55,\'Center Gaps\')">Center Gaps</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.90,0.55,\'Right Post\')">Right Post</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.85,\'Tick Marks\')">Tick Marks</button>' : "baluster-spacing-calculator" === activeTool && "panel" === balusterViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.12,0.52,\'Left End Gap\')">Left End Gap</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.52,\'Center\')">Center</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.88,0.52,\'Right End Gap\')">Right End Gap</button>' : "baluster-spacing-calculator" === activeTool && "stairs" === balusterViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.36,0.14,\'Top Centres\')">Top Centres</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.38,0.72,\'Tread Marks\')">Tread Marks</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.68,0.62,\'Specs\')">Specs</button>' : "wall-panel-planner" === activeTool && "2d" === wpViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.14,0.52,\'Left Edge\')">Left Edge</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.52,\'Center Panels\')">Center Panels</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.50,0.62,\'Chair Rail\')">Chair Rail / Dado</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.24,0.82,\'Base / Knee\')">Base / Knee</button>' : "wall-panel-planner" === activeTool && "nesting" === wpViewTab ? '<span style="opacity:.7">Quick Pin:</span><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.30,0.24,\'Board #1\')">Board #1</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.30,0.55,\'Board #2\')">Board #2</button><button class="pill-btn" style="padding:2px 8px;font-size:11px" onclick="focusMag(0.86,0.45,\'Offcuts\')">Offcuts</button>' : ""}</div>`), 
  !magPinned && !magHovering || window.WPStudio && "wall-panel-planner" === activeTool && window.WPStudio.isDragging() || !e) return void (e && (e.innerHTML = ""));
  const {vbX: i = 0, vbY: s = 0, vbW: n, vbH: o, innerSvg: l} = lastStageRender, r = i + magNormX * n, d = s + magNormY * o, c = Math.min(n, o) / (.72 * magZoom), p = c, m = r - c / 2, h = d - p / 2, u = document.getElementById("svg-stage-wrap"), g = u ? u.clientWidth : 900, f = u ? u.clientHeight : 520, x = clamp(magPosXpx, 174, Math.max(174, g - 174)), b = clamp(magPosYpx, 174, Math.max(174, f - 174));
  e.innerHTML = `<div class="mag-circle-lens ${magPinned ? "pinned" : ""}" style="left:${x.toFixed(0)}px;top:${b.toFixed(0)}px"><svg viewBox="${m.toFixed(1)} ${h.toFixed(1)} ${c.toFixed(1)} ${p.toFixed(1)}" style="width:100%;height:100%;display:block">${l}</svg><div class="mag-crosshair-h"></div><div class="mag-crosshair-v"></div><div class="mag-circle-badge-top mono">🔍 ${magZoom}× ${magPinned ? "PINNED" : "FOLLOW"} · ${magFocusLabel}</div><div class="mag-circle-badge-bot mono">${magPinned ? "Drag sliders live · Click SVG to unpin" : "Click SVG to pin here"}</div></div>`;
}

function updateStairOutputsOnly() {
  const t = calcStraightStair(stairParams), e = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  e("lbl-rise-summary", `${t.rises} Rises @ ${fmtLen(t.rise)}`), e("val-totalRiseMm", fmtLen(t.totalRise, !0)), 
  e("lbl-run-summary", `${t.runs} Runs · ${t.angleDeg.toFixed(1)}°`), e("val-activeRun", "ideal-run" === stairParams.runMode ? fmtLen(t.run) : "total-run" === stairParams.runMode ? fmtLen(t.totalRun, !0) : `${t.angleDeg.toFixed(1)}°`), 
  e("lbl-struct-summary", t.isConc ? `${t.concVolM3.toFixed(2)} m³` : `Throat ${fmtLen(t.throat)}`), 
  e("val-stringerWidthMm", fmtLen(t.boardW)), e("val-concreteThroatMm", fmtLen(t.throat)), 
  e("val-stairWidthMm", fmtLen(t.stairW, !0)), e("lbl-floor-open", t.headInRange ? `Opening ${fmtLen(t.floorOpen)}` : "Headroom Off"), 
  e("val-headroomMm", fmtLen(t.headRoom)), e("val-floorThicknessMm", fmtLen(t.floorThick)), 
  e("val-treadThicknessMm", fmtShort(stairParams.treadThicknessMm)), e("val-riserThicknessMm", fmtShort(stairParams.riserThicknessMm)), 
  e("val-nosingMm", fmtShort(stairParams.nosingMm)), e("val-balusterWidthMm", fmtLen(stairParams.balusterWidthMm)), 
  [ "totalRise", "run", "pitch", "stringer", "width", "headroom", "tread", "baluster" ].forEach((e => {
    const a = document.getElementById("badge-" + e);
    if (!a) return;
    const i = t.paramStatus[e];
    a.innerHTML = "fail" === i ? '<span class="param-err-tag fail">✕ IRC</span>' : "warning" === i ? '<span class="param-err-tag warning">⚠ IRC</span>' : "";
  }));
  const a = document.getElementById("sel-possible-rises");
  a && (a.innerHTML = t.possibleRises.map((e => `<option value="${e.count}" ${e.count === t.rises ? "selected" : ""}>${e.count} of ${fmtLen(e.rise)}</option>`)).join(""));
  const i = document.getElementById("code-status-mount");
  if (i) {
    const e = t.checks.filter((t => "fail" === t.st || "warning" === t.st)).map((t => `<button class="src-tag ${t.st}" onclick="event.stopPropagation();flashParamCell('${t.cellId}')">⚡ ${t.lbl} ← ${t.src}</button>`)).join(" ");
    i.innerHTML = `<div class="code-strip code-${t.codeLevel}"><div class="code-strip-head" onclick="toggleCodeDetails()"><span style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><span>${"pass" === t.codeLevel ? "✓" : "warning" === t.codeLevel ? "⚠" : "✕"} ${t.codeSummary}</span>${e}</span><span style="text-decoration:underline;white-space:nowrap">${showCodeDetails ? "Hide Checks ▴" : "Details ▾"}</span></div>${showCodeDetails ? `<div class="code-details">${t.checks.map((t => `<div class="code-check-item ${"fail" === t.st ? "is-fail" : "warning" === t.st ? "is-warning" : ""}"><div class="code-check-top"><span style="display:inline-flex;align-items:center;gap:5px;font-weight:800;color:#0F172A"><span class="dot ${t.st}"></span>${t.lbl}</span><strong class="mono" style="font-size:12px;color:${"fail" === t.st ? "#B91C1C" : "warning" === t.st ? "#B45309" : "#0F172A"}">${t.act}</strong></div><div class="code-check-bot"><button class="src-tag ${"pass" !== t.st ? t.st : ""}" title="Click to highlight source parameter" onclick="flashParamCell('${t.cellId}')">← ${t.src}</button><span class="mono" style="font-size:10.5px;color:#64748B">${t.req}</span></div></div>`)).join("")}</div>` : ""}</div>`;
  }
  const s = document.getElementById("stage-svg-mount");
  if (s) {
    const e = "elevation" === stairViewTab ? renderElevationSvg(t) : "stringer" === stairViewTab ? renderStringerSvgs(t) : "detail" === stairViewTab ? renderDetailLoupeSvg(t) : renderBalustersSvg(t);
    lastStageRender = e, s.innerHTML = e.html;
  }
  updateMagnifierOnly();
  const n = document.getElementById("results-mount");
  if (n) if ("specs" === resultTab) n.innerHTML = `<div class="kpi-grid"><div class="kpi"><div class="kpi-lbl">Rises × Height</div><div class="kpi-val mono">${t.rises} × ${fmtLen(t.rise)}</div><div class="kpi-sub">Total Rise ${fmtLen(t.totalRise, !0)}</div></div><div class="kpi"><div class="kpi-lbl">Runs × Unit Run</div><div class="kpi-val mono">${t.runs} × ${fmtLen(t.run)}</div><div class="kpi-sub">Tread Depth ${fmtLen(t.treadDepth)}</div></div><div class="kpi"><div class="kpi-lbl">Total Run &amp; Angle</div><div class="kpi-val mono">${fmtLen(t.totalRun, !0)}</div><div class="kpi-sub">Pitch ${t.angleDeg.toFixed(1)}° · 2R+G ${fmtLen(t.blondel)}</div></div><div class="kpi"><div class="kpi-lbl">${t.isConc ? "Concrete Waist" : "Stringer Throat"}</div><div class="kpi-val mono">${fmtLen(t.throat)}</div><div class="kpi-sub">Board/Total W ${fmtLen(t.boardW)}</div></div><div class="kpi"><div class="kpi-lbl">Floor Opening</div><div class="kpi-val mono">${t.headInRange ? fmtLen(t.floorOpen, !0) : "N/A"}</div><div class="kpi-sub">Headroom ${fmtLen(t.headRoom, !0)}</div></div><div class="kpi"><div class="kpi-lbl">Housed / Base Len</div><div class="kpi-val mono">${fmtLen(t.housed.len, !0)}</div><div class="kpi-sub">Base ${fmtLen(t.baseLen, !0)} · Void ${fmtVol(t.voidVolM3)}</div></div></div><div class="banner-info"><div><strong style="color:var(--blue)">${t.isConc ? "Concrete Formwork Volume" : "Linear Carpet Runner & Surface Area"}</strong><span style="font-size:11.5px;color:#475569;margin-left:6px">${t.isConc ? `Waist ${fmtLen(t.throat)} + ${t.runs} steps × ${fmtLen(t.stairW)}` : "All treads & rises incl. nosing"}</span></div><div class="mono" style="font-weight:800;color:var(--blue);font-size:13.5px">${t.isConc ? `${t.concVolM3.toFixed(2)} m³ · ${t.concCuYd.toFixed(2)} yd³ (~${t.concBags80} bags)` : `Linear ${fmtLen(t.linearLen, !0)} · Area ${fmtArea(t.totalAreaM2)}`}</div></div>`; else if ("running" === resultTab) n.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px"><div class="p-cell"><div class="p-cell-title">Housed Points <button class="pill-btn" onclick="copyText('${t.housed.pts.map(fmtShort).join(", ")}')">Copy</button></div><div class="mono" style="font-size:11.5px;font-weight:700">${t.housed.pts.map(fmtShort).join(", ")}</div></div>${t.notched ? `<div class="p-cell"><div class="p-cell-title">Notched Points <button class="pill-btn" onclick="copyText('${t.notched.pts.map(fmtShort).join(", ")}')">Copy</button></div><div class="mono" style="font-size:11.5px;font-weight:700">${t.notched.pts.map(fmtShort).join(", ")}</div></div>` : '<div class="p-cell"><div class="p-cell-title">Top Tread Level</div><div style="font-size:11.5px;color:#64748B">Single stringer layout (flush top step).</div></div>'}</div><table><thead><tr><th>Step</th><th>Housed Mark</th>${t.notched ? "<th>Notched Mark</th>" : ""}<th>Floor to Tread</th><th>To Upper Floor</th></tr></thead><tbody>${t.housed.pts.map(((e, a) => {
    const i = t.vertHeights[a];
    return `<tr class="${i && i.isMid ? "mid-row" : ""}"><td class="mono"><strong>#${a + 1}</strong>${i && i.isMid ? " ★" : ""}</td><td class="mono" style="color:var(--blue);font-weight:800">${fmtLen(e)}</td>${t.notched ? `<td class="mono" style="color:var(--orange);font-weight:800">${fmtLen(t.notched.pts[a])}</td>` : ""}<td class="mono">${fmtLen((a + 1) * t.rise)}</td><td class="mono">${fmtLen(Math.max(0, t.totalRise - (a + 1) * t.rise))}</td></tr>`;
  })).join("")}</tbody></table>`; else {
    const e = Math.max(t.stairW >= 914 ? 3 : 2, Math.ceil(t.stairW / 406.4) + 1), a = 1 + stairParams.wastePct / 100;
    n.innerHTML = t.isConc ? `<table><thead><tr><th>Concrete &amp; Formwork Item</th><th>Spec</th><th>Order (+${stairParams.wastePct}%)</th></tr></thead><tbody><tr><td><strong>Ready-Mix Concrete</strong></td><td class="mono">Waist ${fmtLen(t.throat)} × ${fmtLen(t.stairW)}</td><td class="mono" style="font-weight:800;color:var(--blue)">${(t.concVolM3 * a).toFixed(2)} m³ (${(t.concCuYd * a).toFixed(2)} yd³)</td></tr><tr><td><strong>80 lb Premix Bags</strong></td><td>0.6 cu ft / bag</td><td class="mono" style="font-weight:800;color:var(--orange)">$${t.concBags80} bags</td></tr><tr><td><strong>Riser Form Boards</strong></td><td class="mono">${fmtLen(t.rise)} × ${fmtLen(t.stairW)}</td><td class="mono">${t.rises + 1} pcs</td></tr><tr><td><strong>Soffit Form Plywood</strong></td><td class="mono">${fmtLen(t.baseLen)} × ${fmtLen(t.stairW)}</td><td class="mono">${Math.max(1, Math.ceil(t.baseLen * t.stairW / 1e6 / 2.97 * 1.15))} sheets</td></tr></tbody></table>` : `<table><thead><tr><th>Timber Material Item</th><th>Cut Spec</th><th>Order (+${stairParams.wastePct}%)</th></tr></thead><tbody><tr><td><strong>Stringer Stock</strong></td><td class="mono">${fmtLen(t.boardW)} W · req ${fmtLen(t.housed.len, !0)}</td><td class="mono" style="font-weight:800;color:var(--blue)">${Math.ceil(e * Math.min(1.25, a))} pcs (${e} net)</td></tr><tr><td><strong>Tread Boards</strong></td><td class="mono">${fmtLen(t.treadDepth)} × ${fmtLen(t.treadT)} × ${fmtLen(t.stairW)}</td><td class="mono" style="font-weight:800;color:var(--blue)">${Math.ceil(t.runs * (t.run > 152 ? 2 : 1) * a)} pcs</td></tr>${t.riserT > 0 ? `<tr><td><strong>Closed Risers</strong></td><td class="mono">${fmtLen(t.rise)} × ${fmtLen(t.riserT)} × ${fmtLen(t.stairW)}</td><td class="mono">${Math.ceil(t.rises * a)} pcs</td></tr>` : ""}<tr><td><strong>Hangers &amp; Screws</strong></td><td>Simpson LSC + deck screws</td><td class="mono">${e} hangers · ${Math.max(1, Math.ceil((e * t.runs * 4 + 8 * e) / 100))} box</td></tr></tbody></table>`;
  }
}

function renderHomeView() {
  return `<div class="card" style="padding:18px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px"><div><span class="badge badge-blue">Precision CAD Suite · 9 Tools · Photo-Free</span><h1 style="margin:6px 0 4px;font-size:22px;font-weight:900">TrueScale Engineering Calculators</h1><p style="color:#475569;margin:0;font-size:12.5px">Select any tool below. Straight Stairs, Steel Spine, Spiral Stairs, Baluster Spacing &amp; Wall Panel Planner (2D/3D WebGL) feature unified CAD controls, smooth 60fps sliders &amp; a 340px circular vector magnifier.</p></div><button class="pill-btn orange-solid" style="padding:8px 14px" onclick="setTool('stair-stringer-irc')">Open Straight Stairs →</button></div><div class="dir-grid">${TOOLS.filter((t => "home" !== t.id)).map((t => `<div class="dir-card" onclick="setTool('${t.id}')"><div><div style="display:flex;justify-content:space-between;align-items:center"><span class="badge badge-blue">${t.cat} · ${t.badge}</span>${t.full1to1 ? '<span class="badge badge-orange">1:1 PDF</span>' : ""}</div><h3 style="margin:8px 0 4px;font-size:14.5px;font-weight:800">${t.title}</h3><p style="margin:0;font-size:12px;color:#475569;line-height:1.45">${t.desc}</p></div><div style="margin-top:10px;padding-top:8px;border-top:1px solid #F1F5F9;font-size:12px;font-weight:800;color:var(--blue)">Launch Blueprint →</div></div>`)).join("")}</div>`;
}

function flashParamCell(t) {
  const e = document.getElementById(t);
  e && (e.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  }), e.classList.add("flash-highlight"), setTimeout((() => e.classList.remove("flash-highlight")), 1400));
}

function slideParam(t, e) {
  stairParams[t] = e, updateStairOutputsOnly();
}

function slideTotalRise(t) {
  stairParams.totalRiseMm = t, stairParams.selectedRiserCount = null, updateStairOutputsOnly();
}

function slideActiveRun(t) {
  "ideal-run" === stairParams.runMode ? stairParams.idealRunMm = t : "total-run" === stairParams.runMode ? stairParams.targetTotalRunMm = t : stairParams.targetAngleDeg = t, 
  updateStairOutputsOnly();
}

function updateActiveOutputs() {
  "steel-spine-stairs" === activeTool ? updateSteelOutputsOnly() : "spiral-stairs-calculator" === activeTool ? updateSpiralOutputsOnly() : "baluster-spacing-calculator" === activeTool ? updateBalusterOutputsOnly() : "wall-panel-planner" === activeTool ? window.WPStudio && window.WPStudio.updateOutputsOnly() : "stair-stringer-irc" === activeTool && updateStairOutputsOnly();
}

function toggleMagnifier() {
  magEnabled = !magEnabled, magEnabled || (magHovering = !1), updateActiveOutputs();
}

function setMagZoom(t) {
  magZoom = t, updateMagnifierOnly();
}

function toggleMagPin() {
  magPinned = !magPinned, updateMagnifierOnly();
}

function focusMag(t, e, a) {
  magNormX = t, magNormY = e, magFocusLabel = a, magPinned = !0, magEnabled = !0;
  const i = document.getElementById("svg-stage-wrap");
  i && (magPosXpx = t * i.clientWidth, magPosYpx = e * i.clientHeight), updateMagnifierOnly();
}

function wpBlocksMag(t) {
  return !!("wall-panel-planner" === activeTool && ("3d" === wpViewTab || "buildpack" === wpViewTab || window.WPStudio && window.WPStudio.isDragging() || t && t.target && t.target.closest && t.target.closest("[data-div-idx],[data-obs-id],#svg-btn-edit-stairs")));
}

function onSvgEnter(t) {
  !magEnabled || measureMode || wpBlocksMag(t) || (magHovering = !0, onSvgMove(t));
}

function onSvgLeave() {
  magHovering = !1, magPinned || updateMagnifierOnly();
}

function onSvgMove(t) {
  const e = document.getElementById("active-cad-svg"), a = document.getElementById("svg-stage-wrap");
  if (!e || !a) return;
  if (wpBlocksMag(t)) return void (magHovering && !magPinned && (magHovering = !1, 
  updateMagnifierOnly()));
  const i = e.getBoundingClientRect(), s = a.getBoundingClientRect();
  if (measureMode && "stair-stringer-irc" === activeTool && "elevation" === stairViewTab && mStart && !mLocked && lastElevGeom) {
    const e = [ ((t.clientX - i.left) / i.width * lastElevGeom.W - lastElevGeom.ox) / lastElevGeom.sc, (lastElevGeom.fy - (t.clientY - i.top) / i.height * lastElevGeom.H) / lastElevGeom.sc ];
    return mEnd = e, void updateStairOutputsOnly();
  }
  magEnabled && !magPinned && (magHovering = !0, magNormX = clamp((t.clientX - i.left) / i.width, .01, .99), 
  magNormY = clamp((t.clientY - i.top) / i.height, .01, .99), magPosXpx = t.clientX - s.left, 
  magPosYpx = t.clientY - s.top, magFocusLabel = "Cursor", updateMagnifierOnly());
}

function onSvgClick(t) {
  const e = document.getElementById("active-cad-svg"), a = document.getElementById("svg-stage-wrap");
  if (!e || !a) return;
  if (wpBlocksMag(t)) return;
  const i = e.getBoundingClientRect(), s = a.getBoundingClientRect();
  if (measureMode && "stair-stringer-irc" === activeTool && "elevation" === stairViewTab && lastElevGeom) {
    const e = [ ((t.clientX - i.left) / i.width * lastElevGeom.W - lastElevGeom.ox) / lastElevGeom.sc, (lastElevGeom.fy - (t.clientY - i.top) / i.height * lastElevGeom.H) / lastElevGeom.sc ];
    return !mStart || mLocked ? (mStart = e, mEnd = e, mLocked = !1) : (mEnd = e, mLocked = !0), 
    void updateStairOutputsOnly();
  }
  magEnabled && (magPinned ? (magPinned = !1, magHovering = !0, magFocusLabel = "Cursor") : (magNormX = clamp((t.clientX - i.left) / i.width, .01, .99), 
  magNormY = clamp((t.clientY - i.top) / i.height, .01, .99), magPosXpx = t.clientX - s.left, 
  magPosYpx = t.clientY - s.top, magPinned = !0, magFocusLabel = "Pinned"), updateMagnifierOnly());
}

function rebuildStair(t, e) {
  stairParams[t] = e, renderFull();
}

function toggleCodeDetails() {
  showCodeDetails = !showCodeDetails, updateActiveOutputs();
}

function setUnit(t) {
  unitSystem = t, window.WPStudio && window.WPStudio.syncUnit("imperial" === t ? "in" : "mm"), 
  renderFull();
}

function toggleJobsite() {
  document.body.classList.toggle("jobsite"), renderFull();
}

function setTool(t) {
  activeTool = t, magPinned = !1, magHovering = !1, renderFull();
}

function setStairTab(t) {
  stairViewTab = t, magPinned = !1, magHovering = !1, renderFull();
}

function setResTab(t) {
  resultTab = t, renderFull();
}

function setStructure(t) {
  const e = calcStraightStair(stairParams);
  stairParams.structureType = t, "concrete" === t ? (stairParams.concreteThroatMm = Math.max(100, Math.round(e.throat || 150)), 
  stairParams.showBalusters = !1) : (stairParams.stringerLumberId = "custom", stairParams.stringerWidthMm = Math.max(200, Math.round(e.boardW || 300))), 
  renderFull();
}

function pickPossibleRise(t) {
  stairParams.selectedRiserCount = t, stairParams.idealRiseMm = clamp(5 * Math.round(stairParams.totalRiseMm / t / 5), 115, 220), 
  renderFull();
}

function adjRise(t) {
  pickPossibleRise(clamp(calcStraightStair(stairParams).rises + t, 2, 40));
}

function switchRunMode(t) {
  const e = calcStraightStair(stairParams);
  stairParams.runMode = t, stairParams.idealRunMm = Math.round(e.run), stairParams.targetTotalRunMm = Math.round(e.totalRun), 
  stairParams.targetAngleDeg = Number(e.angleDeg.toFixed(1)), renderFull();
}

function pickLumber(t) {
  stairParams.stringerLumberId = t;
  const e = LUMBER_PRESETS.find((e => e.id === t));
  e && "custom" !== t && (stairParams.stringerWidthMm = e.widthMm), renderFull();
}

function toggleMeasure() {
  measureMode = !measureMode, mStart = null, mEnd = null, mLocked = !1;
  const t = document.getElementById("btn-measure-toggle");
  t && (t.className = "pill-btn " + (measureMode ? "orange-solid" : ""), t.textContent = "📏 " + (measureMode ? "Measuring: Click 2 Pts" : "Click-to-Measure")), 
  updateStairOutputsOnly();
}

function copyText(t) {
  navigator.clipboard && navigator.clipboard.writeText(t).catch((() => {}));
}

function exportActiveSvg() {
  if ("wall-panel-planner" === activeTool && "3d" === wpViewTab) {
    const t = document.getElementById("wp-canvas-3d");
    if (t) {
      const e = document.createElement("a");
      e.href = t.toDataURL("image/png"), e.download = "TrueScale-WallPanel-3D.png", e.click();
    }
    return;
  }
  const t = document.getElementById("active-cad-svg");
  if (!t) return;
  const e = new Blob([ (new XMLSerializer).serializeToString(t) ], {
    type: "image/svg+xml;charset=utf-8"
  }), a = URL.createObjectURL(e), i = document.createElement("a"), s = "steel-spine-stairs" === activeTool ? steelViewTab : "spiral-stairs-calculator" === activeTool ? spiralViewTab : "baluster-spacing-calculator" === activeTool ? balusterViewTab : "wall-panel-planner" === activeTool ? wpViewTab : stairViewTab;
  i.href = a, i.download = "wall-panel-planner" === activeTool ? `TrueScale-WallPanel-${s}.svg` : `TrueScale-${activeTool}-${s}.svg`, 
  i.click(), setTimeout((() => URL.revokeObjectURL(a)), 1e3);
}

function svgMarkupToImage(t, e, a, i = 0, s = 0) {
  return new Promise((n => {
    if (!t) return void n(null);
    const o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${i} ${s} ${e} ${a}" width="${Math.max(400, Math.round(e))}" height="${Math.max(300, Math.round(a))}"><style>.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;}text{font-family:Inter,system-ui,-apple-system,sans-serif;}</style><rect x="${i}" y="${s}" width="${e}" height="${a}" fill="#FFFFFF"/>${t}</svg>`, l = new Image, r = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(o);
    l.onload = () => n(l), l.onerror = () => n(null), l.src = r;
  }));
}

function dataUrlToUint8Array(t) {
  const e = t.split(",")[1], a = atob(e), i = new Uint8Array(a.length);
  for (let t = 0; t < a.length; t++) i[t] = a.charCodeAt(t);
  return i;
}

function buildPdfFromJpegPages(t) {
  const e = new TextEncoder, a = [];
  let i = 0;
  const s = t => {
    const s = e.encode(t);
    a.push(s), i += s.length;
  };
  s("%PDF-1.4\n%ÿÿÿÿ\n");
  const n = [ 0 ], o = t.length, l = [];
  for (let t = 0; t < o; t++) l.push(5 + 3 * t);
  n[1] = i, s("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"), n[2] = i, s(`2 0 obj\n<< /Type /Pages /Kids [${l.map((t => t + " 0 R")).join(" ")}] /Count ${o} >>\nendobj\n`);
  const r = 595.28, d = 841.89;
  for (let e = 0; e < o; e++) {
    const o = t[e], l = 3 + 3 * e, p = 4 + 3 * e, m = 5 + 3 * e;
    n[l] = i, s(`${l} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${o.w} /Height ${o.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${o.bytes.length} >>\nstream\n`), 
    c = o.bytes, a.push(c), i += c.length, s("\nendstream\nendobj\n");
    const h = `q\n${r.toFixed(2)} 0 0 ${d.toFixed(2)} 0 0 cm\n/Im${e} Do\nQ\n`;
    n[p] = i, s(`${p} 0 obj\n<< /Length ${h.length} >>\nstream\n${h}endstream\nendobj\n`), 
    n[m] = i, s(`${m} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${r.toFixed(2)} ${d.toFixed(2)}] /Resources << /XObject << /Im${e} ${l} 0 R >> >> /Contents ${p} 0 R >>\nendobj\n`);
  }
  var c;
  const p = i, m = 2 + 3 * o;
  s(`xref\n0 ${m + 1}\n0000000000 65535 f \n`);
  for (let t = 1; t <= m; t++) s(String(n[t]).padStart(10, "0") + " 00000 n \n");
  s(`trailer\n<< /Size ${m + 1} /Root 1 0 R >>\nstartxref\n${p}\n%%EOF`);
  const h = a.reduce(((t, e) => t + e.length), 0), u = new Uint8Array(h);
  let g = 0;
  for (const t of a) u.set(t, g), g += t.length;
  return u;
}

async function exportCompletePdf() {
  const t = document.getElementById("btn-download-pdf"), e = t ? t.textContent : "";
  t && (t.textContent = "⏳ Generating PDF...", t.disabled = !0);
  try {
    const a = calcStraightStair(stairParams), i = 1240, s = 1754, n = 56, o = i - 2 * n, l = (new Date).toISOString().slice(0, 10), r = "metric" === unitSystem ? "METRIC (mm)" : 'IMPERIAL (1/16")', d = stairParams.diagramLabel.trim() || "Straight Stair Stringer & Headroom Engineering Blueprint", c = (t, e) => {
      const a = document.createElement("canvas");
      a.width = i, a.height = s;
      const o = a.getContext("2d");
      return o.fillStyle = "#FFFFFF", o.fillRect(0, 0, i, s), o.strokeStyle = "#E2E8F0", 
      o.lineWidth = 1.5, o.beginPath(), o.moveTo(n, s - 54), o.lineTo(i - n, s - 54), 
      o.stroke(), o.fillStyle = "#64748B", o.font = "500 15px Inter, system-ui, sans-serif", 
      o.fillText("TrueScale CAD Engineering Blueprint · Verify all dimensions against local building codes prior to fabrication.", n, s - 28), 
      o.textAlign = "right", o.fillText(`Page ${t} of ${e}`, i - n, s - 28), o.textAlign = "left", 
      {
        c: a,
        ctx: o
      };
    }, p = (t, e) => {
      t.fillStyle = "#0F4C81", t.fillRect(n, 42, o, 94), t.fillStyle = "#FFFFFF", t.font = "800 26px Inter, system-ui, sans-serif", 
      t.fillText(d.slice(0, 58), n + 22, 82), t.fillStyle = "#DBEAFE", t.font = "600 16px ui-monospace, Menlo, monospace", 
      t.fillText(e, n + 22, 114), t.textAlign = "right", t.fillStyle = "#FFFFFF", t.font = "700 16px ui-monospace, Menlo, monospace", 
      t.fillText(`${r} · ${l}`, i - n - 22, 78);
      const s = "pass" === a.codeLevel ? "#16A34A" : "warning" === a.codeLevel ? "#D97706" : "#DC2626";
      t.fillStyle = s, t.fillRect(i - n - 310, 92, 288, 30), t.fillStyle = "#FFFFFF", 
      t.font = "800 14px Inter, system-ui, sans-serif", t.textAlign = "center", t.fillText(a.codeSummary.slice(0, 34), i - n - 166, 112), 
      t.textAlign = "left";
    }, m = (t, e, a) => (t.fillStyle = "#0F4C81", t.font = "800 19px Inter, system-ui, sans-serif", 
    t.fillText(a, n, e), t.strokeStyle = "#0F4C81", t.lineWidth = 2, t.beginPath(), 
    t.moveTo(n, e + 8), t.lineTo(i - n, e + 8), t.stroke(), e + 26), h = (t, e, a, i, s, n, o) => {
      if (t.fillStyle = "#F8FAFC", t.strokeStyle = "#CBD5E1", t.lineWidth = 1.5, t.fillRect(a, i, s, n), 
      t.strokeRect(a, i, s, n), o && (t.fillStyle = "#0F4C81", t.font = "800 15px Inter, system-ui, sans-serif", 
      t.fillText(o, a + 14, i + 24)), !e) return;
      const l = o ? 34 : 10, r = s - 20, d = n - l - 10, c = Math.min(r / e.width, d / e.height), p = e.width * c, m = e.height * c;
      t.drawImage(e, a + (s - p) / 2, i + l + (d - m) / 2, p, m);
    }, u = renderElevationSvg(a), g = renderDetailLoupeSvg(a), f = renderStringerSvgs(a), x = renderBalustersSvg(a), [b, v, $, y] = await Promise.all([ svgMarkupToImage(u.innerSvg, u.vbW, u.vbH), g.innerSvg ? svgMarkupToImage(g.innerSvg, g.vbW, g.vbH) : Promise.resolve(null), svgMarkupToImage(f.innerSvg, f.vbW, f.vbH), x.innerSvg ? svgMarkupToImage(x.innerSvg, x.vbW, x.vbH) : Promise.resolve(null) ]), M = 3, w = c(1, M);
    p(w.ctx, `${a.rises} Rises @ ${fmtLen(a.rise)} · ${a.runs} Runs @ ${fmtLen(a.run)} · Pitch ${a.angleDeg.toFixed(1)}° · 2R+G ${fmtLen(a.blondel)}`);
    let S = m(w.ctx, 174, "1. COMPLETE ADJUSTED INPUT PARAMETERS");
    const F = [ [ "Top Mount Configuration", a.isTopDown ? "Top Tread Down (Runs = Rises - 1)" : "Top Tread Level (Flush Top)" ], [ "Structure Type", a.isConc ? "Concrete Stairs (Waist Slab)" : "Wood Stringer" ], [ "Building Code Standard", "us-irc" === stairParams.codePreset ? "US IRC R311.7" : "us-ibc" === stairParams.codePreset ? "US IBC 1011" : "UK Part K" ], [ "Total Rise (Floor to Floor)", fmtLen(a.totalRise, !0) ], [ "Ideal / Selected Rises", `${a.rises} Rises @ ${fmtLen(a.rise)} (Ideal ${fmtLen(stairParams.idealRiseMm)})` ], [ "Run & Pitch Input Mode", "ideal-run" === stairParams.runMode ? "Ideal Run" : "total-run" === stairParams.runMode ? "Total Run" : "Target Stair Angle" ], [ "Unit Run (Going) / Tread Depth", `${fmtLen(a.run)} (Tread ${fmtLen(a.treadDepth)})` ], [ "Total Run / Overall Footprint", `${fmtLen(a.totalRun, !0)} / ${fmtLen(a.outRunNos, !0)}` ], [ "Stair Pitch / Plumb Angle", `${a.angleDeg.toFixed(1)}° / ${(90 - a.angleDeg).toFixed(1)}°` ], [ a.isConc ? "Concrete Waist Slab" : "Stringer Board Width", `${fmtLen(a.isConc ? a.throat : a.boardW)} (Throat ${fmtLen(a.throat)})` ], [ "Clear Stair Width", fmtLen(a.stairW, !0) ], [ "Headroom & Floor Slab", stairParams.showHeadroom ? `Headroom ${fmtLen(a.headroom, !0)} · Floor ${fmtLen(a.floorT)}` : "Headroom Disabled" ], [ "Tread / Riser / Nosing", a.isConc ? "N/A (Concrete)" : `${fmtLen(a.treadT)} / ${fmtLen(a.riserT)} / ${fmtLen(a.nosing)}` ], [ "Balusters on Treads", a.bal.valid ? `${a.bal.perT}/T · W ${fmtLen(a.bal.bW)} · Gap ${fmtLen(a.bal.gap)}` : "Disabled / N/A" ], [ "Material Waste Allowance", `+${stairParams.wastePct}%` ], [ "Custom Diagram Label", stairParams.diagramLabel.trim() || "—" ] ], k = (o - 20) / 2;
    for (let t = 0; t < F.length; t += 2) {
      for (let e = 0; e < 2; e++) {
        const a = F[t + e];
        if (!a) continue;
        const i = n + e * (k + 20);
        w.ctx.fillStyle = t / 2 % 2 == 0 ? "#F8FAFC" : "#FFFFFF", w.ctx.strokeStyle = "#E2E8F0", 
        w.ctx.lineWidth = 1, w.ctx.fillRect(i, S, k, 40), w.ctx.strokeRect(i, S, k, 40), 
        w.ctx.fillStyle = "#475569", w.ctx.font = "600 13.5px Inter, system-ui, sans-serif", 
        w.ctx.fillText(a[0], i + 12, S + 25), w.ctx.fillStyle = "#0F172A", w.ctx.font = "800 14px ui-monospace, Menlo, monospace", 
        w.ctx.textAlign = "right", w.ctx.fillText(a[1], i + k - 12, S + 25), w.ctx.textAlign = "left";
      }
      S += 42;
    }
    S += 28, S = m(w.ctx, S, "2. BUILDING CODE COMPLIANCE VERIFICATION & SOURCE PARAMETERS"), 
    w.ctx.fillStyle = "#F1F5F9", w.ctx.fillRect(n, S, o, 36), w.ctx.fillStyle = "#334155", 
    w.ctx.font = "800 13.5px Inter, system-ui, sans-serif", w.ctx.fillText("CHECK", n + 14, S + 23), 
    w.ctx.fillText("STATUS", n + 210, S + 23), w.ctx.fillText("ACTUAL", n + 320, S + 23), 
    w.ctx.fillText("REQUIREMENT", n + 490, S + 23), w.ctx.fillText("CONTROLLING PARAMETER", n + 760, S + 23), 
    S += 38;
    for (const t of a.checks) w.ctx.fillStyle = "fail" === t.st ? "#FEF2F2" : "warning" === t.st ? "#FFFBEB" : "#FFFFFF", 
    w.ctx.strokeStyle = "#E2E8F0", w.ctx.lineWidth = 1, w.ctx.fillRect(n, S, o, 38), 
    w.ctx.strokeRect(n, S, o, 38), w.ctx.fillStyle = "#0F172A", w.ctx.font = "700 14px Inter, system-ui, sans-serif", 
    w.ctx.fillText(t.lbl, n + 14, S + 24), w.ctx.fillStyle = "fail" === t.st ? "#DC2626" : "warning" === t.st ? "#D97706" : "#059669", 
    w.ctx.font = "800 13.5px ui-monospace, Menlo, monospace", w.ctx.fillText(t.st.toUpperCase(), n + 210, S + 24), 
    w.ctx.fillStyle = "fail" === t.st ? "#B91C1C" : "#0F172A", w.ctx.fillText(t.act, n + 320, S + 24), 
    w.ctx.fillStyle = "#475569", w.ctx.font = "600 13.5px ui-monospace, Menlo, monospace", 
    w.ctx.fillText(t.req, n + 490, S + 24), w.ctx.fillStyle = "#0F4C81", w.ctx.font = "700 13.5px ui-monospace, Menlo, monospace", 
    w.ctx.fillText(`← ${t.src}`, n + 760, S + 24), S += 38;
    S += 30, S = m(w.ctx, S, "3. KEY STRUCTURAL & FABRICATION DIMENSIONS");
    const T = [ [ "Housed Stringer Length", fmtLen(a.housed.len, !0) ], [ "Notched Stringer Length", a.notched ? fmtLen(a.notched.len, !0) : "N/A (Top Level)" ], [ "Base Soffit Length", fmtLen(a.baseLen, !0) ], [ "Step Hypotenuse (Inc)", fmtLen(a.stepHyp) ], [ "Upper Floor Opening", a.headInRange ? fmtLen(a.floorOpen, !0) : "N/A" ], [ "Under-Stair Void Volume", "metric" === unitSystem ? `${a.voidVolM3.toFixed(2)} m³` : `${(35.3147 * a.voidVolM3).toFixed(1)} cu ft` ], [ a.isConc ? "Concrete Pour Volume" : "Carpet Linear Length", a.isConc ? `${a.concVolM3.toFixed(2)} m³ (${(1.30795 * a.concVolM3).toFixed(2)} yd³)` : fmtLen(a.linLen, !0) ], [ "Blondel Comfort (2R + G)", fmtLen(a.blondel) ] ];
    for (let t = 0; t < T.length; t += 2) {
      for (let e = 0; e < 2; e++) {
        const a = T[t + e], i = n + e * (k + 20);
        w.ctx.fillStyle = "#F8FAFC", w.ctx.strokeStyle = "#CBD5E1", w.ctx.lineWidth = 1, 
        w.ctx.fillRect(i, S, k, 44), w.ctx.strokeRect(i, S, k, 44), w.ctx.fillStyle = "#64748B", 
        w.ctx.font = "700 13px Inter, system-ui, sans-serif", w.ctx.fillText(a[0], i + 12, S + 27), 
        w.ctx.fillStyle = "#0F4C81", w.ctx.font = "800 16px ui-monospace, Menlo, monospace", 
        w.ctx.textAlign = "right", w.ctx.fillText(a[1], i + k - 12, S + 28), w.ctx.textAlign = "left";
      }
      S += 50;
    }
    const P = c(2, M);
    p(P.ctx, "CAD BLUEPRINTS · SIDE ELEVATION, HEADROOM, TREAD & RISER DETAIL & 1:1 STEP JIG"), 
    h(P.ctx, b, n, 162, o, 720, "A. SIDE ELEVATION · HEADROOM CLEARANCE & FLOOR OPENING");
    const C = (o - 20) / 2;
    h(P.ctx, v, n, 906, C, 560, "B. TREAD & RISER DETAIL (CAD WITNESS LINES)");
    const R = Math.min(210 / Math.max(120, a.run), 130 / Math.max(80, a.rise)), L = a.run * R, E = a.rise * R, B = 282, A = 186, W = B - L, I = A - E, D = (90 - a.angleDeg).toFixed(1), O = `<polygon points="${W},${A} ${B},${A} ${B},${I}" fill="#EFF6FF" stroke="#0F4C81" stroke-width="2.4"/><polyline points="${B - 14},${A} ${B - 14},${A - 14} ${B},${A - 14}" fill="none" stroke="#475569" stroke-width="1.4"/><rect x="${W + 38}" y="${A - 22}" width="46" height="17" rx="4" fill="#ECFDF5" stroke="#10B981"/><text x="${W + 61}" y="${A - 10}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857" class="mono">${a.angleDeg.toFixed(1)}°</text><rect x="${B - 22}" y="${I - 24}" width="46" height="17" rx="4" fill="#F1F5F9" stroke="#94A3B8"/><text x="${B + 1}" y="${I - 12}" text-anchor="middle" font-size="11" font-weight="800" fill="#334155" class="mono">${D}°</text><g transform="translate(${((W + B) / 2 - 10).toFixed(1)},${((I + A) / 2 - 14).toFixed(1)}) rotate(${(-a.angleDeg).toFixed(2)})"><rect x="-56" y="-12" width="112" height="18" rx="4" fill="#FFF7ED" stroke="#FDBA74"/><text x="0" y="1" text-anchor="middle" font-size="11.5" font-weight="800" fill="#EA580C" class="mono">Hyp ${fmtLen(a.stepHyp)}</text></g><line x1="${W}" y1="${A + 20}" x2="${B}" y2="${A + 20}" stroke="#0F4C81" stroke-width="1.5"/><text x="${(W + B) / 2}" y="${A + 38}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F4C81" class="mono">Run ${fmtLen(a.run)}</text><line x1="${B + 20}" y1="${I}" x2="${B + 20}" y2="${A}" stroke="#0F4C81" stroke-width="1.5"/><text x="${B + 30}" y="${(I + A) / 2 + 4}" font-size="12" font-weight="800" fill="#0F4C81" class="mono">Rise ${fmtLen(a.rise)}</text>`, z = await svgMarkupToImage(O, 420, 240);
    h(P.ctx, z, n + C + 20, 906, C, 560, "C. 1:1 STEP NOTCHING JIG (FRAMING SQUARE)"), 
    P.ctx.fillStyle = "#F8FAFC", P.ctx.strokeStyle = "#CBD5E1", P.ctx.lineWidth = 1.5, 
    P.ctx.fillRect(n, 1490, o, 184), P.ctx.strokeRect(n, 1490, o, 184), P.ctx.fillStyle = "#0F4C81", 
    P.ctx.font = "800 15px Inter, system-ui, sans-serif", P.ctx.fillText("D. STRINGER RUNNING POINTS & VERTICAL LANDING HEIGHTS", n + 16, 1518), 
    P.ctx.fillStyle = "#0F172A", P.ctx.font = "700 13.5px ui-monospace, Menlo, monospace", 
    P.ctx.fillText(`Housed Points:   ${a.housed.pts.map(fmtShort).join(", ")}`.slice(0, 118), n + 16, 1550), 
    a.notched && (P.ctx.fillStyle = "#C2410C", P.ctx.fillText(`Notched Points:  ${a.notched.pts.map(fmtShort).join(", ")}`.slice(0, 118), n + 16, 1582)), 
    P.ctx.fillStyle = "#334155", P.ctx.fillText(`Vertical Heights: ${a.vertHeights.map((t => `#${t.step}:${fmtShort(t.h)}`)).join(" · ")}`.slice(0, 118), n + 16, 1616), 
    a.bal.valid && (P.ctx.fillStyle = "#047857", P.ctx.fillText(`Balusters: ${a.bal.perT}/Tread · Width ${fmtLen(a.bal.bW)} · Centres ${fmtLen(a.bal.centres)} · Clear Gap ${fmtLen(a.bal.gap)} · Height Inc +${fmtLen(a.bal.hInc)}`, n + 16, 1650));
    const H = c(3, M);
    p(H.ctx, "FABRICATION LAYOUT · STRINGER MARK-OUT, RUNNING TAPE MARKS & BILL OF MATERIALS"), 
    h(H.ctx, $, n, 162, o, 340, "E. HOUSED STRINGER MARK-OUT DIAGRAM");
    let N = 528;
    y && (h(H.ctx, y, n, N, o, 340, "F. BALUSTERS ON TREADS PRECISION SPACING"), N += 366), 
    N = m(H.ctx, N, "4. CUMULATIVE RUNNING TAPE MARKS (STEP-BY-STEP)"), H.ctx.fillStyle = "#F1F5F9", 
    H.ctx.fillRect(n, N, o, 32), H.ctx.fillStyle = "#334155", H.ctx.font = "800 13px Inter, system-ui, sans-serif", 
    H.ctx.fillText("STEP", n + 12, N + 21), H.ctx.fillText("HOUSED TAPE", n + 140, N + 21), 
    H.ctx.fillText("NOTCHED TAPE", n + 350, N + 21), H.ctx.fillText("HEIGHT FROM FLOOR", n + 570, N + 21), 
    H.ctx.fillText("REMAINING TO TOP", n + 830, N + 21), N += 34;
    const G = Math.min(a.runs, y ? 10 : 16);
    for (let t = 0; t < G; t++) {
      const e = (t + 1) * a.rise;
      H.ctx.fillStyle = t % 2 == 0 ? "#FFFFFF" : "#F8FAFC", H.ctx.strokeStyle = "#E2E8F0", 
      H.ctx.lineWidth = 1, H.ctx.fillRect(n, N, o, 30), H.ctx.strokeRect(n, N, o, 30), 
      H.ctx.fillStyle = "#0F172A", H.ctx.font = "700 13px ui-monospace, Menlo, monospace", 
      H.ctx.fillText(`Step #${t + 1}`, n + 12, N + 20), H.ctx.fillStyle = "#0F4C81", H.ctx.fillText(fmtLen(a.housed.pts[t] || 0), n + 140, N + 20), 
      H.ctx.fillStyle = "#EA580C", H.ctx.fillText(a.notched ? fmtLen(a.notched.pts[t] || 0) : "—", n + 350, N + 20), 
      H.ctx.fillStyle = "#334155", H.ctx.fillText(fmtLen(e), n + 570, N + 20), H.ctx.fillText(fmtLen(Math.max(0, a.totalRise - e)), n + 830, N + 20), 
      N += 30;
    }
    N += 28, N = m(H.ctx, N, `5. BILL OF MATERIALS & CUT LIST (+${stairParams.wastePct}% WASTE)`);
    const U = 1 + stairParams.wastePct / 100, j = a.isConc ? [ [ "Ready-Mix Concrete (3500+ PSI)", `Waist ${fmtLen(a.throat)} × Width ${fmtLen(a.stairW)}`, `${(a.concVolM3 * U).toFixed(2)} m³ (${(1.30795 * a.concVolM3 * U).toFixed(2)} yd³)` ], [ "Riser Form Boards", `${fmtLen(a.rise)} × ${fmtLen(a.stairW)}`, `${a.rises + 1} pcs` ], [ 'Soffit Formwork Plywood (3/4")', `Base ${fmtLen(a.baseLen)} × ${fmtLen(a.stairW)}`, `${Math.max(1, Math.ceil(a.baseLen * a.stairW / 1e6 / 2.97 * 1.15))} sheets (4×8)` ] ] : [ [ "Stringer Lumber Stock", `${fmtLen(a.boardW)} wide · Req ${fmtLen(a.housed.len, !0)}`, `${Math.max(3, Math.ceil(a.stairW / 406.4) + 1)} pcs` ], [ "Stair Tread Boards", `${fmtLen(a.treadDepth)} deep × ${fmtLen(a.treadT)} thick × ${fmtLen(a.stairW)}`, `${Math.ceil(a.runs * U)} pcs` ], [ "Closed Riser Boards", `${fmtLen(a.rise)} tall × ${fmtLen(a.riserT)} thick × ${fmtLen(a.stairW)}`, a.riserT > 0 ? `${Math.ceil(a.rises * U)} pcs` : "0 (Open Riser)" ], [ "Carpet / Finish Runner", `Total surface area ${a.areaM2.toFixed(2)} m² (${(10.7639 * a.areaM2).toFixed(1)} sq ft)`, fmtLen(a.linLen, !0) ] ];
    for (const t of j) {
      if (N + 34 > s - 70) break;
      H.ctx.fillStyle = "#F8FAFC", H.ctx.strokeStyle = "#CBD5E1", H.ctx.lineWidth = 1, 
      H.ctx.fillRect(n, N, o, 34), H.ctx.strokeRect(n, N, o, 34), H.ctx.fillStyle = "#0F172A", 
      H.ctx.font = "800 13.5px Inter, system-ui, sans-serif", H.ctx.fillText(t[0], n + 12, N + 22), 
      H.ctx.fillStyle = "#475569", H.ctx.font = "600 13px ui-monospace, Menlo, monospace", 
      H.ctx.fillText(t[1], n + 340, N + 22), H.ctx.fillStyle = "#EA580C", H.ctx.font = "800 14px ui-monospace, Menlo, monospace", 
      H.ctx.textAlign = "right", H.ctx.fillText(t[2], i - n - 12, N + 22), H.ctx.textAlign = "left", 
      N += 36;
    }
    const V = buildPdfFromJpegPages([ w.c, P.c, H.c ].map((t => ({
      w: t.width,
      h: t.height,
      bytes: dataUrlToUint8Array(t.toDataURL("image/jpeg", .92))
    })))), K = new Blob([ V ], {
      type: "application/pdf"
    }), q = URL.createObjectURL(K), _ = document.createElement("a"), Y = (stairParams.diagramLabel.trim() || `TrueScale-Straight-Stair-${a.rises}R-${unitSystem}`).replace(/[^a-zA-Z0-9_-]+/g, "-");
    _.href = q, _.download = `${Y}.pdf`, document.body.appendChild(_), _.click(), _.remove(), 
    setTimeout((() => URL.revokeObjectURL(q)), 4e3), t && (t.textContent = "✓ PDF Downloaded!", 
    setTimeout((() => {
      t.textContent = e, t.disabled = !1;
    }), 2200));
  } catch (a) {
    console.error("PDF export failed:", a), t && (t.textContent = e, t.disabled = !1);
  }
}

const STEEL_PROFILES = [ {
  id: "custom",
  label: "Custom Depth",
  depthMm: 254,
  weightKgPerM: 33.6
}, {
  id: "hss-4x8-1/4",
  label: 'HSS 4" × 8" × 1/4"',
  depthMm: 203.2,
  weightKgPerM: 28.6
}, {
  id: "hss-4x10-1/4",
  label: 'HSS 4" × 10" × 1/4"',
  depthMm: 254,
  weightKgPerM: 33.6
}, {
  id: "hss-6x10-5/16",
  label: 'HSS 6" × 10" × 5/16"',
  depthMm: 254,
  weightKgPerM: 46.8
}, {
  id: "rhs-100x200x6",
  label: "RHS 100×200×6 mm",
  depthMm: 200,
  weightKgPerM: 27.1
}, {
  id: "rhs-100x250x8",
  label: "RHS 100×250×8 mm",
  depthMm: 250,
  weightKgPerM: 41.4
} ], steelParams = {
  totalRiseMm: 2600,
  idealRiseMm: 175,
  selectedRiserCount: null,
  unitRunMm: 254,
  treadOverlapMm: 25,
  treadSpineGapMm: 12,
  treadThicknessMm: 50,
  spineProfileId: "hss-4x10-1/4",
  spineDepthMm: 254,
  stairWidthMm: 1e3,
  bracketAngleDeg: 0,
  bracketWidthMm: 76,
  plateThicknessMm: 10,
  showBalusters: !0,
  balusterWidthMm: 25,
  balustersPerTread: 2,
  centeredBalusters: !0,
  balusterOffsetMm: 0,
  codePreset: "us-irc",
  colorMode: !0,
  drawBrackets: !0,
  showDimensions: !0,
  diagramLabel: "",
  wastePct: 10
};

function calcSteelSpine(t) {
  const e = CODE_LIMITS[t.codePreset] || CODE_LIMITS["us-irc"], a = clamp(t.totalRiseMm || 2600, 600, 6e3), i = clamp(t.idealRiseMm || 175, 115, 240), s = clamp(t.unitRunMm || 254, 200, 450), n = clamp(t.treadOverlapMm ?? 25, 0, 50), o = clamp(t.treadSpineGapMm ?? 12, 0, 50), l = clamp(t.treadThicknessMm || 50, 25, 100), r = clamp(t.stairWidthMm || 1e3, 600, 2400), d = clamp(t.bracketWidthMm || 76, 50, 150), c = "custom" !== t.spineProfileId ? STEEL_PROFILES.find((e => e.id === t.spineProfileId)) : null, p = clamp(c ? c.depthMm : t.spineDepthMm || 254, 100, 350), m = c ? c.weightKgPerM : p / 254 * 33.6, h = c ? c.label : `Custom RHS (${Math.round(p)} mm)`, u = Math.max(2, Math.ceil(a / 240)), g = Math.min(36, Math.floor(a / 100)), f = [];
  for (let t = u; t <= Math.max(u, g); t++) f.push({
    count: t,
    rise: a / t,
    ang: 180 * Math.atan2(a / t, s) / Math.PI
  });
  const x = null !== t.selectedRiserCount ? clamp(Math.round(t.selectedRiserCount), 2, 36) : clamp(Math.round(a / i), 2, 36), b = a / x, v = Math.max(1, x - 1), $ = s + n, y = v * s, M = y + n, w = Math.atan2(b, s), S = 180 * w / Math.PI, F = Math.sin(w), k = Math.cos(w), T = Math.tan(w), P = Math.hypot(b, s), C = 2 * b + s, R = Math.max(10, b - l - o), L = s - R / T, E = a / F, B = p / F, A = p / k, W = Math.max(0, E - p / T - p * T), I = E / p, D = Math.max(0, b - l), O = Math.max(0, Math.floor(90 - S)), z = clamp(t.bracketAngleDeg || 0, 0, O), H = z * Math.PI / 180, N = Math.sin(H), G = Math.cos(H), U = b - l, j = s - $ / 2, V = Math.max(15, U - (j - L) * T), K = Math.max(.25, G + N * T), q = V / K, _ = d / 2, Y = j - _ / G, X = j + _ / G, J = Math.max(10, (U - (Y - L) * T) / K), Z = Math.max(10, (U - (X - L) * T) / K), Q = Y + J * N, tt = U - J * G, et = X + Z * N, at = U - Z * G, it = j + q * N, st = U - q * G, nt = Math.hypot(et - Q, at - tt), ot = [ [ Q, tt ], [ et, at ], [ X, U ], [ Y, U ] ], lt = Math.min(...ot.map((t => t[0]))), rt = Math.min(...ot.map((t => t[1]))), dt = ot.map((([t, e]) => [ t - lt, e - rt ])), ct = R / F, pt = Math.max(0, (it - L) * k + st * F), mt = [], ht = [], ut = [], gt = (v - 1) / 2;
  for (let t = 0; t < v; t++) mt.push(ct + t * P), ht.push(pt + t * P), ut.push({
    step: t + 1,
    h: (t + 1) * b,
    toTop: Math.max(0, a - (t + 1) * b),
    isMid: t > gt - 1 && t < gt + 1
  });
  const ft = clamp(t.balusterWidthMm || 25, 6, 75), xt = clamp(Math.round(t.balustersPerTread || 2), 2, 4), bt = (s - ft * xt) / xt, vt = bt + ft, $t = T * vt, yt = t.centeredBalusters ? n + bt / 2 + ft / 2 : n + ft / 2, Mt = [];
  for (let e = 0; e < xt; e++) Mt.push(Math.max(ft / 2, yt + (t.balusterOffsetMm || 0) + e * vt));
  const wt = {
    enabled: t.showBalusters,
    valid: t.showBalusters && bt > 0,
    perT: xt,
    bW: ft,
    gap: Math.max(0, bt),
    centres: Math.max(0, vt),
    hInc: Math.max(0, $t),
    exceeds: bt > e.maxGap + .25,
    pos: Mt
  }, St = E / 1e3 * m, Ft = St + v * (.52 * r / 1e3 * (.65 * $ / 1e3) * .01 + d / 1e3 * (q / 1e3) * .02) * 7850 + 14, kt = [ {
    id: "riser",
    lbl: "Riser",
    act: fmtLen(b),
    req: `${fmtLen(e.minR)}–${fmtLen(e.maxR)}`,
    st: b > e.maxR + .25 || b < e.minR - .25 ? "fail" : b > e.maxR - 4 ? "warning" : "pass",
    src: "1. Total Rise / ± Rise",
    cellId: "scell-rise",
    paramKey: "totalRise"
  }, {
    id: "run",
    lbl: "Unit Run",
    act: fmtLen(s),
    req: `>= ${fmtLen(e.minT)}`,
    st: s < e.minT - .25 ? "fail" : "pass",
    src: "2. Unit Run",
    cellId: "scell-run",
    paramKey: "run"
  }, {
    id: "opengap",
    lbl: 'Open Gap (4")',
    act: fmtLen(D),
    req: "<= 101.6 mm",
    st: D > 101.85 ? "warning" : "pass",
    src: "2. Tread Thick",
    cellId: "scell-run",
    paramKey: "treadThick"
  }, {
    id: "ld",
    lbl: "Spine L/D",
    act: `L/D ${I.toFixed(1)}`,
    req: "<= 22 ideal (26 max)",
    st: I > 26 ? "fail" : I > 22 ? "warning" : "pass",
    src: "3. Spine Depth",
    cellId: "scell-spine",
    paramKey: "spineDepth"
  }, {
    id: "width",
    lbl: "Width",
    act: fmtLen(r),
    req: `>= ${fmtLen(e.minW)}`,
    st: r < e.minW - .5 ? "fail" : "pass",
    src: "3. Stair Width",
    cellId: "scell-spine",
    paramKey: "width"
  }, {
    id: "pitch",
    lbl: "Pitch / 2R+G",
    act: `${S.toFixed(1)}°`,
    req: `<= ${e.maxPitch}°`,
    st: S > e.maxPitch ? "fail" : C < 584 || C > 660 ? "warning" : "pass",
    src: "1. Rise + 2. Run",
    cellId: "scell-run",
    paramKey: "pitch"
  } ];
  wt.valid && kt.push({
    id: "bal",
    lbl: "Baluster Gap",
    act: fmtLen(wt.gap),
    req: `<= ${fmtLen(e.maxGap)}`,
    st: wt.exceeds ? "fail" : "pass",
    src: "4. Balusters",
    cellId: "scell-bal",
    paramKey: "baluster"
  });
  const Tt = kt.filter((t => "fail" === t.st)).length, Pt = kt.filter((t => "warning" === t.st)).length, Ct = Tt > 0 ? "fail" : Pt > 0 ? "warn" : "pass", Rt = "pass" === Ct ? `${e.name} Compliant · L/D ${I.toFixed(1)}` : "warn" === Ct ? `${e.name} Advisory (${Pt})` : `${e.name} Violation (${Tt} fail)`;
  return {
    totalRise: a,
    rises: x,
    runs: v,
    rise: b,
    run: s,
    overlap: n,
    treadDepth: $,
    spineGap: o,
    treadT: l,
    stairW: r,
    totalRun: y,
    footprint: M,
    angleRad: w,
    angleDeg: S,
    sinA: F,
    cosA: k,
    tanA: T,
    stepHyp: P,
    blondel: C,
    spineD: p,
    profLabel: h,
    spineFloorX: L,
    spineTopLen: E,
    spineBaseLen: W,
    floorSeatCut: B,
    topPlumbCut: A,
    ldRatio: I,
    openGap: D,
    brk: {
      ang: z,
      maxAng: O,
      w: d,
      ctr: q,
      front: J,
      back: Z,
      base: nt,
      topAng: 90 - z,
      botAng: Math.max(10, 90 - S + z),
      poly: dt
    },
    brkPts: ht,
    backPts: mt,
    vertHeights: ut,
    possibleRises: f,
    bal: wt,
    spineKg: St,
    totalKg: Ft,
    checks: kt,
    codeLevel: Ct,
    codeSummary: Rt
  };
}

function renderSteelElevSvg(t) {
  const e = steelParams.diagramLabel.trim() ? 52 : 28, a = t.runs * t.run, i = -t.run - t.overlap, s = Math.max(800, a - i), n = Math.min(800 / s, (560 - e - 72) / Math.max(500, t.totalRise)), o = e + t.totalRise * n - 332 * t.tanA < e + 206, l = o ? steelParams.diagramLabel.trim() ? 142 : 122 : e, r = Math.min(800 / s, (560 - l - 72) / Math.max(500, t.totalRise)), d = s * r, c = t.totalRise * r, p = 44 + Math.max(0, (800 - d) / 2), m = l + c, h = t => p + (t - i) * r, u = t => m - t * r, g = Math.max(20, t.runs * t.rise - t.treadT - t.spineGap), f = Math.max(0, g - t.spineD / t.cosA), x = a - g / t.tanA, b = a - f / t.tanA, v = g / t.sinA, $ = f / t.sinA, y = t.totalRise / t.sinA, M = a - i, w = a - x, S = a - b, F = h(a), k = h(i), T = h(x), P = m, C = F, R = u(g), L = h(b), E = u(f), B = t.brk.ang * Math.PI / 180, A = Math.sin(B), W = Math.cos(B), I = t.openGap > 100, D = t.run * r, O = t.rise * r, z = Math.max(1, Math.ceil(46 / Math.max(8, D))), H = Math.max(1, Math.ceil(36 / Math.max(5, O))), N = t.spineD * r, G = N < 18, U = G ? .68 : .62, j = T + (C - T) * U + (G ? N + 16 : .52 * N) * t.sinA, V = P + (R - P) * U + (G ? N + 16 : .52 * N) * t.cosA, K = G ? .42 : .5, q = L + (C - L) * K, _ = m + (E - m) * K, Y = k + .72 * (h(a - t.overlap) - k), X = m + .72 * (u(t.totalRise) - m), J = T + .22 * (C - T) + (G ? N + 14 : .68 * N) * t.sinA, Z = P + .22 * (R - P) + (G ? N + 14 : .68 * N) * t.cosA;
  let Q = "";
  for (let e = 0; e < t.runs; e++) {
    const a = (e + 1) * t.run, i = a - t.treadDepth, s = (e + 1) * t.rise, n = s - t.treadT;
    if (steelParams.drawBrackets) {
      const i = a - t.treadDepth / 2, s = t.brk.w / 2, o = i - s / W, l = i + s / W, r = l + t.brk.back * A, d = Math.max(0, n - t.brk.back * W), c = o + t.brk.front * A, p = Math.max(0, n - t.brk.front * W), g = i + t.brk.ctr * A, f = Math.max(0, n - t.brk.ctr * W), b = Math.max(0, Math.hypot(g - x, f)), v = h(g), $ = u(f), y = $ < m - 46 && v < F - 36, M = Math.hypot(v - j, $ - V) > 62 && Math.hypot(v - J, $ - Z) > 48 && Math.hypot(v - q, $ - _) > 62;
      if (Q += `<polygon points="${h(o).toFixed(1)},${u(n).toFixed(1)} ${h(l).toFixed(1)},${u(n).toFixed(1)} ${h(r).toFixed(1)},${u(d).toFixed(1)} ${h(c).toFixed(1)},${u(p).toFixed(1)}" fill="${steelParams.colorMode ? "#E2E8F0" : "#F1F5F9"}" stroke="#475569" stroke-width="0.95"/>`, 
      Q += `<line x1="${h(i).toFixed(1)}" y1="${u(n).toFixed(1)}" x2="${v.toFixed(1)}" y2="${$.toFixed(1)}" stroke="#64748B" stroke-width="0.8" stroke-dasharray="2.5 2"/>`, 
      steelParams.showDimensions && e % z == 0 && y && M) {
        const e = v + 3, a = $ + 11;
        Q += `<text x="${e.toFixed(1)}" y="${a.toFixed(1)}" font-size="8" font-weight="700" fill="#1E293B" class="mono" transform="rotate(${(90 - t.angleDeg).toFixed(1)} ${e.toFixed(1)} ${a.toFixed(1)})">${fmtShort(b)}</text>`;
      }
    }
    Q += `<rect x="${h(i).toFixed(1)}" y="${u(s).toFixed(1)}" width="${(t.treadDepth * r).toFixed(1)}" height="${Math.max(3, t.treadT * r).toFixed(1)}" fill="${steelParams.colorMode ? "url(#stTread)" : "#fff"}" stroke="#451A03" stroke-width="1.2"/>`;
  }
  let tt = "";
  if (steelParams.showDimensions && t.runs >= 2) {
    const e = t.runs, a = Math.min(e - 1, H > 1 ? Math.max(2, H) : 1), i = Math.min(e, a + H), s = Math.min(e, i + H), n = Math.min(e, s + H), o = u((a + 1) * t.rise - t.treadT), l = u(a * t.rise), d = Math.max(4, l - o), c = h(a * t.run - t.overlap / 2), p = (o + l) / 2, m = Math.min(d / 2, 22), g = h(i * t.run - t.treadDepth), f = h(i * t.run), x = u(i * t.rise), b = i * t.run - t.treadDepth / 2, v = i * t.rise - t.treadT, $ = b + t.brk.ctr * A, y = Math.max(0, v - t.brk.ctr * W), M = h(s * t.run - t.treadDepth), w = u(s * t.rise), S = Math.max(4, t.treadT * r);
    let F = "";
    if (n >= 2 && n <= e && n > s && t.overlap > 0) {
      const e = h(n * t.run - t.treadDepth), a = h((n - 1) * t.run), i = u(n * t.rise - t.treadT), s = u((n - 1) * t.rise);
      F = `<rect x="${Math.min(e, a).toFixed(1)}" y="${i.toFixed(1)}" width="${Math.max(3, Math.abs(a - e)).toFixed(1)}" height="${Math.max(4, s - i).toFixed(1)}" fill="#86EFAC" fill-opacity="0.6" stroke="#16A34A" stroke-width="0.8"/><line x1="${e.toFixed(1)}" y1="${(i - 14).toFixed(1)}" x2="${e.toFixed(1)}" y2="${i.toFixed(1)}" stroke="#16A34A" stroke-width="0.75"/><line x1="${a.toFixed(1)}" y1="${(i - 14).toFixed(1)}" x2="${a.toFixed(1)}" y2="${i.toFixed(1)}" stroke="#16A34A" stroke-width="0.75"/><line x1="${e.toFixed(1)}" y1="${(i - 9).toFixed(1)}" x2="${a.toFixed(1)}" y2="${(i - 9).toFixed(1)}" stroke="#16A34A" stroke-width="1"/><text x="${(Math.min(e, a) - 5).toFixed(1)}" y="${(i - 6).toFixed(1)}" text-anchor="end" font-size="8.5" font-weight="800" fill="#166534" stroke="#fff" stroke-width="3" paint-order="stroke">Overlap ${fmtShort(t.overlap)} ↔</text>`;
    }
    tt = `<g class="mono"><circle cx="${c.toFixed(1)}" cy="${p.toFixed(1)}" r="${m.toFixed(1)}" fill="${I ? "#FECACA" : "#BBF7D0"}" fill-opacity="0.65" stroke="${I ? "#DC2626" : "#16A34A"}" stroke-width="1"/><line x1="${(c - m - 6).toFixed(1)}" y1="${o.toFixed(1)}" x2="${(c + 4).toFixed(1)}" y2="${o.toFixed(1)}" stroke="${I ? "#DC2626" : "#15803D"}" stroke-width="0.7" stroke-dasharray="2 2"/><line x1="${(c - m - 6).toFixed(1)}" y1="${l.toFixed(1)}" x2="${(c + 4).toFixed(1)}" y2="${l.toFixed(1)}" stroke="${I ? "#DC2626" : "#15803D"}" stroke-width="0.7" stroke-dasharray="2 2"/><line x1="${c.toFixed(1)}" y1="${o.toFixed(1)}" x2="${c.toFixed(1)}" y2="${l.toFixed(1)}" stroke="${I ? "#DC2626" : "#15803D"}" stroke-width="1"/><text x="${(c - m - 8).toFixed(1)}" y="${(p + 3).toFixed(1)}" text-anchor="end" font-size="8.5" font-weight="800" fill="${I ? "#B91C1C" : "#166534"}" stroke="#fff" stroke-width="3" paint-order="stroke">Gap ${fmtShort(t.openGap)} ↕</text>${i > a ? `<line x1="${g.toFixed(1)}" y1="${(x - 2).toFixed(1)}" x2="${g.toFixed(1)}" y2="${(x - 15).toFixed(1)}" stroke="#64748B" stroke-width="0.75"/><line x1="${f.toFixed(1)}" y1="${(x - 2).toFixed(1)}" x2="${f.toFixed(1)}" y2="${(x - 15).toFixed(1)}" stroke="#64748B" stroke-width="0.75"/><line x1="${g.toFixed(1)}" y1="${(x - 10).toFixed(1)}" x2="${f.toFixed(1)}" y2="${(x - 10).toFixed(1)}" stroke="#0F172A" stroke-width="0.8"/><text x="${((g + f) / 2).toFixed(1)}" y="${(x - 13).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0F172A" stroke="#fff" stroke-width="2.5" paint-order="stroke">← Tread ${fmtShort(t.treadDepth)} →</text>` : ""}\n        ${steelParams.drawBrackets && O >= 16 ? `<text x="${(h($) + 12).toFixed(1)}" y="${(u(y) - 5).toFixed(1)}" font-size="8.5" font-weight="800" fill="#0F4C81">${t.brk.botAng.toFixed(0)}°</text>` : ""}\n        ${s > i ? `<line x1="${(M - 14).toFixed(1)}" y1="${w.toFixed(1)}" x2="${M.toFixed(1)}" y2="${w.toFixed(1)}" stroke="#92400E" stroke-width="0.8"/><line x1="${(M - 14).toFixed(1)}" y1="${(w + S).toFixed(1)}" x2="${M.toFixed(1)}" y2="${(w + S).toFixed(1)}" stroke="#92400E" stroke-width="0.8"/><line x1="${(M - 10).toFixed(1)}" y1="${w.toFixed(1)}" x2="${(M - 10).toFixed(1)}" y2="${(w + S).toFixed(1)}" stroke="#92400E" stroke-width="1.2"/><text x="${(M - 17).toFixed(1)}" y="${(w + S / 2 + 3).toFixed(1)}" text-anchor="end" font-size="8.5" font-weight="800" fill="#92400E" stroke="#fff" stroke-width="3" paint-order="stroke">Thick ${fmtShort(t.treadT)}</text>` : ""}\n        ${F}</g>`;
  }
  const et = [ {
    y: u(t.totalRise),
    val: t.totalRise,
    xOff: 28,
    color: "#0F4C81"
  }, {
    y: R,
    val: g,
    xOff: 16,
    color: "#334155"
  }, {
    y: E,
    val: f,
    xOff: 4,
    color: "#64748B"
  } ].map((t => `<line x1="${F.toFixed(1)}" y1="${t.y.toFixed(1)}" x2="${(F + t.xOff + 8).toFixed(1)}" y2="${t.y.toFixed(1)}" stroke="#94A3B8" stroke-width="0.75"/><text x="${(F + t.xOff + 6).toFixed(1)}" y="${(t.y + 8).toFixed(1)}" font-size="10" font-weight="800" fill="${t.color}" transform="rotate(90 ${(F + t.xOff + 6).toFixed(1)} ${(t.y + 8).toFixed(1)})">← ${fmtShort(t.val)}</text>`)).join(""), at = [ {
    x: k,
    val: M,
    yOff: 40,
    color: "#0F4C81"
  }, {
    x: T,
    val: w,
    yOff: 26,
    color: "#334155"
  }, {
    x: L,
    val: S,
    yOff: 12,
    color: "#64748B"
  } ].map((t => `<line x1="${t.x.toFixed(1)}" y1="${m.toFixed(1)}" x2="${t.x.toFixed(1)}" y2="${(m + t.yOff + 4).toFixed(1)}" stroke="#94A3B8" stroke-width="0.75"/><text x="${(t.x + 5).toFixed(1)}" y="${(m + t.yOff + 2).toFixed(1)}" font-size="10" font-weight="800" fill="${t.color}">← ${fmtShort(t.val)}</text>`)).join(""), it = o ? `<g transform="translate(142,${steelParams.diagramLabel.trim() ? 26 : 8})" class="mono"><rect x="0" y="0" width="656" height="100" rx="7" fill="#fff" fill-opacity="0.96" stroke="#CBD5E1"/><line x1="328" y1="8" x2="328" y2="92" stroke="#E2E8F0"/><text x="12" y="17" font-size="10" font-weight="800" fill="#0F4C81">${t.runs} Runs of ${fmtLen(t.run)} · Total Run ${fmtLen(t.totalRun, !0)}</text><text x="12" y="32" font-size="10" font-weight="800" fill="#0F4C81">${t.rises} Rises of ${fmtLen(t.rise)} · Total Rise ${fmtLen(t.totalRise, !0)}</text><text x="12" y="47" font-size="9.5" font-weight="700" fill="#0F172A">Stair Angle: ${t.angleDeg.toFixed(1)}° · Tread Depth: ${fmtLen(t.treadDepth)}</text><text x="12" y="62" font-size="9.5" font-weight="700" fill="#334155">Tread Thick: ${fmtLen(t.treadT)} · Overlap (Nosing): ${fmtLen(t.overlap)}</text><text x="12" y="77" font-size="9.5" font-weight="800" fill="${I ? "#DC2626" : "#15803D"}">Gap Between Treads: ${fmtLen(t.openGap)}</text><text x="12" y="92" font-size="9.5" font-weight="700" fill="#64748B">Comfort (2R+G): ${fmtLen(t.blondel)} · Step Hyp: ${fmtLen(t.stepHyp)}</text><text x="340" y="17" font-size="10" font-weight="800" fill="#0F4C81">Steel Spine: ${fmtLen(t.spineTopLen, !0)} · Base ${fmtLen(t.spineBaseLen, !0)}</text><text x="340" y="32" font-size="9.5" font-weight="700" fill="${t.ldRatio > 26 ? "#DC2626" : "#334155"}">Spine: ${t.profLabel} · Stiffness L/D ${t.ldRatio.toFixed(1)}</text><text x="340" y="47" font-size="9.5" font-weight="700" fill="#334155">Tread Centre to Spine (Bracket): ${fmtLen(t.brk.ctr)}</text><text x="340" y="62" font-size="9.5" font-weight="700" fill="#334155">Bracket Edges: F ${fmtLen(t.brk.front)} / B ${fmtLen(t.brk.back)} · Base ${fmtLen(t.brk.base)}</text><text x="340" y="77" font-size="9.5" font-weight="700" fill="#334155">Bracket Width: ${fmtLen(t.brk.w)} · Spine Angle: ${t.brk.botAng.toFixed(1)}°</text><text x="340" y="92" font-size="10" font-weight="800" fill="#EA580C">Est. Steel Weight: ${Math.round(t.totalKg)} kg (~${Math.round(2.20462 * t.totalKg)} lbs)</text></g>` : `<g transform="translate(${(p + 6).toFixed(1)},${(l + 4).toFixed(1)})" class="mono"><rect x="0" y="0" width="318" height="192" rx="7" fill="#fff" fill-opacity="0.96" stroke="#CBD5E1"/><text x="10" y="16" font-size="10.5" font-weight="800" fill="#0F4C81">${t.runs} Runs of ${fmtLen(t.run)} · Total Run ${fmtLen(t.totalRun, !0)}</text><text x="10" y="31" font-size="10.5" font-weight="800" fill="#0F4C81">${t.rises} Rises of ${fmtLen(t.rise)} · Total Rise ${fmtLen(t.totalRise, !0)}</text><text x="10" y="47" font-size="10" font-weight="700" fill="#0F172A">Stair Angle: ${t.angleDeg.toFixed(1)}° · Tread Depth: ${fmtLen(t.treadDepth)}</text><text x="10" y="62" font-size="10" font-weight="700" fill="#334155">Tread Thick: ${fmtLen(t.treadT)} · Overlap (Nosing): ${fmtLen(t.overlap)}</text><text x="10" y="77" font-size="10" font-weight="700" fill="#0F4C81">Steel Spine: ${fmtLen(t.spineTopLen, !0)} · Base ${fmtLen(t.spineBaseLen, !0)}</text><text x="10" y="92" font-size="10" font-weight="700" fill="${t.ldRatio > 26 ? "#DC2626" : "#334155"}">Spine: ${t.profLabel} · Stiffness L/D ${t.ldRatio.toFixed(1)}</text><text x="10" y="107" font-size="10" font-weight="700" fill="#334155">Tread Centre to Spine (Bracket): ${fmtLen(t.brk.ctr)}</text><text x="10" y="122" font-size="10" font-weight="700" fill="#334155">Bracket Edges: F ${fmtLen(t.brk.front)} / B ${fmtLen(t.brk.back)} · Base ${fmtLen(t.brk.base)}</text><text x="10" y="137" font-size="10" font-weight="700" fill="#334155">Bracket Width: ${fmtLen(t.brk.w)} · Spine Angle: ${t.brk.botAng.toFixed(1)}°</text><text x="10" y="152" font-size="10" font-weight="800" fill="${I ? "#DC2626" : "#15803D"}">Gap Between Treads: ${fmtLen(t.openGap)}</text><text x="10" y="168" font-size="10" font-weight="800" fill="#EA580C">Est. Steel Weight: ${Math.round(t.totalKg)} kg (~${Math.round(2.20462 * t.totalKg)} lbs)</text><text x="10" y="183" font-size="9.5" font-weight="700" fill="#64748B">Comfort (2R+G): ${fmtLen(t.blondel)} · Step Hyp: ${fmtLen(t.stepHyp)}</text></g>`, st = `<defs><pattern id="stGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" stroke-width="0.9"/></pattern><linearGradient id="stBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#94A3B8"/><stop offset="50%" stop-color="#E2E8F0"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient><linearGradient id="stTread" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4A359"/><stop offset="100%" stop-color="#A67433"/></linearGradient></defs><rect width="940" height="560" fill="url(#stGrid)"/>${steelParams.diagramLabel.trim() ? `<text x="470" y="18" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F172A">${steelParams.diagramLabel.trim()}</text>` : ""}<line x1="${(k - 8).toFixed(1)}" y1="${m.toFixed(1)}" x2="${(F + 12).toFixed(1)}" y2="${m.toFixed(1)}" stroke="#1E293B" stroke-width="1.3"/><line x1="${F.toFixed(1)}" y1="${(u(t.totalRise) - 6).toFixed(1)}" x2="${F.toFixed(1)}" y2="${(m + 46).toFixed(1)}" stroke="#334155" stroke-width="1.2"/><rect x="${h(a - Math.max(24, t.overlap)).toFixed(1)}" y="${u(t.totalRise).toFixed(1)}" width="${Math.max(4, Math.max(24, t.overlap) * r).toFixed(1)}" height="${Math.max(4, t.treadT * r).toFixed(1)}" fill="${steelParams.colorMode ? "url(#stTread)" : "#fff"}" stroke="#451A03" stroke-width="1.1"/><line x1="${k.toFixed(1)}" y1="${m.toFixed(1)}" x2="${h(a - t.overlap).toFixed(1)}" y2="${u(t.totalRise).toFixed(1)}" stroke="#94A3B8" stroke-width="0.95" stroke-dasharray="4 3"/><polygon points="${T.toFixed(1)},${P.toFixed(1)} ${C.toFixed(1)},${R.toFixed(1)} ${C.toFixed(1)},${E.toFixed(1)} ${L.toFixed(1)},${m.toFixed(1)}" fill="${steelParams.colorMode ? "url(#stBeam)" : "#F8FAFC"}" stroke="#334155" stroke-width="1.5"/><line x1="${(T + .5 * t.spineD * t.sinA * r).toFixed(1)}" y1="${(P + .5 * t.spineD * t.cosA * r).toFixed(1)}" x2="${(C + .5 * t.spineD * t.sinA * r).toFixed(1)}" y2="${(R + .5 * t.spineD * t.cosA * r).toFixed(1)}" stroke="#94A3B8" stroke-width="0.8" stroke-dasharray="6 4"/>${Q}\n    ${tt}\n    ${it}<text x="${(k + 12).toFixed(1)}" y="${(m - 4).toFixed(1)}" font-size="10.5" font-weight="800" fill="#15803D" stroke="#fff" stroke-width="2.5" paint-order="stroke" class="mono">${t.angleDeg.toFixed(1)}°</text>${steelParams.showDimensions ? `<g class="mono"><text x="${(Y - 10).toFixed(1)}" y="${(X - 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A" transform="rotate(${(-t.angleDeg).toFixed(1)} ${(Y - 10).toFixed(1)} ${(X - 10).toFixed(1)})">← ${fmtShort(y)} →</text><g transform="translate(${j.toFixed(1)},${V.toFixed(1)}) rotate(${(-t.angleDeg).toFixed(1)})">${G ? "" : '<rect x="-42" y="-9" width="84" height="15" rx="3" fill="#fff" fill-opacity="0.9"/>'}<text x="0" y="2" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F4C81" ${G ? 'stroke="#fff" stroke-width="3" paint-order="stroke"' : ""}>← ${fmtShort(v)} →</text></g><text x="${(q + 12).toFixed(1)}" y="${(_ + 16).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#334155" transform="rotate(${(-t.angleDeg).toFixed(1)} ${(q + 12).toFixed(1)} ${(_ + 16).toFixed(1)})">← ${fmtShort($)} →</text><g transform="translate(${J.toFixed(1)},${Z.toFixed(1)}) rotate(${(-t.angleDeg).toFixed(1)})">${G ? "" : '<rect x="-24" y="-8" width="48" height="14" rx="3" fill="#fff" fill-opacity="0.9"/>'}<text x="0" y="2" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A" ${G ? 'stroke="#fff" stroke-width="3" paint-order="stroke"' : ""}>${fmtShort(t.spineD)} ↕</text></g>${et}\n        ${at}</g>` : ""}\n  `;
  return {
    vbW: 940,
    vbH: 560,
    innerSvg: st,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">${steelParams.diagramLabel.trim() || "STEEL SPINE MONO-STRINGER · SIDE ELEVATION"}</span><span class="mono" style="color:#475569">${t.rises}R @ ${fmtLen(t.rise)} · ${t.runs}T @ ${fmtLen(t.run)} · ${t.angleDeg.toFixed(1)}°</span></div><svg id="active-cad-svg" viewBox="0 0 940 560" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${st}</svg></div>`
  };
}

function renderSteelMarkoutSvg(t) {
  const e = 56, a = 808 / Math.max(400, t.spineTopLen), i = t.spineD * a, s = Math.max(220, i + 148), n = t.spineTopLen * a, o = t.spineD / t.tanA * a, l = t.spineD * t.tanA * a;
  let r = "";
  t.brkPts.forEach(((i, s) => {
    const n = e + i * a;
    r += `<line x1="${n}" y1="88" x2="${n}" y2="102" stroke="#EA580C" stroke-width="1.5"/>`, 
    (t.brkPts.length <= 16 || s % 2 == 0) && (r += `<text x="${n}" y="85" font-size="9.5" font-weight="800" fill="#EA580C" class="mono" transform="rotate(-55 ${n} 85)">${fmtShort(i)}</text>`);
  }));
  const d = `<rect width="920" height="${s}" fill="#fff"/><text x="${e + n / 2}" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F4C81" class="mono">← Overall Steel Spine Top Length ${fmtLen(t.spineTopLen, !0)} →</text><polygon points="56,96 ${e + n},96 ${e + n - l},${96 + i} ${e + o},${96 + i}" fill="${steelParams.colorMode ? "#CBD5E1" : "#fff"}" stroke="#0F4C81" stroke-width="1.8"/>${r}<text x="${e + n / 2}" y="${96 + i + 22}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F4C81" class="mono">← Base Soffit ${fmtLen(t.spineBaseLen, !0)} →</text><text x="46" y="${96 + i / 2 + 4}" text-anchor="end" font-size="10" font-weight="800" fill="#0F172A" class="mono">${fmtShort(t.spineD)}</text>`, c = Math.max(...t.brk.poly.map((t => t[0])), 60), p = Math.max(...t.brk.poly.map((t => t[1])), 60), m = Math.min(148 / c, 128 / p), h = c * m, u = (440 - h) / 2, g = 200, f = t.brk.poly.map((([t, e]) => `${(u + t * m).toFixed(1)},${(g - e * m).toFixed(1)}`)).join(" "), x = [ ...t.brk.poly ].sort(((t, e) => e[1] - t[1])).slice(0, 2).sort(((t, e) => t[0] - e[0])), b = [ ...t.brk.poly ].sort(((t, e) => t[1] - e[1])).slice(0, 2).sort(((t, e) => t[0] - e[0])), v = x[0] || [ 0, p ], $ = x[1] || [ c, p ], y = b[0] || [ 0, 0 ], M = b[1] || [ c, 0 ], w = u + v[0] * m, S = g - v[1] * m, F = u + $[0] * m, k = g - $[1] * m, T = u + M[0] * m, P = g - M[1] * m, C = u + y[0] * m, R = g - y[1] * m, L = (w + F) / 2, E = (C + T) / 2, B = (R + P) / 2, A = Math.max(8, Math.min(w, C) - 118), W = Math.min(338, Math.max(F, T) + 24), I = `<defs><pattern id="brkG" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M 16 0 L 0 0 0 16" fill="none" stroke="#F1F5F9" stroke-width="0.9"/></pattern></defs><rect width="440" height="266" fill="url(#brkG)"/><polygon points="${f}" fill="#E2E8F0" stroke="#0F4C81" stroke-width="2.2" stroke-linejoin="round"/><line x1="${L.toFixed(1)}" y1="${S.toFixed(1)}" x2="${E.toFixed(1)}" y2="${B.toFixed(1)}" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/><text x="${((L + E) / 2).toFixed(1)}" y="${((S + B) / 2 + 3).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#475569" stroke="#E2E8F0" stroke-width="3" paint-order="stroke" class="mono">Ctr ${fmtShort(t.brk.ctr)}</text><rect x="${(u - 22).toFixed(1)}" y="${(S - 12).toFixed(1)}" width="${(h + 44).toFixed(1)}" height="12" fill="#C29B61" fill-opacity="0.88" stroke="#451A03" stroke-width="1.2"/><line x1="${w.toFixed(1)}" y1="${(S - 14).toFixed(1)}" x2="${w.toFixed(1)}" y2="${(S - 30).toFixed(1)}" stroke="#0F4C81" stroke-width="0.9"/><line x1="${F.toFixed(1)}" y1="${(S - 14).toFixed(1)}" x2="${F.toFixed(1)}" y2="${(S - 30).toFixed(1)}" stroke="#0F4C81" stroke-width="0.9"/><line x1="${w.toFixed(1)}" y1="${(S - 23).toFixed(1)}" x2="${F.toFixed(1)}" y2="${(S - 23).toFixed(1)}" stroke="#0F4C81" stroke-width="1.2"/><text x="220" y="${(S - 32).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono">← Width ${fmtLen(t.brk.w)} → · Top Cut ${t.brk.topAng.toFixed(1)}°</text><line x1="${(w - 24).toFixed(1)}" y1="${S.toFixed(1)}" x2="${(w - 3).toFixed(1)}" y2="${S.toFixed(1)}" stroke="#0F4C81" stroke-width="0.85"/><line x1="${(C - 24).toFixed(1)}" y1="${R.toFixed(1)}" x2="${(C - 3).toFixed(1)}" y2="${R.toFixed(1)}" stroke="#0F4C81" stroke-width="0.85"/><line x1="${(Math.min(w, C) - 18).toFixed(1)}" y1="${S.toFixed(1)}" x2="${(Math.min(w, C) - 18).toFixed(1)}" y2="${R.toFixed(1)}" stroke="#0F4C81" stroke-width="1.2"/><rect x="${A.toFixed(1)}" y="${((S + R) / 2 - 15).toFixed(1)}" width="94" height="30" rx="5" fill="#fff" stroke="#93C5FD"/><text x="${(A + 47).toFixed(1)}" y="${((S + R) / 2 - 3).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#64748B" class="mono">Front Edge</text><text x="${(A + 47).toFixed(1)}" y="${((S + R) / 2 + 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono">${fmtLen(t.brk.front)}</text><line x1="${(F + 3).toFixed(1)}" y1="${k.toFixed(1)}" x2="${(F + 24).toFixed(1)}" y2="${k.toFixed(1)}" stroke="#0F4C81" stroke-width="0.85"/><line x1="${(T + 3).toFixed(1)}" y1="${P.toFixed(1)}" x2="${(T + 24).toFixed(1)}" y2="${P.toFixed(1)}" stroke="#0F4C81" stroke-width="0.85"/><line x1="${(Math.max(F, T) + 18).toFixed(1)}" y1="${k.toFixed(1)}" x2="${(Math.max(F, T) + 18).toFixed(1)}" y2="${P.toFixed(1)}" stroke="#0F4C81" stroke-width="1.2"/><rect x="${W.toFixed(1)}" y="${((k + P) / 2 - 15).toFixed(1)}" width="94" height="30" rx="5" fill="#fff" stroke="#93C5FD"/><text x="${(W + 47).toFixed(1)}" y="${((k + P) / 2 - 3).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#64748B" class="mono">Back Edge</text><text x="${(W + 47).toFixed(1)}" y="${((k + P) / 2 + 10).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F4C81" class="mono">${fmtLen(t.brk.back)}</text><line x1="${C.toFixed(1)}" y1="${(R + 7).toFixed(1)}" x2="${T.toFixed(1)}" y2="${(P + 7).toFixed(1)}" stroke="#EA580C" stroke-width="1.4" stroke-dasharray="4 2"/><rect x="102" y="220" width="236" height="26" rx="5" fill="#FFF7ED" stroke="#FDBA74"/><text x="220" y="237" text-anchor="middle" font-size="11" font-weight="800" fill="#EA580C" class="mono">Base Weld ${fmtLen(t.brk.base)} @ ${t.brk.botAng.toFixed(1)}°</text>`;
  return {
    vbW: 920,
    vbH: s,
    innerSvg: d,
    brkInner: I,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">1. SPINE MARK-OUT · BRACKET CENTERS &amp; BACK-OF-TREAD POINTS</span><div style="display:flex;gap:6px"><button class="pill-btn" onclick="copyText('${t.brkPts.map(fmtShort).join(", ")}')">Copy Bracket Pts</button><button class="pill-btn" onclick="copyText('${t.backPts.map(fmtShort).join(", ")}')">Copy Back Pts</button></div></div><svg id="active-cad-svg" viewBox="0 0 920 ${s}" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${d}</svg><div style="padding:8px 12px;background:#FFF7ED;font-size:11.5px;border-top:1px solid #FED7AA"><strong>To Center Base of Brackets:</strong> <span class="mono">${t.brkPts.map(fmtShort).join(", ")}</span></div><div style="padding:8px 12px;background:#F8FAFC;font-size:11.5px;border-top:1px solid #E2E8F0"><strong>To Back of Treads:</strong> <span class="mono">${t.backPts.map(fmtShort).join(", ")}</span></div></div><div class="card" style="margin-top:10px"><div class="p-cell-title" style="margin-bottom:6px">2. Vertical Running Heights — Floor to Top of Each Tread (Blue = Mid Landing)</div><div>${t.vertHeights.map((t => `<span class="chip mono ${t.isMid ? "mid" : ""}">#${t.step}: ${fmtShort(t.h)}</span>`)).join("")}</div></div><div class="card" style="margin-top:10px;display:grid;grid-template-columns:minmax(220px,1fr) minmax(280px,440px);align-items:center;gap:14px;border:1.5px dashed var(--blue);background:#F8FBFF"><div><span class="badge badge-orange" style="font-size:11px;padding:3px 9px">1:1 WELDED BRACKET TEMPLATE</span><div style="font-size:15px;font-weight:800;color:#0F172A;margin-top:6px">Under-Tread Saddle Bracket</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px"><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B">FRONT / BACK EDGE</div><div class="mono" style="font-size:13px;font-weight:800;color:#0F4C81">${fmtLen(t.brk.front)} / ${fmtLen(t.brk.back)}</div></div><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B">CENTER / WIDTH</div><div class="mono" style="font-size:13px;font-weight:800;color:#0F4C81">${fmtLen(t.brk.ctr)} × ${fmtLen(t.brk.w)}</div></div><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B">BASE WELD CUT</div><div class="mono" style="font-size:13px;font-weight:800;color:#EA580C">${fmtLen(t.brk.base)}</div></div><div style="background:#fff;border:1px solid #E2E8F0;border-radius:7px;padding:6px 8px"><div style="font-size:10px;font-weight:700;color:#64748B">TOP / BOT BEVEL</div><div class="mono" style="font-size:13px;font-weight:800;color:#047857">${t.brk.topAng.toFixed(1)}° / ${t.brk.botAng.toFixed(1)}°</div></div></div></div><div style="background:#fff;border:1px solid #CBD5E1;border-radius:9px;padding:6px"><svg viewBox="0 0 440 266" style="width:100%;height:auto;display:block">${I}</svg></div></div>`
  };
}

function renderSteelBalSvg(t) {
  if (!t.bal.valid) return {
    vbW: 860,
    vbH: 448,
    innerSvg: "",
    html: '<div class="card" style="text-align:center;padding:36px"><strong>Enable "Balusters on Treads" in Box 4 to inspect spindle layout.</strong></div>'
  };
  const e = Math.min(732 / Math.max(400, 2 * t.run + t.overlap + 20), 308 / Math.max(250, 1.9 * t.rise + t.treadT)), a = t.run * e, i = t.rise * e, s = t.overlap * e, n = Math.max(26, t.treadT * e), o = Math.max(8, t.bal.bW * e), l = t.bal.gap * e, r = a + s, d = (860 - (a + r)) / 2, c = d + a, p = 394 - n, m = Math.max(124, p - i), h = t.bal.pos[0] || 0, u = Math.max(0, h - t.bal.bW / 2);
  let g = "";
  [ 0, 1 ].forEach((a => {
    t.bal.pos.forEach(((i, s) => {
      const n = (0 === a ? d : c) + i * e, r = n - o / 2, h = 0 === a ? p : m, f = 0 === a && 0 === s, x = 0 === a && s < t.bal.pos.length - 1;
      g += `<rect x="${r.toFixed(1)}" y="${52..toFixed(1)}" width="${o.toFixed(1)}" height="${Math.max(12, h - 52).toFixed(1)}" fill="${steelParams.colorMode ? "url(#balMetal)" : "#F8FAFC"}" stroke="#64748B" stroke-width="1"/>`, 
      f && (g += `<line x1="${r.toFixed(1)}" y1="${36..toFixed(1)}" x2="${r.toFixed(1)}" y2="${50..toFixed(1)}" stroke="#0F4C81" stroke-width="0.9"/>`, 
      g += `<line x1="${(r + o).toFixed(1)}" y1="${36..toFixed(1)}" x2="${(r + o).toFixed(1)}" y2="${50..toFixed(1)}" stroke="#0F4C81" stroke-width="0.9"/>`, 
      g += `<line x1="${r.toFixed(1)}" y1="${42..toFixed(1)}" x2="${(r + o).toFixed(1)}" y2="${42..toFixed(1)}" stroke="#0F4C81" stroke-width="1.2"/>`, 
      g += `<text x="${n.toFixed(1)}" y="${32..toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F4C81" class="mono">← W ${fmtShort(t.bal.bW)} →</text>`, 
      g += `<text x="${((d + r) / 2).toFixed(1)}" y="${(p - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A" class="mono">← ${fmtShort(u)} →</text>`), 
      x && (g += `<text x="${(r + o + l / 2).toFixed(1)}" y="${(p - 8).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="${t.bal.exceeds ? "#DC2626" : "#047857"}" class="mono">← Gap ${fmtShort(t.bal.gap)} →</text>`), 
      0 === a && (g += `<line x1="${n.toFixed(1)}" y1="${p.toFixed(1)}" x2="${n.toFixed(1)}" y2="${(p + 12).toFixed(1)}" stroke="#fff" stroke-width="1.2"/>`, 
      g += `<text x="${(n - 4).toFixed(1)}" y="${(p + 14).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="800" fill="#fff" stroke="#451A03" stroke-width="0.35" paint-order="stroke" class="mono">← ${fmtShort(i)}</text>`);
    }));
  }));
  const f = (m + n + p) / 2, x = t.overlap > 0 ? `<rect x="${c.toFixed(1)}" y="${(m + n).toFixed(1)}" width="${Math.max(4, s).toFixed(1)}" height="${Math.max(10, p - (m + n)).toFixed(1)}" fill="#BBF7D0" fill-opacity="0.55"/><line x1="${c.toFixed(1)}" y1="${(m + n).toFixed(1)}" x2="${c.toFixed(1)}" y2="${p.toFixed(1)}" stroke="#16A34A" stroke-width="1" stroke-dasharray="4 3"/><line x1="${(d + r).toFixed(1)}" y1="${(m + n).toFixed(1)}" x2="${(d + r).toFixed(1)}" y2="${p.toFixed(1)}" stroke="#16A34A" stroke-width="1" stroke-dasharray="4 3"/><line x1="${c.toFixed(1)}" y1="${f.toFixed(1)}" x2="${(d + r).toFixed(1)}" y2="${f.toFixed(1)}" stroke="#15803D" stroke-width="1.4"/><text x="${((c + d + r) / 2).toFixed(1)}" y="${(f - 7).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#166534" stroke="#fff" stroke-width="3" paint-order="stroke" class="mono">← Overlap ${fmtShort(t.overlap)} →</text>` : "", b = d + r + (c + r - (d + r)) / 2, v = `<defs><pattern id="balGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" stroke-width="0.9"/></pattern><linearGradient id="balMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94A3B8"/><stop offset="38%" stop-color="#F8FAFC"/><stop offset="68%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#64748B"/></linearGradient><linearGradient id="balWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D4A359"/><stop offset="50%" stop-color="#B8823A"/><stop offset="100%" stop-color="#9A6627"/></linearGradient></defs><rect width="860" height="448" fill="url(#balGrid)"/><rect x="${d.toFixed(1)}" y="${p.toFixed(1)}" width="${r.toFixed(1)}" height="${n.toFixed(1)}" fill="${steelParams.colorMode ? "url(#balWood)" : "#fff"}" stroke="#451A03" stroke-width="1.5"/><rect x="${c.toFixed(1)}" y="${m.toFixed(1)}" width="${r.toFixed(1)}" height="${n.toFixed(1)}" fill="${steelParams.colorMode ? "url(#balWood)" : "#fff"}" stroke="#451A03" stroke-width="1.5"/>${x}\n    ${g}<text x="${(d + r / 2).toFixed(1)}" y="${(p + n - 5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" stroke="#451A03" stroke-width="0.35" paint-order="stroke" class="mono">← Tread ${fmtShort(t.treadDepth)} →</text><g transform="translate(${b.toFixed(1)},${(m + n + 22).toFixed(1)})" class="mono" text-anchor="middle"><text x="0" y="0" font-size="11.5" font-weight="800" fill="#0F4C81">Run ${fmtLen(t.run)}</text><text x="0" y="18" font-size="11" font-weight="700" fill="#1E293B">Tread Overlap ${fmtLen(t.overlap)}</text><text x="0" y="36" font-size="11" font-weight="700" fill="#1E293B">Tread Depth ${fmtLen(t.treadDepth)}</text><text x="0" y="54" font-size="11" font-weight="700" fill="#1E293B">Baluster Width ${fmtLen(t.bal.bW)}</text><text x="0" y="72" font-size="11" font-weight="800" fill="#0F172A">Centres ${fmtLen(t.bal.centres)}</text><text x="0" y="90" font-size="11" font-weight="800" fill="${t.bal.exceeds ? "#DC2626" : "#047857"}">Gaps ${fmtLen(t.bal.gap)}</text><text x="0" y="108" font-size="11" font-weight="700" fill="#1E293B">Stair Angle ${t.angleDeg.toFixed(1)}°</text></g><text x="430" y="432" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F172A" class="mono">Baluster Height Increment ${fmtLen(t.bal.hInc)} (each baluster higher than previous on same tread)</text>`;
  return {
    vbW: 860,
    vbH: 448,
    innerSvg: v,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">BALUSTERS ON FLOATING TREADS</span><span class="mono" style="color:#475569">${t.bal.perT}/T · GAP ${fmtLen(t.bal.gap)}</span></div><svg id="active-cad-svg" viewBox="0 0 860 448" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${v}</svg></div>`
  };
}

function buildSteelSpineShell() {
  const t = calcSteelSpine(steelParams), e = steelParams;
  return `<div class="param-deck"><div class="deck-topbar"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><div class="seg-group"><button class="seg-item ${"us-irc" === e.codePreset ? "active" : ""}" onclick="setSteelParam('codePreset','us-irc',true)">US IRC</button><button class="seg-item ${"us-ibc" === e.codePreset ? "active" : ""}" onclick="setSteelParam('codePreset','us-ibc',true)">US IBC</button><button class="seg-item ${"uk-part-k" === e.codePreset ? "active" : ""}" onclick="setSteelParam('codePreset','uk-part-k',true)">UK Part K</button></div><label class="chk"><input type="checkbox" ${e.colorMode ? "checked" : ""} onchange="setSteelParam('colorMode',this.checked,false)"/> Colour</label><label class="chk"><input type="checkbox" ${e.drawBrackets ? "checked" : ""} onchange="setSteelParam('drawBrackets',this.checked,false)"/> Brackets</label><label class="chk"><input type="checkbox" ${e.showDimensions ? "checked" : ""} onchange="setSteelParam('showDimensions',this.checked,false)"/> Dims</label></div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><input class="ctrl-txt" type="text" placeholder="Label diagram..." value="${e.diagramLabel.replace(/"/g, "&quot;")}" oninput="setSteelParam('diagramLabel',this.value,false)"/><select class="ctrl-select mono" style="width:auto" onchange="setSteelParam('wastePct',Number(this.value),false)">${[ 0, 5, 10, 15, 20 ].map((t => `<option value="${t}" ${e.wastePct === t ? "selected" : ""}>+${t}% Waste</option>`)).join("")}</select></div></div>\n<div class="param-matrix">\x3c!-- BOX 1: VERTICAL RISE --\x3e<div class="p-cell" id="scell-rise"><div class="p-cell-title"><span>1. Vertical Rise &amp; Rise Options<span id="sbadge-totalRise"></span></span><span class="mono" id="sval-rise-sum" style="color:var(--blue)">${t.rises} Rises @ ${fmtLen(t.rise)}</span></div><div class="s-row"><div class="s-head"><span>Total Rise (Floor to Floor)</span><span class="s-val mono" id="sval-totalRiseMm">${fmtLen(e.totalRiseMm, !0)}</span></div><input type="range" class="cad-slider" min="600" max="6000" step="10" value="${e.totalRiseMm}" oninput="slideSteel('totalRiseMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1.25fr auto;gap:5px;align-items:center"><select class="ctrl-select mono" title="Ideal Rise" onchange="steelParams.idealRiseMm=Number(this.value);steelParams.selectedRiserCount=null;updateSteelOutputsOnly()">${[ 115, 125, 135, 145, 155, 165, 170, 175, 180, 185, 190, 200, 210, 220 ].map((t => `<option value="${t}" ${e.idealRiseMm === t ? "selected" : ""}>Ideal ${fmtLen(t)}</option>`)).join("")}</select><select class="ctrl-select mono" id="ssel-possible-rises" title="Rise Options" onchange="steelParams.selectedRiserCount=Number(this.value);updateSteelOutputsOnly()">${t.possibleRises.map((e => `<option value="${e.count}" ${e.count === t.rises ? "selected" : ""}>${e.count} @ ${fmtLen(e.rise)} = ${e.ang.toFixed(1)}°</option>`)).join("")}</select><div style="display:flex;gap:3px"><button class="ctrl-btn" title="-1 Rise" onclick="stepSteelRiser(-1)">− Rise</button><button class="ctrl-btn" title="+1 Rise" onclick="stepSteelRiser(1)">+ Rise</button></div></div></div>\n\x3c!-- BOX 2: RUN, OVERLAP & FLOATING TREADS --\x3e<div class="p-cell" id="scell-run"><div class="p-cell-title"><span>2. Run, Overlap &amp; Floating Treads<span id="sbadge-run"></span></span><span class="mono" id="sval-run-sum" style="color:var(--blue)">Tread ${fmtLen(t.treadDepth)} · ${t.angleDeg.toFixed(1)}°</span></div><div class="s-row"><div class="s-head"><span>Unit Run (Going)</span><span class="s-val mono" id="sval-unitRunMm">${fmtLen(e.unitRunMm)}</span></div><input type="range" class="cad-slider" min="200" max="450" step="1" value="${e.unitRunMm}" oninput="slideSteel('unitRunMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;border-top:1px solid #E2E8F0;padding-top:4px"><div class="s-row"><div class="s-head"><span>Overlap</span><span class="s-val mono" id="sval-treadOverlapMm">${fmtShort(e.treadOverlapMm)}</span></div><input type="range" class="cad-slider" min="0" max="50" step="1" value="${e.treadOverlapMm}" oninput="slideSteel('treadOverlapMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Spine Gap</span><span class="s-val mono" id="sval-treadSpineGapMm">${fmtShort(e.treadSpineGapMm)}</span></div><input type="range" class="cad-slider" min="0" max="50" step="1" value="${e.treadSpineGapMm}" oninput="slideSteel('treadSpineGapMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Tread<span id="sbadge-treadThick"></span></span><span class="s-val mono" id="sval-treadThicknessMm">${fmtShort(e.treadThicknessMm)}</span></div><input type="range" class="cad-slider" min="25" max="100" step="1" value="${e.treadThicknessMm}" oninput="slideSteel('treadThicknessMm',Number(this.value))"/></div></div></div>\n\x3c!-- BOX 3: STEEL SPINE BEAM & WELDED BRACKET --\x3e<div class="p-cell" id="scell-spine"><div class="p-cell-title"><span>3. Steel Spine Beam &amp; Welded Bracket</span><span class="mono" style="color:var(--orange)" id="sval-spine-sum">L/D ${t.ldRatio.toFixed(1)} · ${Math.round(t.totalKg)} kg</span></div><div class="s-row"><div class="s-head"><div style="display:flex;align-items:center;gap:5px"><span>Spine Depth<span id="sbadge-spineDepth"></span></span><select class="ctrl-select mono" style="width:124px;height:20px;font-size:10px;padding:0 4px" onchange="pickSteelProfile(this.value)">${STEEL_PROFILES.map((t => `<option value="${t.id}" ${e.spineProfileId === t.id ? "selected" : ""}>${t.label}</option>`)).join("")}</select></div><span class="s-val mono" id="sval-spineDepthMm">${fmtLen(t.spineD)}</span></div><input type="range" class="cad-slider" id="srng-spineD" min="100" max="350" step="2" value="${Math.round(t.spineD)}" oninput="steelParams.spineProfileId='custom';slideSteel('spineDepthMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;border-top:1px solid #E2E8F0;padding-top:4px"><div class="s-row"><div class="s-head"><span>Brk Ang</span><span class="s-val mono" style="color:var(--orange)" id="sval-bracketAngleDeg">${t.brk.ang.toFixed(0)}°</span></div><input type="range" class="cad-slider" min="0" max="${t.brk.maxAng}" step="1" value="${t.brk.ang}" oninput="slideSteel('bracketAngleDeg',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Brk W</span><span class="s-val mono" id="sval-bracketWidthMm">${fmtShort(e.bracketWidthMm)}</span></div><input type="range" class="cad-slider" min="50" max="150" step="2" value="${e.bracketWidthMm}" oninput="slideSteel('bracketWidthMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Width<span id="sbadge-width"></span></span><span class="s-val mono" id="sval-stairWidthMm">${fmtShort(e.stairWidthMm)}</span></div><input type="range" class="cad-slider" min="600" max="2400" step="10" value="${e.stairWidthMm}" oninput="slideSteel('stairWidthMm',Number(this.value))"/></div></div></div>\n\x3c!-- BOX 4: BALUSTERS ON TREADS --\x3e<div class="p-cell" id="scell-bal"><div class="p-cell-title"><label class="chk"><input type="checkbox" ${e.showBalusters ? "checked" : ""} onchange="setSteelParam('showBalusters',this.checked,true)"/> 4. Balusters on Treads<span id="sbadge-baluster"></span></label><span class="badge badge-orange mono" style="font-size:10px;padding:1px 6px" id="sval-bal-sum">${t.bal.valid ? `Gap ${fmtLen(t.bal.gap)}` : "Off"}</span></div>${e.showBalusters ? `<div style="display:flex;align-items:center;gap:6px"><span style="font-size:10.5px;font-weight:700;color:#1E293B">Width</span><input type="range" class="cad-slider" min="6" max="75" step="1" value="${e.balusterWidthMm}" style="flex:1" oninput="slideSteel('balusterWidthMm',Number(this.value))"/><span class="s-val mono" id="sval-balusterWidthMm">${fmtLen(e.balusterWidthMm)}</span><div class="seg-group">${[ 2, 3, 4 ].map((t => `<button class="seg-item mono ${e.balustersPerTread === t ? "active" : ""}" style="padding:2px 6px" onclick="setSteelParam('balustersPerTread',${t},true)">${t}/T</button>`)).join("")}</div></div><div style="display:flex;align-items:center;gap:6px;border-top:1px solid #E2E8F0;padding-top:4px"><label class="chk"><input type="checkbox" ${e.centeredBalusters ? "checked" : ""} onchange="setSteelParam('centeredBalusters',this.checked,false)"/> Centered</label><span style="font-size:10.5px;font-weight:700;color:#475569">Adjust ⇆</span><input type="range" class="cad-slider" min="-40" max="40" step="1" value="${e.balusterOffsetMm}" style="flex:1" oninput="slideSteel('balusterOffsetMm',Number(this.value))"/><span class="s-val mono" id="sval-balusterOffsetMm">${e.balusterOffsetMm >= 0 ? "+" : ""}${fmtShort(e.balusterOffsetMm)}</span></div>` : '<div style="font-size:10.5px;color:#64748B;padding:6px 0">Balusters disabled — enable checkbox to lay out spindles on floating treads.</div>'}</div></div>\n<div id="code-status-mount"></div></div>\n<div class="card" style="margin-bottom:10px"><div class="stage-bar"><div class="tab-group"><button class="tab-btn ${"elevation" === steelViewTab ? "active" : ""}" onclick="setSteelViewTab('elevation')">Elevation &amp; Steel Spine</button><button class="tab-btn ${"markout" === steelViewTab ? "active" : ""}" onclick="setSteelViewTab('markout')">Spine Mark-Out &amp; 1:1 Bracket</button><button class="tab-btn ${"balusters" === steelViewTab ? "active" : ""}" onclick="setSteelViewTab('balusters')">Balusters on Treads</button></div><div style="display:flex;gap:6px;align-items:center"><button class="pill-btn ${magEnabled ? "active" : ""}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? "Circular Lens ON" : "Circular Lens OFF"}</button></div></div>\n<div id="mag-bar-mount"></div><div class="svg-stage-wrap" id="svg-stage-wrap"><div id="stage-svg-mount"></div><div id="mag-loupe-mount"></div></div></div>\n<div class="card"><div class="stage-bar" style="margin-bottom:6px"><div class="tab-group"><button class="tab-btn ${"bom" !== resultTab ? "active" : ""}" onclick="resultTab='tape';renderFull()">Running Tape Marks</button><button class="tab-btn ${"bom" === resultTab ? "active" : ""}" onclick="resultTab='bom';renderFull()">Steel BOM &amp; Cut List</button></div><span style="font-size:11px;color:#64748B;font-weight:600">All Key Dimensions merged directly into CAD blueprint above</span></div><div id="results-mount"></div></div>`;
}

function updateSteelOutputsOnly() {
  const t = calcSteelSpine(steelParams), e = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  e("sval-rise-sum", `${t.rises} Rises @ ${fmtLen(t.rise)}`), e("sval-totalRiseMm", fmtLen(steelParams.totalRiseMm, !0)), 
  e("sval-run-sum", `Tread ${fmtLen(t.treadDepth)} · ${t.angleDeg.toFixed(1)}°`), 
  e("sval-unitRunMm", fmtLen(steelParams.unitRunMm)), e("sval-treadOverlapMm", fmtShort(steelParams.treadOverlapMm)), 
  e("sval-treadSpineGapMm", fmtShort(steelParams.treadSpineGapMm)), e("sval-treadThicknessMm", fmtShort(steelParams.treadThicknessMm)), 
  e("sval-spine-sum", `L/D ${t.ldRatio.toFixed(1)} · ${Math.round(t.totalKg)} kg`), 
  e("sval-spineDepthMm", fmtLen(t.spineD)), e("sval-bracketAngleDeg", `${t.brk.ang.toFixed(0)}°`), 
  e("sval-bracketWidthMm", fmtShort(steelParams.bracketWidthMm)), e("sval-stairWidthMm", fmtShort(steelParams.stairWidthMm)), 
  e("sval-bal-sum", t.bal.valid ? `Gap ${fmtLen(t.bal.gap)}` : "Off"), e("sval-balusterWidthMm", fmtLen(steelParams.balusterWidthMm)), 
  e("sval-balusterOffsetMm", `${steelParams.balusterOffsetMm >= 0 ? "+" : ""}${fmtShort(steelParams.balusterOffsetMm)}`);
  const a = document.getElementById("ssel-possible-rises");
  a && (a.innerHTML = t.possibleRises.map((e => `<option value="${e.count}" ${e.count === t.rises ? "selected" : ""}>${e.count} @ ${fmtLen(e.rise)} = ${e.ang.toFixed(1)}°</option>`)).join("")), 
  [ "totalRise", "run", "treadThick", "spineDepth", "width", "baluster" ].forEach((e => {
    const a = document.getElementById("sbadge-" + e);
    if (!a) return;
    const i = t.checks.find((t => (t.paramKey === e || "run" === e && "pitch" === t.paramKey) && "pass" !== t.st));
    a.innerHTML = i ? `<span class="param-err-tag ${i.st}">${"fail" === i.st ? "✕ IRC" : "⚠ IRC"}</span>` : "";
  }));
  const i = document.getElementById("code-status-mount");
  if (i) {
    const e = t.checks.filter((t => "pass" !== t.st)).map((t => `<button class="src-tag ${t.st}" onclick="event.stopPropagation();flashParamCell('${t.cellId}')">⚡ ${t.lbl} ← ${t.src}</button>`)).join(" ");
    i.innerHTML = `<div class="code-strip code-${t.codeLevel}"><div class="code-strip-head" onclick="toggleCodeDetails()"><span style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><span>${"pass" === t.codeLevel ? "✓" : "warn" === t.codeLevel ? "⚠" : "✕"} ${t.codeSummary}</span>${e}</span><span style="text-decoration:underline;white-space:nowrap">${showCodeDetails ? "Hide Checks ▴" : "Details ▾"}</span></div>${showCodeDetails ? `<div class="code-details">${t.checks.map((t => `<div class="code-check-item ${"fail" === t.st ? "is-fail" : "warning" === t.st ? "is-warning" : ""}"><div class="code-check-top"><span style="display:inline-flex;align-items:center;gap:5px;font-weight:800;color:#0F172A"><span class="dot ${t.st}"></span>${t.lbl}</span><strong class="mono" style="font-size:12px;color:${"fail" === t.st ? "#B91C1C" : "warning" === t.st ? "#B45309" : "#0F172A"}">${t.act}</strong></div><div class="code-check-bot"><button class="src-tag ${"pass" !== t.st ? t.st : ""}" onclick="flashParamCell('${t.cellId}')">← ${t.src}</button><span class="mono" style="font-size:10.5px;color:#64748B">${t.req}</span></div></div>`)).join("")}</div>` : ""}</div>`;
  }
  const s = document.getElementById("stage-svg-mount");
  if (s) {
    const e = "elevation" === steelViewTab ? renderSteelElevSvg(t) : "markout" === steelViewTab ? renderSteelMarkoutSvg(t) : renderSteelBalSvg(t);
    lastStageRender = {
      vbW: e.vbW,
      vbH: e.vbH,
      innerSvg: e.innerSvg
    }, s.innerHTML = e.html;
  }
  updateMagnifierOnly();
  const n = document.getElementById("results-mount");
  if (n) if ("bom" !== resultTab) n.innerHTML = `<table><thead><tr><th>Step</th><th>Bracket Center Tape</th><th>Back of Tread Tape</th><th>Height from Floor</th><th>Remaining to Top</th></tr></thead><tbody>${t.brkPts.map(((e, a) => `<tr><td class="mono"><strong>#${a + 1}</strong></td><td class="mono" style="color:var(--orange);font-weight:800">${fmtLen(e)}</td><td class="mono" style="color:var(--blue);font-weight:700">${fmtLen(t.backPts[a])}</td><td class="mono">${fmtLen((a + 1) * t.rise)}</td><td class="mono">${fmtLen(Math.max(0, t.totalRise - (a + 1) * t.rise))}</td></tr>`)).join("")}</tbody></table>`; else {
    const e = 1 + steelParams.wastePct / 100;
    n.innerHTML = `<table><thead><tr><th>Steel / Material Part</th><th>Specification</th><th>Qty (+${steelParams.wastePct}% Waste)</th></tr></thead><tbody><tr><td><strong>Central Steel Spine Beam</strong></td><td class="mono">${t.profLabel} · Top Len ${fmtLen(t.spineTopLen, !0)}</td><td class="mono" style="color:var(--orange);font-weight:800">1 × ${fmtLen(t.spineTopLen * e, !0)}</td></tr><tr><td><strong>Welded Saddle Brackets</strong></td><td class="mono">W ${fmtLen(t.brk.w)} × Ctr ${fmtLen(t.brk.ctr)} @ ${t.brk.ang}°</td><td class="mono" style="color:var(--orange);font-weight:800">${t.runs} brackets</td></tr><tr><td><strong>Floating Hardwood Treads</strong></td><td class="mono">${fmtLen(t.treadDepth)} × ${fmtLen(t.treadT)} × ${fmtLen(t.stairW)}</td><td class="mono" style="color:var(--orange);font-weight:800">${Math.ceil(t.runs * e)} treads</td></tr></tbody></table>`;
  }
}

function slideSteel(t, e) {
  steelParams[t] = e, "totalRiseMm" === t && (steelParams.selectedRiserCount = null), 
  updateSteelOutputsOnly();
}

function setSteelParam(t, e, a) {
  steelParams[t] = e, a ? renderFull() : updateSteelOutputsOnly();
}

function stepSteelRiser(t) {
  const e = calcSteelSpine(steelParams);
  steelParams.selectedRiserCount = clamp(e.rises + t, 2, 36), updateSteelOutputsOnly();
}

function pickSteelProfile(t) {
  steelParams.spineProfileId = t;
  const e = STEEL_PROFILES.find((e => e.id === t));
  if (e && "custom" !== t) {
    steelParams.spineDepthMm = e.depthMm;
    const t = document.getElementById("srng-spineD");
    t && (t.value = Math.round(e.depthMm));
  }
  updateSteelOutputsOnly();
}

function setSteelViewTab(t) {
  steelViewTab = t, magPinned = !1, magHovering = !1, renderFull();
}

const _origExportCompletePdf = exportCompletePdf;

exportCompletePdf = async function() {
  if ("steel-spine-stairs" !== activeTool) return _origExportCompletePdf();
  const t = document.getElementById("btn-download-pdf"), e = t ? t.textContent : "";
  t && (t.textContent = "⏳ Generating Steel PDF...", t.disabled = !0);
  try {
    const a = calcSteelSpine(steelParams), i = 1240, s = 1754, n = 52, o = i - 2 * n, l = (new Date).toISOString().slice(0, 10), r = "metric" === unitSystem ? "METRIC (mm)" : 'IMPERIAL (1/16")', d = steelParams.diagramLabel.trim() || "Steel Spine Mono-Stringer Engineering Blueprint", c = 3, p = t => {
      const e = document.createElement("canvas");
      e.width = i, e.height = s;
      const a = e.getContext("2d");
      return a.fillStyle = "#fff", a.fillRect(0, 0, i, s), a.strokeStyle = "#E2E8F0", 
      a.lineWidth = 1.5, a.beginPath(), a.moveTo(n, s - 52), a.lineTo(i - n, s - 52), 
      a.stroke(), a.fillStyle = "#64748B", a.font = "500 14.5px Inter, system-ui, sans-serif", 
      a.fillText("TrueScale CAD Steel Spine Blueprint · Verify all welds and L/D deflections with a licensed structural engineer.", n, s - 26), 
      a.textAlign = "right", a.fillText(`Page ${t} of ${c}`, i - n, s - 26), a.textAlign = "left", 
      {
        c: e,
        ctx: a
      };
    }, m = (t, e) => {
      t.fillStyle = "#0F4C81", t.fillRect(n, 38, o, 92), t.fillStyle = "#fff", t.font = "800 25px Inter, system-ui, sans-serif", 
      t.fillText(d.slice(0, 52), n + 22, 76), t.fillStyle = "#DBEAFE", t.font = "600 15px ui-monospace, Menlo, monospace", 
      t.fillText(e.slice(0, 74), n + 22, 108), t.textAlign = "right", t.fillStyle = "#fff", 
      t.font = "700 15.5px ui-monospace, Menlo, monospace", t.fillText(`${r} · ${l}`, i - n - 22, 74);
      const s = a.codeSummary.slice(0, 40);
      t.font = "800 13.5px Inter, system-ui, sans-serif";
      const c = Math.min(360, Math.max(240, t.measureText(s).width + 32));
      t.fillStyle = "pass" === a.codeLevel ? "#16A34A" : "warn" === a.codeLevel ? "#D97706" : "#DC2626", 
      t.fillRect(i - n - c - 20, 88, c, 30), t.fillStyle = "#fff", t.textAlign = "center", 
      t.fillText(s, i - n - c / 2 - 20, 108), t.textAlign = "left";
    }, h = (t, e, a, i, s, n, o) => {
      if (t.fillStyle = "#F8FAFC", t.strokeStyle = "#CBD5E1", t.lineWidth = 1.5, t.fillRect(a, i, s, n), 
      t.strokeRect(a, i, s, n), o && (t.fillStyle = "#0F4C81", t.font = "800 15px Inter, system-ui, sans-serif", 
      t.fillText(o, a + 14, i + 24)), !e) return;
      const l = o ? 32 : 8, r = Math.min((s - 16) / e.width, (n - l - 10) / e.height);
      t.drawImage(e, a + (s - e.width * r) / 2, i + l + (n - l - 10 - e.height * r) / 2, e.width * r, e.height * r);
    }, u = renderSteelElevSvg(a), g = renderSteelMarkoutSvg(a), f = a.bal.valid ? renderSteelBalSvg(a) : null, [x, b, v, $] = await Promise.all([ svgMarkupToImage(u.innerSvg, u.vbW, u.vbH), svgMarkupToImage(g.innerSvg, g.vbW, g.vbH), svgMarkupToImage(g.brkInner, 440, 250), f ? svgMarkupToImage(f.innerSvg, f.vbW, f.vbH) : Promise.resolve(null) ]), y = p(1);
    m(y.ctx, `${a.rises} Rises @ ${fmtLen(a.rise)} · ${a.runs} Treads @ ${fmtLen(a.run)} · ${a.profLabel} · L/D ${a.ldRatio.toFixed(1)}`), 
    h(y.ctx, x, n, 146, o, 630, "1. ELEVATION & STEEL SPINE MONO-STRINGER (WITH KEY DIMENSIONS)");
    let M = 804;
    y.ctx.fillStyle = "#0F4C81", y.ctx.font = "800 18px Inter, system-ui, sans-serif", 
    y.ctx.fillText("2. COMPLETE ADJUSTED STEEL SPINE PARAMETERS", n, M), M += 16;
    const w = [ [ "Total Rise", fmtLen(a.totalRise, !0) ], [ "Rises × Unit Rise", `${a.rises} × ${fmtLen(a.rise)}` ], [ "Unit Run / Tread Depth", `${fmtLen(a.run)} / ${fmtLen(a.treadDepth)}` ], [ "Overlap / Spine Gap", `${fmtLen(a.overlap)} / ${fmtLen(a.spineGap)}` ], [ "Tread Thickness / Width", `${fmtLen(a.treadT)} / ${fmtLen(a.stairW, !0)}` ], [ "Steel Spine Profile", `${a.profLabel} (${fmtLen(a.spineD)})` ], [ "Spine Top / Base Length", `${fmtLen(a.spineTopLen, !0)} / ${fmtLen(a.spineBaseLen, !0)}` ], [ "Stiffness L/D & Steel Wt", `L/D ${a.ldRatio.toFixed(1)} · ~${Math.round(a.totalKg)} kg` ], [ "Bracket Angle / Width", `${a.brk.ang}° / ${fmtLen(a.brk.w)}` ], [ "Bracket Front / Back / Base", `${fmtLen(a.brk.front)} / ${fmtLen(a.brk.back)} / ${fmtLen(a.brk.base)}` ], [ "Balusters on Treads", a.bal.valid ? `${a.bal.perT}/T · W ${fmtLen(a.bal.bW)} · Gap ${fmtLen(a.bal.gap)}` : "Disabled" ], [ "Pitch / Plumb / 2R+G", `${a.angleDeg.toFixed(1)}° / ${(90 - a.angleDeg).toFixed(1)}° / ${fmtLen(a.blondel)}` ] ], S = (o - 18) / 2;
    for (let t = 0; t < w.length; t += 2) {
      for (let e = 0; e < 2; e++) {
        const a = w[t + e];
        if (!a) continue;
        const i = n + e * (S + 18);
        y.ctx.fillStyle = t / 2 % 2 == 0 ? "#F8FAFC" : "#fff", y.ctx.strokeStyle = "#E2E8F0", 
        y.ctx.fillRect(i, M, S, 34), y.ctx.strokeRect(i, M, S, 34), y.ctx.fillStyle = "#475569", 
        y.ctx.font = "600 13px Inter, system-ui, sans-serif", y.ctx.fillText(a[0], i + 10, M + 22), 
        y.ctx.fillStyle = "#0F172A", y.ctx.font = "800 13.5px ui-monospace, Menlo, monospace", 
        y.ctx.textAlign = "right", y.ctx.fillText(a[1], i + S - 10, M + 22), y.ctx.textAlign = "left";
      }
      M += 36;
    }
    M += 26, y.ctx.fillStyle = "#0F4C81", y.ctx.font = "800 18px Inter, system-ui, sans-serif", 
    y.ctx.fillText("3. CODE COMPLIANCE VERIFICATION & CONTROLLING PARAMETERS", n, M), 
    M += 16, y.ctx.fillStyle = "#F1F5F9", y.ctx.fillRect(n, M, o, 30), y.ctx.fillStyle = "#475569", 
    y.ctx.font = "800 12.5px Inter, system-ui, sans-serif", y.ctx.fillText("CHECK", n + 12, M + 20), 
    y.ctx.fillText("STATUS", n + 210, M + 20), y.ctx.fillText("ACTUAL", n + 320, M + 20), 
    y.ctx.fillText("REQUIREMENT", n + 500, M + 20), y.ctx.fillText("CONTROLLING PARAMETER", n + 780, M + 20), 
    M += 32;
    for (const t of a.checks) y.ctx.fillStyle = "fail" === t.st ? "#FEF2F2" : "warning" === t.st ? "#FFFBEB" : "#fff", 
    y.ctx.strokeStyle = "#E2E8F0", y.ctx.fillRect(n, M, o, 34), y.ctx.strokeRect(n, M, o, 34), 
    y.ctx.fillStyle = "#0F172A", y.ctx.font = "700 13.5px Inter, system-ui, sans-serif", 
    y.ctx.fillText(t.lbl, n + 12, M + 22), y.ctx.fillStyle = "fail" === t.st ? "#DC2626" : "warning" === t.st ? "#D97706" : "#059669", 
    y.ctx.font = "800 13px ui-monospace, Menlo, monospace", y.ctx.fillText(t.st.toUpperCase(), n + 210, M + 22), 
    y.ctx.fillStyle = "#0F172A", y.ctx.fillText(t.act, n + 320, M + 22), y.ctx.fillStyle = "#475569", 
    y.ctx.fillText(t.req, n + 500, M + 22), y.ctx.fillStyle = "#0F4C81", y.ctx.fillText(`← ${t.src}`, n + 780, M + 22), 
    M += 35;
    const F = p(2);
    m(F.ctx, "FABRICATION DRAWINGS · SPINE MARK-OUT, 1:1 WELDED SADDLE BRACKET & BALUSTERS ON TREADS"), 
    h(F.ctx, b, n, 148, o, 320, "4. STEEL SPINE MARK-OUT DIAGRAM (BRACKET CENTERS & BACK OF TREADS)"), 
    h(F.ctx, v, n, 486, o, 460, "5. 1:1 UNDER-TREAD WELDED SADDLE BRACKET TEMPLATE"), 
    $ ? h(F.ctx, $, n, 964, o, 710, "6. BALUSTERS ON TREADS · SPINDLE SPACING & HEIGHT INCREMENT") : (F.ctx.fillStyle = "#F8FAFC", 
    F.ctx.strokeStyle = "#CBD5E1", F.ctx.fillRect(n, 964, o, 120), F.ctx.strokeRect(n, 964, o, 120), 
    F.ctx.fillStyle = "#64748B", F.ctx.font = "700 16px Inter, system-ui, sans-serif", 
    F.ctx.fillText("6. BALUSTERS ON TREADS — DISABLED IN CURRENT CONFIGURATION", n + 20, 1030));
    const k = p(3);
    m(k.ctx, "CUMULATIVE RUNNING TAPE MARKS · VERTICAL LANDING HEIGHTS & STEEL FABRICATION LIST");
    let T = 166;
    k.ctx.fillStyle = "#0F4C81", k.ctx.font = "800 18px Inter, system-ui, sans-serif", 
    k.ctx.fillText("7. RUNNING TAPE MARKS (HOOK TAPE AT FLOOR END OF SPINE)", n, T), 
    T += 18, k.ctx.fillStyle = "#F1F5F9", k.ctx.fillRect(n, T, o, 34), k.ctx.fillStyle = "#475569", 
    k.ctx.font = "800 13px Inter, system-ui, sans-serif", k.ctx.fillText("STEP", n + 14, T + 22), 
    k.ctx.fillText("BRACKET CENTER TAPE", n + 150, T + 22), k.ctx.fillText("BACK OF TREAD TAPE", n + 430, T + 22), 
    k.ctx.fillText("HEIGHT FROM FLOOR", n + 710, T + 22), k.ctx.fillText("REMAINING TO TOP", n + 950, T + 22), 
    T += 36;
    const P = Math.min(a.brkPts.length, 28);
    for (let t = 0; t < P; t++) {
      const e = a.vertHeights[t];
      k.ctx.fillStyle = t % 2 == 0 ? "#fff" : "#F8FAFC", k.ctx.strokeStyle = "#E2E8F0", 
      k.ctx.fillRect(n, T, o, 32), k.ctx.strokeRect(n, T, o, 32), k.ctx.fillStyle = "#0F172A", 
      k.ctx.font = "700 13.5px ui-monospace, Menlo, monospace", k.ctx.fillText(`Step #${t + 1}`, n + 14, T + 21), 
      k.ctx.fillStyle = "#C2410C", k.ctx.fillText(fmtLen(a.brkPts[t]), n + 150, T + 21), 
      k.ctx.fillStyle = "#0F4C81", k.ctx.fillText(fmtLen(a.backPts[t]), n + 430, T + 21), 
      k.ctx.fillStyle = "#0F172A", k.ctx.fillText(e ? fmtLen(e.h) : "-", n + 710, T + 21), 
      k.ctx.fillStyle = "#64748B", k.ctx.fillText(e ? fmtLen(e.toTop) : "-", n + 950, T + 21), 
      T += 33;
    }
    T += 28, k.ctx.fillStyle = "#F8FAFC", k.ctx.strokeStyle = "#CBD5E1", k.ctx.fillRect(n, T, o, 195), 
    k.ctx.strokeRect(n, T, o, 195), k.ctx.fillStyle = "#0F4C81", k.ctx.font = "800 16px Inter, system-ui, sans-serif", 
    k.ctx.fillText("8. QUICK FIELD NOTES & FABRICATION SUMMARY", n + 16, T + 30), k.ctx.fillStyle = "#C2410C", 
    k.ctx.font = "700 13.5px ui-monospace, Menlo, monospace", k.ctx.fillText(`Bracket Centers: ${a.brkPts.map(fmtShort).join(", ")}`.slice(0, 118), n + 16, T + 66), 
    k.ctx.fillStyle = "#0F4C81", k.ctx.fillText(`Back of Treads:  ${a.backPts.map(fmtShort).join(", ")}`.slice(0, 118), n + 16, T + 102), 
    k.ctx.fillStyle = "#334155", k.ctx.fillText(`Bracket Cuts:    Front ${fmtLen(a.brk.front)} · Back ${fmtLen(a.brk.back)} · Base ${fmtLen(a.brk.base)} · Top ${a.brk.topAng.toFixed(1)}° · Bot ${a.brk.botAng.toFixed(1)}°`, n + 16, T + 138), 
    k.ctx.fillStyle = "#0F172A", k.ctx.fillText(`Steel Spine:     ${a.profLabel} · Top ${fmtLen(a.spineTopLen, !0)} · Base ${fmtLen(a.spineBaseLen, !0)} · Est. Total Steel ~${Math.round(a.totalKg)} kg`, n + 16, T + 172);
    const C = [ y.c, F.c, k.c ].map((t => ({
      w: t.width,
      h: t.height,
      bytes: dataUrlToUint8Array(t.toDataURL("image/jpeg", .92))
    }))), R = new Blob([ buildPdfFromJpegPages(C) ], {
      type: "application/pdf"
    }), L = URL.createObjectURL(R), E = document.createElement("a");
    E.href = L, E.download = `TrueScale-Steel-Spine-${a.rises}R-${unitSystem}.pdf`, 
    document.body.appendChild(E), E.click(), E.remove(), setTimeout((() => URL.revokeObjectURL(L)), 4e3), 
    t && (t.textContent = "✓ PDF Downloaded!", setTimeout((() => {
      t.textContent = e, t.disabled = !1;
    }), 2200));
  } catch (a) {
    console.error("Steel PDF export failed:", a), t && (t.textContent = e, t.disabled = !1);
  }
};

const SPIRAL_CODE_PRESETS = {
  "us-irc": {
    name: "US IRC R311.7.10.1",
    maxRise: 241.3,
    minRise: 101.6,
    minWidth: 660.4,
    minWalk: 171.45,
    walkOff: 304.8,
    minHead: 1981.2,
    maxPitch: 42
  },
  "us-ibc": {
    name: "US IBC 1011.10",
    maxRise: 241.3,
    minRise: 101.6,
    minWidth: 660.4,
    minWalk: 190.5,
    walkOff: 304.8,
    minHead: 1981.2,
    maxPitch: 40
  },
  "uk-part-k": {
    name: "UK Part K / BS 5395-2",
    maxRise: 220,
    minRise: 150,
    minWidth: 600,
    minWalk: 145,
    walkOff: 300,
    minHead: 2e3,
    maxPitch: 42
  }
}, SPIRAL_DEFAULTS = {
  totalRiseMm: 3e3,
  idealRiseMm: 190,
  selectedRiserCount: null,
  insideRadiusMm: 60,
  treadLengthMm: 900,
  rotationDeg: 360,
  direction: "ccw",
  showTreadDepthAt: !1,
  treadDepthAtMm: 640,
  widenTreadEnabled: !1,
  widenTreadMm: 30,
  treadThicknessMm: 40,
  showTreadNumbers: !0,
  drawChords: !1,
  colorMode: !0,
  handrailSync: !0,
  hrFlatR: 2e3,
  hrRot: 180,
  hrHeight: 2800,
  codePreset: "us-irc",
  diagramLabel: "",
  wastePct: 10
};

let spiralParams = {
  ...SPIRAL_DEFAULTS
};

function escSvg(t) {
  return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function calcSpiralHandrail(t, e, a) {
  const i = clamp(t, 20, 2e4), s = clamp(e, 10, 1440), n = clamp(a, 0, 2e4), o = i * (s * Math.PI / 180), l = Math.hypot(o, n), r = l > 0 ? o / l : 1;
  return {
    flatR: i,
    rot: s,
    ht: n,
    arc: o,
    rollingR: r > .001 ? i / (r * r) : i,
    riseAng: o > 0 ? 180 * Math.atan2(n, o) / Math.PI : 0,
    len: l
  };
}

function calcSpiralStairs(t) {
  const e = clamp(t.totalRiseMm, 600, 12e3), a = clamp(t.idealRiseMm, 100, 250), i = clamp(Math.round(e / a), 3, 60), s = null !== t.selectedRiserCount ? clamp(Math.round(t.selectedRiserCount), 3, 60) : i, n = Math.max(2, s - 1), o = e / s, l = clamp(t.insideRadiusMm, 20, 2e3), r = 2 * l, d = clamp(t.treadLengthMm, 300, 3e3), c = l + d, p = 2 * c, m = clamp(t.rotationDeg, 60, 720), h = m * Math.PI / 180, u = m / n, g = h / n, f = g / 2, x = 2 * l * Math.sin(f), b = l * g, v = 2 * c * Math.sin(f), $ = c * g, y = c * (1 - Math.cos(f)), M = t.widenTreadEnabled ? clamp(t.widenTreadMm, 0, 250) : 0, w = g + (c > 0 ? M / c : 0), S = 2 * c * Math.sin(w / 2), F = l + clamp(t.treadDepthAtMm, 10, d), k = 2 * F * Math.sin(f), T = SPIRAL_CODE_PRESETS[t.codePreset] || SPIRAL_CODE_PRESETS["us-irc"], P = 2 * (l + Math.min(T.walkOff, d)) * Math.sin(f), C = 180 * Math.atan2(o, Math.max(.1, b)) / Math.PI, R = 180 * Math.atan2(o, Math.max(.1, $)) / Math.PI, L = n * o, E = Math.max(1, Math.floor(360 / Math.max(1, u))), B = clamp(t.treadThicknessMm, 10, 120), A = Math.max(0, (m >= 360 ? E * o : L) - B), W = l * h, I = c * h, D = Math.hypot(W, L), O = Math.hypot(I, L), z = calcSpiralHandrail(l, m, L), H = calcSpiralHandrail(c, m, L), N = t.handrailSync ? H : calcSpiralHandrail(t.hrFlatR, t.hrRot, t.hrHeight), G = [];
  for (let t = 1; t <= n; t++) G.push({
    step: t,
    inStr: t * (D / n),
    outStr: t * (O / n),
    plumb: t * o,
    level: t * (W / n)
  });
  const U = [];
  for (let t = Math.max(3, s - 3); t <= Math.min(60, s + 3); t++) U.push({
    count: t,
    rise: e / t
  });
  const j = [ {
    id: "riser",
    lbl: "Riser Height",
    act: fmtLen(o),
    req: `${fmtShort(T.minRise)}–${fmtLen(T.maxRise)}`,
    st: o > T.maxRise + .25 || o < T.minRise - .25 ? "fail" : o > T.maxRise - 8 ? "warning" : "pass",
    src: "1. Total Rise / ± Step",
    cellId: "spcell-rise",
    paramKey: "riser"
  }, {
    id: "width",
    lbl: "Clear Walk Width",
    act: fmtLen(d, !0),
    req: `>= ${fmtLen(T.minWidth)}`,
    st: d < T.minWidth - .5 ? "fail" : "pass",
    src: "2. Tread Length",
    cellId: "spcell-geom",
    paramKey: "width"
  }, {
    id: "walk",
    lbl: `Walkline @ ${fmtShort(T.walkOff)}`,
    act: fmtLen(P),
    req: `>= ${fmtLen(T.minWalk)}`,
    st: P < T.minWalk - .5 ? "fail" : "pass",
    src: "2. Rotation ° / Inside R",
    cellId: "spcell-tread",
    paramKey: "walk"
  }, {
    id: "head",
    lbl: "Headroom (360°)",
    act: fmtLen(A, !0),
    req: `>= ${fmtLen(T.minHead, !0)}`,
    st: A < T.minHead - 1 ? "fail" : A < T.minHead + 60 ? "warning" : "pass",
    src: "1. Rise / 2. Rotation °",
    cellId: "spcell-rise",
    paramKey: "head"
  }, {
    id: "pole",
    lbl: "Center Pole OD",
    act: fmtLen(r, !0),
    req: `>= ${fmtLen(89, !0)}`,
    st: r < 88 ? "warning" : "pass",
    src: "2. Inside Radius",
    cellId: "spcell-geom",
    paramKey: "pole"
  }, {
    id: "pitch",
    lbl: "Outer Stair Angle",
    act: `${R.toFixed(1)}°`,
    req: `<= ${T.maxPitch}°`,
    st: R > T.maxPitch ? "fail" : R > T.maxPitch - 4 ? "warning" : "pass",
    src: "2. Rotation ° / Tread Len",
    cellId: "spcell-geom",
    paramKey: "rot"
  } ], V = j.filter((t => "fail" === t.st)).length, K = j.filter((t => "warning" === t.st)).length, q = V > 0 ? "fail" : K > 0 ? "warn" : "pass", _ = "pass" === q ? `${T.name} Compliant` : "warn" === q ? `${T.name} Advisory (${K})` : `${T.name} Violation (${V} fail)`;
  return {
    totalRise: e,
    rises: s,
    treads: n,
    rise: o,
    rIn: l,
    dIn: r,
    tLen: d,
    rOut: c,
    dOut: p,
    rotDeg: m,
    stepDeg: u,
    stepRad: g,
    innerChord: x,
    innerArc: b,
    outerChord: v,
    outerArc: $,
    setOut: y,
    widRad: w,
    widOuterChord: S,
    depthR: F,
    depthChord: k,
    ircWalk: P,
    angIn: C,
    angOut: R,
    vertSep: L,
    headroom: A,
    thick: B,
    innerStr: D,
    outerStr: O,
    hrIn: z.rollingR,
    hrOut: H.rollingR,
    hrCustom: N,
    running: G,
    possibleRises: U,
    checks: j,
    codeLevel: q,
    codeSummary: _,
    codeName: T.name
  };
}

function renderSpiralTreadSvg(t, e = !0) {
  const a = t.stepRad / 2, i = t.rOut - t.rIn * Math.cos(a), s = Math.max(80, 2 * t.rOut * Math.sin(a)), n = Math.min(500 / Math.max(100, i), 210 / s), o = (760 - i * n) / 2 - t.rIn * Math.cos(a) * n - 16, l = 159, r = (t, e) => o + t * Math.cos(e) * n, d = (t, e) => l + t * Math.sin(e) * n, c = r(t.rIn, -a), p = d(t.rIn, -a), m = r(t.rIn, a), h = d(t.rIn, a), u = r(t.rOut, -a), g = d(t.rOut, -a), f = r(t.rOut, a), x = d(t.rOut, a), b = t.rIn * n, v = t.rOut * n, $ = `M ${c.toFixed(1)} ${p.toFixed(1)} L ${u.toFixed(1)} ${g.toFixed(1)} A ${v.toFixed(1)} ${v.toFixed(1)} 0 0 1 ${f.toFixed(1)} ${x.toFixed(1)} L ${m.toFixed(1)} ${h.toFixed(1)} A ${b.toFixed(1)} ${b.toFixed(1)} 0 0 0 ${c.toFixed(1)} ${p.toFixed(1)} Z`;
  let y = "";
  if (spiralParams.widenTreadEnabled && spiralParams.widenTreadMm > 0) {
    const e = t.widRad / 2;
    y = `<path d="M ${r(t.rIn, -e).toFixed(1)} ${d(t.rIn, -e).toFixed(1)} L ${r(t.rOut, -e).toFixed(1)} ${d(t.rOut, -e).toFixed(1)} A ${v.toFixed(1)} ${v.toFixed(1)} 0 0 1 ${r(t.rOut, e).toFixed(1)} ${d(t.rOut, e).toFixed(1)} L ${r(t.rIn, e).toFixed(1)} ${d(t.rIn, e).toFixed(1)} A ${b.toFixed(1)} ${b.toFixed(1)} 0 0 0 ${r(t.rIn, -e).toFixed(1)} ${d(t.rIn, -e).toFixed(1)} Z" fill="#DCFCE7" fill-opacity="0.35" stroke="#16A34A" stroke-width="1.4" stroke-dasharray="5 3"/>`;
  }
  const M = spiralParams.showTreadDepthAt ? `<line x1="${r(t.depthR, -a).toFixed(1)}" y1="${d(t.depthR, -a).toFixed(1)}" x2="${r(t.depthR, -a).toFixed(1)}" y2="${d(t.depthR, a).toFixed(1)}" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 3"/><rect x="${(r(t.depthR, -a) - 58).toFixed(1)}" y="${148..toFixed(1)}" width="116" height="22" rx="4" fill="#FFFFFF" fill-opacity="0.95" stroke="#0284C7"/><text x="${r(t.depthR, -a).toFixed(1)}" y="${163..toFixed(1)}" text-anchor="middle" font-size="10.2" font-weight="800" class="mono" fill="#0369A1">${escSvg(fmtLen(t.depthChord))}</text>` : "", w = (c + u) / 2, S = (p + g) / 2, F = 180 * Math.atan2(g - p, u - c) / Math.PI, k = r(t.rOut, 0), T = `<defs><pattern id="spTread-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.6"/></pattern><linearGradient id="spTread-wood" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0%" stop-color="#D9944A"/><stop offset="50%" stop-color="#B8732D"/><stop offset="100%" stop-color="#8C4F16"/></linearGradient></defs><rect width="760" height="310" fill="#FFFFFF"/><rect width="760" height="310" fill="url(#spTread-grid)"/>${y}<path d="${$}" fill="${spiralParams.colorMode ? "url(#spTread-wood)" : "#F8FAFC"}" stroke="#451A03" stroke-width="1.5"/><line x1="${r(t.rIn, 0).toFixed(1)}" y1="159" x2="${k.toFixed(1)}" y2="159" stroke="${spiralParams.colorMode ? "#FFF7ED" : "#94A3B8"}" stroke-dasharray="5 4"/><line x1="${u.toFixed(1)}" y1="${g.toFixed(1)}" x2="${f.toFixed(1)}" y2="${x.toFixed(1)}" stroke="${spiralParams.colorMode ? "#FFFFFF" : "#0F4C81"}" stroke-width="1.2" stroke-dasharray="4 3"/>${M}<text x="${w.toFixed(1)}" y="${(S - 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" class="mono" fill="#0F4C81" transform="rotate(${F.toFixed(1)} ${w.toFixed(1)} ${(S - 12).toFixed(1)})">← Tread Length ${escSvg(fmtShort(t.tLen))} →</text><text x="${(c - 14).toFixed(1)}" y="${163..toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="800" class="mono" fill="#0F172A">← ${escSvg(fmtShort(t.innerChord))} →</text><text x="${(u - 11).toFixed(1)}" y="${l.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="${spiralParams.colorMode ? "#FFFFFF" : "#0F172A"}" transform="rotate(90 ${(u - 11).toFixed(1)} ${l.toFixed(1)})">← ${escSvg(fmtShort(t.outerChord))} →</text><text x="${(k + 14).toFixed(1)}" y="${l.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81" transform="rotate(90 ${(k + 14).toFixed(1)} ${l.toFixed(1)})">Curved ${escSvg(fmtShort(t.outerArc))}</text><text x="${(k + 32).toFixed(1)}" y="${l.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" class="mono" fill="#EA580C" transform="rotate(90 ${(k + 32).toFixed(1)} ${l.toFixed(1)})">Set-out ${escSvg(fmtShort(t.setOut))}</text><text x="380" y="296" text-anchor="middle" font-size="10.8" font-weight="700" class="mono" fill="#475569">Step Angle ${t.stepDeg.toFixed(1)}° · Inner ${escSvg(fmtLen(t.innerChord))} · Outer Chord ${escSvg(fmtLen(t.outerChord))} · Curved ${escSvg(fmtLen(t.outerArc))} · Set-out ${escSvg(fmtLen(t.setOut))}${spiralParams.widenTreadEnabled ? ` · Widen +${escSvg(fmtShort(spiralParams.widenTreadMm))}` : ""}</text>`;
  return {
    vbW: 760,
    vbH: 310,
    innerSvg: T,
    html: e ? `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">1:1 SINGLE WEDGE TREAD TEMPLATE</span><span class="mono" style="color:#475569">CURVED ${fmtLen(t.outerArc)} · SET-OUT ${fmtLen(t.setOut)}</span></div><svg id="active-cad-svg" viewBox="0 0 760 310" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${T}</svg></div>` : `<svg viewBox="0 0 760 310" style="width:100%;height:auto;display:block">${T}</svg>`
  };
}

function renderSpiralPlanSvg(t) {
  const e = 380, a = 266, i = 212 / Math.max(100, t.rOut), s = Math.max(10, t.rIn * i), n = t.rOut * i, o = "cw" === spiralParams.direction ? 1 : -1, l = spiralParams.widenTreadEnabled ? Math.max(0, spiralParams.widenTreadMm) / Math.max(10, t.rOut) : 0;
  let r = "", d = "", c = "", p = "";
  for (let i = 0; i < t.treads; i++) {
    const m = i * t.stepDeg >= 360, h = m ? s + .72 * (n - s) : n, u = o * i * t.stepRad, g = o * (i + 1) * t.stepRad, f = (u + g) / 2, x = e + s * Math.cos(u), b = a + s * Math.sin(u), v = e + h * Math.cos(u), $ = a + h * Math.sin(u), y = e + h * Math.cos(g), M = a + h * Math.sin(g), w = e + s * Math.cos(g), S = a + s * Math.sin(g), F = o > 0 ? 1 : 0, k = o > 0 ? 0 : 1, T = Math.abs(t.stepRad) > Math.PI ? 1 : 0;
    if (r += `<path d="M ${x.toFixed(1)} ${b.toFixed(1)} L ${v.toFixed(1)} ${$.toFixed(1)} A ${h.toFixed(1)} ${h.toFixed(1)} 0 ${T} ${F} ${y.toFixed(1)} ${M.toFixed(1)} L ${w.toFixed(1)} ${S.toFixed(1)} A ${s.toFixed(1)} ${s.toFixed(1)} 0 ${T} ${k} ${x.toFixed(1)} ${b.toFixed(1)} Z" fill="${spiralParams.colorMode ? m ? "url(#spPlan-wIn)" : i % 2 == 0 ? "url(#spPlan-wA)" : "url(#spPlan-wB)" : m ? "#E2E8F0" : "#F8FAFC"}" stroke="${spiralParams.colorMode ? "#FFF7ED" : "#334155"}" stroke-width="1.2"/>`, 
    spiralParams.drawChords && (d += `<line x1="${v.toFixed(1)}" y1="${$.toFixed(1)}" x2="${y.toFixed(1)}" y2="${M.toFixed(1)}" stroke="#0F4C81" stroke-width="1.35" stroke-dasharray="4 2.5"/>`), 
    spiralParams.widenTreadEnabled && l > .002) {
      const t = g + o * l;
      c += `<line x1="${(e + s * Math.cos(t)).toFixed(1)}" y1="${(a + s * Math.sin(t)).toFixed(1)}" x2="${(e + h * Math.cos(t)).toFixed(1)}" y2="${(a + h * Math.sin(t)).toFixed(1)}" stroke="#16A34A" stroke-width="1.1" stroke-dasharray="3 2.5"/>`;
    }
    if (spiralParams.showTreadNumbers) {
      const t = e + (h - 18) * Math.cos(f), s = a + (h - 18) * Math.sin(f);
      p += `<text x="${t.toFixed(1)}" y="${(s + 4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="${spiralParams.colorMode ? "#FFFFFF" : "#0F172A"}">${i + 1}</text>`;
    }
  }
  const m = spiralParams.showTreadDepthAt ? (() => {
    const s = Math.min(n - 4, t.depthR * i);
    return `<circle cx="380" cy="266" r="${s.toFixed(1)}" fill="none" stroke="#0284C7" stroke-width="1.6" stroke-dasharray="6 4"/><rect x="${(e + .65 * s - 66).toFixed(1)}" y="${(a - .72 * s - 18).toFixed(1)}" width="132" height="20" rx="4" fill="#FFFFFF" fill-opacity="0.95" stroke="#0284C7"/><text x="${(e + .65 * s).toFixed(1)}" y="${(a - .72 * s - 4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" class="mono" fill="#0369A1">@ ${escSvg(fmtShort(spiralParams.treadDepthAtMm))}: ${escSvg(fmtLen(t.depthChord))}</text>`;
  })() : "", h = a + n + 24, u = a + n + 44, g = `<defs><pattern id="spPlan-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.6"/></pattern><radialGradient id="spPlan-wA" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#D9944A"/><stop offset="55%" stop-color="#B8732D"/><stop offset="100%" stop-color="#8C4F16"/></radialGradient><radialGradient id="spPlan-wB" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#CF893E"/><stop offset="55%" stop-color="#AD6824"/><stop offset="100%" stop-color="#824712"/></radialGradient><radialGradient id="spPlan-wIn" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#B45309"/></radialGradient></defs><rect width="760" height="560" fill="#FFFFFF"/><rect width="760" height="560" fill="url(#spPlan-grid)"/>${spiralParams.diagramLabel.trim() ? `<text x="380" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F4C81">${escSvg(spiralParams.diagramLabel.trim())}</text>` : ""}<rect x="20" y="28" width="218" height="44" rx="6" fill="#FFFFFF" fill-opacity="0.94" stroke="#CBD5E1"/><text x="30" y="46" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81">Vertical Separation ${escSvg(fmtShort(t.vertSep))}</text><text x="30" y="63" font-size="10.2" font-weight="700" class="mono" fill="#475569">Clear Headroom ${escSvg(fmtLen(t.headroom, !0))}</text><rect x="530" y="28" width="210" height="58" rx="6" fill="#FFFFFF" fill-opacity="0.94" stroke="#CBD5E1"/><text x="730" y="46" text-anchor="end" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81">${t.rises} Rises of ${escSvg(fmtLen(t.rise))}</text><text x="730" y="62" text-anchor="end" font-size="11" font-weight="700" class="mono" fill="#0F172A">Rotation ${t.rotDeg.toFixed(0)}° (${spiralParams.direction.toUpperCase()})</text><text x="730" y="78" text-anchor="end" font-size="11" font-weight="700" class="mono" fill="#EA580C">Tread ${escSvg(fmtShort(t.tLen))} · ${t.stepDeg.toFixed(1)}°/step</text>${r}${d}${c}${m}<circle cx="380" cy="266" r="${s.toFixed(1)}" fill="#FFFFFF" stroke="#0F4C81" stroke-width="2"/><line x1="380" y1="266" x2="${(e + s).toFixed(1)}" y2="266" stroke="#0F4C81" stroke-width="1.2"/>${p}<line x1="${(e - s).toFixed(1)}" y1="${h - 6}" x2="${(e - s).toFixed(1)}" y2="${h + 5}" stroke="#64748B"/><line x1="${(e + s).toFixed(1)}" y1="${h - 6}" x2="${(e + s).toFixed(1)}" y2="${h + 5}" stroke="#64748B"/><rect x="${346..toFixed(1)}" y="${(h - 9).toFixed(1)}" width="68" height="17" rx="3" fill="#FFFFFF" fill-opacity="0.96"/><text x="380" y="${h + 4}" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81">← ${escSvg(fmtShort(t.dIn))} →</text><line x1="${(e - n).toFixed(1)}" y1="${u - 12}" x2="${(e - n).toFixed(1)}" y2="${u + 6}" stroke="#64748B"/><line x1="${(e + n).toFixed(1)}" y1="${u - 12}" x2="${(e + n).toFixed(1)}" y2="${u + 6}" stroke="#64748B"/><line x1="${(e - n).toFixed(1)}" y1="${u}" x2="${332..toFixed(1)}" y2="${u}" stroke="#94A3B8"/><line x1="${428..toFixed(1)}" y1="${u}" x2="${(e + n).toFixed(1)}" y2="${u}" stroke="#94A3B8"/><text x="380" y="${u + 4}" text-anchor="middle" font-size="12" font-weight="800" class="mono" fill="#0F172A">← ${escSvg(fmtShort(t.dOut))} →</text>`, f = renderSpiralTreadSvg(t, !1);
  return {
    vbW: 760,
    vbH: 560,
    innerSvg: g,
    html: `<div class="svg-frame" style="margin-bottom:8px"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">SPIRAL STAIRCASE TOP PLAN (${t.rotDeg.toFixed(0)}° ${spiralParams.direction.toUpperCase()})</span><span class="mono" style="color:#475569">OD ${fmtLen(t.dOut, !0)} · POLE ${fmtLen(t.dIn, !0)}</span></div><svg id="active-cad-svg" viewBox="0 0 760 560" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${g}</svg></div><div class="svg-frame" style="padding:6px"><div class="svg-head" style="margin-bottom:4px"><span class="mono" style="font-weight:800;color:var(--blue)">1:1 SINGLE WEDGE TREAD PREVIEW</span><button class="ctrl-btn" onclick="setSpiralViewTab('tread')">Zoom Tread Template →</button></div>${f.html}</div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px 12px;margin-top:8px;padding:8px 12px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;font-size:11px" class="mono"><div>Rise: <strong style="color:var(--blue)">${fmtShort(t.totalRise)}</strong> · <strong>${t.rises}R</strong> @ ${fmtLen(t.rise)}</div><div>Runs: <strong style="color:#047857">${t.treads}</strong> (${fmtShort(t.innerChord)} in ~ ${fmtShort(t.outerChord)} out)</div><div>Angle: <strong style="color:#047857">In ${t.angIn.toFixed(1)}° ~ Out ${t.angOut.toFixed(1)}°</strong></div><div>Stringers: <strong style="color:var(--blue)">In ${fmtShort(t.innerStr)} · Out ${fmtShort(t.outerStr)}</strong></div><div>Handrail R: <strong style="color:#047857">In ${fmtShort(t.hrIn)} · Out ${fmtShort(t.hrOut)}</strong></div><div>Arc Template: <strong style="color:var(--orange)">H ${fmtShort(t.setOut)} × W ${fmtShort(t.outerChord)}</strong></div></div>`
  };
}

function renderSpiralElevSvg(t) {
  const e = 408 / Math.max(500, t.totalRise), a = Math.min(155 / Math.max(200, t.rOut), e), i = Math.max(6, t.rIn * a), s = "cw" === spiralParams.direction ? 1 : -1;
  let n = "";
  for (let i = 1; i <= t.treads; i++) {
    const o = 464 - i * t.rise * e, l = s * (i - .5) * t.stepRad, r = Math.cos(l) * t.rOut * a, d = Math.cos(l) * t.rIn * a, c = 205 + Math.min(d, r), p = Math.max(10, Math.abs(r - d)), m = Math.max(3.5, Math.min(8, spiralParams.treadThicknessMm * e));
    n += `<rect x="${c.toFixed(1)}" y="${o.toFixed(1)}" width="${p.toFixed(1)}" height="${m.toFixed(1)}" fill="${spiralParams.colorMode ? "#B8732D" : "#CBD5E1"}" stroke="#334155" stroke-width="0.9"/><text x="${(205 + .55 * (d + r)).toFixed(1)}" y="${(o - 3).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" class="mono" fill="#0F172A">${i}</text>`;
  }
  return {
    vbW: 460,
    vbH: 500,
    innerSvg: `<defs><linearGradient id="spElev-pole" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94A3B8"/><stop offset="45%" stop-color="#F1F5F9"/><stop offset="100%" stop-color="#64748B"/></linearGradient></defs><rect width="460" height="500" fill="#FFFFFF"/><text x="205" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0F4C81">Front Elevation · Rotation ${t.rotDeg.toFixed(0)}°</text><line x1="28" y1="56" x2="396" y2="56" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/><text x="235" y="50" font-size="10" font-weight="800" fill="#0F4C81">Upper Floor</text><line x1="28" y1="464" x2="396" y2="464" stroke="#334155" stroke-width="2"/><rect x="${(205 - i).toFixed(1)}" y="56" width="${(2 * i).toFixed(1)}" height="${408..toFixed(1)}" fill="url(#spElev-pole)" stroke="#334155" stroke-width="1.2"/>${n}<line x1="416" y1="56" x2="416" y2="464" stroke="#0F4C81" stroke-width="1.1"/><rect x="402" y="${226..toFixed(1)}" width="28" height="68" fill="#FFFFFF"/><text x="420" y="${260..toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81" transform="rotate(90 420 ${260..toFixed(1)})">← ${escSvg(fmtShort(t.totalRise))} →</text>`
  };
}

function renderSpiralStackSvg(t) {
  const e = 251, a = Math.max(18, t.dIn / Math.max(200, t.dOut) * 310), i = (310 - a) / 2, s = 398 / Math.max(1, t.rises);
  let n = "";
  for (let o = 1; o <= t.rises; o++) {
    const t = 454 - o * s;
    n += `<rect x="${96..toFixed(1)}" y="${t.toFixed(1)}" width="${i.toFixed(1)}" height="${s.toFixed(1)}" fill="#FFFFFF" stroke="#475569" stroke-width="0.9"/><rect x="${(e + a / 2).toFixed(1)}" y="${t.toFixed(1)}" width="${i.toFixed(1)}" height="${s.toFixed(1)}" fill="#FFFFFF" stroke="#475569" stroke-width="0.9"/><text x="${(96 + i / 2).toFixed(1)}" y="${(t + s / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="${s < 16 ? 8.5 : 10.5}" font-weight="800" class="mono" fill="#0F4C81">${o}</text>`;
  }
  return {
    vbW: 460,
    vbH: 500,
    innerSvg: `<rect width="460" height="500" fill="#FFFFFF"/><text x="251" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0F4C81">Riser Stack &amp; Overall Envelope</text><text x="${(96 + i / 2).toFixed(1)}" y="46" text-anchor="middle" font-size="10.5" font-weight="800" class="mono" fill="#0F172A">← ${escSvg(fmtShort(t.tLen))} →</text><text x="${e.toFixed(1)}" y="46" text-anchor="middle" font-size="10.5" font-weight="800" class="mono" fill="#0F4C81">← ${escSvg(fmtShort(t.dIn))} →</text><text x="${(e + a / 2 + i / 2).toFixed(1)}" y="46" text-anchor="middle" font-size="10.5" font-weight="800" class="mono" fill="#0F172A">← ${escSvg(fmtShort(t.tLen))} →</text>${n}<rect x="${(e - a / 2).toFixed(1)}" y="56" width="${a.toFixed(1)}" height="${398..toFixed(1)}" fill="#F1F5F9" stroke="#0F4C81" stroke-width="1.2"/><line x1="72" y1="56" x2="72" y2="454" stroke="#0F4C81" stroke-width="1.1"/><rect x="58" y="${221..toFixed(1)}" width="28" height="68" fill="#FFFFFF"/><text x="76" y="${255..toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81" transform="rotate(90 76 ${255..toFixed(1)})">← ${escSvg(fmtShort(t.totalRise))} →</text><text x="${e.toFixed(1)}" y="476" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F172A">← ${escSvg(fmtShort(t.dOut))} →</text>`
  };
}

function renderSpiralElevPair(t) {
  const e = renderSpiralElevSvg(t), a = renderSpiralStackSvg(t);
  return {
    vbW: e.vbW,
    vbH: e.vbH,
    innerSvg: e.innerSvg,
    html: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px"><div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">FRONT SPIRAL ELEVATION</span><span class="mono" style="color:#475569">${t.treads} TREADS · ${fmtLen(t.totalRise, !0)}</span></div><svg id="active-cad-svg" viewBox="0 0 ${e.vbW} ${e.vbH}" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${e.innerSvg}</svg></div><div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">RISER STACK &amp; DIAMETER ENVELOPE</span><span class="mono" style="color:#475569">OD ${fmtLen(t.dOut, !0)}</span></div><svg viewBox="0 0 ${a.vbW} ${a.vbH}" style="width:100%;height:auto;display:block">${a.innerSvg}</svg></div></div>`
  };
}

function buildSpiralStairsShell() {
  const t = calcSpiralStairs(spiralParams), e = spiralParams, a = [];
  for (let t = 100; t <= 250; t += 5) a.push(t);
  return `<div class="param-deck"><div class="deck-topbar"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><div class="seg-group"><button class="seg-item ${"us-irc" === e.codePreset ? "active" : ""}" onclick="setSpiralParam('codePreset','us-irc',true)">US IRC</button><button class="seg-item ${"us-ibc" === e.codePreset ? "active" : ""}" onclick="setSpiralParam('codePreset','us-ibc',true)">US IBC</button><button class="seg-item ${"uk-part-k" === e.codePreset ? "active" : ""}" onclick="setSpiralParam('codePreset','uk-part-k',true)">UK Part K</button></div><div class="seg-group"><button class="seg-item ${"ccw" === e.direction ? "active" : ""}" onclick="setSpiralParam('direction','ccw',true)">CCW</button><button class="seg-item ${"cw" === e.direction ? "active" : ""}" onclick="setSpiralParam('direction','cw',true)">CW</button></div><label class="chk"><input type="checkbox" ${e.colorMode ? "checked" : ""} onchange="setSpiralParam('colorMode',this.checked,false)"/> Colour</label><label class="chk"><input type="checkbox" ${e.showTreadNumbers ? "checked" : ""} onchange="setSpiralParam('showTreadNumbers',this.checked,false)"/> Numbers</label><label class="chk"><input type="checkbox" ${e.drawChords ? "checked" : ""} onchange="setSpiralParam('drawChords',this.checked,false)"/> Chords</label></div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><input class="ctrl-txt" type="text" placeholder="Label diagram..." value="${e.diagramLabel.replace(/"/g, "&quot;")}" oninput="setSpiralParam('diagramLabel',this.value,false)"/><select class="ctrl-select mono" style="width:auto" onchange="setSpiralParam('wastePct',Number(this.value),false)">${[ 0, 5, 10, 15, 20 ].map((t => `<option value="${t}" ${e.wastePct === t ? "selected" : ""}>+${t}% Waste</option>`)).join("")}</select><button class="ctrl-btn" onclick="resetSpiralDefaults()">Reset</button></div></div>\n<div class="param-matrix">\x3c!-- BOX 1: VERTICAL RISE & STEP COUNT --\x3e<div class="p-cell" id="spcell-rise"><div class="p-cell-title"><span>1. Vertical Rise &amp; Step Count<span id="spbadge-riser"></span></span><span class="mono" id="spval-rise-sum" style="color:var(--blue)">${t.rises} Rises @ ${fmtLen(t.rise)}</span></div><div class="s-row"><div class="s-head"><span>Total Rise (Floor to Floor)<span id="spbadge-head"></span></span><span class="s-val mono" id="spval-totalRiseMm">${fmtLen(e.totalRiseMm, !0)}</span></div><input type="range" class="cad-slider" min="600" max="6000" step="10" value="${e.totalRiseMm}" oninput="slideSpiral('totalRiseMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1.25fr auto;gap:5px;align-items:center"><select class="ctrl-select mono" title="Ideal Rise" onchange="spiralParams.idealRiseMm=Number(this.value);spiralParams.selectedRiserCount=null;updateSpiralOutputsOnly()">${a.map((t => `<option value="${t}" ${e.idealRiseMm === t ? "selected" : ""}>Ideal ${fmtShort(t)}</option>`)).join("")}</select><select class="ctrl-select mono" id="spsel-possible-rises" title="Step Options" onchange="spiralParams.selectedRiserCount=Number(this.value);updateSpiralOutputsOnly()">${t.possibleRises.map((e => `<option value="${e.count}" ${e.count === t.rises ? "selected" : ""}>${e.count}R @ ${fmtLen(e.rise)}</option>`)).join("")}</select><div style="display:flex;gap:3px"><button class="ctrl-btn" title="-1 Step" onclick="stepSpiralRiser(-1)">− Step</button><button class="ctrl-btn" title="+1 Step" onclick="stepSpiralRiser(1)">+ Step</button></div></div></div>\n\x3c!-- BOX 2: SPIRAL RADII & ROTATION --\x3e<div class="p-cell" id="spcell-geom"><div class="p-cell-title"><span>2. Spiral Radii &amp; Rotation<span id="spbadge-width"></span></span><span class="mono" id="spval-geom-sum" style="color:var(--blue)">OD ${fmtShort(t.dOut)} · ${t.stepDeg.toFixed(1)}°/step</span></div><div class="s-row"><div class="s-head"><span>Tread Length (Walk Width)</span><span class="s-val mono" id="spval-treadLengthMm">${fmtLen(e.treadLengthMm, !0)}</span></div><input type="range" class="cad-slider" min="400" max="1600" step="10" value="${e.treadLengthMm}" oninput="slideSpiral('treadLengthMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px solid #E2E8F0;padding-top:4px"><div class="s-row"><div class="s-head"><span>Inside Radius<span id="spbadge-pole"></span></span><span class="s-val mono" id="spval-insideRadiusMm">${fmtShort(e.insideRadiusMm)}</span></div><input type="range" class="cad-slider" min="25" max="400" step="5" value="${e.insideRadiusMm}" oninput="slideSpiral('insideRadiusMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Rotation °<span id="spbadge-rot"></span></span><span class="s-val mono" style="color:var(--orange)" id="spval-rotationDeg">${e.rotationDeg}°</span></div><input type="range" class="cad-slider" min="90" max="540" step="5" value="${e.rotationDeg}" oninput="slideSpiral('rotationDeg',Number(this.value))"/></div></div></div>\n\x3c!-- BOX 3: WALKLINE CHECK & TREAD WIDENING --\x3e<div class="p-cell" id="spcell-tread"><div class="p-cell-title"><span>3. Walkline Check &amp; Tread Widening<span id="spbadge-walk"></span></span><span class="mono" id="spval-tread-sum" style="color:var(--orange)">Curved ${fmtShort(t.outerArc)} · Set-out ${fmtShort(t.setOut)}</span></div><div class="s-row"><div class="s-head"><div style="display:flex;align-items:center;gap:5px"><label class="chk"><input type="checkbox" id="spcb-depthAt" ${e.showTreadDepthAt ? "checked" : ""} onchange="setSpiralParam('showTreadDepthAt',this.checked,false)"/> Tread Depth at</label><button class="ctrl-btn" style="height:18px;font-size:9.5px;padding:0 5px" onclick="quickSpiralDepth(0.71)">70%</button><button class="ctrl-btn" style="height:18px;font-size:9.5px;padding:0 5px" onclick="quickSpiralDepth('irc')">12&quot;</button></div><span class="s-val mono" id="spval-depthAt">${fmtShort(e.treadDepthAtMm)}</span></div><input type="range" class="cad-slider" id="sprg-depthAt" min="50" max="1600" step="5" value="${e.treadDepthAtMm}" oninput="slideSpiral('treadDepthAtMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px solid #E2E8F0;padding-top:4px"><div class="s-row"><div class="s-head"><label class="chk"><input type="checkbox" ${e.widenTreadEnabled ? "checked" : ""} onchange="setSpiralParam('widenTreadEnabled',this.checked,false)"/> Widen</label><span class="s-val mono" id="spval-widen">+${fmtShort(e.widenTreadMm)}</span></div><input type="range" class="cad-slider" min="0" max="150" step="2" value="${e.widenTreadMm}" oninput="slideSpiral('widenTreadMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Tread Thick</span><span class="s-val mono" id="spval-thick">${fmtShort(e.treadThicknessMm)}</span></div><input type="range" class="cad-slider" min="20" max="100" step="2" value="${e.treadThicknessMm}" oninput="slideSpiral('treadThicknessMm',Number(this.value))"/></div></div></div>\n\x3c!-- BOX 4: HANDRAIL TRUE (ROLLING) RADIUS --\x3e<div class="p-cell" id="spcell-handrail"><div class="p-cell-title"><label class="chk"><input type="checkbox" ${e.handrailSync ? "checked" : ""} onchange="setSpiralParam('handrailSync',this.checked,true)"/> 4. Handrail Sync (Rolling R)</label><span class="badge badge-orange mono" style="font-size:10px;padding:1px 6px" id="spval-hr-sum">Outer R ${fmtShort(t.hrCustom.rollingR)}</span></div>${e.handrailSync ? `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding-top:2px"><div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:5px;padding:4px 6px"><div style="font-size:9px;font-weight:800;color:#64748B">INNER R</div><div class="mono" style="font-size:11.5px;font-weight:800;color:var(--blue)" id="spval-hr-in">${fmtShort(t.hrIn)}</div></div><div style="background:#FFF7ED;border:1px solid #FED7AA;border-radius:5px;padding:4px 6px"><div style="font-size:9px;font-weight:800;color:#64748B">OUTER R</div><div class="mono" style="font-size:11.5px;font-weight:800;color:var(--orange)" id="spval-hr-out">${fmtShort(t.hrOut)}</div></div><div style="background:#ECFDF5;border:1px solid #A7F3D0;border-radius:5px;padding:4px 6px"><div style="font-size:9px;font-weight:800;color:#64748B">LEN @ ${t.hrCustom.riseAng.toFixed(0)}°</div><div class="mono" style="font-size:11.5px;font-weight:800;color:#047857" id="spval-hr-len">${fmtShort(t.hrCustom.len)}</div></div></div><div style="font-size:9.5px;color:#64748B;line-height:1.25">Uncheck Sync to compute any custom flat radius / rotation / height.</div>` : `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px"><div class="s-row"><div class="s-head"><span>Flat R</span><span class="s-val mono" id="spval-hrFlatR">${fmtShort(e.hrFlatR)}</span></div><input type="range" class="cad-slider" min="200" max="5000" step="20" value="${e.hrFlatR}" oninput="slideSpiral('hrFlatR',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Rot °</span><span class="s-val mono" id="spval-hrRot">${e.hrRot}°</span></div><input type="range" class="cad-slider" min="30" max="720" step="5" value="${e.hrRot}" oninput="slideSpiral('hrRot',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Height</span><span class="s-val mono" id="spval-hrHeight">${fmtShort(e.hrHeight)}</span></div><input type="range" class="cad-slider" min="500" max="6000" step="20" value="${e.hrHeight}" oninput="slideSpiral('hrHeight',Number(this.value))"/></div></div><div style="display:flex;justify-content:space-between;font-size:10px;border-top:1px solid #E2E8F0;padding-top:3px" class="mono"><span>Roll <strong id="spval-hr-out" style="color:var(--blue)">${fmtShort(t.hrCustom.rollingR)}</strong></span><span>Angle <strong id="spval-hr-ang" style="color:var(--orange)">$${t.hrCustom.riseAng.toFixed(1)}°</strong></span><span>Len <strong id="spval-hr-len" style="color:#047857">${fmtShort(t.hrCustom.len)}</strong></span></div>`}</div></div>\n<div id="code-status-mount"></div></div>\n<div class="card" style="margin-bottom:10px"><div class="stage-bar"><div class="tab-group"><button class="tab-btn ${"plan" === spiralViewTab ? "active" : ""}" onclick="setSpiralViewTab('plan')">Plan &amp; 1:1 Wedge Tread</button><button class="tab-btn ${"tread" === spiralViewTab ? "active" : ""}" onclick="setSpiralViewTab('tread')">1:1 Wedge Tread Zoom</button><button class="tab-btn ${"elevation" === spiralViewTab ? "active" : ""}" onclick="setSpiralViewTab('elevation')">Elevation &amp; Riser Stack</button></div><div style="display:flex;gap:6px;align-items:center"><button class="pill-btn ${magEnabled ? "active" : ""}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? "Circular Lens ON" : "Circular Lens OFF"}</button></div></div>\n<div id="mag-bar-mount"></div><div class="svg-stage-wrap" id="svg-stage-wrap"><div id="stage-svg-mount"></div><div id="mag-loupe-mount"></div></div></div>\n<div class="card"><div class="stage-bar" style="margin-bottom:6px"><div class="tab-group"><button class="tab-btn ${"running" === spiralResultTab ? "active" : ""}" onclick="setSpiralResTab('running')">4-Col Running Measurements</button><button class="tab-btn ${"specs" === spiralResultTab ? "active" : ""}" onclick="setSpiralResTab('specs')">Specs &amp; Handrail Radius</button><button class="tab-btn ${"bom" === spiralResultTab ? "active" : ""}" onclick="setSpiralResTab('bom')">Spiral BOM &amp; Cut List</button></div>${"running" === spiralResultTab ? '<div style="display:flex;flex-wrap:wrap;gap:4px"><button class="ctrl-btn" onclick="copySpiralCol(\'inStr\')">Copy Inside Str</button><button class="ctrl-btn" onclick="copySpiralCol(\'outStr\')">Copy Outside Str</button><button class="ctrl-btn" onclick="copySpiralCol(\'plumb\')">Copy Plumb</button><button class="ctrl-btn" onclick="copySpiralCol(\'level\')">Copy Level</button></div>' : '<span style="font-size:11px;color:#64748B;font-weight:600">Blocklayer spiral geometry + US IRC R311.7.10.1</span>'}</div><div id="results-mount"></div></div>`;
}

function updateSpiralOutputsOnly() {
  const t = calcSpiralStairs(spiralParams), e = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  e("spval-rise-sum", `${t.rises} Rises @ ${fmtLen(t.rise)}`), e("spval-totalRiseMm", fmtLen(spiralParams.totalRiseMm, !0)), 
  e("spval-geom-sum", `OD ${fmtShort(t.dOut)} · ${t.stepDeg.toFixed(1)}°/step`), e("spval-treadLengthMm", fmtLen(spiralParams.treadLengthMm, !0)), 
  e("spval-insideRadiusMm", fmtShort(spiralParams.insideRadiusMm)), e("spval-rotationDeg", `${spiralParams.rotationDeg}°`), 
  e("spval-tread-sum", `Curved ${fmtShort(t.outerArc)} · Set-out ${fmtShort(t.setOut)}`), 
  e("spval-depthAt", fmtShort(spiralParams.treadDepthAtMm)), e("spval-widen", `+${fmtShort(spiralParams.widenTreadMm)}`), 
  e("spval-thick", fmtShort(spiralParams.treadThicknessMm)), e("spval-hr-sum", `Outer R ${fmtShort(t.hrCustom.rollingR)}`), 
  e("spval-hr-in", fmtShort(t.hrIn)), e("spval-hr-out", fmtShort(spiralParams.handrailSync ? t.hrOut : t.hrCustom.rollingR)), 
  e("spval-hr-len", fmtShort(t.hrCustom.len)), e("spval-hr-ang", `${t.hrCustom.riseAng.toFixed(1)}°`), 
  e("spval-hrFlatR", fmtShort(spiralParams.hrFlatR)), e("spval-hrRot", `${spiralParams.hrRot}°`), 
  e("spval-hrHeight", fmtShort(spiralParams.hrHeight));
  const a = document.getElementById("spsel-possible-rises");
  a && (a.innerHTML = t.possibleRises.map((e => `<option value="${e.count}" ${e.count === t.rises ? "selected" : ""}>${e.count}R @ ${fmtLen(e.rise)}</option>`)).join("")), 
  [ "riser", "width", "walk", "head", "pole", "rot" ].forEach((e => {
    const a = document.getElementById("spbadge-" + e);
    if (!a) return;
    const i = t.checks.find((t => t.paramKey === e && "pass" !== t.st));
    a.innerHTML = i ? `<span class="param-err-tag ${i.st}">${"fail" === i.st ? "✕ IRC" : "⚠ IRC"}</span>` : "";
  }));
  const i = document.getElementById("code-status-mount");
  if (i) {
    const e = t.checks.filter((t => "pass" !== t.st)).map((t => `<button class="src-tag ${t.st}" onclick="event.stopPropagation();flashParamCell('${t.cellId}')">⚡ ${t.lbl} ← ${t.src}</button>`)).join(" ");
    i.innerHTML = `<div class="code-strip code-${t.codeLevel}"><div class="code-strip-head" onclick="toggleCodeDetails()"><span style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><span>${"pass" === t.codeLevel ? "✓" : "warn" === t.codeLevel ? "⚠" : "✕"} ${t.codeSummary}</span>${e}</span><span style="text-decoration:underline;white-space:nowrap">${showCodeDetails ? "Hide Checks ▴" : "Details ▾"}</span></div>${showCodeDetails ? `<div class="code-details">${t.checks.map((t => `<div class="code-check-item ${"fail" === t.st ? "is-fail" : "warning" === t.st ? "is-warning" : ""}"><div class="code-check-top"><span style="display:inline-flex;align-items:center;gap:5px;font-weight:800;color:#0F172A"><span class="dot ${t.st}"></span>${t.lbl}</span><strong class="mono" style="font-size:12px;color:${"fail" === t.st ? "#B91C1C" : "warning" === t.st ? "#B45309" : "#0F172A"}">${t.act}</strong></div><div class="code-check-bot"><button class="src-tag ${"pass" !== t.st ? t.st : ""}" onclick="flashParamCell('${t.cellId}')">← ${t.src}</button><span class="mono" style="font-size:10.5px;color:#64748B">${t.req}</span></div></div>`)).join("")}</div>` : ""}</div>`;
  }
  const s = document.getElementById("stage-svg-mount");
  if (s) {
    const e = "plan" === spiralViewTab ? renderSpiralPlanSvg(t) : "tread" === spiralViewTab ? renderSpiralTreadSvg(t, !0) : renderSpiralElevPair(t);
    lastStageRender = {
      vbW: e.vbW,
      vbH: e.vbH,
      innerSvg: e.innerSvg
    }, s.innerHTML = e.html;
  }
  updateMagnifierOnly();
  const n = document.getElementById("results-mount");
  if (n) if ("running" === spiralResultTab) n.innerHTML = `<div style="font-size:11px;color:#64748B;margin-bottom:5px"><strong>Not including tread widening.</strong> Winding up from top of first rise to upper floor (Inside Level = flat floor circle).</div><div style="overflow-x:auto"><table><thead><tr><th>Step</th><th>Inside Stringer</th><th>Outside Stringer</th><th>Inside Plumb</th><th>Inside Level</th></tr></thead><tbody>${t.running.map((t => `<tr><td class="mono"><strong>#${t.step}</strong></td><td class="mono" style="color:var(--blue);font-weight:800">${fmtShort(t.inStr)}</td><td class="mono" style="color:var(--blue);font-weight:800">${fmtShort(t.outStr)}</td><td class="mono" style="font-weight:700">${fmtShort(t.plumb)}</td><td class="mono" style="color:var(--orange);font-weight:800">${fmtShort(t.level)}</td></tr>`)).join("")}</tbody></table></div>`; else if ("specs" === spiralResultTab) {
    const e = [ [ "Total Rise (Floor to Floor)", fmtLen(t.totalRise, !0) ], [ "Rises × Unit Rise", `${t.rises} Rises of ${fmtLen(t.rise)}` ], [ "Runs (Treads) Inner ~ Outer", `${t.treads} at ${fmtShort(t.innerChord)} ~ ${fmtShort(t.outerChord)}` ], [ "Outside / Inside Diameter", `${fmtLen(t.dOut, !0)} / ${fmtLen(t.dIn, !0)}` ], [ "Rotation & Direction", `${t.rotDeg.toFixed(0)}° (${spiralParams.direction.toUpperCase()}) · ${t.stepDeg.toFixed(1)}°/step` ], [ "Outer Curved Arc & Set-Out", `Curved ${fmtLen(t.outerArc)} · Set-out ${fmtLen(t.setOut)}` ], [ "Stair Angle Inner ~ Outer", `${t.angIn.toFixed(1)}° ~ ${t.angOut.toFixed(1)}°` ], [ "Inner / Outer Stringer Len", `${fmtLen(t.innerStr, !0)} / ${fmtLen(t.outerStr, !0)}` ], [ "Vertical Sep / Headroom", `${fmtLen(t.vertSep, !0)} / ${fmtLen(t.headroom, !0)}` ], [ "Handrail Rolling R (In/Out)", `${fmtLen(t.hrIn, !0)} / ${fmtLen(t.hrOut, !0)}` ], [ "Arc Template (H × W)", `Height ${fmtShort(t.setOut)} × Width ${fmtShort(t.outerChord)}` ], [ "Custom Handrail Calculator", `R ${fmtLen(t.hrCustom.rollingR, !0)} · ${t.hrCustom.riseAng.toFixed(1)}° · L ${fmtLen(t.hrCustom.len, !0)}` ] ];
    n.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:5px 12px">${e.map(((t, e) => `<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 8px;border:1px solid #E2E8F0;border-radius:6px;background:${e % 2 == 0 ? "#F8FAFC" : "#fff"};font-size:11.5px"><span style="color:#475569;font-weight:600">${t[0]}</span><strong class="mono" style="color:#0F172A;text-align:right">${t[1]}</strong></div>`)).join("")}</div>`;
  } else {
    const e = 1 + spiralParams.wastePct / 100;
    n.innerHTML = `<table><thead><tr><th>Spiral / Material Part</th><th>Specification</th><th>Qty (+${spiralParams.wastePct}% Waste)</th></tr></thead><tbody><tr><td><strong>Center Structural Pole</strong></td><td class="mono">OD ${fmtLen(t.dIn, !0)} × ${fmtLen(t.totalRise + 1e3, !0)} (incl. handrail post)</td><td class="mono" style="color:var(--orange);font-weight:800">1 Pole</td></tr><tr><td><strong>Spiral Wedge Treads</strong></td><td class="mono">L ${fmtLen(t.tLen, !0)} · Outer ${fmtLen(t.outerChord)} (Curved ${fmtLen(t.outerArc)}) × ${fmtLen(t.thick, !0)} T</td><td class="mono" style="color:var(--orange);font-weight:800">${Math.ceil(t.treads * e)} treads</td></tr><tr><td><strong>Helical Outer Handrail</strong></td><td class="mono">Length ${fmtLen(t.outerStr, !0)} · Rolling R ${fmtLen(t.hrOut, !0)} @ ${t.angOut.toFixed(1)}°</td><td class="mono" style="color:var(--orange);font-weight:800">1 × ${fmtLen(t.outerStr * e, !0)}</td></tr><tr><td><strong>Center Spacer Sleeves</strong></td><td class="mono">Height ${fmtLen(Math.max(10, t.rise - t.thick))} per sleeve · square ends</td><td class="mono" style="color:var(--orange);font-weight:800">${t.treads} sleeves</td></tr><tr><td><strong>1:1 Wedge Tread Template</strong></td><td class="mono">Arc Height ${fmtShort(t.setOut)} × Chord ${fmtShort(t.outerChord)}</td><td class="mono" style="color:var(--blue);font-weight:800">Use Download PDF</td></tr></tbody></table>`;
  }
}

function slideSpiral(t, e) {
  spiralParams[t] = e, "totalRiseMm" === t && (spiralParams.selectedRiserCount = null), 
  updateSpiralOutputsOnly();
}

function setSpiralParam(t, e, a) {
  spiralParams[t] = e, a ? renderFull() : updateSpiralOutputsOnly();
}

function stepSpiralRiser(t) {
  const e = calcSpiralStairs(spiralParams);
  spiralParams.selectedRiserCount = clamp(e.rises + t, 3, 60), updateSpiralOutputsOnly();
}

function quickSpiralDepth(t) {
  spiralParams.showTreadDepthAt = !0, spiralParams.treadDepthAtMm = "irc" === t ? 305 : Math.round(.71 * spiralParams.treadLengthMm);
  const e = document.getElementById("spcb-depthAt");
  e && (e.checked = !0);
  const a = document.getElementById("sprg-depthAt");
  a && (a.value = spiralParams.treadDepthAtMm), updateSpiralOutputsOnly();
}

function resetSpiralDefaults() {
  spiralParams = {
    ...SPIRAL_DEFAULTS
  }, renderFull();
}

function setSpiralViewTab(t) {
  spiralViewTab = t, magPinned = !1, magHovering = !1, renderFull();
}

function setSpiralResTab(t) {
  spiralResultTab = t, renderFull();
}

function copySpiralCol(t) {
  copyText(calcSpiralStairs(spiralParams).running.map((e => fmtShort(e[t]))).join(", "));
}

const _prevExportCompletePdf = exportCompletePdf;

exportCompletePdf = async function() {
  if ("spiral-stairs-calculator" !== activeTool) return _prevExportCompletePdf();
  const t = document.getElementById("btn-download-pdf"), e = t ? t.textContent : "";
  t && (t.textContent = "⏳ Generating Spiral PDF...", t.disabled = !0);
  try {
    const a = calcSpiralStairs(spiralParams), i = 1240, s = 1754, n = 50, o = i - 2 * n, l = (new Date).toISOString().slice(0, 10), r = "metric" === unitSystem ? "METRIC (mm)" : 'IMPERIAL (1/16")', d = spiralParams.diagramLabel.trim() || "Spiral Staircase Engineering Blueprint", c = t => {
      const e = document.createElement("canvas");
      e.width = i, e.height = s;
      const c = e.getContext("2d");
      c.fillStyle = "#fff", c.fillRect(0, 0, i, s), c.fillStyle = "#0F4C81", c.fillRect(n, 36, o, 90), 
      c.fillStyle = "#fff", c.font = "800 24px Inter, system-ui, sans-serif", c.fillText(d.slice(0, 50), n + 20, 74), 
      c.fillStyle = "#DBEAFE", c.font = "600 14.5px ui-monospace, Menlo, monospace", c.fillText(`${a.rises} Rises @ ${fmtLen(a.rise)} · ${a.treads} Treads · OD ${fmtLen(a.dOut, !0)} · Rotation ${a.rotDeg}°`, n + 20, 105), 
      c.textAlign = "right", c.fillStyle = "#fff", c.font = "700 15px ui-monospace, Menlo, monospace", 
      c.fillText(`${r} · ${l}`, i - n - 20, 72);
      const p = a.codeSummary.slice(0, 42);
      c.font = "800 13px Inter, system-ui, sans-serif";
      const m = Math.min(370, Math.max(240, c.measureText(p).width + 30));
      return c.fillStyle = "pass" === a.codeLevel ? "#16A34A" : "warn" === a.codeLevel ? "#D97706" : "#DC2626", 
      c.fillRect(i - n - m - 18, 86, m, 28), c.fillStyle = "#fff", c.textAlign = "center", 
      c.fillText(p, i - n - m / 2 - 18, 105), c.textAlign = "left", c.strokeStyle = "#E2E8F0", 
      c.lineWidth = 1.5, c.beginPath(), c.moveTo(n, s - 50), c.lineTo(i - n, s - 50), 
      c.stroke(), c.fillStyle = "#64748B", c.font = "500 14px Inter, system-ui, sans-serif", 
      c.fillText("TrueScale CAD Spiral Stair Blueprint · Verify against local building codes before fabrication.", n, s - 24), 
      c.textAlign = "right", c.fillText(`Page ${t} of 2`, i - n, s - 24), c.textAlign = "left", 
      {
        c: e,
        ctx: c
      };
    }, p = (t, e, a, i, s, n, o) => {
      if (t.fillStyle = "#F8FAFC", t.strokeStyle = "#CBD5E1", t.lineWidth = 1.5, t.fillRect(a, i, s, n), 
      t.strokeRect(a, i, s, n), t.fillStyle = "#0F4C81", t.font = "800 14.5px Inter, system-ui, sans-serif", 
      t.fillText(o, a + 12, i + 23), !e) return;
      const l = Math.min((s - 16) / e.width, (n - 38) / e.height);
      t.drawImage(e, a + (s - e.width * l) / 2, i + 30 + (n - 38 - e.height * l) / 2, e.width * l, e.height * l);
    }, m = renderSpiralPlanSvg(a), h = renderSpiralTreadSvg(a, !0), u = renderSpiralElevSvg(a), g = renderSpiralStackSvg(a), [f, x, b, v] = await Promise.all([ svgMarkupToImage(m.innerSvg, m.vbW, m.vbH), svgMarkupToImage(h.innerSvg, h.vbW, h.vbH), svgMarkupToImage(u.innerSvg, u.vbW, u.vbH), svgMarkupToImage(g.innerSvg, g.vbW, g.vbH) ]), $ = (o - 18) / 2, y = c(1);
    p(y.ctx, f, n, 144, o, 620, "1. TOP PLAN VIEW (RADII, ROTATION & WALKLINE)"), p(y.ctx, x, n, 780, o, 360, "2. SINGLE WEDGE TREAD 1:1 DETAIL (CHORD, CURVED ARC & SET-OUT)"), 
    p(y.ctx, b, n, 1156, $, 526, "3. FRONT SPIRAL ELEVATION"), p(y.ctx, v, n + $ + 18, 1156, $, 526, "4. RISER STACK & DIAMETER ENVELOPE");
    const M = c(2);
    let w = 160;
    M.ctx.fillStyle = "#0F4C81", M.ctx.font = "800 17px Inter, system-ui, sans-serif", 
    M.ctx.fillText("5. COMPLETE SPIRAL STAIR SPECIFICATIONS & COMPLIANCE", n, w), w += 16;
    const S = [ [ "Total Rise / Rises", `${fmtLen(a.totalRise, !0)} (${a.rises} × ${fmtLen(a.rise)})` ], [ "Outside / Inside Dia", `${fmtLen(a.dOut, !0)} / ${fmtLen(a.dIn, !0)}` ], [ "Tread Length / Step Angle", `${fmtLen(a.tLen, !0)} / ${a.stepDeg.toFixed(1)}°` ], [ "Inner ~ Outer Chord", `${fmtLen(a.innerChord, !0)} ~ ${fmtLen(a.outerChord, !0)}` ], [ "Curved Arc / Set-Out", `${fmtLen(a.outerArc, !0)} / ${fmtLen(a.setOut, !0)}` ], [ "Stair Angle In ~ Out", `${a.angIn.toFixed(1)}° ~ ${a.angOut.toFixed(1)}°` ], [ "Inner / Outer Stringer", `${fmtLen(a.innerStr, !0)} / ${fmtLen(a.outerStr, !0)}` ], [ "Handrail Rolling R (In/Out)", `${fmtLen(a.hrIn, !0)} / ${fmtLen(a.hrOut, !0)}` ], [ "Vertical Sep / Headroom", `${fmtLen(a.vertSep, !0)} / ${fmtLen(a.headroom, !0)}` ], [ "Rotation & Direction", `${a.rotDeg}° (${spiralParams.direction.toUpperCase()})` ], [ "Custom Handrail Calc", `R ${fmtShort(a.hrCustom.rollingR)} · ${a.hrCustom.riseAng.toFixed(1)}° · L ${fmtShort(a.hrCustom.len)}` ], [ "Tread Thick / Widen / Waste", `${fmtShort(a.thick)} · ${spiralParams.widenTreadEnabled ? "+" + fmtShort(spiralParams.widenTreadMm) : "Off"} · +${spiralParams.wastePct}%` ] ];
    for (let t = 0; t < S.length; t += 2) {
      for (let e = 0; e < 2; e++) {
        const a = S[t + e];
        if (!a) continue;
        const i = n + e * ($ + 18);
        M.ctx.fillStyle = t / 2 % 2 == 0 ? "#F8FAFC" : "#fff", M.ctx.strokeStyle = "#E2E8F0", 
        M.ctx.fillRect(i, w, $, 32), M.ctx.strokeRect(i, w, $, 32), M.ctx.fillStyle = "#475569", 
        M.ctx.font = "600 12.5px Inter, system-ui, sans-serif", M.ctx.fillText(a[0], i + 10, w + 21), 
        M.ctx.fillStyle = "#0F172A", M.ctx.font = "800 13px ui-monospace, Menlo, monospace", 
        M.ctx.textAlign = "right", M.ctx.fillText(a[1], i + $ - 10, w + 21), M.ctx.textAlign = "left";
      }
      w += 33;
    }
    w += 18;
    for (const t of a.checks) M.ctx.fillStyle = "fail" === t.st ? "#FEF2F2" : "warning" === t.st ? "#FFFBEB" : "#fff", 
    M.ctx.strokeStyle = "#E2E8F0", M.ctx.fillRect(n, w, o, 31), M.ctx.strokeRect(n, w, o, 31), 
    M.ctx.fillStyle = "#0F172A", M.ctx.font = "700 13px Inter, system-ui, sans-serif", 
    M.ctx.fillText(t.lbl, n + 12, w + 20), M.ctx.fillStyle = "fail" === t.st ? "#DC2626" : "warning" === t.st ? "#D97706" : "#059669", 
    M.ctx.font = "800 12.5px ui-monospace, Menlo, monospace", M.ctx.fillText(t.st.toUpperCase(), n + 240, w + 20), 
    M.ctx.fillStyle = "#0F172A", M.ctx.fillText(t.act, n + 350, w + 20), M.ctx.fillStyle = "#475569", 
    M.ctx.fillText(t.req, n + 530, w + 20), M.ctx.fillStyle = "#0F4C81", M.ctx.fillText(`← ${t.src}`, n + 790, w + 20), 
    w += 32;
    w += 22, M.ctx.fillStyle = "#0F4C81", M.ctx.font = "800 17px Inter, system-ui, sans-serif", 
    M.ctx.fillText("6. RUNNING MEASUREMENTS (4-COLUMN MARK-OUT TABLE)", n, w), w += 14, 
    M.ctx.fillStyle = "#F1F5F9", M.ctx.fillRect(n, w, o, 30), M.ctx.fillStyle = "#065F46", 
    M.ctx.font = "800 12.5px Inter, system-ui, sans-serif", M.ctx.fillText("STEP", n + 12, w + 20), 
    M.ctx.fillText("INSIDE STRINGER", n + 180, w + 20), M.ctx.fillText("OUTSIDE STRINGER", n + 440, w + 20), 
    M.ctx.fillText("INSIDE PLUMB", n + 700, w + 20), M.ctx.fillText("INSIDE LEVEL", n + 940, w + 20), 
    w += 31;
    const F = Math.min(a.running.length, 24);
    for (let t = 0; t < F; t++) {
      const e = a.running[t];
      M.ctx.fillStyle = e.step % 2 == 0 ? "#F8FAFC" : "#fff", M.ctx.strokeStyle = "#E2E8F0", 
      M.ctx.fillRect(n, w, o, 27), M.ctx.strokeRect(n, w, o, 27), M.ctx.font = "700 12.5px ui-monospace, Menlo, monospace", 
      M.ctx.fillStyle = "#0F172A", M.ctx.fillText(`#${e.step}`, n + 12, w + 18), M.ctx.fillStyle = "#0F4C81", 
      M.ctx.fillText(fmtShort(e.inStr), n + 180, w + 18), M.ctx.fillStyle = "#0F4C81", 
      M.ctx.fillText(fmtShort(e.outStr), n + 440, w + 18), M.ctx.fillStyle = "#334155", 
      M.ctx.fillText(fmtShort(e.plumb), n + 700, w + 18), M.ctx.fillStyle = "#EA580C", 
      M.ctx.fillText(fmtShort(e.level), n + 940, w + 18), w += 28;
    }
    w += 20;
    const k = 1 + spiralParams.wastePct / 100;
    M.ctx.fillStyle = "#F8FAFC", M.ctx.strokeStyle = "#CBD5E1", M.ctx.fillRect(n, w, o, 128), 
    M.ctx.strokeRect(n, w, o, 128), M.ctx.fillStyle = "#0F4C81", M.ctx.font = "800 15px Inter, system-ui, sans-serif", 
    M.ctx.fillText(`7. SPIRAL BILL OF MATERIALS (+${spiralParams.wastePct}% WASTE ALLOWANCE)`, n + 14, w + 26), 
    M.ctx.fillStyle = "#0F172A", M.ctx.font = "700 12.5px ui-monospace, Menlo, monospace", 
    M.ctx.fillText(`Center Pole:      1 Pole · OD ${fmtLen(a.dIn, !0)} × ${fmtLen(a.totalRise + 1e3, !0)}`, n + 14, w + 54), 
    M.ctx.fillText(`Wedge Treads:     ${Math.ceil(a.treads * k)} pcs · L ${fmtLen(a.tLen, !0)} · Outer ${fmtLen(a.outerChord)} (Curved ${fmtLen(a.outerArc)})`, n + 14, w + 78), 
    M.ctx.fillText(`Outer Handrail:   1 × ${fmtLen(a.outerStr * k, !0)} · Rolling R ${fmtLen(a.hrOut, !0)} @ ${a.angOut.toFixed(1)}°`, n + 14, w + 102);
    const T = [ y.c, M.c ].map((t => ({
      w: t.width,
      h: t.height,
      bytes: dataUrlToUint8Array(t.toDataURL("image/jpeg", .92))
    }))), P = new Blob([ buildPdfFromJpegPages(T) ], {
      type: "application/pdf"
    }), C = URL.createObjectURL(P), R = document.createElement("a");
    R.href = C, R.download = `TrueScale-Spiral-Stairs-${a.rises}R-${Math.round(a.dOut)}OD-${unitSystem}.pdf`, 
    document.body.appendChild(R), R.click(), R.remove(), setTimeout((() => URL.revokeObjectURL(C)), 4e3), 
    t && (t.textContent = "✓ PDF Downloaded!", setTimeout((() => {
      t.textContent = e, t.disabled = !1;
    }), 2200));
  } catch (a) {
    console.error("Spiral PDF export failed:", a), t && (t.textContent = e, t.disabled = !1);
  }
};

const BALUSTER_CODE_PRESETS = {
  "us-irc": {
    name: 'US IRC R312.1.3 (4" Sphere)',
    maxSphere: 101.6,
    minHeight: 914.4,
    maxRake: 42
  },
  "us-ibc": {
    name: 'US IBC 1015.4 (Commercial 4")',
    maxSphere: 101.6,
    minHeight: 1066.8,
    maxRake: 40
  },
  "uk-part-k": {
    name: "UK Part K (100 mm Sphere)",
    maxSphere: 100,
    minHeight: 900,
    maxRake: 42
  }
}, BALUSTER_DEFAULTS = {
  lengthMm: 4563,
  balusterWidthMm: 40,
  balusterHeightMm: 1e3,
  angleDeg: 0,
  endBalusters: "no-ends",
  spacingMode: "max-gaps",
  maxGapMm: 100,
  maxCentresMm: 140,
  manualBalusterCount: null,
  infillHeightMm: 20,
  runningMarkSide: "far",
  panelLengthMm: 2280,
  panelBalusterWidthMm: 50,
  panelTargetGapMm: 100,
  panelBalusterHeightMm: 1e3,
  panelRunningMarkSide: "near",
  stairRunMm: 250,
  stairNosingMm: 20,
  stairBalusterWidthMm: 25,
  stairBalustersPerTread: 2,
  stairRiseMm: 175,
  stairRiserThickMm: 20,
  stairTreadThickMm: 40,
  codePreset: "us-irc",
  colorMode: !0,
  sectionCount: 1,
  wastePct: 10,
  diagramLabel: ""
};

let balParams = {
  ...BALUSTER_DEFAULTS
};

function balGapCount(t, e) {
  return "no-ends" === e ? t + 1 : "one-end" === e ? Math.max(1, t) : Math.max(1, t - 1);
}

function balPickMark(t, e) {
  return "near" === e ? t.near : "centre" === e ? t.centre : t.far;
}

function calcBalusterSpacing(t) {
  const e = clamp(t.lengthMm, 250, 15e3), a = clamp(t.balusterWidthMm, 6, 200), i = clamp(t.balusterHeightMm, 400, 2400), s = clamp(t.angleDeg, 0, 55), n = s * Math.PI / 180, o = Math.cos(n), l = Math.tan(n), r = e * o, d = t.endBalusters, c = clamp(t.maxGapMm, 10, 400), p = clamp(t.maxCentresMm, a + 5, 500), m = "both-ends" === d ? 2 : 1;
  let h;
  if ("max-gaps" === t.spacingMode) {
    const t = Math.max(1, a + c);
    h = "no-ends" === d ? Math.ceil((r - c) / t) : "one-end" === d ? Math.ceil(r / t) : Math.ceil((r - a) / t) + 1;
  } else {
    const t = Math.max(a + 1, p);
    h = "no-ends" === d ? Math.ceil((r + a) / t - 1) : "one-end" === d ? Math.ceil(r / t) : Math.ceil((r - a) / t + 1);
  }
  const u = Math.max(m, Math.floor((r - 1) / a)), g = null !== t.manualBalusterCount ? clamp(Math.round(t.manualBalusterCount), m, Math.min(120, u)) : clamp(h, m, Math.min(120, u)), f = balGapCount(g, d), x = Math.max(0, (r - g * a) / f), b = x + a, v = x / Math.max(.2, o), $ = b / Math.max(.2, o), y = a / Math.max(.2, o), M = [];
  for (let t = 1; t <= g; t++) {
    const e = "no-ends" === d ? t * x + (t - 1) * a : (t - 1) * b, i = e + a / 2, s = e + a, n = e / Math.max(.2, o);
    M.push({
      index: t,
      near: n,
      centre: n + y / 2,
      far: n + y,
      nearH: e,
      ctrH: i,
      farH: s
    });
  }
  const w = [], S = Math.max(m, h - 10), F = Math.min(Math.min(120, u), h + 9);
  for (let t = S; t <= F; t++) {
    const e = balGapCount(t, d), i = Math.max(0, (r - t * a) / e);
    w.push({
      count: t,
      gapCount: e,
      gapMm: i,
      centresMm: i + a
    });
  }
  const k = clamp(t.infillHeightMm, 5, 120), T = s > .05 ? k * l : 0, P = {
    enabled: s > .05,
    ang: s,
    infH: k,
    railGap: v,
    infOff: T,
    tipLen: v + T
  }, C = clamp(t.panelLengthMm, 300, 12e3), R = clamp(t.panelBalusterWidthMm, 6, 200), L = clamp(t.panelTargetGapMm, 10, 400), E = clamp(t.panelBalusterHeightMm, 400, 2400), B = R + L;
  let A = Math.max(1, Math.floor((C + L - .5) / B)), W = (C + L - A * B) / 2;
  for (;W > L + .05 && A < 120; ) A += 1, W = (C + L - A * B) / 2;
  W < 0 && A > 1 && (A -= 1, W = (C + L - A * B) / 2);
  const I = [];
  for (let t = 0; t < A; t++) {
    const e = Math.max(0, W) + t * B;
    I.push({
      index: t + 1,
      near: e,
      centre: e + R / 2,
      far: e + R
    });
  }
  const D = [ A + 1, A, Math.max(1, A - 1) ].map((t => ({
    count: t,
    gapCount: t + 1,
    gapMm: Math.max(0, (C - t * R) / (t + 1))
  }))), O = {
    len: C,
    w: R,
    gap: L,
    h: E,
    count: A,
    endGap: Math.max(0, W),
    centres: B,
    stations: I,
    eqOpts: D
  }, z = clamp(t.stairRunMm, 150, 500), H = clamp(t.stairNosingMm, 0, 80), N = z + H, G = clamp(t.stairBalusterWidthMm, 6, 80), U = 4 === t.stairBalustersPerTread ? 4 : 3 === t.stairBalustersPerTread ? 3 : 2, j = clamp(t.stairRiseMm, 100, 260), V = clamp(t.stairRiserThickMm, 0, 60), K = clamp(t.stairTreadThickMm, 15, 100), q = 180 * Math.atan2(j, z) / Math.PI, _ = z / U, Y = Math.max(0, _ - G), X = _ * (j / z), J = [], Z = [];
  for (let t = 0; t < U; t++) {
    const e = H + G / 2 + t * _;
    J.push(e), Z.push(Math.max(0, N - e));
  }
  const Q = {
    run: z,
    nos: H,
    depth: N,
    bw: G,
    perT: U,
    rise: j,
    riserT: V,
    treadT: K,
    ang: q,
    centres: _,
    gap: Y,
    inc: X,
    posFromNose: J,
    posFromUpperRiser: Z
  }, tt = BALUSTER_CODE_PRESETS[t.codePreset] || BALUSTER_CODE_PRESETS["us-irc"], et = [ {
    id: "main-gap",
    lbl: "Main Clear Gap (Sphere)",
    act: fmtLen(x),
    req: `<= ${fmtLen(tt.maxSphere)}`,
    st: x > tt.maxSphere + .1 ? "fail" : x > tt.maxSphere - 2 ? "warning" : "pass",
    src: "1. Length / ± Baluster",
    cellId: "bcell-main",
    paramKey: "mainGap"
  }, {
    id: "height",
    lbl: "Guard / Baluster Height",
    act: fmtLen(i, !0),
    req: `>= ${fmtLen(tt.minHeight, !0)}`,
    st: i < tt.minHeight - .5 ? "fail" : i < tt.minHeight + 25 ? "warning" : "pass",
    src: "1. Baluster Height",
    cellId: "bcell-main",
    paramKey: "height"
  }, {
    id: "angle",
    lbl: "Rail Rake Angle",
    act: `${s.toFixed(1)}°`,
    req: `<= ${tt.maxRake}°`,
    st: s > tt.maxRake ? "fail" : s > 38 ? "warning" : "pass",
    src: "2. Angle °",
    cellId: "bcell-angle",
    paramKey: "angle"
  }, {
    id: "panel-gap",
    lbl: "Multi-Panel Gap / End",
    act: `${fmtShort(O.gap)} / End ${fmtLen(O.endGap)}`,
    req: `<= ${fmtLen(tt.maxSphere)}`,
    st: O.gap > tt.maxSphere + .1 || O.endGap > tt.maxSphere + .1 ? "fail" : "pass",
    src: "3. Multi-Panel Gap",
    cellId: "bcell-panel",
    paramKey: "panelGap"
  }, {
    id: "stair-gap",
    lbl: "Stair Tread Clear Gap",
    act: fmtLen(Q.gap),
    req: `<= ${fmtLen(tt.maxSphere)}`,
    st: Q.gap > tt.maxSphere + .1 ? "fail" : "pass",
    src: "4. Stairs on Treads",
    cellId: "bcell-stair",
    paramKey: "stairGap"
  } ], at = et.filter((t => "fail" === t.st)).length, it = et.filter((t => "warning" === t.st)).length, st = at > 0 ? "fail" : it > 0 ? "warn" : "pass";
  return {
    length: e,
    horizSpan: r,
    w: a,
    h: i,
    ang: s,
    endMode: d,
    count: g,
    gaps: f,
    clearGapH: x,
    centresH: b,
    railGap: v,
    railCentres: $,
    stations: M,
    fitOptions: w,
    infill: P,
    panel: O,
    stair: Q,
    checks: et,
    codeLevel: st,
    codeSummary: "pass" === st ? `${tt.name} Compliant` : "warn" === st ? `${tt.name} Advisory (${it})` : `${tt.name} Violation (${at} fail)`,
    codeName: tt.name
  };
}

function renderBalMainSvg(t) {
  const e = t.ang > .05, a = e ? 450 : 350, i = balParams.diagramLabel.trim() ? 66 : 46, s = e ? 128 : 88, n = Math.max(300, t.horizSpan), o = Math.tan(t.ang * Math.PI / 180), l = n * o, r = a - i - s, d = 816 / n, c = Math.min(1.45 * d, r / Math.max(350, t.h + l)), p = n * d, m = Math.max(70, Math.min(r - l * c, t.h * c)), h = 62 + (816 - p) / 2, u = a - s, g = u - l * c, f = u - m, x = g - m, b = t.centresH / n * p, v = Math.max(1, Math.ceil(16 / Math.max(4, b))), $ = balParams.runningMarkSide, y = t => u - t / n * (u - g);
  let M = "", w = "";
  w += `<line x1="${h.toFixed(1)}" y1="${u.toFixed(1)}" x2="${h.toFixed(1)}" y2="${(u + 12).toFixed(1)}" stroke="#475569" stroke-width="0.9"/><text x="${(h - 3).toFixed(1)}" y="${(u + 16).toFixed(1)}" font-size="9.5" font-weight="700" class="mono" fill="#334155" transform="rotate(90 ${(h - 3).toFixed(1)} ${(u + 16).toFixed(1)})">0</text>`, 
  t.stations.forEach(((e, a) => {
    const i = h + e.nearH * d, s = Math.max(3.5, t.w * d), n = y(e.nearH), o = y(e.farH), l = n - m, r = o - m;
    if (M += `<polygon points="${i.toFixed(1)},${l.toFixed(1)} ${(i + s).toFixed(1)},${r.toFixed(1)} ${(i + s).toFixed(1)},${o.toFixed(1)} ${i.toFixed(1)},${n.toFixed(1)}" fill="${balParams.colorMode ? "url(#balMain-wood)" : "#F8FAFC"}" stroke="#6B3A10" stroke-width="0.85"/>`, 
    a % v == 0 || a === t.stations.length - 1) {
      const t = "near" === $ ? e.nearH : "centre" === $ ? e.ctrH : e.farH, a = h + t * d, i = y(t);
      w += `<line x1="${a.toFixed(1)}" y1="${i.toFixed(1)}" x2="${a.toFixed(1)}" y2="${(i + 10).toFixed(1)}" stroke="#64748B" stroke-width="0.8"/><text x="${(a - 3).toFixed(1)}" y="${(i + 14).toFixed(1)}" font-size="9" font-weight="700" class="mono" fill="#0F172A" transform="rotate(90 ${(a - 3).toFixed(1)} ${(i + 14).toFixed(1)})">${escSvg(fmtShort(balPickMark(e, $)))}</text>`;
    }
  })), w += `<line x1="${(h + p).toFixed(1)}" y1="${g.toFixed(1)}" x2="${(h + p).toFixed(1)}" y2="${(g + 12).toFixed(1)}" stroke="#475569" stroke-width="0.9"/><text x="${(h + p - 3).toFixed(1)}" y="${(g + 16).toFixed(1)}" font-size="9.5" font-weight="800" class="mono" fill="#0F4C81" transform="rotate(90 ${(h + p - 3).toFixed(1)} ${(g + 16).toFixed(1)})">${escSvg(fmtShort(t.length))}</text>`;
  let S = "";
  if (t.infill.enabled) {
    const e = t.infill, i = 56, s = a - 72, n = 185, o = 28, l = Math.min(36, Math.max(8, o * Math.tan(e.ang * Math.PI / 180)));
    S = `<rect x="24" y="${s - 22}" width="892" height="82" rx="7" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.1"/><text x="38" y="${s - 5}" font-size="10.5" font-weight="800" fill="#C2410C">ANGLED INFILL FILLET BLOCK (MITER ${e.ang.toFixed(1)}° · HEIGHT ${escSvg(fmtLen(e.infH))})</text><polygon points="${(i + l).toFixed(1)},${(s + 8).toFixed(1)} ${(i + l + n).toFixed(1)},${(s + 8).toFixed(1)} ${(i + n).toFixed(1)},${(s + 8 + o).toFixed(1)} ${i.toFixed(1)},${(s + 8 + o).toFixed(1)}" fill="#FDE68A" stroke="#92400E" stroke-width="1.4"/><text x="${(i + l + n / 2).toFixed(1)}" y="${(s + 25).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" class="mono" fill="#78350F">← Groove ${escSvg(fmtLen(e.railGap))} →</text><text x="${(i + l + n + 26).toFixed(1)}" y="${(s + 20).toFixed(1)}" font-size="10.5" font-weight="800" class="mono" fill="#0F4C81">Cut Miter: ${e.ang.toFixed(1)}° (Plumb ${(90 - e.ang).toFixed(1)}°) · Rail Gap: ${escSvg(fmtLen(e.railGap))}</text><text x="${(i + l + n + 26).toFixed(1)}" y="${(s + 38).toFixed(1)}" font-size="10.5" font-weight="800" class="mono" fill="#334155">Horizontal Offset: ${escSvg(fmtLen(e.infOff))} · Tip-to-Tip Length: ${escSvg(fmtLen(e.tipLen))}</text>`;
  }
  const F = e ? a - 102 : a - 20, k = "no-ends" === t.endMode ? "No End Balusters" : "one-end" === t.endMode ? "One End Baluster" : "Both End Balusters", T = `<defs><pattern id="balMain-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.6"/></pattern><linearGradient id="balMain-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#C9873B"/><stop offset="45%" stop-color="#E2A95F"/><stop offset="100%" stop-color="#9A5B1A"/></linearGradient><linearGradient id="balMain-post" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#CBD5E1"/><stop offset="50%" stop-color="#F1F5F9"/><stop offset="100%" stop-color="#94A3B8"/></linearGradient></defs><rect width="940" height="${a}" fill="#FFFFFF"/><rect width="940" height="${a}" fill="url(#balMain-grid)"/>${balParams.diagramLabel.trim() ? `<text x="470" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F4C81">${escSvg(balParams.diagramLabel.trim())}</text>` : ""}<text x="470" y="${balParams.diagramLabel.trim() ? 42 : 24}" text-anchor="middle" font-size="12" font-weight="800" class="mono" fill="#0F4C81">${t.count} Balusters @ ${escSvg(fmtLen(t.centresH))} Centres · ${t.gaps} Gaps @ ${escSvg(fmtLen(t.clearGapH))} · ${k}${e ? ` · Angle ${t.ang.toFixed(1)}°` : ""}</text>${e ? `<polygon points="${h.toFixed(1)},${(f - 12).toFixed(1)} ${(h + p).toFixed(1)},${(x - 12).toFixed(1)} ${(h + p).toFixed(1)},${x.toFixed(1)} ${h.toFixed(1)},${f.toFixed(1)}" fill="url(#balMain-wood)" stroke="#6B3A10" stroke-width="1"/><polygon points="${h.toFixed(1)},${u.toFixed(1)} ${(h + p).toFixed(1)},${g.toFixed(1)} ${(h + p).toFixed(1)},${(g + 10).toFixed(1)} ${h.toFixed(1)},${(u + 10).toFixed(1)}" fill="url(#balMain-wood)" stroke="#6B3A10" stroke-width="1"/>` : ""}<rect x="${(h - 20).toFixed(1)}" y="${(f - 16).toFixed(1)}" width="20" height="${(m + 20).toFixed(1)}" fill="url(#balMain-post)" stroke="#475569" stroke-width="1.2"/><rect x="${(h + p).toFixed(1)}" y="${(x - 16).toFixed(1)}" width="20" height="${(m + 20).toFixed(1)}" fill="url(#balMain-post)" stroke="#475569" stroke-width="1.2"/>${M}${w}<line x1="${h.toFixed(1)}" y1="${F - 7}" x2="${h.toFixed(1)}" y2="${F + 6}" stroke="#0F4C81" stroke-width="1.1"/><line x1="${(h + p).toFixed(1)}" y1="${F - 7}" x2="${(h + p).toFixed(1)}" y2="${F + 6}" stroke="#0F4C81" stroke-width="1.1"/><line x1="${h.toFixed(1)}" y1="${F}" x2="${(h + p).toFixed(1)}" y2="${F}" stroke="#0F4C81" stroke-width="1"/><rect x="${394..toFixed(1)}" y="${(F - 9).toFixed(1)}" width="152" height="17" rx="3" fill="#FFFFFF" fill-opacity="0.95"/><text x="470" y="${(F + 3.5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" class="mono" fill="#0F4C81">← ${escSvg(fmtShort(t.length))}${e ? ` (H ${escSvg(fmtShort(t.horizSpan))})` : ""} →</text>${S}\n  `, P = t.stations.map((t => fmtShort(balPickMark(t, $)))).join(", ");
  return {
    vbW: 940,
    vbH: a,
    innerSvg: T,
    html: `<div class="svg-frame" style="margin-bottom:8px"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">MAIN BALUSTER SPACING · ${t.count} BALUSTERS @ ${fmtLen(t.centresH)} CENTRES</span><span class="mono" style="color:#475569">${t.gaps} GAPS @ ${fmtLen(t.clearGapH)}</span></div><svg id="active-cad-svg" viewBox="0 0 940 ${a}" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${T}</svg></div><div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:7px 10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px"><span style="font-size:11px;font-weight:800;color:var(--blue)">Running Measurements to <span style="text-transform:uppercase">${$} Side</span> of each Baluster:</span><button class="ctrl-btn" onclick="copyText('${P}')">Copy Marks</button></div><div class="mono" style="font-size:11px;font-weight:800;color:#047857;line-height:1.5">${P}</div></div>`
  };
}

function renderBalPanelSvg(t) {
  const e = t.panel, a = 792 / Math.max(200, e.len), i = balParams.panelRunningMarkSide, s = e.centres / Math.max(200, e.len) * 792, n = Math.max(1, Math.ceil(18 / Math.max(5, s)));
  let o = "", l = "";
  e.stations.forEach(((t, s) => {
    const r = 74 + t.near * a, d = Math.max(4, e.w * a);
    if (o += `<rect x="${r.toFixed(1)}" y="72" width="${d.toFixed(1)}" height="232" fill="${balParams.colorMode ? "url(#balPanel-wood)" : "#F8FAFC"}" stroke="#6B3A10" stroke-width="0.9"/>`, 
    s % n == 0 || s === e.stations.length - 1) {
      const e = balPickMark(t, i), s = 74 + e * a;
      l += `<line x1="${s.toFixed(1)}" y1="304" x2="${s.toFixed(1)}" y2="314" stroke="#64748B" stroke-width="0.85"/><text x="${(s - 3).toFixed(1)}" y="318" font-size="9.5" font-weight="700" class="mono" fill="#0F172A" transform="rotate(90 ${(s - 3).toFixed(1)} 318)">${escSvg(fmtShort(e))}</text>`;
    }
  }));
  const r = e.endGap * a, d = `<defs><pattern id="balPanel-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" stroke-width="0.6"/></pattern><linearGradient id="balPanel-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#C9873B"/><stop offset="45%" stop-color="#E2A95F"/><stop offset="100%" stop-color="#9A5B1A"/></linearGradient><linearGradient id="balPanel-rail" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E2A95F"/><stop offset="55%" stop-color="#C47E30"/><stop offset="100%" stop-color="#8C4F16"/></linearGradient></defs><rect width="940" height="385" fill="#FFFFFF"/><rect width="940" height="385" fill="url(#balPanel-grid)"/><text x="470" y="28" text-anchor="middle" font-size="12" font-weight="800" class="mono" fill="#0F4C81">← ${escSvg(fmtShort(e.len))} Inside End Posts → (${e.count} Balusters · Gaps ${escSvg(fmtShort(e.gap))} · End Gaps ${escSvg(fmtLen(e.endGap))})</text><line x1="74" y1="36" x2="866" y2="36" stroke="#94A3B8" stroke-width="0.9"/><rect x="74" y="72" width="${Math.max(2, r).toFixed(1)}" height="232" fill="#EFF6FF" fill-opacity="0.72"/><rect x="${(866 - r).toFixed(1)}" y="72" width="${Math.max(2, r).toFixed(1)}" height="232" fill="#EFF6FF" fill-opacity="0.72"/><rect x="38" y="36" width="36" height="270" fill="${balParams.colorMode ? "url(#balPanel-wood)" : "#E2E8F0"}" stroke="#451A03" stroke-width="1.3"/><rect x="866" y="36" width="36" height="270" fill="${balParams.colorMode ? "url(#balPanel-wood)" : "#E2E8F0"}" stroke="#451A03" stroke-width="1.3"/><rect x="74" y="58" width="792" height="14" fill="${balParams.colorMode ? "url(#balPanel-rail)" : "#CBD5E1"}" stroke="#451A03" stroke-width="1.1"/>${o}<line x1="74" y1="304" x2="866" y2="304" stroke="#334155" stroke-width="1.2"/>${l}<line x1="74" y1="363" x2="866" y2="363" stroke="#0F4C81" stroke-width="1"/><line x1="74" y1="304" x2="74" y2="369" stroke="#0F4C81" stroke-width="0.9"/><line x1="866" y1="304" x2="866" y2="369" stroke="#0F4C81" stroke-width="0.9"/><rect x="422" y="354" width="96" height="17" rx="3" fill="#FFFFFF" fill-opacity="0.95"/><text x="470" y="367" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81">← ${escSvg(fmtShort(e.len))} →</text>`, c = e.stations.map((t => fmtShort(balPickMark(t, i)))).join(", ");
  return {
    vbW: 940,
    vbH: 385,
    innerSvg: d,
    html: `<div class="svg-frame" style="margin-bottom:8px"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">MULTI-PANEL EQUAL-GAP LAYOUT · ${e.count} BALUSTERS</span><span class="mono" style="color:#475569">GAPS ${fmtShort(e.gap)} · END GAPS ${fmtLen(e.endGap)}</span></div><svg id="active-cad-svg" viewBox="0 0 940 385" style="width:100%;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${d}</svg></div><div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:7px 10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px"><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><span style="font-size:11px;font-weight:800;color:var(--blue)">Running Measurements to:</span><div class="seg-group">${[ "near", "centre", "far" ].map((t => `<button class="seg-item ${i === t ? "active" : ""}" style="padding:1px 6px;text-transform:capitalize" onclick="setBalParam('panelRunningMarkSide','${t}',false)">${t} Side</button>`)).join("")}</div></div><button class="ctrl-btn" onclick="copyText('${c}')">Copy Marks</button></div><div class="mono" style="font-size:11px;font-weight:800;color:#047857;line-height:1.5">${c}</div></div>`
  };
}

function renderBalStairSvg(t) {
  const e = t.stair, a = 2 * e.run + e.nos + e.riserT, i = Math.min(500 / Math.max(300, a), 1), s = e.depth * i, n = e.run * i, o = Math.max(92, Math.min(165, e.rise * i)), l = Math.max(26, Math.min(44, e.treadT * i)), r = Math.max(10, Math.min(24, e.riserT * i)), d = e.nos * i, c = Math.max(12, e.bw * i), p = (780 - (n + s + r)) / 2, m = p + n, h = 334, u = h - o, g = e.posFromNose.map((t => p + t * i)), f = e.posFromNose.map((t => m + t * i)), x = p + d, b = p + s, v = m + s, $ = Math.max(26, Math.min(54, 432 - (h + l))), y = e.gap > 101.7 ? "#DC2626" : "#0F172A", M = e.perT >= 4 ? 8.5 : 3 === e.perT ? 9.5 : 10.5, w = e.perT >= 4 ? 8.5 : 3 === e.perT ? 9 : 10;
  let S = "";
  for (let t = 0; t < g.length; t++) S += `<text x="${((g[t] + c / 2 + (t < g.length - 1 ? g[t + 1] - c / 2 : b)) / 2).toFixed(1)}" y="${326..toFixed(1)}" text-anchor="middle" font-size="${M}" font-weight="800" class="mono" fill="${y}">${e.perT >= 4 ? escSvg(fmtShort(e.gap)) : `← ${escSvg(fmtShort(e.gap))} →`}</text>`;
  const F = g.map(((t, a) => {
    const i = e.posFromUpperRiser[a] || 0, s = "metric" === unitSystem ? `${Number(i.toFixed(1))}` : fmtLen(i);
    return `<line x1="${t.toFixed(1)}" y1="334" x2="${t.toFixed(1)}" y2="348" stroke="#FFFFFF" stroke-width="1.4"/><text x="${(t + 3).toFixed(1)}" y="346" text-anchor="start" font-size="${w}" font-weight="800" class="mono" fill="#FFFFFF">${escSvg(s)}${e.perT >= 4 ? "" : " →"}</text>`;
  })).join(""), k = m + s / 2 + 16, T = u + l + 34, P = `<defs><pattern id="balStair-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M 22 0 L 0 0 0 22" fill="none" stroke="#E2E8F0" stroke-width="0.6"/></pattern><linearGradient id="balStair-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D99B52"/><stop offset="55%" stop-color="#B8762E"/><stop offset="100%" stop-color="#8C541C"/></linearGradient><linearGradient id="balStair-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94A3B8"/><stop offset="35%" stop-color="#F8FAFC"/><stop offset="70%" stop-color="#CBD5E1"/><stop offset="100%" stop-color="#64748B"/></linearGradient></defs><rect width="780" height="490" fill="#FFFFFF"/><rect width="780" height="490" fill="url(#balStair-grid)"/>${g.length >= 2 ? `<line x1="${g[0].toFixed(1)}" y1="22" x2="${g[0].toFixed(1)}" y2="40" stroke="#0F4C81" stroke-width="1"/><line x1="${g[1].toFixed(1)}" y1="22" x2="${g[1].toFixed(1)}" y2="40" stroke="#0F4C81" stroke-width="1"/><text x="${((g[0] + g[1]) / 2).toFixed(1)}" y="24" text-anchor="middle" font-size="11.5" font-weight="800" class="mono" fill="#0F4C81">← ${escSvg(fmtShort(e.centres))} →</text>` : ""}\n    ${g.map((t => `<rect x="${(t - c / 2).toFixed(1)}" y="42" width="${c.toFixed(1)}" height="292" fill="url(#balStair-metal)" stroke="#475569" stroke-width="1.2"/>`)).join("")}\n    ${f.map((t => `<rect x="${(t - c / 2).toFixed(1)}" y="42" width="${c.toFixed(1)}" height="${(u - 42).toFixed(1)}" fill="url(#balStair-metal)" stroke="#475569" stroke-width="1.2"/>`)).join("")}\n    ${g.length > 0 ? `<text x="${(g[0] - c / 2 - 8).toFixed(1)}" y="74" text-anchor="end" font-size="10.5" font-weight="800" class="mono" fill="#1E293B">W ${escSvg(fmtShort(e.bw))} →</text>` : ""}\n    ${e.riserT > 0 ? `<rect x="${x.toFixed(1)}" y="${(h + l).toFixed(1)}" width="${r.toFixed(1)}" height="${$.toFixed(1)}" fill="${balParams.colorMode ? "url(#balStair-wood)" : "#E2E8F0"}" stroke="#451A03" stroke-width="1.2"/><text x="${(x - 8).toFixed(1)}" y="${(h + l + $ / 2 + 4).toFixed(1)}" text-anchor="end" font-size="10" font-weight="800" class="mono" fill="#475569">Riser ${escSvg(fmtShort(e.riserT))} →</text><rect x="${b.toFixed(1)}" y="${(u + l).toFixed(1)}" width="${r.toFixed(1)}" height="${(h + l - (u + l)).toFixed(1)}" fill="${balParams.colorMode ? "url(#balStair-wood)" : "#E2E8F0"}" stroke="#451A03" stroke-width="1.2"/><rect x="${v.toFixed(1)}" y="${(u - 56).toFixed(1)}" width="${r.toFixed(1)}" height="${(l + 56).toFixed(1)}" fill="${balParams.colorMode ? "url(#balStair-wood)" : "#E2E8F0"}" stroke="#451A03" stroke-width="1.2"/>` : ""}<rect x="${p.toFixed(1)}" y="334" width="${s.toFixed(1)}" height="${l.toFixed(1)}" rx="1" fill="${balParams.colorMode ? "url(#balStair-wood)" : "#F8FAFC"}" stroke="#451A03" stroke-width="1.5"/><rect x="${m.toFixed(1)}" y="${u.toFixed(1)}" width="${s.toFixed(1)}" height="${l.toFixed(1)}" rx="1" fill="${balParams.colorMode ? "url(#balStair-wood)" : "#F8FAFC"}" stroke="#451A03" stroke-width="1.5"/>${S}${F}<text x="${(p + s / 2).toFixed(1)}" y="${(h + l - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" class="mono" fill="#FFFFFF">← ${escSvg(fmtShort(e.depth))} →</text><g text-anchor="middle" class="mono" font-weight="800"><text x="${k.toFixed(1)}" y="${T.toFixed(1)}" font-size="12.5" fill="#0F4C81">Stair Angle ${e.ang.toFixed(2)}°</text><text x="${k.toFixed(1)}" y="${(T + 20).toFixed(1)}" font-size="11.5" fill="#0F172A">Run ${escSvg(fmtShort(e.run))}  Rise ${escSvg(fmtShort(e.rise))}</text><text x="${k.toFixed(1)}" y="${(T + 39).toFixed(1)}" font-size="11.5" fill="#0F172A">Nosing ${escSvg(fmtShort(e.nos))}</text><text x="${k.toFixed(1)}" y="${(T + 58).toFixed(1)}" font-size="11.5" fill="#0F172A">Baluster Width ${escSvg(fmtShort(e.bw))}</text><text x="${k.toFixed(1)}" y="${(T + 77).toFixed(1)}" font-size="11.5" fill="#0F4C81">Centres ${escSvg(fmtShort(e.centres))}</text><text x="${k.toFixed(1)}" y="${(T + 96).toFixed(1)}" font-size="11.5" fill="${y}">Gap ${escSvg(fmtShort(e.gap))}</text></g><text x="390" y="456" text-anchor="middle" font-size="12" font-weight="800" class="mono" fill="#0F4C81">Baluster Length Increment ${escSvg(fmtShort(e.inc))} (each baluster longer than previous on same tread)</text><text x="390" y="476" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Front edge of First Baluster aligns with face of Riser below · Marks on tread measured from Upper Riser face</text>`;
  return {
    vbW: 780,
    vbH: 490,
    innerSvg: P,
    html: `<div class="svg-frame"><div class="svg-head"><span class="mono" style="font-weight:800;color:var(--blue)">BALUSTER SPACING FOR STAIRS — POSITION ON TREADS</span><span class="mono" style="color:#475569">${e.perT}/TREAD · CENTRES ${fmtShort(e.centres)} · GAP ${fmtShort(e.gap)}</span></div><svg id="active-cad-svg" viewBox="0 0 780 490" style="width:100%;max-width:760px;margin:0 auto;height:auto;display:block;cursor:${magEnabled ? "none" : "default"}" onclick="onSvgClick(event)" onmousemove="onSvgMove(event)" onmouseenter="onSvgEnter(event)" onmouseleave="onSvgLeave()">${P}</svg></div>`
  };
}

function buildBalusterShell() {
  const t = calcBalusterSpacing(balParams), e = balParams;
  return `<div class="param-deck"><div class="deck-topbar"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><div class="seg-group"><button class="seg-item ${"us-irc" === e.codePreset ? "active" : ""}" onclick="setBalParam('codePreset','us-irc',true)">US IRC</button><button class="seg-item ${"us-ibc" === e.codePreset ? "active" : ""}" onclick="setBalParam('codePreset','us-ibc',true)">US IBC</button><button class="seg-item ${"uk-part-k" === e.codePreset ? "active" : ""}" onclick="setBalParam('codePreset','uk-part-k',true)">UK Part K</button></div><div class="seg-group"><button class="seg-item ${"no-ends" === e.endBalusters ? "active" : ""}" onclick="setBalEnd('no-ends')">No Ends</button><button class="seg-item ${"one-end" === e.endBalusters ? "active" : ""}" onclick="setBalEnd('one-end')">One End</button><button class="seg-item ${"both-ends" === e.endBalusters ? "active" : ""}" onclick="setBalEnd('both-ends')">Both Ends</button></div><label class="chk"><input type="checkbox" ${e.colorMode ? "checked" : ""} onchange="setBalParam('colorMode',this.checked,false)"/> Colour</label></div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><input class="ctrl-txt" type="text" placeholder="Label diagram..." value="${e.diagramLabel.replace(/"/g, "&quot;")}" oninput="setBalParam('diagramLabel',this.value,false)"/><select class="ctrl-select mono" style="width:auto" onchange="setBalParam('sectionCount',Number(this.value),false)">${[ 1, 2, 3, 4, 6, 8 ].map((t => `<option value="${t}" ${e.sectionCount === t ? "selected" : ""}>${t} Sec</option>`)).join("")}</select><select class="ctrl-select mono" style="width:auto" onchange="setBalParam('wastePct',Number(this.value),false)">${[ 0, 5, 10, 15, 20 ].map((t => `<option value="${t}" ${e.wastePct === t ? "selected" : ""}>+${t}% Waste</option>`)).join("")}</select><button class="ctrl-btn" onclick="resetBalDefaults()">Set Default</button></div></div>\n<div class="param-matrix">\x3c!-- BOX 1: MAIN BALUSTER SPACING --\x3e<div class="p-cell" id="bcell-main"><div class="p-cell-title"><span>1. Main Baluster Spacing<span id="bbadge-mainGap"></span></span><span class="mono" id="bval-main-sum" style="color:var(--blue)">${t.count} @ ${fmtLen(t.centresH)} · Gap ${fmtLen(t.clearGapH)}</span></div><div class="s-row"><div class="s-head"><span>Length (Inside Posts)</span><span class="s-val mono" id="bval-lengthMm">${fmtLen(e.lengthMm, !0)}</span></div><input type="range" class="cad-slider" min="500" max="8000" step="1" value="${e.lengthMm}" oninput="slideBal('lengthMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="s-row"><div class="s-head"><span>Baluster Width</span><span class="s-val mono" id="bval-balusterWidthMm">${fmtShort(e.balusterWidthMm)}</span></div><input type="range" class="cad-slider" min="10" max="120" step="1" value="${e.balusterWidthMm}" oninput="slideBal('balusterWidthMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Height<span id="bbadge-height"></span></span><span class="s-val mono" id="bval-balusterHeightMm">${fmtShort(e.balusterHeightMm)}</span></div><input type="range" class="cad-slider" min="600" max="1400" step="10" value="${e.balusterHeightMm}" oninput="slideBal('balusterHeightMm',Number(this.value))"/></div></div><div style="display:grid;grid-template-columns:1fr auto;gap:5px;align-items:center;border-top:1px solid #E2E8F0;padding-top:4px"><select class="ctrl-select mono" id="bsel-fit-options" onchange="balParams.manualBalusterCount=Number(this.value);updateBalusterOutputsOnly()">${t.fitOptions.map((e => `<option value="${e.count}" ${e.count === t.count ? "selected" : ""}>${e.count} Balusters — ${e.gapMm.toFixed(1)} Gaps</option>`)).join("")}</select><div style="display:flex;gap:3px"><button class="ctrl-btn" onclick="stepBalCount(-1)">− Baluster</button><button class="ctrl-btn" onclick="stepBalCount(1)">+ Baluster</button></div></div></div>\n\x3c!-- BOX 2: FIT MODE, ANGLE & RUNNING MARKS --\x3e<div class="p-cell" id="bcell-angle"><div class="p-cell-title"><span>2. Max Gaps / Centres &amp; Angle<span id="bbadge-angle"></span></span><span class="mono" id="bval-angle-sum" style="color:var(--orange)">$${t.ang.toFixed(1)}° · ${e.runningMarkSide.toUpperCase()} SIDE</span></div><div style="display:flex;align-items:center;justify-content:space-between;gap:6px"><div class="seg-group"><button class="seg-item ${"max-gaps" === e.spacingMode ? "active" : ""}" onclick="setBalMode('max-gaps')">Max Gaps</button><button class="seg-item ${"max-centres" === e.spacingMode ? "active" : ""}" onclick="setBalMode('max-centres')">Max Centres</button></div><div class="seg-group">${[ "near", "centre", "far" ].map((t => `<button class="seg-item ${e.runningMarkSide === t ? "active" : ""}" style="padding:2px 6px;text-transform:capitalize" onclick="setBalParam('runningMarkSide','${t}',true)">${t}</button>`)).join("")}</div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px solid #E2E8F0;padding-top:4px"><div class="s-row"><div class="s-head"><span>${"max-gaps" === e.spacingMode ? "Max Gap" : "Max Centres"}</span><span class="s-val mono" style="color:#047857" id="bval-limit">${fmtShort("max-gaps" === e.spacingMode ? e.maxGapMm : e.maxCentresMm)}</span></div><input type="range" class="cad-slider" min="${"max-gaps" === e.spacingMode ? 40 : 60}" max="${"max-gaps" === e.spacingMode ? 200 : 300}" step="1" value="${"max-gaps" === e.spacingMode ? e.maxGapMm : e.maxCentresMm}" oninput="slideBalLimit(Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Angle °</span><span class="s-val mono" style="color:var(--orange)" id="bval-angleDeg">${e.angleDeg}°</span></div><input type="range" class="cad-slider" min="0" max="48" step="1" value="${e.angleDeg}" oninput="slideBal('angleDeg',Number(this.value))"/></div></div><div class="s-row"><div class="s-head"><span>Infill Height (when Angle &gt; 0°)</span><span class="s-val mono" id="bval-infillHeightMm">${fmtShort(e.infillHeightMm)}</span></div><input type="range" class="cad-slider" min="10" max="60" step="1" value="${e.infillHeightMm}" oninput="slideBal('infillHeightMm',Number(this.value))"/></div></div>\n\x3c!-- BOX 3: MULTI-PANEL FIXED-GAP (UNEQUAL PANELS) --\x3e<div class="p-cell" id="bcell-panel"><div class="p-cell-title"><span>3. Multi-Panel Equal-Gap<span id="bbadge-panelGap"></span></span><span class="mono" id="bval-panel-sum" style="color:var(--blue)">${t.panel.count} pcs · End ${fmtLen(t.panel.endGap)}</span></div><div class="s-row"><div class="s-head"><span>Length Between Posts</span><span class="s-val mono" id="bval-panelLengthMm">${fmtLen(e.panelLengthMm, !0)}</span></div><input type="range" class="cad-slider" min="600" max="6000" step="5" value="${e.panelLengthMm}" oninput="slideBal('panelLengthMm',Number(this.value))"/></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><div class="s-row"><div class="s-head"><span>Panel Bal W</span><span class="s-val mono" id="bval-panelBalusterWidthMm">${fmtShort(e.panelBalusterWidthMm)}</span></div><input type="range" class="cad-slider" min="10" max="120" step="1" value="${e.panelBalusterWidthMm}" oninput="slideBal('panelBalusterWidthMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Gaps (Spaces)</span><span class="s-val mono" style="color:#047857" id="bval-panelTargetGapMm">${fmtShort(e.panelTargetGapMm)}</span></div><input type="range" class="cad-slider" id="brg-panelGap" min="40" max="200" step="0.5" value="${e.panelTargetGapMm}" oninput="slideBal('panelTargetGapMm',Number(this.value))"/></div></div><div style="display:flex;gap:4px;border-top:1px solid #E2E8F0;padding-top:4px" id="bmnt-eq-opts"></div></div>\n\x3c!-- BOX 4: STAIRS — POSITION ON TREADS --\x3e<div class="p-cell" id="bcell-stair"><div class="p-cell-title"><span>4. Stairs — Position on Treads<span id="bbadge-stairGap"></span></span><span class="badge badge-orange mono" style="font-size:10px;padding:1px 6px" id="bval-stair-sum">Gap ${fmtShort(t.stair.gap)} · +${fmtShort(t.stair.inc)}</span></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px"><div class="s-row"><div class="s-head"><span>Run</span><span class="s-val mono" id="bval-stairRunMm">${fmtShort(e.stairRunMm)}</span></div><input type="range" class="cad-slider" min="180" max="360" step="1" value="${e.stairRunMm}" oninput="slideBal('stairRunMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Rise</span><span class="s-val mono" id="bval-stairRiseMm">${fmtShort(e.stairRiseMm)}</span></div><input type="range" class="cad-slider" min="120" max="230" step="1" value="${e.stairRiseMm}" oninput="slideBal('stairRiseMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Nosing</span><span class="s-val mono" id="bval-stairNosingMm">${fmtShort(e.stairNosingMm)}</span></div><input type="range" class="cad-slider" min="0" max="50" step="1" value="${e.stairNosingMm}" oninput="slideBal('stairNosingMm',Number(this.value))"/></div></div><div style="display:grid;grid-template-columns:1fr 1fr auto;gap:6px;align-items:center;border-top:1px solid #E2E8F0;padding-top:4px"><div class="s-row"><div class="s-head"><span>Bal W</span><span class="s-val mono" id="bval-stairBalusterWidthMm">${fmtShort(e.stairBalusterWidthMm)}</span></div><input type="range" class="cad-slider" min="10" max="60" step="1" value="${e.stairBalusterWidthMm}" oninput="slideBal('stairBalusterWidthMm',Number(this.value))"/></div><div class="s-row"><div class="s-head"><span>Riser / Tread</span><span class="s-val mono" id="bval-stairRT">${fmtShort(e.stairRiserThickMm)}/${fmtShort(e.stairTreadThickMm)}</span></div><input type="range" class="cad-slider" min="15" max="70" step="1" value="${e.stairTreadThickMm}" oninput="slideBal('stairTreadThickMm',Number(this.value))"/></div><div class="seg-group">${[ 2, 3, 4 ].map((t => `<button class="seg-item mono ${e.stairBalustersPerTread === t ? "active" : ""}" style="padding:2px 6px" onclick="setBalParam('stairBalustersPerTread',${t},true)">${t}/T</button>`)).join("")}</div></div></div></div>\n<div id="code-status-mount"></div></div>\n<div class="card" style="margin-bottom:10px"><div class="stage-bar"><div class="tab-group"><button class="tab-btn ${"main" === balusterViewTab ? "active" : ""}" onclick="setBalViewTab('main')">1. Main Spacing &amp; Angled Infill</button><button class="tab-btn ${"panel" === balusterViewTab ? "active" : ""}" onclick="setBalViewTab('panel')">2. Multi-Panel Equal-Gap</button><button class="tab-btn ${"stairs" === balusterViewTab ? "active" : ""}" onclick="setBalViewTab('stairs')">3. Stairs — Position on Treads</button></div><div style="display:flex;gap:6px;align-items:center"><button class="pill-btn ${magEnabled ? "active" : ""}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? "Circular Lens ON" : "Circular Lens OFF"}</button></div></div>\n<div id="mag-bar-mount"></div><div class="svg-stage-wrap" id="svg-stage-wrap"><div id="stage-svg-mount"></div><div id="mag-loupe-mount"></div></div></div>\n<div class="card"><div class="stage-bar" style="margin-bottom:6px"><div class="tab-group"><button class="tab-btn ${"running" === balusterResultTab ? "active" : ""}" onclick="setBalResTab('running')">Main Running Table</button><button class="tab-btn ${"panel-running" === balusterResultTab ? "active" : ""}" onclick="setBalResTab('panel-running')">Multi-Panel Running Table</button><button class="tab-btn ${"bom" === balusterResultTab ? "active" : ""}" onclick="setBalResTab('bom')">Baluster BOM &amp; Cut List</button></div><span style="font-size:11px;color:#64748B;font-weight:600">Blocklayer 3-in-1 Baluster Spacing + IRC R312.1.3 4&quot; Sphere Check</span></div><div id="results-mount"></div></div>`;
}

function updateBalusterOutputsOnly() {
  const t = calcBalusterSpacing(balParams), e = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  e("bval-main-sum", `${t.count} @ ${fmtLen(t.centresH)} · Gap ${fmtLen(t.clearGapH)}`), 
  e("bval-lengthMm", fmtLen(balParams.lengthMm, !0)), e("bval-balusterWidthMm", fmtShort(balParams.balusterWidthMm)), 
  e("bval-balusterHeightMm", fmtShort(balParams.balusterHeightMm)), e("bval-angle-sum", `${t.ang.toFixed(1)}° · ${balParams.runningMarkSide.toUpperCase()} SIDE`), 
  e("bval-limit", fmtShort("max-gaps" === balParams.spacingMode ? balParams.maxGapMm : balParams.maxCentresMm)), 
  e("bval-angleDeg", `${balParams.angleDeg}°`), e("bval-infillHeightMm", fmtShort(balParams.infillHeightMm)), 
  e("bval-panel-sum", `${t.panel.count} pcs · End ${fmtLen(t.panel.endGap)}`), e("bval-panelLengthMm", fmtLen(balParams.panelLengthMm, !0)), 
  e("bval-panelBalusterWidthMm", fmtShort(balParams.panelBalusterWidthMm)), e("bval-panelTargetGapMm", fmtShort(balParams.panelTargetGapMm)), 
  e("bval-stair-sum", `Gap ${fmtShort(t.stair.gap)} · +${fmtShort(t.stair.inc)}`), 
  e("bval-stairRunMm", fmtShort(balParams.stairRunMm)), e("bval-stairRiseMm", fmtShort(balParams.stairRiseMm)), 
  e("bval-stairNosingMm", fmtShort(balParams.stairNosingMm)), e("bval-stairBalusterWidthMm", fmtShort(balParams.stairBalusterWidthMm)), 
  e("bval-stairRT", `${fmtShort(balParams.stairRiserThickMm)}/${fmtShort(balParams.stairTreadThickMm)}`);
  const a = document.getElementById("bsel-fit-options");
  a && (a.innerHTML = t.fitOptions.map((e => `<option value="${e.count}" ${e.count === t.count ? "selected" : ""}>${e.count} Balusters — ${e.gapMm.toFixed(1)} Gaps</option>`)).join(""));
  const i = document.getElementById("bmnt-eq-opts");
  i && (i.innerHTML = t.panel.eqOpts.map((t => `<button class="ctrl-btn mono" style="flex:1;font-size:9.5px;padding:0 4px" onclick="applyPanelEqGap(${t.gapMm.toFixed(2)})">${t.count} ~ ${t.gapMm.toFixed(1)}</button>`)).join("")), 
  [ "mainGap", "height", "angle", "panelGap", "stairGap" ].forEach((e => {
    const a = document.getElementById("bbadge-" + e);
    if (!a) return;
    const i = t.checks.find((t => t.paramKey === e && "pass" !== t.st));
    a.innerHTML = i ? `<span class="param-err-tag ${i.st}">${"fail" === i.st ? "✕ IRC" : "⚠ IRC"}</span>` : "";
  }));
  const s = document.getElementById("code-status-mount");
  if (s) {
    const e = t.checks.filter((t => "pass" !== t.st)).map((t => `<button class="src-tag ${t.st}" onclick="event.stopPropagation();flashParamCell('${t.cellId}')">⚡ ${t.lbl} ← ${t.src}</button>`)).join(" ");
    s.innerHTML = `<div class="code-strip code-${t.codeLevel}"><div class="code-strip-head" onclick="toggleCodeDetails()"><span style="display:flex;flex-wrap:wrap;align-items:center;gap:6px"><span>${"pass" === t.codeLevel ? "✓" : "warn" === t.codeLevel ? "⚠" : "✕"} ${t.codeSummary}</span>${e}</span><span style="text-decoration:underline;white-space:nowrap">${showCodeDetails ? "Hide Checks ▴" : "Details ▾"}</span></div>${showCodeDetails ? `<div class="code-details">${t.checks.map((t => `<div class="code-check-item ${"fail" === t.st ? "is-fail" : "warning" === t.st ? "is-warning" : ""}"><div class="code-check-top"><span style="display:inline-flex;align-items:center;gap:5px;font-weight:800;color:#0F172A"><span class="dot ${t.st}"></span>${t.lbl}</span><strong class="mono" style="font-size:12px;color:${"fail" === t.st ? "#B91C1C" : "warning" === t.st ? "#B45309" : "#0F172A"}">${t.act}</strong></div><div class="code-check-bot"><button class="src-tag ${"pass" !== t.st ? t.st : ""}" onclick="flashParamCell('${t.cellId}')">← ${t.src}</button><span class="mono" style="font-size:10.5px;color:#64748B">${t.req}</span></div></div>`)).join("")}</div>` : ""}</div>`;
  }
  const n = document.getElementById("stage-svg-mount");
  if (n) {
    const e = "main" === balusterViewTab ? renderBalMainSvg(t) : "panel" === balusterViewTab ? renderBalPanelSvg(t) : renderBalStairSvg(t);
    lastStageRender = {
      vbW: e.vbW,
      vbH: e.vbH,
      innerSvg: e.innerSvg
    }, n.innerHTML = e.html;
  }
  updateMagnifierOnly();
  const o = document.getElementById("results-mount");
  if (o) if ("running" === balusterResultTab) o.innerHTML = `<table><thead><tr><th>Baluster</th><th>Near Side</th><th>Centre</th><th>Far Side (Blocklayer Default)</th><th>Horizontal Ctr</th></tr></thead><tbody>${t.stations.map((t => `<tr><td class="mono"><strong>#${t.index}</strong></td><td class="mono">${fmtLen(t.near)}</td><td class="mono" style="color:var(--blue);font-weight:700">${fmtLen(t.centre)}</td><td class="mono" style="color:#047857;font-weight:800">${fmtLen(t.far)}</td><td class="mono" style="color:#64748B">${fmtLen(t.ctrH)}</td></tr>`)).join("")}</tbody></table>`; else if ("panel-running" === balusterResultTab) o.innerHTML = `<table><thead><tr><th>Baluster</th><th>Near Side (Blocklayer Default)</th><th>Centre</th><th>Far Side</th><th>End Gap Note</th></tr></thead><tbody>${t.panel.stations.map(((e, a) => `<tr><td class="mono"><strong>#${e.index}</strong></td><td class="mono" style="color:#047857;font-weight:800">${fmtLen(e.near)}</td><td class="mono" style="color:var(--blue);font-weight:700">${fmtLen(e.centre)}</td><td class="mono">${fmtLen(e.far)}</td><td class="mono" style="color:#64748B">${0 === a || a === t.panel.stations.length - 1 ? `End Gap ${fmtLen(t.panel.endGap)}` : `Interior Gap ${fmtShort(t.panel.gap)}`}</td></tr>`)).join("")}</tbody></table>`; else {
    const e = 1 + balParams.wastePct / 100, a = t.count * balParams.sectionCount, i = a * t.h / 1e3;
    o.innerHTML = `<table><thead><tr><th>Material / Part</th><th>Specification</th><th>Qty (+${balParams.wastePct}% Waste)</th></tr></thead><tbody><tr><td><strong>Main Section Balusters (${balParams.sectionCount} sec)</strong></td><td class="mono">${fmtLen(t.w, !0)} W × ${fmtLen(t.h, !0)} H · ${t.count}/sec</td><td class="mono" style="color:var(--orange);font-weight:800">${Math.ceil(a * e)} pcs (${(i * e).toFixed(1)} m)</td></tr><tr><td><strong>Top &amp; Bottom Guard Rails</strong></td><td class="mono">Length ${fmtLen(t.length, !0)} · ${t.ang > .05 ? `Miter ${t.ang.toFixed(1)}°` : "Square ends"}</td><td class="mono" style="color:var(--orange);font-weight:800">${2 * balParams.sectionCount} rails</td></tr><tr><td><strong>Multi-Panel Section Balusters</strong></td><td class="mono">Panel ${fmtLen(t.panel.len, !0)} · W ${fmtShort(t.panel.w)} · Gap ${fmtShort(t.panel.gap)} · End ${fmtLen(t.panel.endGap)}</td><td class="mono" style="color:var(--orange);font-weight:800">${Math.ceil(t.panel.count * e)} pcs</td></tr>${t.infill.enabled ? `<tr><td><strong>Angled Infill Fillet Blocks</strong></td><td class="mono">H ${fmtShort(t.infill.infH)} · Groove ${fmtLen(t.infill.railGap)} · Tip ${fmtLen(t.infill.tipLen)} @ ${t.infill.ang.toFixed(1)}°</td><td class="mono" style="color:var(--orange);font-weight:800">${Math.ceil(2 * t.gaps * balParams.sectionCount * e)} blocks</td></tr>` : ""}</tbody></table>`;
  }
}

function slideBal(t, e) {
  balParams[t] = e, [ "lengthMm", "balusterWidthMm", "angleDeg" ].includes(t) && (balParams.manualBalusterCount = null), 
  updateBalusterOutputsOnly();
}

function slideBalLimit(t) {
  "max-gaps" === balParams.spacingMode ? balParams.maxGapMm = t : balParams.maxCentresMm = t, 
  balParams.manualBalusterCount = null, updateBalusterOutputsOnly();
}

function setBalParam(t, e, a) {
  balParams[t] = e, a ? renderFull() : updateBalusterOutputsOnly();
}

function setBalEnd(t) {
  balParams.endBalusters = t, balParams.manualBalusterCount = null, renderFull();
}

function setBalMode(t) {
  balParams.spacingMode = t, balParams.manualBalusterCount = null, renderFull();
}

function stepBalCount(t) {
  const e = calcBalusterSpacing(balParams);
  balParams.manualBalusterCount = clamp(e.count + t, 1, 120), updateBalusterOutputsOnly();
}

function applyPanelEqGap(t) {
  balParams.panelTargetGapMm = t;
  const e = document.getElementById("brg-panelGap");
  e && (e.value = t), updateBalusterOutputsOnly();
}

function resetBalDefaults() {
  balParams = {
    ...BALUSTER_DEFAULTS
  }, renderFull();
}

function setBalViewTab(t) {
  balusterViewTab = t, magPinned = !1, magHovering = !1, renderFull();
}

function setBalResTab(t) {
  balusterResultTab = t, renderFull();
}

const _prevExportBeforeBal = exportCompletePdf;

exportCompletePdf = async function() {
  if ("baluster-spacing-calculator" !== activeTool) return _prevExportBeforeBal();
  const t = document.getElementById("btn-download-pdf"), e = t ? t.textContent : "";
  t && (t.textContent = "⏳ Generating Baluster PDF...", t.disabled = !0);
  try {
    const a = calcBalusterSpacing(balParams), i = 1240, s = 1754, n = 50, o = i - 2 * n, l = (new Date).toISOString().slice(0, 10), r = "metric" === unitSystem ? "METRIC (mm)" : 'IMPERIAL (1/16")', d = balParams.diagramLabel.trim() || "Baluster Spacing & Running Layout Blueprint", c = t => {
      const e = document.createElement("canvas");
      e.width = i, e.height = s;
      const c = e.getContext("2d");
      c.fillStyle = "#fff", c.fillRect(0, 0, i, s), c.fillStyle = "#0F4C81", c.fillRect(n, 36, o, 90), 
      c.fillStyle = "#fff", c.font = "800 24px Inter, system-ui, sans-serif", c.fillText(d.slice(0, 50), n + 20, 74), 
      c.fillStyle = "#DBEAFE", c.font = "600 14.5px ui-monospace, Menlo, monospace", c.fillText(`${a.count} Balusters @ ${fmtLen(a.centresH)} Centres · ${a.gaps} Gaps @ ${fmtLen(a.clearGapH)} · Len ${fmtLen(a.length, !0)}`, n + 20, 105), 
      c.textAlign = "right", c.fillStyle = "#fff", c.font = "700 15px ui-monospace, Menlo, monospace", 
      c.fillText(`${r} · ${l}`, i - n - 20, 72);
      const p = a.codeSummary.slice(0, 42);
      c.font = "800 13px Inter, system-ui, sans-serif";
      const m = Math.min(370, Math.max(240, c.measureText(p).width + 30));
      return c.fillStyle = "pass" === a.codeLevel ? "#16A34A" : "warn" === a.codeLevel ? "#D97706" : "#DC2626", 
      c.fillRect(i - n - m - 18, 86, m, 28), c.fillStyle = "#fff", c.textAlign = "center", 
      c.fillText(p, i - n - m / 2 - 18, 105), c.textAlign = "left", c.strokeStyle = "#E2E8F0", 
      c.lineWidth = 1.5, c.beginPath(), c.moveTo(n, s - 50), c.lineTo(i - n, s - 50), 
      c.stroke(), c.fillStyle = "#64748B", c.font = "500 14px Inter, system-ui, sans-serif", 
      c.fillText('TrueScale CAD Baluster Spacing Blueprint · Verify 4" sphere compliance with local building codes.', n, s - 24), 
      c.textAlign = "right", c.fillText(`Page ${t} of 2`, i - n, s - 24), c.textAlign = "left", 
      {
        c: e,
        ctx: c
      };
    }, p = (t, e, a, i, s, n, o) => {
      if (t.fillStyle = "#F8FAFC", t.strokeStyle = "#CBD5E1", t.lineWidth = 1.5, t.fillRect(a, i, s, n), 
      t.strokeRect(a, i, s, n), t.fillStyle = "#0F4C81", t.font = "800 14.5px Inter, system-ui, sans-serif", 
      t.fillText(o, a + 12, i + 23), !e) return;
      const l = Math.min((s - 16) / e.width, (n - 38) / e.height);
      t.drawImage(e, a + (s - e.width * l) / 2, i + 30 + (n - 38 - e.height * l) / 2, e.width * l, e.height * l);
    }, m = renderBalMainSvg(a), h = renderBalPanelSvg(a), u = renderBalStairSvg(a), [g, f, x] = await Promise.all([ svgMarkupToImage(m.innerSvg, m.vbW, m.vbH), svgMarkupToImage(h.innerSvg, h.vbW, h.vbH), svgMarkupToImage(u.innerSvg, u.vbW, u.vbH) ]), b = c(1);
    p(b.ctx, g, n, 144, o, 465, "1. MAIN BALUSTER SPACING ELEVATION (QUANTITY, CENTRES & RUNNING MARKS)"), 
    p(b.ctx, f, n, 625, o, 470, "2. MULTI-PANEL EQUAL-GAP LAYOUT (ADJUSTED SYMMETRIC END GAPS)"), 
    p(b.ctx, x, n, 1111, o, 572, "3. BALUSTER SPACING FOR STAIRS — POSITION ON TREADS & LENGTH INCREMENT");
    const v = c(2), $ = (o - 18) / 2;
    let y = 160;
    v.ctx.fillStyle = "#0F4C81", v.ctx.font = "800 17px Inter, system-ui, sans-serif", 
    v.ctx.fillText("4. COMPLETE BALUSTER SPECIFICATIONS & CODE COMPLIANCE", n, y), y += 16;
    const M = [ [ "Main Length / Angle", `${fmtLen(a.length, !0)} @ ${a.ang.toFixed(1)}° (H ${fmtLen(a.horizSpan, !0)})` ], [ "Baluster Width / Height", `${fmtLen(a.w, !0)} × ${fmtLen(a.h, !0)}` ], [ "Main Count & Centres", `${a.count} Balusters @ ${fmtLen(a.centresH)}` ], [ "Main Gaps & End Mode", `${a.gaps} Gaps @ ${fmtLen(a.clearGapH)} (${a.endMode})` ], [ "Multi-Panel Span / W", `${fmtLen(a.panel.len, !0)} / W ${fmtShort(a.panel.w)}` ], [ "Multi-Panel Count / End", `${a.panel.count} pcs · Gap ${fmtShort(a.panel.gap)} · End ${fmtLen(a.panel.endGap)}` ], [ "Stairs Run × Rise", `${fmtShort(a.stair.run)} × ${fmtShort(a.stair.rise)} (${a.stair.ang.toFixed(2)}°)` ], [ "Stairs Nosing / Depth", `Nosing ${fmtShort(a.stair.nos)} · Tread ${fmtShort(a.stair.depth)}` ], [ "Stair Balusters & Gap", `${a.stair.perT}/T · W ${fmtShort(a.stair.bw)} · Centres ${fmtShort(a.stair.centres)} · Gap ${fmtShort(a.stair.gap)}` ], [ "Length Inc. / Riser Marks", `+${fmtShort(a.stair.inc)}/bal · ${a.stair.posFromUpperRiser.map((t => Number(t.toFixed(1)))).join(", ")} mm` ], [ "Angled Infill Block", a.infill.enabled ? `H ${fmtShort(a.infill.infH)} · Groove ${fmtLen(a.infill.railGap)} · Tip ${fmtLen(a.infill.tipLen)}` : "Level Rail (0°)" ], [ "Sections & Waste", `${balParams.sectionCount} Section(s) · +${balParams.wastePct}% Waste` ] ];
    for (let t = 0; t < M.length; t += 2) {
      for (let e = 0; e < 2; e++) {
        const a = M[t + e];
        if (!a) continue;
        const i = n + e * ($ + 18);
        v.ctx.fillStyle = t / 2 % 2 == 0 ? "#F8FAFC" : "#fff", v.ctx.strokeStyle = "#E2E8F0", 
        v.ctx.fillRect(i, y, $, 32), v.ctx.strokeRect(i, y, $, 32), v.ctx.fillStyle = "#475569", 
        v.ctx.font = "600 12.5px Inter, system-ui, sans-serif", v.ctx.fillText(a[0], i + 10, y + 21), 
        v.ctx.fillStyle = "#0F172A", v.ctx.font = "800 12.5px ui-monospace, Menlo, monospace", 
        v.ctx.textAlign = "right", v.ctx.fillText(a[1], i + $ - 10, y + 21), v.ctx.textAlign = "left";
      }
      y += 33;
    }
    y += 16;
    for (const t of a.checks) v.ctx.fillStyle = "fail" === t.st ? "#FEF2F2" : "warning" === t.st ? "#FFFBEB" : "#fff", 
    v.ctx.strokeStyle = "#E2E8F0", v.ctx.fillRect(n, y, o, 31), v.ctx.strokeRect(n, y, o, 31), 
    v.ctx.fillStyle = "#0F172A", v.ctx.font = "700 13px Inter, system-ui, sans-serif", 
    v.ctx.fillText(t.lbl, n + 12, y + 20), v.ctx.fillStyle = "fail" === t.st ? "#DC2626" : "warning" === t.st ? "#D97706" : "#059669", 
    v.ctx.font = "800 12.5px ui-monospace, Menlo, monospace", v.ctx.fillText(t.st.toUpperCase(), n + 250, y + 20), 
    v.ctx.fillStyle = "#0F172A", v.ctx.fillText(t.act, n + 350, y + 20), v.ctx.fillStyle = "#475569", 
    v.ctx.fillText(t.req, n + 580, y + 20), v.ctx.fillStyle = "#0F4C81", v.ctx.fillText(`← ${t.src}`, n + 820, y + 20), 
    y += 32;
    y += 22;
    const w = (t, e, a, i, s, n) => {
      const o = e.split(" ");
      let l = "", r = i;
      for (const e of o) {
        const i = l ? l + " " + e : e;
        t.measureText(i).width > s && l ? (t.fillText(l, a, r), l = e, r += n) : l = i;
      }
      return l && (t.fillText(l, a, r), r += n), r;
    };
    v.ctx.fillStyle = "#F8FAFC", v.ctx.strokeStyle = "#CBD5E1", v.ctx.fillRect(n, y, o, 210), 
    v.ctx.strokeRect(n, y, o, 210), v.ctx.fillStyle = "#0F4C81", v.ctx.font = "800 15.5px Inter, system-ui, sans-serif", 
    v.ctx.fillText(`5. RUNNING TAPE MARKS — MAIN (${balParams.runningMarkSide.toUpperCase()} SIDE) & MULTI-PANEL (${balParams.panelRunningMarkSide.toUpperCase()} SIDE)`, n + 14, y + 28), 
    v.ctx.fillStyle = "#047857", v.ctx.font = "700 13px ui-monospace, Menlo, monospace";
    let S = w(v.ctx, `Main (${a.count} pcs): ${a.stations.map((t => fmtShort(balPickMark(t, balParams.runningMarkSide)))).join(", ")}`, n + 14, y + 56, o - 28, 22);
    v.ctx.fillStyle = "#0F4C81", w(v.ctx, `Multi-Panel (${a.panel.count} pcs): ${a.panel.stations.map((t => fmtShort(balPickMark(t, balParams.panelRunningMarkSide)))).join(", ")}`, n + 14, S + 14, o - 28, 22);
    const F = [ b.c, v.c ].map((t => ({
      w: t.width,
      h: t.height,
      bytes: dataUrlToUint8Array(t.toDataURL("image/jpeg", .92))
    }))), k = new Blob([ buildPdfFromJpegPages(F) ], {
      type: "application/pdf"
    }), T = URL.createObjectURL(k), P = document.createElement("a");
    P.href = T, P.download = `TrueScale-Baluster-Spacing-${a.count}pcs-${Math.round(a.length)}mm-${unitSystem}.pdf`, 
    document.body.appendChild(P), P.click(), P.remove(), setTimeout((() => URL.revokeObjectURL(T)), 4e3), 
    t && (t.textContent = "✓ PDF Downloaded!", setTimeout((() => {
      t.textContent = e, t.disabled = !1;
    }), 2200));
  } catch (a) {
    console.error("Baluster PDF export failed:", a), t && (t.textContent = e, t.disabled = !1);
  }
};
