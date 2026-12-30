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
      shortTitle: 'Straight Stairs & IRC',
      title: 'Straight Stair Stringer & IRC R311.7 Calculator',
      description: 'Full Blocklayer straight stair geometry, floor opening & headroom, stringer throat, running tape marks, 1:1 jig & US IRC / IBC / UK Part K verification.',
      paramSummary: 'Total Rise · Going · Headroom',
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
      shortTitle: 'Spiral Stairs',
      title: 'Spiral Staircase & 1:1 Wedge Tread Calculator',
      description: 'Complete Blocklayer spiral stair layout with walkline width, 1:1 wedge tread jig, 4-column running measurements, handrail rolling radius & IRC R311.7.10.1 checks.',
      paramSummary: 'Diameter · Rise · Rotation',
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
      paramSummary: 'Span · Width · 4" Sphere',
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
      paramSummary: 'Wall W×H · Openings · FFD',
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
      shortTitle: 'Pipe Notching',
      title: 'Pipe Notching & Fishmouth 1:1 Wrap Calculator',
      description: '360° cylindrical saddle intersection curve for TIG/MIG coping with branch/header OD, wall thickness, eccentric offset, weld gap & printable 1:1 wrap template.',
      paramSummary: 'Main OD · Branch OD · Angle θ',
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
      paramSummary: 'Rise · Spine Tube · Weld Cut',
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
      paramSummary: 'Span · Pitch · Hip & Jacks',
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
      paramSummary: 'Run · Pitch · Seat Cut · HAP',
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
      paramSummary: 'Length × Width · Joist · Cost',
      codeStandard: 'IRC R507',
      hasFullScaleTemplate: false,
      tags: ['deck', 'joist', 'beam', 'footing', 'lumber', 'cost', 'bom', 'irc'],
    },
  ];

  const PLANNED_SLOTS = [
    { id: 'slot-square-tube-bend', code: 'M-03', title: 'Square Tube 90° Bend', category: 'metalworking', subGroup: 'tube-notching', schematicId: 'square-tube-bend', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Width W, Radius R, Wall t', badgeText: '1:1 SLOT' },
    { id: 'slot-square-to-round', code: 'M-04', title: 'Square-to-Round Transition', category: 'metalworking', subGroup: 'transitions-cones', schematicId: 'square-to-round', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Base W1×W2, Top OD, H', badgeText: '1:1 SLOT' },
    { id: 'slot-eccentric-cone', code: 'M-05', title: 'Eccentric Cone / Hopper', category: 'metalworking', subGroup: 'transitions-cones', schematicId: 'cone-transition', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Top OD, Base OD, Offset, H', badgeText: '1:1 SLOT' },
    { id: 'slot-segmented-elbow', code: 'M-06', title: 'Segmented Elbow Bend', category: 'metalworking', subGroup: 'tube-notching', schematicId: 'segmented-elbow', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Radius R, OD, Segments N', badgeText: '1:1 SLOT' },
    { id: 'slot-structural-base-plate', code: 'M-07', title: 'Structural Base Plate', category: 'metalworking', subGroup: 'steel-fabrication', schematicId: 'structural-base-plate', formatLabel: 'Blueprint: PDF · Cut List', paramSummary: 'Plate W×L, Gusset H, Bolts', badgeText: 'CAD SLOT' },
    { id: 'slot-sheet-metal-box', code: 'M-08', title: 'Sheet Metal Box / Tray', category: 'metalworking', subGroup: 'transitions-cones', schematicId: 'sheet-metal-box', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Length L, Width W, Depth D', badgeText: '1:1 SLOT' },
    { id: 'slot-dovetail-joint', code: 'F-02', title: 'Dovetail Joint Template', category: 'framing', subGroup: 'wall-framing', schematicId: 'dovetail-joint', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'Width W, Pitch P, Pin Angle', badgeText: '1:1 SLOT' },
    { id: 'slot-bolt-circle-flange', code: 'K-01', title: 'Bolt Circle Plate (Flange)', category: 'mechanical', subGroup: 'flanges-plates', schematicId: 'bolt-circle-flange', formatLabel: 'Template: 1:1 PDF · SVG', paramSummary: 'OD, PCD, Hole Dia d, Count n', badgeText: '1:1 SLOT' },
    { id: 'slot-pulley-belt-drive', code: 'K-02', title: 'Pulley & Belt Drive RPM', category: 'mechanical', subGroup: 'pulleys-gears', schematicId: 'pulley-drive', formatLabel: 'Blueprint: PDF · Formula', paramSummary: 'Center C, D1, D2, Belt L', badgeText: 'CAD SLOT' },
    { id: 'slot-concrete-slab-rebar', code: 'C-01', title: 'Concrete Slab & Rebar Grid', category: 'concrete', subGroup: 'slabs-footings', schematicId: 'concrete-slab', formatLabel: 'Blueprint: PDF · BOM', paramSummary: 'L×W×Depth, Bar OC, Yards', badgeText: 'CAD SLOT' },
    { id: 'slot-cable-voltage-drop', code: 'E-01', title: 'Cable Sizing & Voltage Drop', category: 'electrical', subGroup: 'cables-conduit', schematicId: 'cable-sizing', formatLabel: 'Spec Sheet: NEC · PDF', paramSummary: 'Amps, Length, AWG, % Drop', badgeText: 'NEC SLOT' },
    { id: 'slot-flanged-t-pipe', code: 'H-01', title: 'Flanged T-Pipe & Duct Sizing', category: 'hvac', subGroup: 'ducts-airflow', schematicId: 'flanged-t-pipe', formatLabel: 'Template: 1:1 PDF · Flow', paramSummary: 'Flange OD, Run L, Branch H', badgeText: '1:1 SLOT' },
    { id: 'slot-arc-layout', code: 'G-01', title: 'Large-Radius Arc & Chord', category: 'geometry', subGroup: 'arcs-angles', schematicId: 'hvac-duct', formatLabel: 'Template: 1:1 PDF · Offsets', paramSummary: 'Chord C, Sagitta H, Radius R', badgeText: '1:1 SLOT' },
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

  function renderMiniSchematic(id) {
    const ink = '#1E293B', fill = '#E2EDF8', accent = '#0284C7';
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
      const tr = [0, 1, 2, 3].map((i) => `<line x1="${7 + i * 6.5}" y1="${20 - i * 4.5}" x2="${14 + i * 6.5}" y2="${20 - i * 4.5}" stroke="${accent}" stroke-width="1.6"/>`).join('');
      body = `<line x1="6" y1="23" x2="32" y2="5" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>${tr}`;
    } else if (id === 'baluster-spacing') {
      const bs = [8, 14, 20, 26, 32].map((x) => `<line x1="${x}" y1="6" x2="${x}" y2="22" stroke="${ink}" stroke-width="1.3"/>`).join('');
      body = `<line x1="4" y1="6" x2="36" y2="6" stroke="${ink}" stroke-width="2"/><line x1="4" y1="22" x2="36" y2="22" stroke="${ink}" stroke-width="2"/>${bs}<circle cx="17" cy="14" r="2.2" fill="none" stroke="${accent}" stroke-width="1.2"/>`;
    } else if (id === 'wall-panel') {
      const ls = [10, 16, 22, 28].map((x) => `<line x1="${x}" y1="4" x2="${x}" y2="24" stroke="${ink}" stroke-width="1"/>`).join('');
      body = `<rect x="4" y="4" width="32" height="20" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>${ls}<rect x="14" y="9" width="12" height="9" fill="#FFF" stroke="${accent}" stroke-width="1.3"/>`;
    } else if (id === 'pipe-notching') {
      body = `<rect x="4" y="13" width="32" height="9" rx="2" fill="${fill}" stroke="${ink}" stroke-width="1.4"/><path d="M18 13 L25 4 L32 6 L25 15 Q21.5 17 18 13 Z" fill="#FFF" stroke="${ink}" stroke-width="1.3"/><path d="M18 13 Q21.5 17 25 15" fill="none" stroke="${accent}" stroke-width="1.6"/>`;
    } else if (id === 'hip-roof') {
      body = `<polygon points="4,22 20,5 36,22" fill="${fill}" stroke="${ink}" stroke-width="1.4"/><line x1="20" y1="5" x2="12" y2="22" stroke="${ink}" stroke-width="1"/><line x1="20" y1="5" x2="28" y2="22" stroke="${ink}" stroke-width="1"/><line x1="20" y1="5" x2="20" y2="22" stroke="${accent}" stroke-width="1.2" stroke-dasharray="2 1"/>`;
    } else if (id === 'rafter-birdsmouth') {
      body = `<rect x="12" y="17" width="8" height="7" fill="${fill}" stroke="${ink}" stroke-width="1.3"/><path d="M5 19 L28 5 L34 9 L20 17 L14 17 L14 21 L7 23 Z" fill="${fill}" stroke="${ink}" stroke-width="1.4"/><circle cx="15" cy="17" r="2.2" fill="none" stroke="${accent}" stroke-width="1.3"/>`;
    } else if (id === 'deck-plans') {
      const js = [11, 17, 23, 29].map((x) => `<line x1="${x}" y1="5" x2="${x}" y2="23" stroke="${ink}" stroke-width="1"/>`).join('');
      body = `<rect x="5" y="5" width="30" height="18" fill="${fill}" stroke="${ink}" stroke-width="1.4"/>${js}<line x1="5" y1="18" x2="35" y2="18" stroke="${accent}" stroke-width="1.4"/>`;
    } else {
      body = `<rect x="6" y="6" width="28" height="16" rx="2" fill="${fill}" stroke="${ink}" stroke-width="1.4"/><line x1="6" y1="22" x2="34" y2="6" stroke="${accent}" stroke-width="1.2" stroke-dasharray="2 1.5"/>`;
    }
    return `<svg viewBox="0 0 40 28" class="s3-mini-svg" aria-hidden="true">${body}</svg>`;
  }

  function renderCardSchematic(id) {
    const ink = '#334155', dark = '#1E293B', shade = '#DCE8F5', shadeDeep = '#C7DAEE', light = '#F1F5F9', dim = '#475569', accent = '#0284C7';
    let inner = '';
    if (id === 'pipe-notching') {
      inner = `<g>
        <path d="M46 78 L156 30 L172 52 L62 100 Z" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="54" cy="89" rx="11" ry="16" transform="rotate(-24 54 89)" fill="${light}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="54" cy="89" rx="7" ry="11" transform="rotate(-24 54 89)" fill="#FFF" stroke="${ink}" stroke-width="1.1"/>
        <ellipse cx="164" cy="41" rx="10" ry="15" transform="rotate(-24 164 41)" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <path d="M90 59 Q106 67 125 44 Q112 37 90 59 Z" fill="#FFF" stroke="${dark}" stroke-width="1.5"/>
        <path d="M90 59 Q108 72 125 44" fill="none" stroke="${accent}" stroke-width="1.8"/>
        <line x1="94" y1="32" x2="104" y2="50" stroke="${dim}" stroke-width="0.9"/>
        <text x="86" y="27" fill="${dark}" font-size="9.5" font-weight="600" font-family="sans-serif">Angle θ</text>
        <line x1="34" y1="88" x2="45" y2="92" stroke="${dim}" stroke-width="0.9"/>
        <text x="20" y="96" fill="${dark}" font-size="9.5" font-weight="600" font-family="sans-serif">OD</text>
        <line x1="126" y1="68" x2="148" y2="79" stroke="${dim}" stroke-width="0.9"/>
        <text x="150" y="83" fill="${dark}" font-size="9.5" font-weight="600" font-family="sans-serif">Depth d</text>
      </g>`;
    } else if (id === 'stair-stringer') {
      inner = `<g>
        <line x1="22" y1="108" x2="196" y2="108" stroke="${dim}" stroke-width="1"/>
        <path d="M44 108 L44 92 L68 92 L68 76 L92 76 L92 60 L116 60 L116 44 L140 44 L140 28 L164 28 L164 42 L74 108 Z" fill="${shade}" stroke="${dark}" stroke-width="1.5" stroke-linejoin="round"/>
        <line x1="44" y1="108" x2="140" y2="28" stroke="${accent}" stroke-width="1.1" stroke-dasharray="4 2.5"/>
        <path d="M84 108 A40 40 0 0 0 74 84" fill="none" stroke="${ink}" stroke-width="1"/>
        <text x="90" y="101" fill="${dark}" font-size="9.5" font-weight="600" font-family="sans-serif">Pitch Angle θ</text>
        <line x1="68" y1="58" x2="92" y2="58" stroke="${dim}" stroke-width="0.9"/>
        <text x="80" y="53" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Run G</text>
        <line x1="34" y1="92" x2="34" y2="108" stroke="${dim}" stroke-width="0.9"/>
        <text x="12" y="103" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Rise R</text>
        <line x1="176" y1="28" x2="176" y2="108" stroke="${dim}" stroke-width="1"/>
        <line x1="168" y1="28" x2="180" y2="28" stroke="${dim}" stroke-width="0.9"/>
        <text x="180" y="72" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Rise H</text>
      </g>`;
    } else if (id === 'spiral-stair') {
      const steps = Array.from({ length: 10 }, (_, i) => {
        const a1 = ((-130 + i * 26) * Math.PI) / 180, a2 = ((-130 + (i + 1) * 26) * Math.PI) / 180, yOff = i * 3.4;
        const x1 = (102 + Math.cos(a1) * 44).toFixed(1), y1 = (88 - yOff + Math.sin(a1) * 22).toFixed(1);
        const x2 = (102 + Math.cos(a2) * 44).toFixed(1), y2 = (88 - yOff + Math.sin(a2) * 22).toFixed(1);
        return `<polygon points="102,${(88 - yOff).toFixed(1)} ${x1},${y1} ${x2},${y2}" fill="${i % 2 === 0 ? shade : '#FFF'}" stroke="${dark}" stroke-width="1.1"/>`;
      }).join('');
      inner = `<g>
        <ellipse cx="102" cy="74" rx="46" ry="28" fill="${light}" stroke="${ink}" stroke-width="1.2"/>
        ${steps}
        <rect x="98" y="22" width="8" height="86" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="102" cy="22" rx="4" ry="2" fill="#FFF" stroke="${dark}" stroke-width="1.1"/>
        <line x1="56" y1="112" x2="148" y2="112" stroke="${dim}" stroke-width="0.9"/>
        <text x="102" y="123" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Diameter D</text>
        <line x1="158" y1="42" x2="158" y2="86" stroke="${accent}" stroke-width="1"/>
        <text x="163" y="67" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Rise H</text>
        <text x="138" y="28" fill="${dark}" font-size="8.5" font-weight="600" font-family="sans-serif">Step Angle θ</text>
      </g>`;
    } else if (id === 'steel-spine-stair') {
      const treads = [0, 1, 2, 3, 4].map((i) => {
        const tx = 48 + i * 24, ty = 90 - i * 15;
        return `<path d="M${tx + 12} ${ty + 10} L${tx + 12} ${ty} L${tx + 24} ${ty}" fill="none" stroke="${dark}" stroke-width="1.3"/><rect x="${tx}" y="${ty - 4}" width="28" height="4.5" fill="#FFF" stroke="${dark}" stroke-width="1.2"/>`;
      }).join('');
      inner = `<g>
        <line x1="18" y1="108" x2="200" y2="108" stroke="${dim}" stroke-width="1"/>
        <path d="M40 108 L158 26 L174 26 L174 38 L62 108 Z" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.5"/>
        ${treads}
        <line x1="158" y1="26" x2="158" y2="62" stroke="${accent}" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="163" y="60" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">HSS Spine</text>
        <text x="108" y="122" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Angle θ · Weld Cut Jig</text>
      </g>`;
    } else if (id === 'baluster-spacing') {
      const bs = [56, 78, 100, 122, 144, 166].map((x) => `<rect x="${x - 3}" y="39" width="6" height="53" fill="#FFF" stroke="${dark}" stroke-width="1.1"/>`).join('');
      inner = `<g>
        <rect x="24" y="24" width="14" height="84" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <rect x="182" y="24" width="14" height="84" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <rect x="38" y="32" width="144" height="7" fill="${shade}" stroke="${dark}" stroke-width="1.3"/>
        <rect x="38" y="92" width="144" height="7" fill="${shade}" stroke="${dark}" stroke-width="1.3"/>
        ${bs}
        <circle cx="89" cy="65" r="8" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
        <text x="89" y="68" fill="#92400E" font-size="8" font-weight="700" text-anchor="middle" font-family="monospace">&lt;4&quot;</text>
        <line x1="38" y1="16" x2="182" y2="16" stroke="${dim}" stroke-width="1"/>
        <text x="110" y="12" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Opening Span L · Equal OC</text>
      </g>`;
    } else if (id === 'wall-panel') {
      const ls = [50, 70, 90, 110, 130, 150, 170].map((x) => `<line x1="${x}" y1="22" x2="${x}" y2="104" stroke="${ink}" stroke-width="1"/>`).join('');
      inner = `<g>
        <rect x="30" y="22" width="160" height="82" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        ${ls}
        <rect x="82" y="38" width="52" height="36" fill="#FFF" stroke="${accent}" stroke-width="1.4"/>
        <line x1="82" y1="38" x2="134" y2="74" stroke="${accent}" stroke-width="0.8" stroke-dasharray="3 2"/>
        <text x="108" y="59" fill="${dark}" font-size="8.5" font-weight="600" text-anchor="middle" font-family="sans-serif">Opening</text>
        <line x1="30" y1="115" x2="190" y2="115" stroke="${dim}" stroke-width="0.9"/>
        <text x="110" y="126" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Wall Width W × Height H</text>
      </g>`;
    } else if (id === 'hip-roof') {
      const cs = [90, 110, 130].map((x) => `<line x1="${x}" y1="34" x2="${x}" y2="96" stroke="${ink}" stroke-width="0.95"/>`).join('');
      inner = `<g>
        <polygon points="28,84 74,34 146,34 192,84 110,108" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <line x1="74" y1="34" x2="146" y2="34" stroke="${dark}" stroke-width="2.2"/>
        <line x1="28" y1="84" x2="74" y2="34" stroke="${accent}" stroke-width="1.6"/>
        <line x1="192" y1="84" x2="146" y2="34" stroke="${accent}" stroke-width="1.6"/>
        <line x1="110" y1="108" x2="74" y2="34" stroke="${dark}" stroke-width="1.3"/>
        <line x1="110" y1="108" x2="146" y2="34" stroke="${dark}" stroke-width="1.3"/>
        ${cs}
        <text x="44" y="34" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Pitch θ</text>
        <text x="150" y="30" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Span L</text>
        <text x="110" y="123" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Hip · Common · Jack Rafters</text>
      </g>`;
    } else if (id === 'rafter-birdsmouth') {
      inner = `<g>
        <rect x="64" y="68" width="28" height="36" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <path d="M28 86 L168 20 L184 36 L92 80 L92 68 L72 68 L72 82 L38 98 Z" fill="${shade}" stroke="${dark}" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="82" cy="72" r="17" fill="none" stroke="${accent}" stroke-width="1.3" stroke-dasharray="3.5 2"/>
        <text x="116" y="84" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Seat Cut · HAP</text>
        <text x="158" y="60" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Pitch θ</text>
        <text x="110" y="122" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">1:1 Birdsmouth Cut Jig</text>
      </g>`;
    } else if (id === 'deck-plans') {
      const js = [50, 70, 90, 110, 130, 150, 170].map((x) => `<line x1="${x}" y1="24" x2="${x}" y2="98" stroke="${ink}" stroke-width="1"/>`).join('');
      const ps = [52, 110, 168].map((cx) => `<circle cx="${cx}" cy="77.5" r="5.5" fill="#FFF" stroke="${dark}" stroke-width="1.3"/>`).join('');
      inner = `<g>
        <rect x="30" y="24" width="160" height="74" fill="${shade}" stroke="${dark}" stroke-width="1.5"/>
        ${js}<rect x="30" y="74" width="160" height="7" fill="${shadeDeep}" stroke="${accent}" stroke-width="1.2"/>${ps}
        <line x1="30" y1="15" x2="190" y2="15" stroke="${dim}" stroke-width="1"/>
        <text x="110" y="12" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Deck Length L × Width W</text>
        <text x="110" y="116" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Joists · Beam · Footings · BOM</text>
      </g>`;
    } else if (id === 'square-tube-bend') {
      inner = `<g>
        <polygon points="74,26 146,54 146,72 94,52 94,104 74,94" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <polygon points="74,26 86,20 158,48 146,54" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
        <polygon points="146,54 158,48 158,66 146,72" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.3"/>
        <rect x="149" y="54" width="6" height="10" fill="#FFF" stroke="${ink}" stroke-width="0.9"/>
        <line x1="74" y1="26" x2="94" y2="52" stroke="${accent}" stroke-width="1.3" stroke-dasharray="3 2"/>
        <text x="122" y="30" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Radius R</text>
        <text x="108" y="84" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Angle 90°</text>
        <text x="82" y="118" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Width W</text>
      </g>`;
    } else if (id === 'square-to-round') {
      inner = `<g>
        <polygon points="84,36 136,36 160,86 110,104 60,86" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <line x1="84" y1="36" x2="110" y2="104" stroke="${ink}" stroke-width="1.1"/>
        <line x1="136" y1="36" x2="110" y2="104" stroke="${ink}" stroke-width="1.1"/>
        <ellipse cx="110" cy="36" rx="26" ry="9" fill="${light}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="110" cy="36" rx="19" ry="6" fill="#FFF" stroke="${ink}" stroke-width="1"/>
        <text x="110" y="21" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Round OD</text>
        <line x1="170" y1="36" x2="170" y2="88" stroke="${dim}" stroke-width="0.9"/>
        <text x="175" y="65" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Height H</text>
        <text x="58" y="116" fill="${dark}" font-size="8.5" font-weight="600" font-family="sans-serif">Square W1×W2</text>
      </g>`;
    } else if (id === 'cone-transition') {
      inner = `<g>
        <polygon points="106,30 146,30 132,96 72,96" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="126" cy="30" rx="20" ry="6" fill="${light}" stroke="${dark}" stroke-width="1.3"/>
        <ellipse cx="102" cy="96" rx="30" ry="9" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <line x1="126" y1="30" x2="102" y2="96" stroke="${accent}" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="126" y="19" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Top OD</text>
        <text x="32" y="54" fill="${dark}" font-size="8.5" font-weight="600" font-family="sans-serif">Offset</text>
        <line x1="158" y1="30" x2="158" y2="96" stroke="${dim}" stroke-width="0.9"/>
        <text x="163" y="66" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">H</text>
        <text x="102" y="118" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Base OD</text>
      </g>`;
    } else if (id === 'dovetail-joint') {
      inner = `<g>
        <polygon points="50,36 108,64 108,108 50,80" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <polygon points="108,64 166,36 166,80 108,108" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <polygon points="50,36 66,28 118,54 108,64" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
        <polygon points="108,64 118,54 150,28 166,36" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
        <polygon points="108,64 118,60 118,72 108,78" fill="#FFF" stroke="${dark}" stroke-width="1.1"/>
        <polygon points="108,82 118,78 118,90 108,96" fill="#FFF" stroke="${dark}" stroke-width="1.1"/>
        <text x="108" y="21" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Pin Angle 1:7</text>
        <text x="48" y="106" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Width W</text>
        <text x="134" y="108" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Pitch P</text>
      </g>`;
    } else if (id === 'bolt-circle-flange') {
      const hs = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
        const r = (d * Math.PI) / 180;
        return `<circle cx="${(110 + Math.cos(r) * 30).toFixed(1)}" cy="${(64 + Math.sin(r) * 30).toFixed(1)}" r="4" fill="#FFF" stroke="${dark}" stroke-width="1.2"/>`;
      }).join('');
      inner = `<g>
        <circle cx="110" cy="64" r="42" fill="${shade}" stroke="${dark}" stroke-width="1.5"/>
        <circle cx="110" cy="64" r="30" fill="none" stroke="${accent}" stroke-width="1.1" stroke-dasharray="4 2.5"/>
        <circle cx="110" cy="64" r="16" fill="#FFF" stroke="${dark}" stroke-width="1.4"/>
        ${hs}
        <text x="44" y="28" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">OD</text>
        <text x="158" y="28" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">PCD</text>
        <text x="158" y="106" fill="${dark}" font-size="8.5" font-weight="600" font-family="sans-serif">Center Bore</text>
        <text x="26" y="106" fill="${dark}" font-size="8.5" font-weight="600" font-family="sans-serif">Hole Count n</text>
      </g>`;
    } else if (id === 'pulley-drive') {
      inner = `<g>
        <circle cx="68" cy="66" r="28" fill="${shade}" stroke="${dark}" stroke-width="1.5"/>
        <circle cx="68" cy="66" r="19" fill="${light}" stroke="${ink}" stroke-width="1.1"/>
        <circle cx="68" cy="66" r="6" fill="#FFF" stroke="${dark}" stroke-width="1.3"/>
        <circle cx="158" cy="66" r="16" fill="${shade}" stroke="${dark}" stroke-width="1.5"/>
        <circle cx="158" cy="66" r="5" fill="#FFF" stroke="${dark}" stroke-width="1.2"/>
        <line x1="68" y1="38" x2="158" y2="50" stroke="${dark}" stroke-width="1.8"/>
        <line x1="68" y1="94" x2="158" y2="82" stroke="${dark}" stroke-width="1.8"/>
        <line x1="68" y1="22" x2="158" y2="22" stroke="${accent}" stroke-width="1"/>
        <line x1="68" y1="20" x2="68" y2="66" stroke="${dim}" stroke-width="0.7" stroke-dasharray="2 2"/>
        <line x1="158" y1="20" x2="158" y2="66" stroke="${dim}" stroke-width="0.7" stroke-dasharray="2 2"/>
        <text x="113" y="18" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Center Distance C</text>
        <text x="113" y="114" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Belt Length L · D1 / D2</text>
      </g>`;
    } else if (id === 'segmented-elbow') {
      inner = `<g>
        <path d="M58 104 L58 76 Q58 34 108 34 L144 34 L144 68 L112 68 Q94 68 94 82 L94 104 Z" fill="${shade}" stroke="${dark}" stroke-width="1.5"/>
        <line x1="60" y1="74" x2="94" y2="82" stroke="${accent}" stroke-width="1.2"/>
        <line x1="72" y1="48" x2="100" y2="71" stroke="${accent}" stroke-width="1.2"/>
        <line x1="106" y1="34" x2="112" y2="68" stroke="${accent}" stroke-width="1.2"/>
        <ellipse cx="144" cy="51" rx="7" ry="17" fill="${light}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="76" cy="104" rx="18" ry="6" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <text x="26" y="42" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Radius R</text>
        <text x="158" y="54" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">OD</text>
        <text x="118" y="102" fill="${dark}" font-size="8.5" font-weight="600" font-family="sans-serif">Segments N</text>
      </g>`;
    } else if (id === 'structural-base-plate') {
      inner = `<g>
        <polygon points="56,88 110,64 164,88 110,114" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <polygon points="56,88 110,114 110,120 56,94" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.2"/>
        <polygon points="110,114 164,88 164,94 110,120" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
        <rect x="94" y="28" width="32" height="58" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <polygon points="94,54 74,84 94,84" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
        <polygon points="126,54 146,84 126,84" fill="${light}" stroke="${dark}" stroke-width="1.2"/>
        <ellipse cx="76" cy="90" rx="4.5" ry="2.5" fill="#FFF" stroke="${dark}" stroke-width="1.2"/>
        <ellipse cx="144" cy="90" rx="4.5" ry="2.5" fill="#FFF" stroke="${dark}" stroke-width="1.2"/>
        <text x="24" y="64" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Plate W×L</text>
        <text x="148" y="54" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Gusset H</text>
      </g>`;
    } else if (id === 'sheet-metal-box') {
      inner = `<g>
        <rect x="66" y="42" width="88" height="44" fill="${shade}" stroke="${dark}" stroke-width="1.4" stroke-dasharray="4 2"/>
        <rect x="66" y="22" width="88" height="20" fill="${light}" stroke="${dark}" stroke-width="1.3"/>
        <rect x="66" y="86" width="88" height="20" fill="${light}" stroke="${dark}" stroke-width="1.3"/>
        <rect x="44" y="42" width="22" height="44" fill="${light}" stroke="${dark}" stroke-width="1.3"/>
        <rect x="154" y="42" width="22" height="44" fill="${light}" stroke="${dark}" stroke-width="1.3"/>
        <polygon points="56,30 66,22 66,42 56,42" fill="${shadeDeep}" stroke="${accent}" stroke-width="1.1"/>
        <polygon points="154,22 164,30 164,42 154,42" fill="${shadeDeep}" stroke="${accent}" stroke-width="1.1"/>
        <text x="110" y="122" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Length L · Width W · Depth D</text>
      </g>`;
    } else if (id === 'flanged-t-pipe') {
      inner = `<g>
        <rect x="52" y="58" width="116" height="30" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="52" cy="73" rx="10" ry="22" fill="${light}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="52" cy="73" rx="5" ry="12" fill="#FFF" stroke="${ink}" stroke-width="1.1"/>
        <ellipse cx="168" cy="73" rx="10" ry="22" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.4"/>
        <rect x="96" y="28" width="28" height="36" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="110" cy="28" rx="22" ry="8" fill="${light}" stroke="${dark}" stroke-width="1.4"/>
        <ellipse cx="110" cy="28" rx="13" ry="4.5" fill="#FFF" stroke="${ink}" stroke-width="1"/>
        <text x="150" y="42" fill="${dark}" font-size="9" font-weight="600" font-family="sans-serif">Branch H</text>
        <text x="110" y="114" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Flange OD · Run L</text>
      </g>`;
    } else if (id === 'concrete-slab') {
      inner = `<g>
        <polygon points="36,78 110,44 184,78 110,110" fill="${shade}" stroke="${dark}" stroke-width="1.4"/>
        <polygon points="36,78 110,110 110,120 36,88" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.3"/>
        <polygon points="110,110 184,78 184,88 110,120" fill="${light}" stroke="${dark}" stroke-width="1.3"/>
        <line x1="60" y1="67" x2="134" y2="99" stroke="${accent}" stroke-width="1.1"/>
        <line x1="86" y1="55" x2="160" y2="87" stroke="${accent}" stroke-width="1.1"/>
        <line x1="60" y1="88" x2="134" y2="55" stroke="${accent}" stroke-width="1.1"/>
        <line x1="86" y1="99" x2="160" y2="67" stroke="${accent}" stroke-width="1.1"/>
        <text x="110" y="30" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Slab L × W · Rebar OC Grid</text>
      </g>`;
    } else if (id === 'cable-sizing') {
      inner = `<g>
        <rect x="34" y="48" width="84" height="32" rx="4" fill="${shadeDeep}" stroke="${dark}" stroke-width="1.5"/>
        <path d="M118 54 C146 54, 152 38, 182 38" fill="none" stroke="${dark}" stroke-width="4"/>
        <path d="M118 64 L182 64" fill="none" stroke="${accent}" stroke-width="4"/>
        <path d="M118 74 C146 74, 152 90, 182 90" fill="none" stroke="${ink}" stroke-width="4"/>
        <path d="M74 52 L66 65 L75 65 L70 76 L84 61 L75 61 Z" fill="#F59E0B" stroke="#92400E" stroke-width="0.8"/>
        <text x="110" y="114" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">AWG / mm² · NEC Voltage Drop</text>
      </g>`;
    } else {
      inner = `<g>
        <path d="M36 92 A120 120 0 0 1 184 92" fill="none" stroke="${dark}" stroke-width="1.8"/>
        <line x1="36" y1="92" x2="184" y2="92" stroke="${ink}" stroke-width="1.2" stroke-dasharray="4 2"/>
        <line x1="110" y1="62" x2="110" y2="92" stroke="${accent}" stroke-width="1.4"/>
        <text x="110" y="48" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Radius R · Sagitta H</text>
        <text x="110" y="112" fill="${dark}" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Chord Length C</text>
      </g>`;
    }
    return `<svg viewBox="0 0 220 132" class="s3-card-svg" aria-hidden="true">${inner}</svg>`;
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
          <div class="mono s3-part-fmt">${meta.hasFullScaleTemplate ? 'Template: 1:1 PDF · SVG' : 'CAD PDF · SVG · BOM'}</div>
          <div class="mono s3-part-params">${escHtml(meta.paramSummary)}</div>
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
          <div class="mono s3-part-fmt">${escHtml(slot.formatLabel)}</div>
          <div class="mono s3-part-params">${escHtml(slot.paramSummary)}</div>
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
