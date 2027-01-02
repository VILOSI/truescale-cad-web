/* TrueScale Industrial — Scheme 3 Visual CAD Parts Catalog Shell (McMaster-Carr × Blocklayer)
 * - Dark industrial header (#1E293B) with centered ⌘K visual search & vertical icon-over-label utilities
 * - Full-width horizontal Industry Channel Tabs bar (#F1F5F9) — zero left sidebar obstruction
 * - Dense 5-column / 4-column Visual CAD Parts Wall with 9 live generators + 13 expansion slots
 * - 22 monochrome steel-slate (#334155) + soft ice-blue (#DCE8F5) isometric/orthographic SVG schematics
 */
(function () {
  const BP_CATEGORIES = [
    {
      id: 'carpentry',
      name: 'Stairs & Railings',
      shortName: 'Stairs & Railings',
      description: 'Straight-run timber stringers, spiral staircases, baluster spacing, and acoustic wall paneling with US IRC R311 & R312 live code verification.',
      accentLabel: 'IRC R311 / R312 Stairs',
      icon: 'stairs',
      codePrefix: 'S',
      subGroups: [
        { id: 'straight-stairs', name: 'Straight & Spine Stairs' },
        { id: 'spiral-stairs', name: 'Spiral & Curved Stairs' },
        { id: 'railings-panels', name: 'Railings & Wall Panels' },
      ],
    },
    {
      id: 'metalworking',
      name: 'Metal & Tubing',
      shortName: 'Metal & Tubing',
      description: '1:1 printable pipe notching fishmouth templates, steel spine staircases, tube miters, and sheet-metal weld fabrication layouts.',
      accentLabel: '1:1 Steel & Weld Templates',
      icon: 'cylinder',
      codePrefix: 'M',
      subGroups: [
        { id: 'tube-notching', name: 'Round Tube Notching' },
        { id: 'steel-fabrication', name: 'Steel Stairs & Framing' },
        { id: 'transitions-cones', name: 'Transitions & Cones' },
      ],
    },
    {
      id: 'roofing',
      name: 'Roof Framing',
      shortName: 'Roof Framing',
      description: 'Common rafters, 1:1 birdsmouth cut templates, 3D hip roof framing plans, backing bevels, and progressive jack rafter schedules.',
      accentLabel: 'IRC R802 Roof Framing',
      icon: 'home',
      codePrefix: 'R',
      subGroups: [
        { id: 'hip-gable-roofs', name: 'Hip & Gable Roofs' },
        { id: 'rafter-cuts', name: 'Rafters & Birdsmouth' },
      ],
    },
    {
      id: 'framing',
      name: 'Decks & Framing',
      shortName: 'Decks & Framing',
      description: 'Residential deck framing plans, IRC R507 joist spans, concrete footing grids, and live lumber & decking cost BOM estimators.',
      accentLabel: 'IRC R507 Deck & Framing',
      icon: 'grid',
      codePrefix: 'F',
      subGroups: [
        { id: 'decks-patios', name: 'Deck Plans & Joists' },
        { id: 'wall-framing', name: 'Wall & Timber Framing' },
      ],
    },
    {
      id: 'templates',
      name: 'Printable 1:1 Templates',
      shortName: '1:1 Templates',
      description: 'True physical 1:1 multi-page tiled PDF templates with corner alignment crosshairs, 10 mm glue laps, and dual 100 mm / 4" verification rulers.',
      accentLabel: 'True 1:1 Multi-Page PDF',
      icon: 'printer',
      codePrefix: 'T',
      includeFullScaleTemplates: true,
      subGroups: [
        { id: 'wrap-templates', name: 'Pipe & Wrap Templates' },
        { id: 'cut-templates', name: 'Rafter & Tread Jigs' },
      ],
    },
    {
      id: 'concrete',
      name: 'Concrete & Masonry',
      shortName: 'Concrete',
      description: 'Slab volumes, footing rebar spacing grids, CMU block course layouts, and ready-mix bag yield estimators.',
      accentLabel: 'ACI / Masonry Ready',
      icon: 'layers',
      codePrefix: 'C',
      subGroups: [
        { id: 'slabs-footings', name: 'Slabs & Footings' },
        { id: 'blocks-rebar', name: 'Blocks & Rebar Grid' },
      ],
    },
    {
      id: 'mechanical',
      name: 'Mechanical & Drives',
      shortName: 'Mechanical',
      description: 'Pulley & belt RPM calculators, chain sprocket geometry, bolt circle flange templates, and machining surface speed tools.',
      accentLabel: 'ANSI / AGMA Ready',
      icon: 'cog',
      codePrefix: 'K',
      subGroups: [
        { id: 'pulleys-gears', name: 'Pulleys, Belts & Gears' },
        { id: 'flanges-plates', name: 'Flanges & Bolt Circles' },
      ],
    },
    {
      id: 'electrical',
      name: 'Electrical & Solar',
      shortName: 'Electrical',
      description: 'Conductor voltage drop, NEC wire sizing, conduit fill compliance, and solar PV array tilt & row spacing calculators.',
      accentLabel: 'NEC / IEC Ready',
      icon: 'zap',
      codePrefix: 'E',
      subGroups: [
        { id: 'cables-conduit', name: 'Cables & Conduit Fill' },
        { id: 'solar-loads', name: 'Solar PV & Load Calc' },
      ],
    },
    {
      id: 'hvac',
      name: 'HVAC & Ductwork',
      shortName: 'HVAC',
      description: 'Rectangular-to-round duct transitions, friction loss airflow sizing, cylindrical tank dip charts, and pipe head loss.',
      accentLabel: 'ASHRAE / SMACNA Ready',
      icon: 'wind',
      codePrefix: 'H',
      subGroups: [
        { id: 'ducts-airflow', name: 'Duct Sizing & Transitions' },
        { id: 'tanks-plumbing', name: 'Tanks & Piping' },
      ],
    },
    {
      id: 'geometry',
      name: 'Geometry & Convert',
      shortName: 'Geometry',
      description: 'Large-radius arc layout, kerf bending spacing, compound miter bevels, triangle solvers, and fractional inch converters.',
      accentLabel: 'Layout & Trig Ready',
      icon: 'compass',
      codePrefix: 'G',
      subGroups: [
        { id: 'arcs-angles', name: 'Arcs, Chords & Angles' },
        { id: 'unit-converters', name: 'Trade Unit Converters' },
      ],
    },
  ];

  const BP_CAT_MAP = Object.fromEntries(BP_CATEGORIES.map((c) => [c.id, c]));

  const BP_TOOLS = [
    {
      id: 'stair-stringer-irc',
      code: 'S-01',
      category: 'carpentry',
      subGroup: 'straight-stairs',
      schematicId: 'stair-stringer',
      shortTitle: 'Straight Stair Stringer',
      title: 'Straight Stair Stringer & IRC R311.7 Calculator',
      description: 'Full Blocklayer straight stair geometry, floor opening & headroom, stringer throat, running tape marks, 1:1 jig & US IRC / IBC / UK Part K verification.',
      paramSummary: 'Rise H, Run G, Pitch θ',
      codeStandard: 'IRC R311.7',
      hasFullScaleTemplate: true,
      tags: ['stairs', 'stringer', 'irc', 'riser', 'tread', 'headroom', 'timber', 'concrete'],
    },
    {
      id: 'spiral-stairs-calculator',
      code: 'S-02',
      category: 'carpentry',
      subGroup: 'spiral-stairs',
      schematicId: 'spiral-stair',
      shortTitle: 'Spiral Stair Layout',
      title: 'Spiral Staircase & 1:1 Wedge Tread Calculator',
      description: 'Complete Blocklayer spiral stair layout with walkline width, 1:1 wedge tread jig, 4-column running measurements, handrail rolling radius & IRC R311.7.10.1 checks.',
      paramSummary: 'Dia D, Rise H, Angle θ',
      codeStandard: 'IRC R311.7.10',
      hasFullScaleTemplate: true,
      tags: ['spiral', 'stairs', 'wedge', 'tread', 'handrail', 'walkline', 'irc'],
    },
    {
      id: 'baluster-spacing-calculator',
      code: 'S-03',
      category: 'carpentry',
      subGroup: 'railings-panels',
      schematicId: 'baluster-spacing',
      shortTitle: 'Baluster Spacing',
      title: 'Baluster & Spindle Spacing Calculator (IRC 4" Rule)',
      description: 'Level & angled baluster spacing, infill blocks, multi-panel equal-gap end adjustment, balusters on stair treads & IRC R312.1.3 4" sphere compliance.',
      paramSummary: 'Span L, OC, <4" Sphere',
      codeStandard: 'IRC R312.4',
      hasFullScaleTemplate: false,
      tags: ['baluster', 'spindle', 'railing', 'deck', 'guardrail', 'irc', '4 inch sphere'],
    },
    {
      id: 'wall-panel-planner',
      code: 'S-04',
      category: 'carpentry',
      subGroup: 'railings-panels',
      schematicId: 'wall-panel',
      shortTitle: 'Wall Panel Planner',
      title: 'Wall Panel & Staircase Moulding Studio v3.3',
      description: 'Interactive 2D/3D WebGL wainscoting, Board & Batten, and Staircase Sloped Wall Moulding CAD with 4-wall room minimap, FFD stock nesting & 2-page PDF Build Pack.',
      paramSummary: 'Wall W×H, Stiles, FFD',
      codeStandard: '2D CAD Layout',
      hasFullScaleTemplate: false,
      tags: ['wall panel', 'wainscoting', 'moulding', 'board and batten', 'staircase wall', '3d', 'ffd'],
    },
    {
      id: 'pipe-notching-fishmouth',
      code: 'M-01',
      category: 'metalworking',
      subGroup: 'tube-notching',
      schematicId: 'pipe-notching',
      shortTitle: 'Round Pipe Notch (Fishmouth)',
      title: 'Pipe Notching & Fishmouth 1:1 Wrap Calculator',
      description: '360° cylindrical saddle intersection curve for TIG/MIG coping with branch/header OD, wall thickness, eccentric offset, weld gap & printable 1:1 wrap template.',
      paramSummary: 'OD, Branch, Angle θ',
      codeStandard: 'ISO 9692 · 1:1',
      hasFullScaleTemplate: true,
      tags: ['pipe', 'notching', 'fishmouth', 'coping', 'tube', 'weld', 'saddle', 'wrap'],
    },
    {
      id: 'steel-spine-stairs',
      code: 'M-02',
      category: 'metalworking',
      secondaryCategories: ['carpentry'],
      subGroup: 'steel-fabrication',
      schematicId: 'steel-spine-stair',
      shortTitle: 'Steel Spine Stairs',
      title: 'Central Steel Spine Mono-Stringer Calculator',
      description: 'HSS structural steel central spine miter cuts, cantilevered tread bracket plates, weld angles, estimated steel weight & IRC R311.7 verification.',
      paramSummary: 'Rise H, HSS, Angle θ',
      codeStandard: 'IRC R311.7 · Steel',
      hasFullScaleTemplate: true,
      tags: ['steel', 'spine', 'mono-stringer', 'hss', 'weld', 'bracket', 'stairs', 'irc'],
    },
    {
      id: 'hip-roof-framing-calculator',
      code: 'R-01',
      category: 'roofing',
      subGroup: 'hip-gable-roofs',
      schematicId: 'hip-roof',
      shortTitle: 'Hip Roof Framing',
      title: 'Hip Roof & Progressive Jack Rafter Calculator',
      description: 'Diagonal hip rafter lengths, cheek bevels, backing bevels, ridge board length & progressive jack rafter cut schedule.',
      paramSummary: 'Span L, Pitch θ, Hip/Jack',
      codeStandard: 'IRC R802',
      hasFullScaleTemplate: false,
      tags: ['hip roof', 'jack rafter', 'ridge', 'bevel', 'roofing', 'framing', 'irc'],
    },
    {
      id: 'rafter-birdsmouth-calculator',
      code: 'R-02',
      category: 'roofing',
      subGroup: 'rafter-cuts',
      schematicId: 'rafter-birdsmouth',
      shortTitle: 'Rafter & Birdsmouth',
      title: 'Common Rafter & Birdsmouth Cut Calculator',
      description: 'Pitch/angle dual input, ridge board deduction, 2x6–2x12 lumber sizing, HAP & seat cut with IRC R802.7 1/3 depth warning and 1:1 birdsmouth template.',
      paramSummary: 'Run, Pitch θ, Seat, HAP',
      codeStandard: 'IRC R802.7',
      hasFullScaleTemplate: true,
      tags: ['rafter', 'birdsmouth', 'seat cut', 'hap', 'plumb cut', 'roof', 'pitch', 'irc'],
    },
    {
      id: 'deck-plans-cost-calculator',
      code: 'F-01',
      category: 'framing',
      subGroup: 'decks-patios',
      schematicId: 'deck-plans',
      shortTitle: 'Deck Plans & Cost',
      title: 'Deck Framing Plans & Cost Estimator',
      description: 'Residential deck structural framing blueprint with IRC R507 joist spacing, beam & cantilever sizing, concrete footing grid & editable BOM cost estimator.',
      paramSummary: 'L×W, Joist OC, Cost BOM',
      codeStandard: 'IRC R507',
      hasFullScaleTemplate: false,
      tags: ['deck', 'joist', 'beam', 'footing', 'lumber', 'cost', 'bom', 'irc'],
    },
  ];

  const PLANNED_SLOTS = [
    { id: 'slot-square-tube-bend', code: 'M-03', title: 'Square Tube 90° Bend', category: 'metalworking', subGroup: 'tube-notching', schematicId: 'square-tube-bend', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Width W, Radius R, Wall t', badgeText: '1:1 SCALE' },
    { id: 'slot-square-to-round', code: 'M-04', title: 'Square-to-Round Transition', category: 'metalworking', subGroup: 'transitions-cones', schematicId: 'square-to-round', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Base W1×W2, Top OD, H', badgeText: '1:1 SCALE' },
    { id: 'slot-eccentric-cone', code: 'M-05', title: 'Eccentric Cone / Hopper', category: 'metalworking', subGroup: 'transitions-cones', schematicId: 'cone-transition', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Top OD, Base OD, Offset', badgeText: '1:1 SCALE' },
    { id: 'slot-segmented-elbow', code: 'M-06', title: 'Segmented Elbow Bend', category: 'metalworking', subGroup: 'tube-notching', schematicId: 'segmented-elbow', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Radius R, OD, Segments N', badgeText: '1:1 SCALE' },
    { id: 'slot-structural-base-plate', code: 'M-07', title: 'Structural Base Plate', category: 'metalworking', subGroup: 'steel-fabrication', schematicId: 'structural-base-plate', formatLabel: 'Blueprint: PDF · Cut List', paramSummary: 'Plate W×L, Gusset H, t', badgeText: '1:1 SCALE' },
    { id: 'slot-sheet-metal-box', code: 'M-08', title: 'Sheet Metal Box / Tray', category: 'metalworking', subGroup: 'transitions-cones', schematicId: 'sheet-metal-box', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Length L, Width W, Depth D', badgeText: '1:1 SCALE' },
    { id: 'slot-dovetail-joint', code: 'F-02', title: 'Dovetail Joint Template', category: 'framing', subGroup: 'wall-framing', schematicId: 'dovetail-joint', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Width W, Pitch P, Pin Angle', badgeText: '1:1 SCALE' },
    { id: 'slot-bolt-circle-flange', code: 'K-01', title: 'Bolt Circle Plate (Flange)', category: 'mechanical', subGroup: 'flanges-plates', schematicId: 'bolt-circle-flange', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'OD, PCD, Hole d, Count n', badgeText: '1:1 SCALE' },
    { id: 'slot-pulley-belt-drive', code: 'K-02', title: 'Pulley & Belt Drive', category: 'mechanical', subGroup: 'pulleys-gears', schematicId: 'pulley-drive', formatLabel: 'Blueprint: PDF · Formula', paramSummary: 'Center C, D1 & D2, Belt L', badgeText: '1:1 SCALE' },
    { id: 'slot-concrete-slab-rebar', code: 'C-01', title: 'Concrete Slab & Rebar Grid', category: 'concrete', subGroup: 'slabs-footings', schematicId: 'concrete-slab', formatLabel: 'Blueprint: PDF · BOM', paramSummary: 'L×W×Depth, Rebar OC', badgeText: 'CAD PLAN' },
    { id: 'slot-cable-voltage-drop', code: 'E-01', title: 'Cable Sizing & Voltage Drop', category: 'electrical', subGroup: 'cables-conduit', schematicId: 'cable-sizing', formatLabel: 'Spec Sheet: NEC · PDF', paramSummary: 'Amps, Length, AWG, ΔV%', badgeText: 'NEC SPEC' },
    { id: 'slot-flanged-t-pipe', code: 'H-01', title: 'Flanged T-Pipe Joint', category: 'hvac', subGroup: 'ducts-airflow', schematicId: 'flanged-t-pipe', formatLabel: 'Template: 1:1 PDF · Flow', paramSummary: 'Flange OD, Run L, Branch H', badgeText: '1:1 SCALE' },
    { id: 'slot-arc-layout', code: 'G-01', title: 'Large-Radius Arc & Chord', category: 'geometry', subGroup: 'arcs-angles', schematicId: 'hvac-duct', formatLabel: 'Template: 1:1 PDF · Offsets', paramSummary: 'Chord C, Sagitta H, Radius', badgeText: '1:1 SCALE' },
  ];

  const BP_TOOL_MAP = Object.fromEntries(BP_TOOLS.map((t) => [t.id, t]));

  const state = {
    view: 'home', // 'home' | 'category' | 'tool'
    category: null,
    subGroup: '',
    featureFilter: 'all', // 'all' | 'pdf-1-1' | 'code-checked'
    denseCols: 5, // 5 | 4
    showSlots: true,
    searchOpen: false,
    searchQuery: '',
  };

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getToolsByCategory(catId) {
    const cat = BP_CAT_MAP[catId];
    if (!cat) return [];
    if (cat.includeFullScaleTemplates) {
      return BP_TOOLS.filter((m) => m.category === catId || m.hasFullScaleTemplate || (m.secondaryCategories || []).includes(catId));
    }
    return BP_TOOLS.filter((m) => m.category === catId || (m.secondaryCategories || []).includes(catId));
  }

  function getSlotsByCategory(catId) {
    if (catId === 'templates') return PLANNED_SLOTS.filter((s) => s.badgeText.includes('1:1'));
    return PLANNED_SLOTS.filter((s) => s.category === catId);
  }

  function getSiblingTools(meta) {
    if (!meta) return [];
    const sameCat = getToolsByCategory(meta.category);
    if (sameCat.length >= 2) return sameCat;
    return sameCat.concat(BP_TOOLS.filter((m) => m.id !== meta.id).slice(0, 4));
  }

  function searchTools(q) {
    const cleaned = (q || '').trim().toLowerCase();
    if (!cleaned) return BP_TOOLS;
    const tokens = cleaned.split(/\s+/).filter(Boolean);
    return BP_TOOLS.map((meta) => {
      const cat = BP_CAT_MAP[meta.category];
      const hay = [
        meta.code, meta.title, meta.shortTitle, meta.description,
        meta.paramSummary, meta.codeStandard, cat ? cat.name : '', cat ? cat.shortName : '',
        ...(meta.tags || []),
      ].join(' ').toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if ((meta.code || '').toLowerCase() === tok) score += 15;
        else if (meta.title.toLowerCase().includes(tok)) score += 10;
        else if ((meta.tags || []).some((t) => t.toLowerCase().includes(tok))) score += 6;
        else if (cat && cat.name.toLowerCase().includes(tok)) score += 5;
        else if (hay.includes(tok)) score += 2;
        else return { meta, score: -1 };
      }
      return { meta, score };
    }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).map((x) => x.meta);
  }

  function iconSvg(name, cls) {
    const c = cls || 's3-ico';
    const base = `class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    switch (name) {
      case 'cog': return `<svg ${base}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`;
      case 'ruler': return `<svg ${base}><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`;
      case 'fileDown': return `<svg ${base}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>`;
      case 'printer': return `<svg ${base}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`;
      case 'grid': return `<svg ${base}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`;
      case 'layers': return `<svg ${base}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
      case 'shield': return `<svg ${base}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`;
      case 'search': return `<svg ${base}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
      case 'arrowRight': return `<svg ${base}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
      case 'x': return `<svg ${base}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      case 'checkCircle': return `<svg ${base}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
      case 'contrast': return `<svg ${base}><circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/></svg>`;
      case 'sun': return `<svg ${base}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
      case 'download': return `<svg ${base}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`;
      default: return `<svg ${base}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
    }
  }

  let _svgSeq = 0;

  function svgArrowHead(fx, fy, tx, ty, color, size) {
    const col = color || '#475569';
    const sz = size || 4.2;
    const dx = tx - fx, dy = ty - fy;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const px = -uy, py = ux;
    const bx = tx - ux * sz, by = ty - uy * sz;
    const w = sz * 0.46;
    return `<polygon points="${tx.toFixed(1)},${ty.toFixed(1)} ${(bx + px * w).toFixed(1)},${(by + py * w).toFixed(1)} ${(bx - px * w).toFixed(1)},${(by - py * w).toFixed(1)}" fill="${col}"/>`;
  }

  function svgDimArrow(x1, y1, x2, y2, color, sw) {
    const col = color || '#475569';
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw || 0.85}"/>`
      + svgArrowHead(x2, y2, x1, y1, col, 4)
      + svgArrowHead(x1, y1, x2, y2, col, 4);
  }

  function svgLeader(fx, fy, tx, ty, color) {
    const col = color || '#475569';
    return `<line x1="${fx}" y1="${fy}" x2="${tx}" y2="${ty}" stroke="${col}" stroke-width="0.85"/>`
      + svgArrowHead(fx, fy, tx, ty, col, 4);
  }

  function svgDefs(p) {
    return `<defs>
      <linearGradient id="${p}-cyl" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#AFC4DA"/><stop offset="28%" stop-color="#F2F7FC"/><stop offset="62%" stop-color="#CFDFEE"/><stop offset="100%" stop-color="#94AEC9"/>
      </linearGradient>
      <linearGradient id="${p}-cyl-diag" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stop-color="#B3C7DC"/><stop offset="32%" stop-color="#F4F8FC"/><stop offset="68%" stop-color="#CBDCEB"/><stop offset="100%" stop-color="#92ACC7"/>
      </linearGradient>
      <linearGradient id="${p}-bore" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#64748B"/><stop offset="55%" stop-color="#94A3B8"/><stop offset="100%" stop-color="#CBD5E1"/>
      </linearGradient>
      <linearGradient id="${p}-top" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F5F9FD"/><stop offset="100%" stop-color="#DCE8F5"/>
      </linearGradient>
      <linearGradient id="${p}-left" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#DCE8F5"/><stop offset="100%" stop-color="#B9CEE4"/>
      </linearGradient>
      <linearGradient id="${p}-right" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#C2D5E9"/><stop offset="100%" stop-color="#9AB4CF"/>
      </linearGradient>
      <linearGradient id="${p}-amber" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FEF3C7"/><stop offset="100%" stop-color="#FDE68A"/>
      </linearGradient>
    </defs>`;
  }

  function renderMiniSchematic(id) {
    const ink = '#1E293B', fill = '#DCE8F5', accent = '#0284C7';
    let body = '';
    if (id === 'stair-stringer') {
      body = `<path d="M5 24 L5 19 L12 19 L12 14 L19 14 L19 9 L26 9 L26 4 L35 4 L35 9 L14 24 Z" fill="${fill}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/><line x1="5" y1="24" x2="26" y2="4" stroke="${accent}" stroke-width="1" stroke-dasharray="2 1.5"/>`;
    } else if (id === 'spiral-stair') {
      const sp = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
        const r = (d * Math.PI) / 180;
        return `<line x1="${(20 + Math.cos(r) * 2.6).toFixed(1)}" y1="${(14 + Math.sin(r) * 2.6).toFixed(1)}" x2="${(20 + Math.cos(r) * 10.5).toFixed(1)}" y2="${(14 + Math.sin(r) * 10.5).toFixed(1)}" stroke="${ink}" stroke-width="0.95"/>`;
      }).join('');
      body = `<circle cx="20" cy="14" r="10.5" fill="${fill}" stroke="${ink}" stroke-width="1.4"/><circle cx="20" cy="14" r="2.6" fill="#FFF" stroke="${ink}" stroke-width="1.3"/>${sp}<path d="M27 6 A10 10 0 0 1 30 14" fill="none" stroke="${accent}" stroke-width="1.4"/>`;
    } else if (id === 'steel-spine-stair') {
      const tr = [0, 1, 2, 3].map((i) => `<rect x="${6 + i * 6.5}" y="${18.5 - i * 4.3}" width="9" height="2.4" fill="#FFF" stroke="${ink}" stroke-width="1"/>`).join('');
      body = `<polygon points="5,23 31,6 34,9 8,25" fill="#94AEC9" stroke="${ink}" stroke-width="1.2"/>${tr}`;
    } else if (id === 'baluster-spacing') {
      const bs = [12, 17, 22, 27].map((x) => `<line x1="${x}" y1="7" x2="${x}" y2="21" stroke="${ink}" stroke-width="1.2"/>`).join('');
      body = `<rect x="4" y="5" width="3.5" height="19" fill="#B9CEE4" stroke="${ink}" stroke-width="1.2"/><rect x="32.5" y="5" width="3.5" height="19" fill="#B9CEE4" stroke="${ink}" stroke-width="1.2"/><line x1="7.5" y1="7" x2="32.5" y2="7" stroke="${ink}" stroke-width="1.8"/><line x1="7.5" y1="21" x2="32.5" y2="21" stroke="${ink}" stroke-width="1.8"/>${bs}<circle cx="19.5" cy="14" r="2.1" fill="#FEF3C7" stroke="#B45309" stroke-width="1"/>`;
    } else if (id === 'wall-panel') {
      const boxes = [7, 17, 27].map((x) => `<rect x="${x}" y="6.5" width="6" height="5" fill="#FFF" stroke="${ink}" stroke-width="0.9"/><rect x="${x}" y="16" width="6" height="5.5" fill="#FFF" stroke="${ink}" stroke-width="0.9"/>`).join('');
      body = `<rect x="4" y="4" width="32" height="20" fill="${fill}" stroke="${ink}" stroke-width="1.3"/><line x1="4" y1="14" x2="36" y2="14" stroke="${ink}" stroke-width="1.1"/>${boxes}`;
    } else if (id === 'pipe-notching') {
      body = `<path d="M6 19 L30 7 L34 14 L10 26 Z" fill="${fill}" stroke="${ink}" stroke-width="1.3"/><ellipse cx="8" cy="22.5" rx="2.4" ry="4" transform="rotate(-26 8 22.5)" fill="#FFF" stroke="${ink}" stroke-width="1.2"/><path d="M16 14 C19 18, 23 16, 25 9.5 C22 8.5, 18 10.5, 16 14 Z" fill="#94A3B8" stroke="${ink}" stroke-width="1.2"/>`;
    } else if (id === 'hip-roof') {
      body = `<polygon points="4,18 15,9 36,12 25,22" fill="${fill}" stroke="${ink}" stroke-width="1.2"/><polygon points="4,18 17,8 24,8 25,22" fill="#EBF3FA" stroke="${ink}" stroke-width="1.2"/><polygon points="24,8 36,12 25,22" fill="#B9CEE4" stroke="${ink}" stroke-width="1.2"/><line x1="17" y1="8" x2="24" y2="8" stroke="${ink}" stroke-width="1.8"/>`;
    } else if (id === 'rafter-birdsmouth') {
      body = `<rect x="13" y="16" width="7" height="8" fill="#B9CEE4" stroke="${ink}" stroke-width="1.2"/><path d="M4 21 L31 5 L35 9.5 L20 18.5 L20 16 L13 16 L13 19.5 L7 23 Z" fill="${fill}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`;
    } else if (id === 'deck-plans') {
      body = `<polygon points="5,14 20,7 35,14 20,21" fill="${fill}" stroke="${ink}" stroke-width="1.3"/><line x1="10" y1="11.7" x2="25" y2="18.7" stroke="${ink}" stroke-width="0.9"/><line x1="15" y1="9.3" x2="30" y2="16.3" stroke="${ink}" stroke-width="0.9"/><line x1="9" y1="17" x2="9" y2="23" stroke="${ink}" stroke-width="1.6"/><line x1="20" y1="21" x2="20" y2="26" stroke="${ink}" stroke-width="1.6"/><line x1="31" y1="17" x2="31" y2="23" stroke="${ink}" stroke-width="1.6"/>`;
    } else {
      body = `<rect x="6" y="6" width="28" height="16" rx="2" fill="${fill}" stroke="${ink}" stroke-width="1.4"/><line x1="6" y1="22" x2="34" y2="6" stroke="${accent}" stroke-width="1.2" stroke-dasharray="2 1.5"/>`;
    }
    return `<svg viewBox="0 0 40 28" class="s3-mini-svg" aria-hidden="true">${body}</svg>`;
  }

  function renderCardSchematic(id) {
    const p = `s3g-${++_svgSeq}`;
    const dark = '#1E293B', ink = '#334155', dim = '#475569', wit = '#64748B', accent = '#0284C7';
    const font = 'Inter, -apple-system, BlinkMacSystemFont, sans-serif';
    let inner = '';

    if (id === 'pipe-notching') {
      inner = `<g>
        <path d="M51.3 79.1 L167.3 19.1 A10.5 19 -27.35 0 1 184.7 52.9 L68.7 112.9 Z" fill="url(#${p}-cyl-diag)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <line x1="56" y1="84" x2="171" y2="24.5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.65"/>
        <path d="M99 54.4 C109 42.5, 126 34.5, 138 34.3 C127 61.5, 108 71.5, 99 54.4 Z" fill="url(#${p}-bore)" stroke="${dark}" stroke-width="1.35"/>
        <path d="M101.8 55.8 C110.5 45.8, 125 38.6, 135.5 37.8" fill="none" stroke="#E2E8F0" stroke-width="1.1"/>
        <path d="M99 54.4 C108 71.5, 127 61.5, 138 34.3" fill="none" stroke="#F8FAFC" stroke-width="2.2"/>
        <path d="M99 54.4 C108 71.5, 127 61.5, 138 34.3" fill="none" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="60" cy="96" rx="10.5" ry="19" transform="rotate(-27.35 60 96)" fill="#E2EDF8" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="60" cy="96" rx="7.6" ry="14.2" transform="rotate(-27.35 60 96)" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.1"/>
        <line x1="50" y1="79.5" x2="33" y2="88.3" stroke="${wit}" stroke-width="0.75"/>
        <line x1="67.4" y1="113.2" x2="50.4" y2="122" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(36.5, 86.5, 53.9, 120.2, dim)}
        <text x="27" y="109" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">OD</text>
        <line x1="117" y1="49" x2="104" y2="22" stroke="${wit}" stroke-width="0.8" stroke-dasharray="2.5 2"/>
        <line x1="117" y1="49" x2="140" y2="37" stroke="${wit}" stroke-width="0.8" stroke-dasharray="2.5 2"/>
        <path d="M108.5 31 A20 20 0 0 1 131 41.5" fill="none" stroke="${accent}" stroke-width="1.1"/>
        <text x="99" y="19" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Angle θ</text>
        <line x1="138" y1="34.3" x2="158" y2="45" stroke="${wit}" stroke-width="0.75"/>
        <line x1="117" y1="62.5" x2="144" y2="77" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(154, 43, 140, 74.8, dim)}
        <text x="152" y="83" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Depth d</text>
      </g>`;
    } else if (id === 'stair-stringer') {
      const caps = [[60, 98, 25], [83, 80, 25], [106, 62, 25], [129, 44, 25], [152, 26, 25]]
        .map(([tx, ty, tw]) => `<rect x="${tx}" y="${ty - 2.6}" width="${tw}" height="2.6" rx="0.6" fill="#B9CEE4" stroke="${dark}" stroke-width="0.95"/>`).join('');
      inner = `<g>
        <line x1="26" y1="116" x2="206" y2="116" stroke="${wit}" stroke-width="0.9"/>
        <path d="M62 96 L85 96 L85 78 L108 78 L108 60 L131 60 L131 42 L154 42 L154 24 L177 24 L181 21 L181 39 L93 113 L88 116 L62 116 Z" fill="url(#${p}-right)" stroke="${ink}" stroke-width="0.9" stroke-linejoin="round"/>
        <path d="M62 116 L62 98 L85 98 L85 80 L108 80 L108 62 L131 62 L131 44 L154 44 L154 26 L177 26 L177 43 L88 116 Z" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.4" stroke-linejoin="round"/>
        ${caps}
        <line x1="62" y1="98" x2="154" y2="26" stroke="${accent}" stroke-width="1" stroke-dasharray="3.5 2"/>
        <line x1="46" y1="98" x2="60" y2="98" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(50, 98, 50, 116, dim)}
        <text x="44" y="110" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Rise R</text>
        <line x1="85" y1="53" x2="85" y2="77" stroke="${wit}" stroke-width="0.75"/>
        <line x1="108" y1="53" x2="108" y2="60" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(85, 56, 108, 56, dim)}
        <text x="96.5" y="50" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Run G</text>
        <path d="M111 116 A24 24 0 0 0 104 102.5" fill="none" stroke="${accent}" stroke-width="1.15"/>
        <text x="115" y="110" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Pitch Angle θ</text>
        <line x1="179" y1="26" x2="196" y2="26" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(191, 26, 191, 116, dim)}
        <text x="196" y="74" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Rise H</text>
      </g>`;
    } else if (id === 'spiral-stair') {
      const cx = 114, rx = 50, ry = 23, thk = 3.8;
      const treadDefs = Array.from({ length: 11 }, (_, i) => {
        const deg1 = 115 + i * 24.5, deg2 = deg1 + 23, yTop = 104 - i * 6.8;
        const midSin = Math.sin(((deg1 + deg2) * 0.5 * Math.PI) / 180);
        return { i, deg1, deg2, yTop, behind: midSin < -0.05 };
      });
      const drawTread = (t) => {
        const a1 = (t.deg1 * Math.PI) / 180, a2 = (t.deg2 * Math.PI) / 180, am = ((t.deg1 + t.deg2) * 0.5 * Math.PI) / 180;
        const rIn = 5.4;
        const ix1 = cx + Math.cos(a1) * rIn, iy1 = t.yTop + Math.sin(a1) * (rIn * 0.46);
        const ix2 = cx + Math.cos(a2) * rIn, iy2 = t.yTop + Math.sin(a2) * (rIn * 0.46);
        const ox1 = cx + Math.cos(a1) * rx, oy1 = t.yTop + Math.sin(a1) * ry;
        const oxm = cx + Math.cos(am) * rx, oym = t.yTop + Math.sin(am) * ry;
        const ox2 = cx + Math.cos(a2) * rx, oy2 = t.yTop + Math.sin(a2) * ry;
        return `<g>
          <path d="M ${ox1.toFixed(1)} ${oy1.toFixed(1)} Q ${oxm.toFixed(1)} ${oym.toFixed(1)} ${ox2.toFixed(1)} ${oy2.toFixed(1)} L ${ox2.toFixed(1)} ${(oy2 + thk).toFixed(1)} Q ${oxm.toFixed(1)} ${(oym + thk).toFixed(1)} ${ox1.toFixed(1)} ${(oy1 + thk).toFixed(1)} Z" fill="url(#${p}-right)" stroke="${dark}" stroke-width="0.95" stroke-linejoin="round"/>
          <polygon points="${ix1.toFixed(1)},${iy1.toFixed(1)} ${ox1.toFixed(1)},${oy1.toFixed(1)} ${ox1.toFixed(1)},${(oy1 + thk).toFixed(1)} ${ix1.toFixed(1)},${(iy1 + thk).toFixed(1)}" fill="url(#${p}-left)" stroke="${dark}" stroke-width="0.95" stroke-linejoin="round"/>
          <path d="M ${ix1.toFixed(1)} ${iy1.toFixed(1)} L ${ox1.toFixed(1)} ${oy1.toFixed(1)} Q ${oxm.toFixed(1)} ${oym.toFixed(1)} ${ox2.toFixed(1)} ${oy2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} Z" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.05" stroke-linejoin="round"/>
        </g>`;
      };
      const rear = treadDefs.filter((t) => t.behind).map(drawTread).join('');
      const front = treadDefs.filter((t) => !t.behind).map(drawTread).join('');
      inner = `<g>
        <ellipse cx="${cx}" cy="117" rx="12" ry="5.2" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.2"/>
        ${rear}
        <path d="M ${cx - 5.4} 20 L ${cx - 5.4} 115 A 5.4 2.5 0 0 0 ${cx + 5.4} 115 L ${cx + 5.4} 20 Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.3"/>
        <ellipse cx="${cx}" cy="20" rx="5.4" ry="2.4" fill="#F8FAFC" stroke="${dark}" stroke-width="1.2"/>
        ${front}
        <line x1="64" y1="88" x2="54" y2="112" stroke="${wit}" stroke-width="0.75"/>
        <line x1="114" y1="118" x2="104" y2="128" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(57, 108, 105, 126, dim)}
        <text x="53" y="122" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Diameter D</text>
        <path d="M138 24 A32 16 0 0 1 156 33" fill="none" stroke="${accent}" stroke-width="1.15"/>
        ${svgLeader(166, 26, 150, 29, dim)}
        <text x="169" y="29" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Step Angle θ</text>
        <line x1="164" y1="45" x2="182" y2="45" stroke="${wit}" stroke-width="0.75"/>
        <line x1="160" y1="68" x2="182" y2="68" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(178, 45, 178, 68, dim)}
        <text x="183" y="60" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Rise H</text>
        ${svgLeader(146, 98, 121, 98, dim)}
        <text x="149" y="101" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Center Post</text>
      </g>`;
    } else if (id === 'baluster-spacing') {
      const posts = [32, 194].map((nx) => `<g>
        <polygon points="${nx + 14},30 ${nx + 18},27 ${nx + 18},112 ${nx + 14},115" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1"/>
        <rect x="${nx}" y="30" width="14" height="85" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35"/>
        <polygon points="${nx - 2},30 ${nx + 7},24 ${nx + 19},24 ${nx + 16},30" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.2"/>
        <rect x="${nx - 1.5}" y="109" width="17" height="6" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.1"/>
      </g>`).join('');
      const bs = [64, 83, 102, 121, 140, 159, 178].map((sx) => `<g>
        <rect x="${sx + 2.5}" y="44.5" width="2.2" height="53.5" fill="#9AB4CF" stroke="${dark}" stroke-width="0.7"/>
        <rect x="${sx - 2.5}" y="44.5" width="5" height="53.5" fill="#F8FAFC" stroke="${dark}" stroke-width="1.1"/>
      </g>`).join('');
      inner = `<g>
        ${posts}
        <polygon points="46,38 50,35 198,35 194,38" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1"/>
        <rect x="46" y="38" width="148" height="6.5" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3"/>
        <polygon points="46,98 50,95.5 198,95.5 194,98" fill="url(#${p}-top)" stroke="${dark}" stroke-width="0.9"/>
        <rect x="46" y="98" width="148" height="6" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3"/>
        ${bs}
        <circle cx="111.5" cy="72" r="7.2" fill="url(#${p}-amber)" stroke="#B45309" stroke-width="1.35"/>
        <text x="111.5" y="74.6" fill="#92400E" font-size="6.8" font-weight="800" font-family="${font}" text-anchor="middle">&lt;4&quot;</text>
        <line x1="46" y1="15" x2="46" y2="35" stroke="${wit}" stroke-width="0.75"/>
        <line x1="194" y1="15" x2="194" y2="35" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(46, 19, 194, 19, dim)}
        <text x="120" y="13.5" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Clear Span L</text>
        <line x1="83" y1="104" x2="83" y2="124" stroke="${wit}" stroke-width="0.75"/>
        <line x1="102" y1="104" x2="102" y2="124" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(83, 120, 102, 120, accent)}
        <text x="148" y="123" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Equal OC · Gap &lt; 4&quot;</text>
      </g>`;
    } else if (id === 'wall-panel') {
      const up = [43, 155].map((bx) => `<rect x="${bx}" y="33" width="33" height="31" fill="#F8FAFC" stroke="${ink}" stroke-width="1.1"/><rect x="${bx + 3.5}" y="36.5" width="26" height="24" fill="#EBF3FA" stroke="${wit}" stroke-width="0.8"/>`).join('');
      const lo = [42, 80, 118, 156].map((bx) => `<rect x="${bx}" y="79" width="32" height="21" fill="#F8FAFC" stroke="${ink}" stroke-width="1.1"/><rect x="${bx + 3}" y="82" width="26" height="15" fill="url(#${p}-left)" stroke="${wit}" stroke-width="0.75"/>`).join('');
      inner = `<g>
        <rect x="34" y="22" width="164" height="90" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.45"/>
        <rect x="34" y="22" width="164" height="5.5" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.1"/>
        <rect x="34" y="70" width="164" height="5" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.15"/>
        <rect x="34" y="104" width="164" height="8" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.15"/>
        ${up}
        <rect x="85" y="33" width="61" height="31" fill="#FFF" stroke="${accent}" stroke-width="1.35"/>
        <line x1="115.5" y1="33" x2="115.5" y2="64" stroke="${accent}" stroke-width="0.85"/>
        <line x1="85" y1="48.5" x2="146" y2="48.5" stroke="${accent}" stroke-width="0.85"/>
        <text x="115.5" y="45" fill="${accent}" font-size="8" font-weight="700" font-family="${font}" text-anchor="middle">Opening</text>
        ${lo}
        <line x1="43" y1="13" x2="43" y2="21" stroke="${wit}" stroke-width="0.75"/>
        <line x1="76" y1="13" x2="76" y2="21" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(43, 16, 76, 16, accent)}
        <text x="116" y="16" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Equal Panel / Stile</text>
        <line x1="34" y1="114" x2="34" y2="127" stroke="${wit}" stroke-width="0.75"/>
        <line x1="198" y1="114" x2="198" y2="127" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(34, 123, 198, 123, dim)}
        <text x="116" y="135" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Wall Width W</text>
        <line x1="200" y1="22" x2="213" y2="22" stroke="${wit}" stroke-width="0.75"/>
        <line x1="200" y1="112" x2="213" y2="112" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(209, 22, 209, 112, dim)}
        <text x="215" y="70" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">H</text>
      </g>`;
    } else if (id === 'steel-spine-stair') {
      const treads = [0, 1, 2, 3, 4].map((i) => {
        const bx = 62 + i * 22.5, by = 99 - i * 16.5;
        return `<g>
          <polygon points="${bx},${by + 7} ${bx + 12},${by - 2} ${bx + 12},${by - 7} ${bx},${by - 7}" fill="#94AEC9" stroke="${dark}" stroke-width="1.1" stroke-linejoin="round"/>
          <polygon points="${bx - 13},${by - 7} ${bx - 4},${by - 12.5} ${bx + 24},${by - 12.5} ${bx + 15},${by - 7}" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.15" stroke-linejoin="round"/>
          <rect x="${bx - 13}" y="${by - 7}" width="28" height="3.8" fill="#F8FAFC" stroke="${dark}" stroke-width="1.15"/>
          <polygon points="${bx + 15},${by - 7} ${bx + 24},${by - 12.5} ${bx + 24},${by - 8.7} ${bx + 15},${by - 3.2}" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.1" stroke-linejoin="round"/>
        </g>`;
      }).join('');
      inner = `<g>
        <line x1="26" y1="116" x2="206" y2="116" stroke="${wit}" stroke-width="0.9"/>
        <polygon points="44,116 66,116 74,110 52,110" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.2"/>
        <rect x="44" y="116" width="22" height="3" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1"/>
        <polygon points="50,113 158,31 169,31 61,113" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25" stroke-linejoin="round"/>
        <polygon points="61,113 169,31 169,43 68,116 54,116 54,113" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="169,24 175,20 175,45 169,49" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.25"/>
        <circle cx="172" cy="28" r="1.2" fill="${dark}"/><circle cx="172" cy="40" r="1.2" fill="${dark}"/>
        ${treads}
        <path d="M98 116 A26 26 0 0 0 90 99" fill="none" stroke="${accent}" stroke-width="1.15"/>
        <text x="103" y="110" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Pitch θ</text>
        ${svgLeader(135, 92, 118, 79, dim)}
        <text x="138" y="96" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">HSS Spine</text>
        <line x1="178" y1="22" x2="196" y2="22" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(191, 22, 191, 116, dim)}
        <text x="196" y="72" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Rise H</text>
      </g>`;
    } else if (id === 'hip-roof') {
      const lj = [0.25, 0.5, 0.75].map((t) => {
        const ex = 30 + t * 44, ey = 74 + t * 18.4, hx = 30 + t * 65, hy = 74 - t * 39;
        return `<line x1="${hx}" y1="${hy}" x2="${ex}" y2="${ey}" stroke="${dark}" stroke-width="2.4"/><line x1="${hx}" y1="${hy}" x2="${ex}" y2="${ey}" stroke="#E2EDF8" stroke-width="1.1"/>`;
      }).join('');
      const cm = [0.18, 0.44, 0.7, 0.92].map((t) => {
        const rx = 95 + t * 50, ry = 35 - t * 22, fx = 68 + t * 45, fy = 90 + t * 18.8;
        return `<line x1="${rx}" y1="${ry}" x2="${fx}" y2="${fy}" stroke="${dark}" stroke-width="2.6"/><line x1="${rx}" y1="${ry}" x2="${fx}" y2="${fy}" stroke="#EBF3FA" stroke-width="1.2"/>`;
      }).join('');
      const rj = [0.25, 0.5, 0.75].map((t, idx) => {
        const fx = 116 + t * 90, fy = 110 - t * 40, hx = idx === 1 ? 145 : idx === 0 ? 131 : 175, hy = idx === 1 ? 13 : idx === 0 ? 60 : 41;
        return `<line x1="${hx}" y1="${hy}" x2="${fx}" y2="${fy}" stroke="${dark}" stroke-width="2.5"/><line x1="${hx}" y1="${hy}" x2="${fx}" y2="${fy}" stroke="#D5E3F2" stroke-width="1.1"/>`;
      }).join('');
      inner = `<g>
        <polygon points="30,74 95,35 120,34" fill="#EDF4FB"/>
        <polygon points="30,74 95,35 145,13 116,110" fill="url(#${p}-top)" opacity="0.8"/>
        <polygon points="116,110 145,13 206,70" fill="url(#${p}-right)" opacity="0.65"/>
        <line x1="120" y1="34" x2="30" y2="74" stroke="${ink}" stroke-width="1.2"/>
        <line x1="120" y1="34" x2="206" y2="70" stroke="${ink}" stroke-width="1.2"/>
        <line x1="95" y1="35" x2="120" y2="34" stroke="${ink}" stroke-width="1.4"/>
        <polygon points="46,74 116,103 190,70 120,41" fill="none" stroke="${accent}" stroke-width="0.95" stroke-dasharray="3.5 2"/>
        ${lj}${cm}${rj}
        <polygon points="95,33 97,36 32,76 30,73" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.25"/>
        <polygon points="143.5,13 147,14 118,110.5 114.5,109.5" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3"/>
        <polygon points="145,11.5 147,14.5 207,71 205,68.5" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.25"/>
        <polygon points="94,33.5 145,11 146,15 95,37.5" fill="#94AEC9" stroke="${dark}" stroke-width="1.35"/>
        <polygon points="30,74 116,110 116,114.5 30,78.5" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35"/>
        <polygon points="116,110 206,70 206,74.5 116,114.5" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.35"/>
        <line x1="30" y1="80" x2="21" y2="87" stroke="${wit}" stroke-width="0.75"/>
        <line x1="116" y1="116" x2="107" y2="123" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(23.5, 85, 109.5, 121, dim)}
        <text x="56" y="114" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Span L</text>
        <text x="40" y="34" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Pitch θ</text>
        ${svgLeader(62, 36, 73, 47, dim)}
        ${svgLeader(182, 105, 164, 92, dim)}
        <text x="150" y="116" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Hip &amp; Overhang</text>
      </g>`;
    } else if (id === 'rafter-birdsmouth') {
      inner = `<g>
        <rect x="82" y="92" width="28" height="30" fill="#EBF3FA" stroke="${dark}" stroke-width="1.3"/>
        <rect x="82" y="83" width="28" height="9" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3"/>
        <line x1="82" y1="83" x2="110" y2="92" stroke="${wit}" stroke-width="0.7"/><line x1="110" y1="83" x2="82" y2="92" stroke="${wit}" stroke-width="0.7"/>
        <rect x="82" y="74" width="28" height="9" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35"/>
        <line x1="82" y1="74" x2="110" y2="83" stroke="${wit}" stroke-width="0.7"/><line x1="110" y1="74" x2="82" y2="83" stroke="${wit}" stroke-width="0.7"/>
        <polygon points="36,78 180,6 185,4.5 41,76.5" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1" stroke-linejoin="round"/>
        <polygon points="36,78 180,6 180,33 98,74 82,74 82,82 36,105" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.45" stroke-linejoin="round"/>
        <polyline points="82,82 82,74 98,74" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="42" y1="93" x2="176" y2="26" stroke="#64748B" stroke-width="0.85" stroke-dasharray="3.5 2"/>
        <line x1="56" y1="55" x2="80" y2="55" stroke="${wit}" stroke-width="0.75"/>
        <line x1="56" y1="74" x2="80" y2="74" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(61, 55, 61, 74, accent)}
        <text x="57" y="67" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">HAP</text>
        ${svgLeader(128, 79, 93, 75, dim)}
        <text x="131" y="82" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Seat Cut</text>
        <line x1="126" y1="60" x2="176" y2="60" stroke="${wit}" stroke-width="0.8" stroke-dasharray="2.5 2"/>
        <path d="M158 60 A32 32 0 0 0 153 46.5" fill="none" stroke="${accent}" stroke-width="1.15"/>
        <text x="163" y="55" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Pitch θ</text>
        <text x="148" y="109" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">1/3 Depth Check</text>
        ${svgLeader(145, 105, 126, 52, wit)}
      </g>`;
    } else if (id === 'deck-plans') {
      const piers = [0.08, 0.5, 0.92].map((t) => {
        const px = 94.4 + t * 92, py = 81 - t * 30;
        return `<g>
          <path d="M ${px - 6.5} ${py + 21} L ${px - 6.5} ${py + 27} A 6.5 2.8 0 0 0 ${px + 6.5} ${py + 27} L ${px + 6.5} ${py + 21} Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.1"/>
          <ellipse cx="${px}" cy="${py + 21}" rx="6.5" ry="2.8" fill="#E2E8F0" stroke="${dark}" stroke-width="1.1"/>
          <rect x="${px - 3}" y="${py + 5}" width="6" height="16" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.15"/>
        </g>`;
      }).join('');
      const joists = [0, 1, 2, 3, 4, 5, 6].map((i) => {
        const t = i / 6, x1 = 46 + t * 92, y1 = 56 - t * 30, x2 = x1 + 62, y2 = y1 + 32;
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${dark}" stroke-width="2.1"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#DCE8F5" stroke-width="0.9"/>`;
      }).join('');
      const dks = [0.12, 0.24, 0.36].map((d) => {
        const x1 = 46 + d * 62, y1 = 56 + d * 32;
        return `<line x1="${x1}" y1="${y1}" x2="${x1 + 48}" y2="${y1 - 15.6}" stroke="${accent}" stroke-width="2.4"/>`;
      }).join('');
      inner = `<g>
        ${piers}
        <polygon points="93,79 188,48 188,54.5 93,85.5" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="44,51 138,20.5 138,28 44,58.5" fill="#94AEC9" stroke="${dark}" stroke-width="1.3"/>
        <polygon points="46,56 138,26 200,58 108,88" fill="#F3F8FD" stroke="${dark}" stroke-width="1.2"/>
        ${joists}${dks}
        <polygon points="46,56 108,88 108,93.5 46,61.5" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3"/>
        <polygon points="108,88 200,58 200,63.5 108,93.5" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3"/>
        ${svgDimArrow(37, 65, 99, 97, dim)}
        <text x="56" y="92" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Depth L</text>
        ${svgDimArrow(42, 43, 134, 13, dim)}
        <text x="82" y="21" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Width W</text>
        ${svgLeader(174, 108, 152, 95, dim)}
        <text x="176" y="112" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Piers &amp; Beam</text>
      </g>`;
    } else if (id === 'square-tube-bend') {
      inner = `<g>
        <polygon points="72,30 90,61 90,119 72,110" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="90,61 104,53 104,111 90,119" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="72,30 86,22 162,61 148,69" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="72,30 148,69 148,91 90,61" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <line x1="72" y1="30" x2="90" y2="61" stroke="${dark}" stroke-width="1.35"/>
        <line x1="72" y1="30" x2="104" y2="31.2" stroke="${ink}" stroke-width="1.15"/>
        <polygon points="148,69 162,61 162,83 148,91" fill="#E2EDF8" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="150.6,70.5 159.4,65.5 159.4,81.5 150.6,86.5" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.05" stroke-linejoin="round"/>
        ${svgLeader(118, 22, 90, 29, dim)}
        <text x="121" y="25" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">radius R</text>
        <line x1="164" y1="64" x2="177" y2="57" stroke="${wit}" stroke-width="0.75"/>
        <line x1="164" y1="80" x2="177" y2="73" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(174, 58.5, 174, 74.5, dim)}
        <text x="179" y="69" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">ID</text>
        <polyline points="90,73 99,77.6 99,65.6" fill="none" stroke="${accent}" stroke-width="1.15"/>
        <text x="108" y="103" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Angle 90°</text>
        <line x1="72" y1="113" x2="72" y2="126" stroke="${wit}" stroke-width="0.75"/>
        <line x1="90" y1="122" x2="90" y2="134" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(72, 123, 90, 132, dim)}
        <text x="75" y="136" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">W</text>
      </g>`;
    } else if (id === 'square-to-round') {
      inner = `<g>
        <polygon points="64,87 118,113 118,117 64,91" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.25"/>
        <polygon points="118,113 172,87 172,91 118,117" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.25"/>
        <polygon points="64,87 94,45 118,53.2 118,113" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="118,113 118,53.2 142,45 172,87" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="64,87 94,45 99,41" fill="#EBF3FA" stroke="${dark}" stroke-width="1.1"/>
        <polygon points="172,87 142,45 137,41" fill="#B8CDE3" stroke="${dark}" stroke-width="1.1"/>
        <line x1="64" y1="87" x2="103" y2="51" stroke="${ink}" stroke-width="0.85"/>
        <line x1="118" y1="113" x2="104" y2="51.2" stroke="${ink}" stroke-width="0.9"/>
        <line x1="118" y1="113" x2="132" y2="51.2" stroke="${ink}" stroke-width="0.9"/>
        <line x1="172" y1="87" x2="133" y2="51" stroke="${ink}" stroke-width="0.85"/>
        <path d="M94 34 L94 45 A24 8.2 0 0 0 142 45 L142 34 Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.3"/>
        <ellipse cx="118" cy="34" rx="24" ry="8.2" fill="#E2EDF8" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="118" cy="34" rx="19.5" ry="6.2" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.05"/>
        <line x1="94" y1="18" x2="94" y2="31" stroke="${wit}" stroke-width="0.75"/>
        <line x1="142" y1="18" x2="142" y2="31" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(94, 21, 142, 21, dim)}
        <text x="118" y="15" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Round OD</text>
        <line x1="145" y1="34" x2="188" y2="34" stroke="${wit}" stroke-width="0.75"/>
        <line x1="175" y1="87" x2="188" y2="87" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(184, 34, 184, 87, dim)}
        <text x="190" y="64" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">H</text>
        ${svgDimArrow(58, 96, 112, 122, dim)}
        <text x="68" y="122" fill="${dark}" font-size="9" font-weight="600" font-family="${font}" text-anchor="middle">Base W1×W2</text>
      </g>`;
    } else if (id === 'cone-transition') {
      inner = `<g>
        <path d="M113 34 L71 98 A33 11 0 0 0 137 98 L155 34 Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <path d="M71 98 A33 11 0 0 1 137 98" fill="none" stroke="${wit}" stroke-width="0.9" stroke-dasharray="3.5 2.5"/>
        <ellipse cx="134" cy="34" rx="21" ry="7" fill="#E2EDF8" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="134" cy="34" rx="17" ry="5.2" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.05"/>
        <line x1="134" y1="34" x2="134" y2="104" stroke="${accent}" stroke-width="0.95" stroke-dasharray="3 2"/>
        <line x1="104" y1="62" x2="104" y2="108" stroke="${accent}" stroke-width="0.95" stroke-dasharray="3 2"/>
        ${svgDimArrow(104, 72, 134, 72, accent)}
        ${svgLeader(74, 56, 102, 70, dim)}
        <text x="71" y="55" fill="${dark}" font-size="9" font-weight="600" font-family="${font}" text-anchor="end">Offset center</text>
        <line x1="113" y1="18" x2="113" y2="31" stroke="${wit}" stroke-width="0.75"/>
        <line x1="155" y1="18" x2="155" y2="31" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(113, 21, 155, 21, dim)}
        <text x="134" y="15" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Top OD</text>
        <line x1="158" y1="34" x2="176" y2="34" stroke="${wit}" stroke-width="0.75"/>
        <line x1="140" y1="98" x2="176" y2="98" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(172, 34, 172, 98, dim)}
        <text x="178" y="69" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">H</text>
        <line x1="71" y1="102" x2="71" y2="122" stroke="${wit}" stroke-width="0.75"/>
        <line x1="137" y1="102" x2="137" y2="122" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(71, 118, 137, 118, dim)}
        <text x="104" y="131" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Base OD</text>
      </g>`;
    } else if (id === 'dovetail-joint') {
      const pins = [72, 90, 108].map((yc) => `<polygon points="109,${yc - 5} 120,${yc - 1} 120,${yc + 9} 109,${yc + 2}" fill="#8EA8C3" stroke="${dark}" stroke-width="1.15" stroke-linejoin="round"/><polygon points="120,${yc - 1} 131,${yc - 6.5} 131,${yc + 3.5} 120,${yc + 9}" fill="#F1F6FB" stroke="${dark}" stroke-width="1.15" stroke-linejoin="round"/>`).join('');
      inner = `<g>
        <polygon points="54,36 120,68 120,118 54,86" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="54,36 67,29 120,55 120,68" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25" stroke-linejoin="round"/>
        <polygon points="120,68 186,36 186,86 120,118" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="120,68 120,55 173,29 186,36" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25" stroke-linejoin="round"/>
        <path d="M64 56 Q88 70 104 76" fill="none" stroke="#8AA4BF" stroke-width="0.7"/>
        <path d="M64 72 Q86 84 104 92" fill="none" stroke="#8AA4BF" stroke-width="0.7"/>
        <path d="M138 76 Q158 65 176 54" fill="none" stroke="#7A96B4" stroke-width="0.7"/>
        <path d="M138 92 Q158 81 176 70" fill="none" stroke="#7A96B4" stroke-width="0.7"/>
        ${pins}
        <polygon points="120,55 129,59.5 120,68 111,63.5" fill="#DCE8F5" stroke="${dark}" stroke-width="1.1"/>
        <line x1="115" y1="36" x2="115" y2="54" stroke="${wit}" stroke-width="0.75"/>
        <line x1="126" y1="35" x2="122" y2="53" stroke="${wit}" stroke-width="0.75"/>
        <path d="M111 41 A18 18 0 0 1 129 41" fill="none" stroke="${accent}" stroke-width="1.1"/>
        <text x="120" y="25" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Pin Angle</text>
        ${svgDimArrow(46, 40, 46, 88, dim)}
        <text x="38" y="112" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Width W</text>
        <line x1="133" y1="88" x2="147" y2="81" stroke="${wit}" stroke-width="0.75"/>
        <line x1="133" y1="106" x2="147" y2="99" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(144, 82.5, 144, 100.5, accent)}
        <text x="156" y="115" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Pitch P</text>
      </g>`;
    } else if (id === 'bolt-circle-flange') {
      const cx = 120, cy = 72;
      const hs = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
        const r = (d * Math.PI) / 180, hx = cx + Math.cos(r) * 34, hy = cy + Math.sin(r) * 34;
        return `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4.3" fill="#FFF" stroke="${dark}" stroke-width="1.2"/><line x1="${(hx - 5.8).toFixed(1)}" y1="${hy.toFixed(1)}" x2="${(hx + 5.8).toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${wit}" stroke-width="0.55"/><line x1="${hx.toFixed(1)}" y1="${(hy - 5.8).toFixed(1)}" x2="${hx.toFixed(1)}" y2="${(hy + 5.8).toFixed(1)}" stroke="${wit}" stroke-width="0.55"/>`;
      }).join('');
      inner = `<g>
        <circle cx="${cx}" cy="${cy}" r="46" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.45"/>
        <circle cx="${cx}" cy="${cy}" r="23" fill="url(#${p}-left)" stroke="${ink}" stroke-width="1.05"/>
        <circle cx="${cx}" cy="${cy}" r="15.5" fill="#FFF" stroke="${dark}" stroke-width="1.35"/>
        <line x1="${cx - 53}" y1="${cy}" x2="${cx + 53}" y2="${cy}" stroke="${wit}" stroke-width="0.7" stroke-dasharray="8 2 2 2"/>
        <line x1="${cx}" y1="${cy - 53}" x2="${cx}" y2="${cy + 53}" stroke="${wit}" stroke-width="0.7" stroke-dasharray="8 2 2 2"/>
        <circle cx="${cx}" cy="${cy}" r="34" fill="none" stroke="${accent}" stroke-width="1.15" stroke-dasharray="4.5 2.5"/>
        ${hs}
        ${svgLeader(62, 26, 85, 41, dim)}<text x="59" y="28" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">OD</text>
        ${svgLeader(174, 24, 145, 47, accent)}<text x="177" y="27" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">PCD</text>
        ${svgLeader(178, 52, 158, 69, dim)}<text x="181" y="55" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Hole Dia d</text>
        ${svgLeader(166, 118, 131, 83, dim)}<text x="169" y="121" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Center Bore</text>
        ${svgLeader(70, 116, 92, 97, dim)}<text x="67" y="119" fill="${dark}" font-size="9" font-weight="600" font-family="${font}" text-anchor="end">Hole Count n</text>
      </g>`;
    } else if (id === 'pulley-drive') {
      inner = `<g>
        <circle cx="74" cy="80" r="30" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.4"/>
        <circle cx="74" cy="80" r="24.5" fill="url(#${p}-top)" stroke="${ink}" stroke-width="1"/>
        <circle cx="74" cy="80" r="10.5" fill="url(#${p}-left)" stroke="${ink}" stroke-width="1"/>
        <circle cx="74" cy="80" r="4.8" fill="#FFF" stroke="${dark}" stroke-width="1.25"/>
        <circle cx="170" cy="80" r="18" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.4"/>
        <circle cx="170" cy="80" r="13.5" fill="url(#${p}-top)" stroke="${ink}" stroke-width="1"/>
        <circle cx="170" cy="80" r="7" fill="url(#${p}-left)" stroke="${ink}" stroke-width="0.95"/>
        <circle cx="170" cy="80" r="3.6" fill="#FFF" stroke="${dark}" stroke-width="1.2"/>
        <path d="M 77.8 49.2 L 172.3 61.1 A 19 19 0 0 1 172.3 98.9 L 77.8 110.8 A 31 31 0 0 1 77.8 49.2" fill="none" stroke="${dark}" stroke-width="2.4"/>
        <line x1="77.8" y1="51.8" x2="172.1" y2="63.6" stroke="#64748B" stroke-width="1"/>
        <line x1="77.8" y1="108.2" x2="172.1" y2="96.4" stroke="#64748B" stroke-width="1"/>
        <line x1="74" y1="26" x2="74" y2="114" stroke="${wit}" stroke-width="0.75" stroke-dasharray="4 2"/>
        <line x1="170" y1="26" x2="170" y2="102" stroke="${wit}" stroke-width="0.75" stroke-dasharray="4 2"/>
        ${svgDimArrow(74, 31, 170, 31, accent)}
        <text x="122" y="24" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Center Distance C</text>
        ${svgLeader(194, 48, 181, 65, dim)}
        <text x="196" y="47" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">D1 &amp; D2</text>
        <text x="126" y="125" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Belt Length L</text>
      </g>`;
    } else if (id === 'segmented-elbow') {
      const ox = 146, oy = 108, rOut = 80, rIn = 44;
      const angs = [180, 202.5, 225, 247.5, 270].map((d) => (d * Math.PI) / 180);
      const outerPts = angs.map((a) => [ox + Math.cos(a) * rOut, oy + Math.sin(a) * rOut]);
      const innerPts = angs.map((a) => [ox + Math.cos(a) * rIn, oy + Math.sin(a) * rIn]);
      const gores = [0, 1, 2, 3].map((i) => `<polygon points="${outerPts[i][0].toFixed(1)},${outerPts[i][1].toFixed(1)} ${outerPts[i + 1][0].toFixed(1)},${outerPts[i + 1][1].toFixed(1)} ${innerPts[i + 1][0].toFixed(1)},${innerPts[i + 1][1].toFixed(1)} ${innerPts[i][0].toFixed(1)},${innerPts[i][1].toFixed(1)}" fill="url(#${p}-${i % 2 === 0 ? 'cyl-diag' : 'top'})" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>`).join('');
      const seams = [0, 1, 2, 3].map((i) => {
        const [x1, y1] = outerPts[i], [x2, y2] = innerPts[i];
        return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${((x1 + x2) / 2 - 3.5).toFixed(1)} ${((y1 + y2) / 2 + 3.5).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${ink}" stroke-width="1.15"/>`;
      }).join('');
      inner = `<g>
        <path d="M66 108 L66 116 A18 5.5 0 0 0 102 116 L102 108 Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.35"/>
        ${gores}${seams}
        <rect x="146" y="28" width="10" height="36" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.3"/>
        <ellipse cx="156" cy="46" rx="6.5" ry="18" fill="#E2EDF8" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="156" cy="46" rx="4.6" ry="14" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.05"/>
        ${svgLeader(52, 46, 80, 62, dim)}<text x="49" y="45" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Radius R</text>
        <line x1="160" y1="28" x2="177" y2="28" stroke="${wit}" stroke-width="0.75"/>
        <line x1="160" y1="64" x2="177" y2="64" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(173, 28, 173, 64, dim)}<text x="178" y="49" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">OD</text>
        ${svgLeader(136, 98, 114, 83, accent)}<text x="139" y="102" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Segments N</text>
        <line x1="66" y1="119" x2="66" y2="129" stroke="${wit}" stroke-width="0.75"/>
        <line x1="102" y1="119" x2="102" y2="129" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(66, 126, 102, 126, dim)}<text x="84" y="137" fill="${dark}" font-size="9" font-weight="600" font-family="${font}" text-anchor="middle">OD</text>
      </g>`;
    } else if (id === 'structural-base-plate') {
      const bolts = [[79, 88], [120, 69], [161, 88], [120, 108]].map(([bx, by]) => `<ellipse cx="${bx}" cy="${by}" rx="4.4" ry="2.3" fill="url(#${p}-bore)" stroke="${dark}" stroke-width="1.1"/>`).join('');
      inner = `<g>
        <polygon points="60,88 120,60 180,88 120,118" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="60,88 120,118 120,125 60,95" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="120,118 180,88 180,95 120,125" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        ${bolts}
        <polygon points="102,32 120,41 120,94 102,85" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="120,41 138,32 138,85 120,94" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="102,32 120,23 138,32 120,41" fill="#E2EDF8" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="107,32 120,25.5 133,32 120,38.5" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1"/>
        <polygon points="108,52 88,83 108,88" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.2" stroke-linejoin="round"/>
        <polygon points="88,83 91,85 111,53.5 108,52" fill="#B8CDE3" stroke="${dark}" stroke-width="0.95"/>
        <polygon points="132,52 152,83 132,88" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.2" stroke-linejoin="round"/>
        <polygon points="120,57 120,94 107,99" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.15" stroke-linejoin="round"/>
        <polygon points="120,57 120,94 133,99" fill="#9AB4CF" stroke="${dark}" stroke-width="1.15" stroke-linejoin="round"/>
        <text x="54" y="68" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Plate W×L</text>${svgLeader(57, 67, 78, 76, dim)}
        <text x="64" y="122" fill="${dark}" font-size="9" font-weight="600" font-family="${font}" text-anchor="end">Bolt Holes</text>${svgLeader(67, 118, 78, 92, dim)}
        <line x1="138" y1="52" x2="174" y2="52" stroke="${wit}" stroke-width="0.75"/>
        <line x1="158" y1="83" x2="174" y2="83" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(170, 52, 170, 83, dim)}<text x="175" y="70" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Gusset H</text>
        <text x="166" y="121" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Thickness t</text>${svgLeader(163, 117, 152, 108, dim)}
      </g>`;
    } else if (id === 'sheet-metal-box') {
      inner = `<g>
        <polygon points="65,33 74,27 74,44 65,44" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.05"/>
        <polygon points="150,27 159,33 159,44 150,44" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.05"/>
        <polygon points="65,88 74,88 74,105 65,99" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.05"/>
        <polygon points="150,88 159,88 159,99 150,105" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.05"/>
        <rect x="74" y="27" width="76" height="17" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25"/>
        <rect x="74" y="88" width="76" height="17" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25"/>
        <rect x="57" y="44" width="17" height="44" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25"/>
        <rect x="150" y="44" width="17" height="44" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.25"/>
        <rect x="74" y="44" width="76" height="44" fill="url(#${p}-left)"/>
        <rect x="74" y="44" width="76" height="44" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 2"/>
        ${svgLeader(174, 26, 157, 34, dim)}<text x="177" y="29" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Tab</text>
        <line x1="169" y1="44" x2="184" y2="44" stroke="${wit}" stroke-width="0.75"/>
        <line x1="169" y1="88" x2="184" y2="88" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(180, 44, 180, 88, dim)}<text x="186" y="69" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Width W</text>
        <line x1="152" y1="105" x2="184" y2="105" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(180, 88, 180, 105, accent)}<text x="186" y="101" fill="${dark}" font-size="9" font-weight="600" font-family="${font}">Depth D</text>
        <line x1="74" y1="108" x2="74" y2="124" stroke="${wit}" stroke-width="0.75"/>
        <line x1="150" y1="108" x2="150" y2="124" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(74, 120, 150, 120, dim)}<text x="112" y="133" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Length L</text>
      </g>`;
    } else if (id === 'flanged-t-pipe') {
      const topBolts = [-18, -9, 0, 9, 18].map((dx, i) => `<circle cx="${118 + dx}" cy="${31 + (i % 2 === 0 ? 5.6 : -5.6)}" r="1.15" fill="${dark}"/>`).join('');
      const flBolts = [0, 60, 120, 180, 240, 300].map((deg) => {
        const rad = (deg * Math.PI) / 180, lx = Math.cos(rad) * 8.5, ly = Math.sin(rad) * 17, rot = (-24 * Math.PI) / 180;
        return `<circle cx="${(73 + lx * Math.cos(rot) - ly * Math.sin(rot)).toFixed(1)}" cy="${(103.5 + lx * Math.sin(rot) + ly * Math.cos(rot)).toFixed(1)}" r="1.15" fill="${dark}"/>`;
      }).join('');
      inner = `<g>
        <ellipse cx="169" cy="58.5" rx="10" ry="20" transform="rotate(-24 169 58.5)" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3"/>
        <ellipse cx="165" cy="60.5" rx="10" ry="20" transform="rotate(-24 165 60.5)" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.3"/>
        <path d="M70 89 L159 47.5 A7 14.5 -24 0 1 171 73.5 L82 115 Z" fill="url(#${p}-cyl-diag)" stroke="${dark}" stroke-width="1.35"/>
        <path d="M104 34 L104 75 Q118 92 132 69 L132 34 Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <path d="M94 31 L94 35 A24 8.5 0 0 0 142 35 L142 31 Z" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.25"/>
        <ellipse cx="118" cy="31" rx="24" ry="8.5" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="118" cy="31" rx="13" ry="4.6" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.05"/>
        ${topBolts}
        <ellipse cx="77" cy="101.5" rx="11" ry="22" transform="rotate(-24 77 101.5)" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.25"/>
        <ellipse cx="73" cy="103.5" rx="11" ry="22" transform="rotate(-24 73 103.5)" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="73" cy="103.5" rx="6" ry="12" transform="rotate(-24 73 103.5)" fill="url(#${p}-bore)" stroke="${ink}" stroke-width="1.1"/>
        ${flBolts}
        <line x1="145" y1="31" x2="188" y2="31" stroke="${wit}" stroke-width="0.75"/>
        <line x1="176" y1="60" x2="188" y2="60" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(184, 31, 184, 60, dim)}<text x="189" y="48" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Branch H</text>
        ${svgLeader(52, 118, 63, 112, dim)}<text x="49" y="121" fill="${dark}" font-size="9" font-weight="600" font-family="${font}" text-anchor="end">Flange OD</text>
        ${svgDimArrow(88, 125, 178, 83, dim)}<text x="144" y="116" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Run L</text>
      </g>`;
    } else if (id === 'concrete-slab') {
      const bars = [0.2, 0.4, 0.6, 0.8].map((t) => {
        const ax1 = 66 + t * 54, ay1 = 78 - t * 24, bx1 = 66 + t * 54, by1 = 78 + t * 24;
        return `<line x1="${ax1}" y1="${ay1}" x2="${ax1 + 54}" y2="${ay1 + 24}" stroke="${accent}" stroke-width="1.3"/><line x1="${bx1}" y1="${by1}" x2="${bx1 + 54}" y2="${by1 - 24}" stroke="${dark}" stroke-width="1.2"/>`;
      }).join('');
      inner = `<g>
        <polygon points="40,78 120,42 200,78 120,114" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.35" stroke-linejoin="round"/>
        <polygon points="40,78 120,114 120,124 40,88" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="120,114 200,78 200,88 120,124" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="66,78 120,54 174,78 120,102" fill="#EBF3FA" stroke="${wit}" stroke-width="0.9" stroke-dasharray="3 2"/>
        ${bars}
        ${svgDimArrow(36, 68, 116, 32, dim)}<text x="68" y="42" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Length L</text>
        ${svgDimArrow(124, 32, 204, 68, dim)}<text x="172" y="42" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}">Width W</text>
        <text x="232" y="122" fill="${dark}" font-size="8.8" font-weight="600" font-family="${font}" text-anchor="end">Depth · Rebar OC</text>${svgLeader(166, 116, 154, 108, dim)}
      </g>`;
    } else if (id === 'cable-sizing') {
      const cores = [
        { y0: 63, y1: 48, col: '#1E293B', lbl: 'L1' },
        { y0: 72, y1: 72, col: '#0284C7', lbl: 'L2' },
        { y0: 81, y1: 96, col: '#64748B', lbl: 'GND' },
      ].map((c) => `<path d="M 136 ${c.y0} C 154 ${c.y0}, 158 ${c.y1}, 174 ${c.y1}" fill="none" stroke="${c.col}" stroke-width="5.2" stroke-linecap="round"/><line x1="174" y1="${c.y1}" x2="190" y2="${c.y1}" stroke="#D97706" stroke-width="3.2" stroke-linecap="round"/><text x="196" y="${c.y1 + 3}" fill="${dark}" font-size="8.5" font-weight="700" font-family="${font}">${c.lbl}</text>`).join('');
      inner = `<g>
        <path d="M42 54 L118 54 A9 18 0 0 1 118 90 L42 90 Z" fill="url(#${p}-cyl)" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="42" cy="72" rx="7" ry="18" fill="url(#${p}-right)" stroke="${dark}" stroke-width="1.35"/>
        <ellipse cx="118" cy="72" rx="7" ry="18" fill="#E2EDF8" stroke="${dark}" stroke-width="1.3"/>
        <path d="M118 59 L136 59 A5 13 0 0 1 136 85 L118 85 Z" fill="url(#${p}-left)" stroke="${dark}" stroke-width="1.2"/>
        ${cores}
        <line x1="42" y1="36" x2="42" y2="51" stroke="${wit}" stroke-width="0.75"/>
        <line x1="118" y1="36" x2="118" y2="51" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(42, 40, 118, 40, dim)}<text x="80" y="33" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Run Length L</text>
        <text x="120" y="124" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">AWG / mm² · NEC ΔV % Drop</text>
      </g>`;
    } else {
      const ords = [64, 92, 148, 176].map((x) => {
        const dx = x - 120, r = 118, yc = 96 + Math.sqrt(r * r - 84 * 84), yArc = yc - Math.sqrt(r * r - dx * dx);
        return `<line x1="${x}" y1="96" x2="${x}" y2="${(yArc + 7).toFixed(1)}" stroke="${wit}" stroke-width="0.8" stroke-dasharray="2.5 2"/>`;
      }).join('');
      inner = `<g>
        <path d="M 36 96 A 118 118 0 0 1 204 96 L 198 103 A 110 110 0 0 0 42 103 Z" fill="url(#${p}-top)" stroke="${dark}" stroke-width="1.4" stroke-linejoin="round"/>
        <line x1="36" y1="96" x2="204" y2="96" stroke="${ink}" stroke-width="1.15" stroke-dasharray="4 2.5"/>
        ${ords}
        ${svgDimArrow(120, 56, 120, 96, accent)}<text x="125" y="88" fill="${dark}" font-size="8.8" font-weight="600" font-family="${font}">Sagitta H</text>
        ${svgLeader(86, 26, 100, 52, dim)}<text x="83" y="25" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="end">Radius R</text>
        <line x1="36" y1="100" x2="36" y2="122" stroke="${wit}" stroke-width="0.75"/>
        <line x1="204" y1="100" x2="204" y2="122" stroke="${wit}" stroke-width="0.75"/>
        ${svgDimArrow(36, 118, 204, 118, dim)}<text x="120" y="131" fill="${dark}" font-size="9.5" font-weight="600" font-family="${font}" text-anchor="middle">Chord Length C</text>
      </g>`;
    }
    return `<svg viewBox="0 0 240 142" class="s3-card-svg" aria-hidden="true">${svgDefs(p)}${inner}</svg>`;
  }

  function renderCatalogCard(meta) {
    return `<div class="s3-part-card" role="button" tabindex="0" onclick="BlueprintShell.openTool('${meta.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();BlueprintShell.openTool('${meta.id}')}">
      <div class="s3-part-top">
        <div class="s3-part-head">
          <div style="min-width:0">
            <h3 class="s3-part-title">${escHtml(meta.shortTitle)}</h3>
            <div class="mono s3-part-code">${escHtml(meta.code)}</div>
          </div>
          ${meta.hasFullScaleTemplate
            ? '<span class="mono s3-badge-amber">TEMPLATE 1:1</span>'
            : '<span class="mono s3-badge-sky">CAD SVG</span>'}
        </div>
        <div class="s3-part-art">${renderCardSchematic(meta.schematicId)}</div>
      </div>
      <div class="s3-part-foot">
        <div style="min-width:0">
          <div class="s3-part-fmt">${meta.hasFullScaleTemplate ? 'Template: 1:1 PDF · SVG' : 'Blueprint: CAD PDF · SVG'}</div>
          <div class="s3-part-params">${escHtml(meta.paramSummary)}</div>
        </div>
        <span class="s3-open-btn">Open Generator ${iconSvg('arrowRight', 's3-ico-xs')}</span>
      </div>
    </div>`;
  }

  function renderSlotCard(slot) {
    return `<div class="s3-slot-card" role="button" tabindex="0" onclick="BlueprintShell.openCategory('${slot.category}', null)">
      <div class="s3-part-top">
        <div class="s3-part-head">
          <div style="min-width:0">
            <h3 class="s3-slot-title">${escHtml(slot.title)}</h3>
            <div class="mono s3-part-code">${escHtml(slot.code)}</div>
          </div>
          <span class="mono s3-badge-slot">${escHtml(slot.badgeText)}</span>
        </div>
        <div class="s3-part-art s3-slot-art">${renderCardSchematic(slot.schematicId)}</div>
      </div>
      <div class="s3-part-foot s3-slot-foot">
        <div style="min-width:0">
          <div class="s3-part-fmt">${escHtml(slot.formatLabel)}</div>
          <div class="s3-part-params">${escHtml(slot.paramSummary)}</div>
        </div>
        <span class="s3-slot-pill">Plugin Slot</span>
      </div>
    </div>`;
  }

  function renderVisualCatalogBrowser(opts) {
    const { breadcrumbs, items, plannedSlots, categoryId, subGroups } = opts;
    const isMetric = typeof unitSystem !== 'undefined' ? unitSystem === 'metric' : true;

    const filteredItems = items.filter((meta) => {
      if (state.featureFilter === 'pdf-1-1' && !meta.hasFullScaleTemplate) return false;
      if (state.featureFilter === 'code-checked' && !(meta.codeStandard && (meta.codeStandard.includes('IRC') || meta.codeStandard.includes('ISO')))) return false;
      if (state.subGroup && categoryId) {
        if (categoryId === 'templates') {
          if (state.subGroup === 'wrap-templates') return meta.category === 'metalworking' || meta.id.includes('pipe') || meta.id.includes('steel');
          if (state.subGroup === 'cut-templates') return meta.category !== 'metalworking' && !meta.id.includes('pipe');
        } else {
          const direct = meta.subGroup === state.subGroup;
          const cross = categoryId === 'carpentry' && state.subGroup === 'straight-stairs' && meta.id === 'steel-spine-stairs';
          if (!direct && !cross) return false;
        }
      }
      return true;
    });

    const filteredSlots = state.showSlots ? (plannedSlots || []).filter((slot) => {
      if (state.featureFilter === 'pdf-1-1' && !slot.badgeText.includes('1:1')) return false;
      if (state.subGroup && categoryId && categoryId !== 'templates' && slot.subGroup !== state.subGroup) return false;
      return true;
    }) : [];

    const bcHtml = breadcrumbs.map((b, i) => {
      const sep = i > 0 ? '<span class="s3-bc-sep">&gt;</span>' : '';
      return b.onclick
        ? `${sep}<button type="button" class="s3-bc-link" onclick="${b.onclick}">${escHtml(b.label)}</button>`
        : `${sep}<span class="s3-bc-cur">${escHtml(b.label)}</span>`;
    }).join('');

    const gridCls = state.denseCols === 5 ? 's3-grid s3-grid-5' : 's3-grid s3-grid-4';
    const wallHtml = (filteredItems.length || filteredSlots.length)
      ? `<div class="${gridCls}">${filteredItems.map(renderCatalogCard).join('')}${filteredSlots.map(renderSlotCard).join('')}</div>`
      : `<div class="s3-empty-card">${iconSvg('checkCircle', 's3-ico-lg')}<p>No visual templates match the active filter.</p><button type="button" class="s3-dark-btn" onclick="BlueprintShell.resetFilters()">Reset Catalog Filters</button></div>`;

    return `<div class="s3-catalog-wrap">
      <div class="s3-filter-bar">
        <nav class="s3-breadcrumbs" aria-label="Breadcrumb">${bcHtml}</nav>
        <div class="s3-filter-right">
          <button type="button" class="s3-filter-pill s3-dense-btn" onclick="BlueprintShell.toggleDenseCols()" title="Toggle 5-column dense catalog vs 4-column view">
            ${iconSvg('grid', 's3-ico-xs')}
            <span class="mono">Dense ${state.denseCols}-Col · ${filteredItems.length} Live${filteredSlots.length ? ' + ' + filteredSlots.length + ' Slots' : ''}</span>
          </button>
          <span class="s3-vdiv"></span>
          <button type="button" class="s3-filter-pill ${state.featureFilter === 'pdf-1-1' ? 'active-amber' : ''}" onclick="BlueprintShell.toggleFilter('pdf-1-1')">Scale: 1:1 Printable</button>
          <button type="button" class="s3-filter-pill ${state.featureFilter === 'code-checked' ? 'active-dark' : ''}" onclick="BlueprintShell.toggleFilter('code-checked')">Format: PDF | SVG | IRC</button>
          ${(subGroups && subGroups.length && categoryId) ? `<select class="s3-filter-select" aria-label="Filter by part sub-group" onchange="BlueprintShell.setSubGroup(this.value)">
            <option value="" ${!state.subGroup ? 'selected' : ''}>Part Type: All</option>
            ${subGroups.map((sg) => `<option value="${sg.id}" ${state.subGroup === sg.id ? 'selected' : ''}>${escHtml(sg.name)}</option>`).join('')}
          </select>` : ''}
          ${(plannedSlots && plannedSlots.length) ? `<button type="button" class="s3-filter-pill ${state.showSlots ? 'active-soft' : ''}" onclick="BlueprintShell.toggleSlots()">${state.showSlots ? 'Hide Slots' : 'Show Slots'}</button>` : ''}
          <select class="mono s3-filter-select" aria-label="Dimension units" onchange="setUnit(this.value)">
            <option value="metric" ${isMetric ? 'selected' : ''}>Units: Metric (mm)</option>
            <option value="imperial" ${!isMetric ? 'selected' : ''}>Units: Imperial (in)</option>
          </select>
        </div>
      </div>
      ${wallHtml}
    </div>`;
  }

  function renderCatalogHome() {
    const browserHtml = renderVisualCatalogBrowser({
      breadcrumbs: [
        { label: 'Catalog', onclick: 'BlueprintShell.openHome()' },
        { label: 'All Categories' },
        { label: 'Visual CAD Parts & Calculators' },
      ],
      items: BP_TOOLS,
      plannedSlots: PLANNED_SLOTS,
    });

    const standardsHtml = `<section class="s3-std-grid">
      <div class="s3-std-card"><div class="s3-std-ico">${iconSvg('ruler', 's3-ico-sm')}</div><div><h2>Lossless Dual Units</h2><p>Canonical mm geometry converts live to 1/8&quot;, 1/16&quot;, 1/32&quot; fractions with zero rounding drift.</p></div></div>
      <div class="s3-std-card"><div class="s3-std-ico">${iconSvg('printer', 's3-ico-sm')}</div><div><h2>True 1:1 Tiled PDFs</h2><p>Auto-tiles oversized jigs across US Letter or A4 with crosshairs, 10 mm laps &amp; 100mm/4&quot; ruler.</p></div></div>
      <div class="s3-std-card"><div class="s3-std-ico">${iconSvg('shield', 's3-ico-sm')}</div><div><h2>Live Code Compliance</h2><p>Instant verification against US IRC R311, R312, R507, R802, IBC &amp; ISO 9692 standards.</p></div></div>
      <div class="s3-std-card"><div class="s3-std-ico">${iconSvg('layers', 's3-ico-sm')}</div><div><h2>10-Industry Plugin Engine</h2><p>3-step registry contract built to scale cleanly to 300+ visual parts &amp; trade calculators.</p></div></div>
    </section>
    <div class="s3-assurance-bar">
      <span class="mono s3-assurance-l">VISUAL CAD CATALOG · 1:1 SCALE VECTOR ENGINE · US LETTER &amp; ISO A4 · ±0.1mm</span>
      <span class="s3-assurance-r">${iconSvg('checkCircle', 's3-ico-xs')} Vitest-Verified Geometry · Jobsite High-Contrast Ready</span>
    </div>`;

    return `<div class="s3-page-container">${browserHtml}${standardsHtml}</div>`;
  }

  function renderCategoryView(catId) {
    const cat = BP_CAT_MAP[catId];
    if (!cat) return renderCatalogHome();
    const items = getToolsByCategory(cat.id);
    const slots = getSlotsByCategory(cat.id);

    const browserHtml = renderVisualCatalogBrowser({
      breadcrumbs: [
        { label: 'Catalog', onclick: 'BlueprintShell.openHome()' },
        { label: 'All Categories', onclick: 'BlueprintShell.openHome()' },
        { label: cat.name },
      ],
      items,
      plannedSlots: slots,
      categoryId: cat.id,
      subGroups: cat.subGroups,
    });

    const slotBanner = items.length === 0 ? `<div class="s3-slot-notice">
      <div class="s3-slot-notice-l">
        ${iconSvg('wrench', 's3-ico-sm')}
        <span><strong>${escHtml(cat.name)} Plugin Slot Ready:</strong> Register new calculators under <code class="mono">category: '${cat.id}'</code> to promote planned slots into live interactive generators automatically.</span>
      </div>
      <button type="button" class="s3-dark-btn" onclick="BlueprintShell.openHome()">All Parts Catalog</button>
    </div>` : '';

    return `<div class="s3-page-container">${browserHtml}${slotBanner}</div>`;
  }

  function renderToolShellHeader(toolId) {
    const meta = BP_TOOL_MAP[toolId];
    if (!meta) return '';
    const cat = BP_CAT_MAP[meta.category];
    const siblings = getSiblingTools(meta);
    return `<div class="s3-tool-prefix">
      <nav class="s3-variant-strip" aria-label="${escHtml(cat.name)} geometry variants">
        <span class="mono s3-variant-lbl">SHAPE VARIANTS:</span>
        ${siblings.map((item) => {
          const isActive = item.id === meta.id;
          return `<button type="button" class="s3-var-pill ${isActive ? 'active' : ''}" onclick="BlueprintShell.openTool('${item.id}')">
            ${renderMiniSchematic(item.schematicId)}
            <span>${escHtml(item.shortTitle)}</span>
            ${isActive ? '<span class="s3-var-dot" aria-hidden="true"></span>' : ''}
          </button>`;
        }).join('')}
      </nav>
      <div class="s3-tool-hdr-card">
        <div class="s3-tool-hdr-top">
          <nav class="s3-breadcrumbs" aria-label="Breadcrumb">
            <button type="button" class="s3-bc-link" onclick="BlueprintShell.openHome()">Catalog</button>
            <span class="s3-bc-sep">&gt;</span>
            <button type="button" class="s3-bc-link" onclick="BlueprintShell.openCategory('${meta.category}', null)">${escHtml(cat.name)}</button>
            <span class="s3-bc-sep">&gt;</span>
            <span class="s3-bc-cur">${escHtml(meta.shortTitle)}</span>
          </nav>
          <div class="s3-tool-badges">
            <span class="mono s3-badge-dark">${escHtml(meta.code)}</span>
            <span class="s3-badge-slate">${escHtml(cat.shortName)}</span>
            ${meta.hasFullScaleTemplate ? '<span class="mono s3-badge-amber">TEMPLATE 1:1 · MULTI-PAGE PDF</span>' : '<span class="mono s3-badge-sky">CAD SVG · PDF</span>'}
            <span class="mono s3-free-txt">100% Free · No Login Required</span>
          </div>
        </div>
        <div class="s3-tool-title-row">
          <h1 class="s3-tool-h1">${escHtml(meta.title)}</h1>
          <p class="s3-tool-desc">${escHtml(meta.description)}</p>
        </div>
      </div>
    </div>`;
  }

  function renderTopBar() {
    const isMetric = typeof unitSystem !== 'undefined' ? unitSystem === 'metric' : true;
    const isJobsite = document.body.classList.contains('jobsite');
    const inTool = state.view === 'tool';
    return `<div class="s3-topbar-inner">
      <button type="button" class="s3-brand-link" onclick="BlueprintShell.openHome()">
        <span class="s3-brand-gear">${iconSvg('cog', 's3-ico-md')}</span>
        <span class="s3-brand-stack">
          <span class="s3-brand-name">TRUESCALE</span>
          <span class="mono s3-brand-sub">INDUSTRIAL</span>
        </span>
        <span class="s3-brand-div" aria-hidden="true"></span>
        <span class="s3-dir-stack">
          <span class="mono s3-dir-kicker">CAD DIRECTORY</span>
          <span class="s3-dir-title">VISUAL CAD PARTS CATALOG</span>
        </span>
      </button>

      <button type="button" class="s3-search-bar" onclick="BlueprintShell.openSearch()" aria-label="Search visual templates, parts, shapes, or dimensions">
        <span class="s3-search-ph">Search visual templates, parts, shapes, or dimensions (e.g., pipe notch, stair, rafter)...</span>
        <span class="s3-search-right">
          <kbd class="mono s3-kbd">⌘K</kbd>
          ${iconSvg('search', 's3-ico-sm')}
        </span>
      </button>

      <div class="s3-util-strip">
        <button type="button" id="btn-unit-toggle" class="s3-util-tile" onclick="setUnit('${isMetric ? 'imperial' : 'metric'}')" title="Toggle Metric (mm) vs Imperial (in)">
          <span class="s3-util-ico sky">${iconSvg('ruler', 's3-ico-xs')}</span>
          <span class="mono s3-util-lbl">${isMetric ? 'Unit: mm' : 'Unit: in'}</span>
        </button>

        ${inTool ? `
          <button type="button" id="btn-download-pdf" class="s3-util-tile s3-util-pdf" onclick="exportCompletePdf()" title="Download Complete Multi-Page Engineering PDF">
            <span class="s3-util-ico amber">${iconSvg('fileDown', 's3-ico-xs')}</span>
            <span class="s3-util-lbl">Complete PDF</span>
          </button>
          <button type="button" class="s3-util-tile s3-hide-sm" onclick="exportActiveSvg()" title="Export Vector SVG Blueprint">
            <span class="s3-util-ico sky">${iconSvg('download', 's3-ico-xs')}</span>
            <span class="s3-util-lbl">SVG Export</span>
          </button>
          <button type="button" class="s3-util-tile s3-hide-md" onclick="window.print()" title="Print Current Blueprint">
            <span class="s3-util-ico">${iconSvg('printer', 's3-ico-xs')}</span>
            <span class="s3-util-lbl">Print</span>
          </button>
        ` : `
          <button type="button" class="s3-util-tile s3-hide-sm" onclick="BlueprintShell.openCategory('templates', null)" title="Browse all 1:1 Printable PDF & SVG Templates">
            <span class="s3-util-ico amber">${iconSvg('fileDown', 's3-ico-xs')}</span>
            <span class="s3-util-lbl">1:1 PDF / SVG</span>
          </button>
        `}

        <button type="button" id="btn-jobsite" class="s3-util-tile ${isJobsite ? 'active-jobsite' : ''}" onclick="toggleJobsite()" title="Toggle Jobsite High-Contrast outdoor mode">
          <span class="s3-util-ico">${isJobsite ? iconSvg('sun', 's3-ico-xs') : iconSvg('contrast', 's3-ico-xs')}</span>
          <span class="s3-util-lbl">${isJobsite ? 'Jobsite ON' : 'Contrast'}</span>
        </button>
      </div>
    </div>`;
  }

  function renderChannelBar() {
    const activeToolId = state.view === 'tool' && typeof activeTool !== 'undefined' ? activeTool : null;
    const activeMeta = activeToolId ? BP_TOOL_MAP[activeToolId] : null;
    const activeCatId = state.view === 'category' ? state.category : (activeMeta ? activeMeta.category : 'all');

    return `<nav class="s3-channel-inner" aria-label="Industry channel tabs">
      <button type="button" class="s3-chan-tab ${state.view === 'home' ? 'active' : ''}" onclick="BlueprintShell.openHome()">
        <span>All Parts</span>
        <span class="mono s3-chan-cnt">${BP_TOOLS.length}</span>
      </button>
      ${BP_CATEGORIES.map((cat) => {
        const isActive = state.view !== 'home' && activeCatId === cat.id;
        const cnt = getToolsByCategory(cat.id).length;
        return `<button type="button" class="s3-chan-tab ${isActive ? 'active' : ''}" onclick="BlueprintShell.openCategory('${cat.id}', null)">
          <span>${escHtml(cat.shortName)}</span>
          ${cnt > 0 ? `<span class="mono s3-chan-cnt">${cnt}</span>` : ''}
        </button>`;
      }).join('')}
    </nav>`;
  }

  function renderFooter() {
    return `<footer class="s3-footer">
      <div class="s3-footer-inner">
        <div class="s3-footer-grid">
          <div>
            <button type="button" class="s3-footer-brand" onclick="BlueprintShell.openHome()">
              <span style="color:#0284C7;display:inline-flex">${iconSvg('cog', 's3-ico-sm')}</span>
              <span>TRUESCALE INDUSTRIAL</span>
            </button>
            <p class="s3-footer-txt">Visual CAD Parts Catalog and free high-precision multi-industry engineering calculators with interactive vector blueprints and 1:1 multi-page printable PDFs.</p>
          </div>
          <div>
            <h3 class="s3-footer-h3">Industry Channels</h3>
            <ul class="s3-footer-list">
              ${BP_CATEGORIES.map((c) => `<li><button type="button" onclick="BlueprintShell.openCategory('${c.id}', null)">${escHtml(c.name)}</button></li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="s3-footer-h3">Engineering Disclaimer</h3>
            <p class="s3-footer-txt">All geometry and code references (US IRC, IBC, ISO, UK Part K) are provided for planning and layout assistance. Always confirm final structural requirements locally and verify 1:1 print scale using the embedded 100 mm / 4&quot; calibration bar before cutting.</p>
          </div>
        </div>
        <div class="s3-footer-bot">
          <span class="mono">© 2026 TrueScale Industrial · Visual CAD Parts Catalog</span>
          <span>All 9 Calculators 100% Free · 1:1 Scale Vector Engine</span>
        </div>
      </div>
    </footer>`;
  }

  function renderSearchModal() {
    const backdrop = document.getElementById('bp-search-modal');
    if (!backdrop) return;
    if (!state.searchOpen) {
      backdrop.classList.remove('open');
      backdrop.innerHTML = '';
      return;
    }
    const results = searchTools(state.searchQuery);
    backdrop.classList.add('open');
    backdrop.innerHTML = `<div class="s3-search-card" onclick="event.stopPropagation()">
      <div class="s3-search-head">
        <span style="color:#0369A1;display:inline-flex">${iconSvg('search', 's3-ico-sm')}</span>
        <input id="bp-search-input" type="text" value="${escHtml(state.searchQuery)}" placeholder="Search calculators, codes (S-01, M-01), trades, or IRC standards..." oninput="BlueprintShell.onSearchInput(this.value)" />
        <button type="button" class="s3-icon-close" onclick="BlueprintShell.closeSearch()" aria-label="Close search">${iconSvg('x', 's3-ico-sm')}</button>
      </div>
      <div class="s3-search-body">
        ${results.length ? `<div class="s3-search-sec-lbl">Calculators (${results.length})</div>
          <div class="s3-search-res-list">
            ${results.map((meta) => {
              const cat = BP_CAT_MAP[meta.category];
              return `<button type="button" class="s3-search-res" onclick="BlueprintShell.openTool('${meta.id}');BlueprintShell.closeSearch()">
                <div class="s3-search-res-l">
                  <div class="s3-search-ico-box">${renderMiniSchematic(meta.schematicId)}</div>
                  <div style="min-width:0;text-align:left">
                    <div class="s3-search-res-top">
                      <span class="mono s3-badge-dark">${escHtml(meta.code)}</span>
                      <span class="s3-search-res-name">${escHtml(meta.shortTitle)}</span>
                      <span class="s3-badge-slate">${escHtml(cat.shortName)}</span>
                      ${meta.hasFullScaleTemplate ? '<span class="mono s3-badge-amber">TEMPLATE 1:1</span>' : ''}
                    </div>
                    <div class="s3-search-res-sub">${escHtml(meta.paramSummary || meta.description)}</div>
                  </div>
                </div>
                <span class="s3-search-arr">${iconSvg('arrowRight', 's3-ico-xs')}</span>
              </button>`;
            }).join('')}
          </div>`
          : `<div class="s3-search-empty">No calculators matched &ldquo;${escHtml(state.searchQuery)}&rdquo;. Try <strong>stair</strong>, <strong>pipe</strong>, <strong>M-01</strong>, or <strong>IRC</strong>.</div>`}
        <div class="s3-search-cats">
          <div class="s3-search-sec-lbl">Browse by Industry Channel</div>
          <div class="s3-search-cat-pills">
            ${BP_CATEGORIES.map((c) => `<button type="button" class="s3-search-cat-btn" onclick="BlueprintShell.openCategory('${c.id}', null);BlueprintShell.closeSearch()">${escHtml(c.name)}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  }

  function syncChrome() {
    const hdr = document.getElementById('s3-topbar');
    if (hdr) hdr.innerHTML = renderTopBar();
    const ch = document.getElementById('s3-channelbar');
    if (ch) ch.innerHTML = renderChannelBar();
    const ftr = document.getElementById('s3-footer-mount');
    if (ftr) ftr.innerHTML = renderFooter();
  }

  function pushHash(hashStr) {
    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hashStr);
      }
    } catch (_) {}
  }

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.searchOpen) window.BlueprintShell.closeSearch();
      else window.BlueprintShell.openSearch();
    } else if (e.key === 'Escape' && state.searchOpen) {
      window.BlueprintShell.closeSearch();
    }
  });

  window.BlueprintShell = {
    state,
    BP_CATEGORIES,
    BP_CAT_MAP,
    BP_TOOLS,
    BP_TOOL_MAP,
    PLANNED_SLOTS,
    syncChrome,
    renderCatalogHome,
    renderCategoryView,
    renderToolShellHeader,
    renderCardSchematic,
    renderMiniSchematic,
    openHome() {
      state.view = 'home';
      state.category = null;
      state.subGroup = '';
      if (typeof activeTool !== 'undefined') activeTool = 'home';
      pushHash('#home');
      if (typeof renderFull === 'function') renderFull();
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    openCategory(catId, subGroupId) {
      state.view = 'category';
      state.category = catId;
      state.subGroup = subGroupId || '';
      if (typeof activeTool !== 'undefined') activeTool = 'category';
      pushHash(`#category/${catId}${subGroupId ? '?group=' + subGroupId : ''}`);
      if (typeof renderFull === 'function') renderFull();
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    openTool(toolId) {
      if (toolId === 'home') { this.openHome(); return; }
      const meta = BP_TOOL_MAP[toolId];
      state.view = 'tool';
      state.category = meta ? meta.category : null;
      state.subGroup = '';
      if (typeof setTool === 'function') setTool(toolId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    toggleDenseCols() {
      state.denseCols = state.denseCols === 5 ? 4 : 5;
      if (typeof renderFull === 'function') renderFull();
    },
    toggleFilter(f) {
      state.featureFilter = state.featureFilter === f ? 'all' : f;
      if (typeof renderFull === 'function') renderFull();
    },
    toggleSlots() {
      state.showSlots = !state.showSlots;
      if (typeof renderFull === 'function') renderFull();
    },
    setSubGroup(sg) {
      state.subGroup = sg || '';
      if (state.category) pushHash(`#category/${state.category}${state.subGroup ? '?group=' + state.subGroup : ''}`);
      if (typeof renderFull === 'function') renderFull();
    },
    resetFilters() {
      state.featureFilter = 'all';
      state.showSlots = true;
      state.subGroup = '';
      if (typeof renderFull === 'function') renderFull();
    },
    openSearch() {
      state.searchOpen = true;
      state.searchQuery = '';
      renderSearchModal();
      setTimeout(() => {
        const inp = document.getElementById('bp-search-input');
        if (inp) inp.focus();
      }, 20);
    },
    closeSearch() {
      state.searchOpen = false;
      renderSearchModal();
    },
    onSearchInput(val) {
      state.searchQuery = val;
      const inp = document.getElementById('bp-search-input');
      const pos = inp ? inp.selectionStart : val.length;
      renderSearchModal();
      const inp2 = document.getElementById('bp-search-input');
      if (inp2) { inp2.focus(); try { inp2.setSelectionRange(pos, pos); } catch (_) {} }
    },
    parseInitialHash() {
      try {
        const raw = (window.location.hash || '').replace(/^#/, '');
        if (!raw || raw === 'home') { state.view = 'home'; return 'home'; }
        if (raw.startsWith('category/')) {
          const rest = raw.slice('category/'.length);
          const [catId, qs] = rest.split('?');
          if (BP_CAT_MAP[catId]) {
            state.view = 'category';
            state.category = catId;
            if (qs) {
              const m = qs.match(/(?:^|&)group=([^&]+)/);
              if (m) state.subGroup = decodeURIComponent(m[1]);
            }
            return 'category';
          }
        }
        if (BP_TOOL_MAP[raw]) {
          state.view = 'tool';
          state.category = BP_TOOL_MAP[raw].category;
          return raw;
        }
        if (raw === 'pipe-notching-calculator') {
          state.view = 'tool';
          state.category = 'metalworking';
          return 'pipe-notching-fishmouth';
        }
      } catch (_) {}
      state.view = 'home';
      return 'home';
    },
  };
})();
