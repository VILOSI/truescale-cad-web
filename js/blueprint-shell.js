/* TrueScale Blueprint — Swiss Blueprint × Visual CAD Catalog Shell (Uncompressed)
 * Matches the 2640dbac multi-industry web structure:
 * - Sticky Drafting Navy TopBar with ⌘K Fuzzy Search, Metric/Imperial & Jobsite Mode
 * - Collapsible 3-Level Left Industry Tree Sidebar (10 Trade Libraries, 300+ slot ready)
 * - High-Density 4-Col / 3-Col Visual CAD Catalog with pure-SVG Technical Schematics
 * - Sibling Variant Switcher Strip & Compact Engineering Header for all 9 live calculators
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

  const BP_TOOL_MAP = Object.fromEntries(BP_TOOLS.map((t) => [t.id, t]));

  const state = {
    view: 'home', // 'home' | 'category' | 'tool'
    category: null,
    subGroup: null,
    featureFilter: 'all', // 'all' | 'pdf-1-1' | 'code-checked'
    denseCols: 4, // 4 | 3
    expanded: { carpentry: true, metalworking: true },
    mobileSidebarOpen: false,
    sidebarCollapsed: false,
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

  function getToolsBySubGroup(catId, sgId) {
    const catItems = getToolsByCategory(catId);
    if (catId === 'templates') {
      if (sgId === 'wrap-templates') return catItems.filter((m) => m.category === 'metalworking' || m.id.includes('pipe') || m.id.includes('steel'));
      if (sgId === 'cut-templates') return catItems.filter((m) => m.category !== 'metalworking' && !m.id.includes('pipe'));
    }
    return catItems.filter((m) => {
      if (m.subGroup === sgId) return true;
      if (catId === 'carpentry' && sgId === 'straight-stairs' && m.id === 'steel-spine-stairs') return true;
      return false;
    });
  }

  function getSiblingTools(meta) {
    if (!meta) return [];
    const sameCat = getToolsByCategory(meta.category);
    if (sameCat.length >= 2) return sameCat;
    const extras = BP_TOOLS.filter((m) => m.id !== meta.id).slice(0, 4);
    return sameCat.concat(extras);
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
    const c = cls || 'bp-ico';
    const base = `class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    switch (name) {
      case 'compass': return `<svg ${base}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`;
      case 'stairs': return `<svg ${base}><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`;
      case 'cylinder': return `<svg ${base}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/></svg>`;
      case 'home': return `<svg ${base}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
      case 'grid': return `<svg ${base}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`;
      case 'printer': return `<svg ${base}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>`;
      case 'layers': return `<svg ${base}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
      case 'cog': return `<svg ${base}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`;
      case 'zap': return `<svg ${base}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
      case 'wind': return `<svg ${base}><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`;
      case 'search': return `<svg ${base}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
      case 'sliders': return `<svg ${base}><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>`;
      case 'shield': return `<svg ${base}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`;
      case 'menu': return `<svg ${base}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`;
      case 'chevDown': return `<svg ${base}><path d="m6 9 6 6 6-6"/></svg>`;
      case 'chevRight': return `<svg ${base}><path d="m9 18 6-6-6-6"/></svg>`;
      case 'arrowRight': return `<svg ${base}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
      case 'x': return `<svg ${base}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
      case 'checkCircle': return `<svg ${base}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
      case 'contrast': return `<svg ${base}><circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/></svg>`;
      default: return `<svg ${base}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
    }
  }

  function renderMiniSchematic(id) {
    const navy = '#0F4C81', fill = '#E0F2FE', orange = '#EA580C';
    let body = '';
    if (id === 'stair-stringer') {
      body = `<path d="M5 24 L5 19 L12 19 L12 14 L19 14 L19 9 L26 9 L26 4 L35 4 L35 9 L14 24 Z" fill="${fill}" stroke="${navy}" stroke-width="1.5" stroke-linejoin="round"/><line x1="5" y1="24" x2="26" y2="4" stroke="${orange}" stroke-width="1" stroke-dasharray="2 1.5"/>`;
    } else if (id === 'spiral-stair') {
      const spokes = [0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
        const r = (d * Math.PI) / 180;
        return `<line x1="${(20 + Math.cos(r) * 2.6).toFixed(1)}" y1="${(14 + Math.sin(r) * 2.6).toFixed(1)}" x2="${(20 + Math.cos(r) * 10.5).toFixed(1)}" y2="${(14 + Math.sin(r) * 10.5).toFixed(1)}" stroke="${navy}" stroke-width="1"/>`;
      }).join('');
      body = `<circle cx="20" cy="14" r="10.5" fill="${fill}" stroke="${navy}" stroke-width="1.4"/><circle cx="20" cy="14" r="2.6" fill="#FFF" stroke="${navy}" stroke-width="1.3"/>${spokes}<path d="M27 6 A10 10 0 0 1 30 14" fill="none" stroke="${orange}" stroke-width="1.4"/>`;
    } else if (id === 'steel-spine-stair') {
      const treads = [0, 1, 2, 3].map((i) => `<line x1="${7 + i * 6.5}" y1="${20 - i * 4.5}" x2="${14 + i * 6.5}" y2="${20 - i * 4.5}" stroke="${orange}" stroke-width="1.6"/>`).join('');
      body = `<line x1="6" y1="23" x2="32" y2="5" stroke="${navy}" stroke-width="3.2" stroke-linecap="round"/>${treads}`;
    } else if (id === 'baluster-spacing') {
      const bars = [8, 14, 20, 26, 32].map((x) => `<line x1="${x}" y1="6" x2="${x}" y2="22" stroke="${navy}" stroke-width="1.4"/>`).join('');
      body = `<line x1="4" y1="6" x2="36" y2="6" stroke="${navy}" stroke-width="2"/><line x1="4" y1="22" x2="36" y2="22" stroke="${navy}" stroke-width="2"/>${bars}<circle cx="17" cy="14" r="2.2" fill="none" stroke="${orange}" stroke-width="1.2"/>`;
    } else if (id === 'wall-panel') {
      const lines = [10, 16, 22, 28].map((x) => `<line x1="${x}" y1="4" x2="${x}" y2="24" stroke="${navy}" stroke-width="1"/>`).join('');
      body = `<rect x="4" y="4" width="32" height="20" fill="${fill}" stroke="${navy}" stroke-width="1.4"/>${lines}<rect x="14" y="9" width="12" height="9" fill="#FFF" stroke="${orange}" stroke-width="1.3"/>`;
    } else if (id === 'pipe-notching') {
      body = `<rect x="4" y="13" width="32" height="9" rx="2" fill="${fill}" stroke="${navy}" stroke-width="1.4"/><path d="M18 13 L25 4 L32 6 L25 15 Q21.5 17 18 13 Z" fill="#FFF" stroke="${navy}" stroke-width="1.3"/><path d="M18 13 Q21.5 17 25 15" fill="none" stroke="${orange}" stroke-width="1.6"/>`;
    } else if (id === 'hip-roof') {
      body = `<polygon points="4,22 20,5 36,22" fill="${fill}" stroke="${navy}" stroke-width="1.4"/><line x1="20" y1="5" x2="12" y2="22" stroke="${navy}" stroke-width="1"/><line x1="20" y1="5" x2="28" y2="22" stroke="${navy}" stroke-width="1"/><line x1="20" y1="5" x2="20" y2="22" stroke="${orange}" stroke-width="1.2" stroke-dasharray="2 1"/>`;
    } else if (id === 'rafter-birdsmouth') {
      body = `<rect x="12" y="17" width="8" height="7" fill="${fill}" stroke="${navy}" stroke-width="1.3"/><path d="M5 19 L28 5 L34 9 L20 17 L14 17 L14 21 L7 23 Z" fill="${fill}" stroke="${navy}" stroke-width="1.4"/><circle cx="15" cy="17" r="2.2" fill="none" stroke="${orange}" stroke-width="1.3"/>`;
    } else if (id === 'deck-plans') {
      const joists = [11, 17, 23, 29].map((x) => `<line x1="${x}" y1="5" x2="${x}" y2="23" stroke="${navy}" stroke-width="1"/>`).join('');
      body = `<rect x="5" y="5" width="30" height="18" fill="${fill}" stroke="${navy}" stroke-width="1.5"/>${joists}<line x1="5" y1="18" x2="35" y2="18" stroke="${orange}" stroke-width="1.4"/>`;
    } else {
      body = `<rect x="6" y="6" width="28" height="16" rx="2" fill="${fill}" stroke="${navy}" stroke-width="1.4"/><line x1="6" y1="22" x2="34" y2="6" stroke="${orange}" stroke-width="1.2" stroke-dasharray="2 1.5"/>`;
    }
    return `<svg viewBox="0 0 40 28" class="bp-mini-svg" aria-hidden="true">${body}</svg>`;
  }

  function renderCardSchematic(id, uidSuffix) {
    const navy = '#0F4C81', fill = '#DBEAFE', fillLight = '#EFF6FF', orange = '#EA580C', muted = '#64748B';
    const pid = `bp-cg-${id}-${uidSuffix || '0'}`;
    let inner = '';
    if (id === 'stair-stringer') {
      inner = `<g>
        <line x1="20" y1="102" x2="202" y2="102" stroke="${muted}" stroke-width="1.3"/>
        <rect x="166" y="24" width="36" height="11" fill="${fill}" stroke="${navy}" stroke-width="1.2"/>
        <path d="M46 102 L46 89 L66 89 L66 76 L86 76 L86 63 L106 63 L106 50 L126 50 L126 37 L146 37 L146 24 L166 24 L166 37 L74 102 Z" fill="${fillLight}" stroke="${navy}" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="46" y1="102" x2="146" y2="24" stroke="${orange}" stroke-width="1.2" stroke-dasharray="4 2.5"/>
        <path d="M78 102 A32 32 0 0 0 70 83" fill="none" stroke="${orange}" stroke-width="1.2"/>
        <text x="84" y="96" fill="${orange}" font-size="10" font-weight="700" font-family="monospace">θ°</text>
        <line x1="28" y1="24" x2="28" y2="102" stroke="${orange}" stroke-width="1.1"/>
        <line x1="24" y1="24" x2="42" y2="24" stroke="${orange}" stroke-width="0.9"/>
        <text x="22" y="66" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle" transform="rotate(-90 22 66)">RISE H</text>
        <line x1="46" y1="113" x2="166" y2="113" stroke="${orange}" stroke-width="1.1"/>
        <text x="106" y="121" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">TOTAL RUN</text>
        <text x="86" y="20" fill="${muted}" font-size="8.5" font-weight="600" font-family="monospace" text-anchor="middle">GOING G · RISER R</text>
      </g>`;
    } else if (id === 'spiral-stair') {
      const spokes = Array.from({ length: 12 }, (_, i) => {
        const r = ((i * 26 - 90) * Math.PI) / 180;
        return `<line x1="${(110 + Math.cos(r) * 9).toFixed(1)}" y1="${(62 + Math.sin(r) * 9).toFixed(1)}" x2="${(110 + Math.cos(r) * 44).toFixed(1)}" y2="${(62 + Math.sin(r) * 44).toFixed(1)}" stroke="${navy}" stroke-width="1.1"/>`;
      }).join('');
      inner = `<g>
        <circle cx="110" cy="62" r="44" fill="${fillLight}" stroke="${navy}" stroke-width="1.6"/>
        <circle cx="110" cy="62" r="9" fill="#FFF" stroke="${navy}" stroke-width="1.6"/>
        ${spokes}
        <circle cx="110" cy="62" r="30" fill="none" stroke="${orange}" stroke-width="1.2" stroke-dasharray="4 2.5"/>
        <line x1="66" y1="114" x2="154" y2="114" stroke="${orange}" stroke-width="1.1"/>
        <line x1="66" y1="106" x2="66" y2="117" stroke="${orange}" stroke-width="0.9"/>
        <line x1="154" y1="106" x2="154" y2="117" stroke="${orange}" stroke-width="0.9"/>
        <text x="110" y="122" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">DIAMETER Ø</text>
        <text x="163" y="34" fill="${orange}" font-size="9" font-weight="700" font-family="monospace">270°</text>
        <text x="163" y="46" fill="${muted}" font-size="8.5" font-family="monospace">Walkline</text>
      </g>`;
    } else if (id === 'steel-spine-stair') {
      const steps = [0, 1, 2, 3, 4].map((i) => {
        const tx = 50 + i * 24, ty = 88 - i * 16;
        return `<path d="M${tx + 12} ${ty + 9} L${tx + 12} ${ty} L${tx + 24} ${ty}" fill="none" stroke="${navy}" stroke-width="1.4"/><rect x="${tx}" y="${ty - 4}" width="28" height="4.5" rx="1" fill="#FFF" stroke="${navy}" stroke-width="1.3"/>`;
      }).join('');
      inner = `<g>
        <line x1="18" y1="104" x2="202" y2="104" stroke="${muted}" stroke-width="1.2"/>
        <path d="M44 104 L162 22 L176 22 L176 34 L62 104 Z" fill="${fill}" stroke="${navy}" stroke-width="1.7" stroke-linejoin="round"/>
        ${steps}
        <line x1="162" y1="22" x2="162" y2="54" stroke="${orange}" stroke-width="1.1" stroke-dasharray="3 2"/>
        <text x="170" y="54" fill="${orange}" font-size="9" font-weight="700" font-family="monospace">HSS Tube</text>
        <text x="168" y="65" fill="${muted}" font-size="8.5" font-family="monospace">1:1 Weld</text>
        <text x="108" y="118" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">MONO-STRINGER SPINE</text>
      </g>`;
    } else if (id === 'baluster-spacing') {
      const bars = [56, 78, 100, 122, 144, 166].map((x) => `<rect x="${x - 3}" y="35" width="6" height="57" fill="#FFF" stroke="${navy}" stroke-width="1.2"/>`).join('');
      inner = `<g>
        <rect x="24" y="20" width="14" height="86" fill="${fill}" stroke="${navy}" stroke-width="1.5"/>
        <rect x="182" y="20" width="14" height="86" fill="${fill}" stroke="${navy}" stroke-width="1.5"/>
        <rect x="38" y="28" width="144" height="7" fill="${fillLight}" stroke="${navy}" stroke-width="1.4"/>
        <rect x="38" y="92" width="144" height="7" fill="${fillLight}" stroke="${navy}" stroke-width="1.4"/>
        ${bars}
        <circle cx="89" cy="64" r="8" fill="#FFF7ED" stroke="${orange}" stroke-width="1.5"/>
        <text x="89" y="67" fill="${orange}" font-size="8" font-weight="700" font-family="monospace" text-anchor="middle">&lt;4&quot;</text>
        <line x1="38" y1="14" x2="182" y2="14" stroke="${orange}" stroke-width="1.1"/>
        <text x="110" y="11" fill="${navy}" font-size="9" font-weight="700" font-family="monospace" text-anchor="middle">CLEAR OPENING SPAN</text>
        <text x="110" y="116" fill="${muted}" font-size="9" font-family="monospace" text-anchor="middle">EQUAL OC CENTERS · IRC R312.4</text>
      </g>`;
    } else if (id === 'wall-panel') {
      const battens = [48, 68, 88, 108, 128, 148, 168].map((x) => `<line x1="${x}" y1="18" x2="${x}" y2="102" stroke="${navy}" stroke-width="1.1" stroke-opacity="0.7"/>`).join('');
      inner = `<g>
        <rect x="28" y="18" width="164" height="84" fill="${fillLight}" stroke="${navy}" stroke-width="1.6"/>
        ${battens}
        <rect x="82" y="34" width="52" height="36" fill="#FFF" stroke="${orange}" stroke-width="1.6"/>
        <line x1="82" y1="34" x2="134" y2="70" stroke="${orange}" stroke-width="0.9" stroke-dasharray="3 2"/>
        <text x="108" y="55" fill="${orange}" font-size="8.5" font-weight="700" font-family="monospace" text-anchor="middle">OPENING</text>
        <line x1="28" y1="112" x2="192" y2="112" stroke="${orange}" stroke-width="1.1"/>
        <text x="110" y="121" fill="${navy}" font-size="9" font-weight="700" font-family="monospace" text-anchor="middle">WALL W × H · FFD CUTS</text>
      </g>`;
    } else if (id === 'pipe-notching') {
      inner = `<g>
        <rect x="30" y="58" width="154" height="34" fill="${fillLight}" stroke="${navy}" stroke-width="1.6"/>
        <ellipse cx="30" cy="75" rx="7" ry="17" fill="${fill}" stroke="${navy}" stroke-width="1.6"/>
        <ellipse cx="184" cy="75" rx="7" ry="17" fill="${fillLight}" stroke="${navy}" stroke-width="1.4"/>
        <path d="M92 58 L124 18 L148 30 L118 68 Q104 74 92 58 Z" fill="#FFF" stroke="${navy}" stroke-width="1.6" stroke-linejoin="round"/>
        <ellipse cx="136" cy="24" rx="13" ry="6" transform="rotate(26 136 24)" fill="${fill}" stroke="${navy}" stroke-width="1.4"/>
        <path d="M92 58 Q105 74 118 68" fill="none" stroke="${orange}" stroke-width="2.2"/>
        <line x1="20" y1="75" x2="198" y2="75" stroke="${navy}" stroke-width="0.9" stroke-dasharray="5 3"/>
        <line x1="104" y1="75" x2="140" y2="20" stroke="${orange}" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="155" y="48" fill="${orange}" font-size="10" font-weight="700" font-family="monospace">θ°</text>
        <text x="48" y="46" fill="${navy}" font-size="9" font-weight="700" font-family="monospace">Branch OD</text>
        <text x="110" y="114" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">MAIN OD · 1:1 WRAP PATTERN</text>
      </g>`;
    } else if (id === 'deck-plans') {
      const joists = [50, 70, 90, 110, 130, 150, 170].map((x) => `<line x1="${x}" y1="22" x2="${x}" y2="96" stroke="${navy}" stroke-width="1"/>`).join('');
      const piers = [52, 110, 168].map((cx) => `<circle cx="${cx}" cy="75.5" r="6" fill="#FFF" stroke="${orange}" stroke-width="1.5"/>`).join('');
      inner = `<g>
        <rect x="30" y="22" width="160" height="74" fill="${fillLight}" stroke="${navy}" stroke-width="1.8"/>
        ${joists}
        <rect x="30" y="72" width="160" height="7" fill="${fill}" stroke="${orange}" stroke-width="1.3"/>
        ${piers}
        <line x1="30" y1="14" x2="190" y2="14" stroke="${orange}" stroke-width="1.1"/>
        <text x="110" y="11" fill="${navy}" font-size="9" font-weight="700" font-family="monospace" text-anchor="middle">DECK LENGTH L</text>
        <text x="110" y="114" fill="${muted}" font-size="9" font-family="monospace" text-anchor="middle">JOISTS · BEAM · FOOTINGS · BOM</text>
      </g>`;
    } else if (id === 'hip-roof') {
      const commons = [74, 92, 110, 128, 146].map((x) => `<line x1="${x}" y1="30" x2="${x}" y2="88" stroke="${navy}" stroke-width="1.1"/>`).join('');
      const jacksL = [44, 58].map((x, idx) => `<line x1="${x}" y1="${68 - idx * 17}" x2="${x}" y2="88" stroke="${navy}" stroke-width="1"/>`).join('');
      const jacksR = [162, 176].map((x, idx) => `<line x1="${x}" y1="${51 + idx * 17}" x2="${x}" y2="88" stroke="${navy}" stroke-width="1"/>`).join('');
      inner = `<g>
        <polygon points="28,88 74,30 146,30 192,88" fill="${fillLight}" stroke="${navy}" stroke-width="1.7"/>
        <line x1="74" y1="30" x2="146" y2="30" stroke="${orange}" stroke-width="2.2"/>
        <line x1="28" y1="88" x2="74" y2="30" stroke="${orange}" stroke-width="1.7"/>
        <line x1="192" y1="88" x2="146" y2="30" stroke="${orange}" stroke-width="1.7"/>
        ${commons}${jacksL}${jacksR}
        <text x="110" y="22" fill="${orange}" font-size="9" font-weight="700" font-family="monospace" text-anchor="middle">RIDGE + 4 HIPS</text>
        <line x1="28" y1="104" x2="192" y2="104" stroke="${orange}" stroke-width="1.1"/>
        <text x="110" y="116" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">SPAN · PITCH · JACK RAFTERS</text>
      </g>`;
    } else if (id === 'rafter-birdsmouth') {
      inner = `<g>
        <rect x="64" y="66" width="28" height="36" fill="${fill}" stroke="${navy}" stroke-width="1.5"/>
        <line x1="64" y1="78" x2="92" y2="78" stroke="${navy}" stroke-width="1"/>
        <path d="M28 84 L168 18 L184 36 L92 78 L92 66 L72 66 L72 80 L38 96 Z" fill="${fillLight}" stroke="${navy}" stroke-width="1.7" stroke-linejoin="round"/>
        <circle cx="82" cy="70" r="18" fill="none" stroke="${orange}" stroke-width="1.4" stroke-dasharray="4 2"/>
        <text x="118" y="82" fill="${orange}" font-size="9" font-weight="700" font-family="monospace">SEAT &amp; HAP</text>
        <text x="150" y="54" fill="${navy}" font-size="9" font-weight="700" font-family="monospace">PITCH</text>
        <text x="110" y="116" fill="${navy}" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">1:1 BIRDSMOUTH CUT JIG</text>
      </g>`;
    }
    return `<svg viewBox="0 0 220 124" class="bp-card-svg" aria-hidden="true">
      <defs><pattern id="${pid}" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M 14 0 L 0 0 0 14" fill="none" stroke="#0F4C81" stroke-opacity="0.07" stroke-width="0.7"/></pattern></defs>
      <rect width="220" height="124" fill="url(#${pid})" rx="4"/>
      ${inner}
    </svg>`;
  }

  function renderCatalogCard(meta, uidPrefix) {
    return `<div class="bp-cat-card" role="button" tabindex="0" onclick="BlueprintShell.openTool('${meta.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();BlueprintShell.openTool('${meta.id}')}">
      <div class="bp-cat-card-top">
        <div class="bp-cat-card-head">
          <div style="min-width:0">
            <h3 class="bp-cat-card-title">${escHtml(meta.shortTitle)}</h3>
            <div class="bp-cat-card-meta">
              <span class="mono bp-code-txt">${escHtml(meta.code)}</span>
              <span class="mono bp-std-txt">· ${escHtml(meta.codeStandard)}</span>
            </div>
          </div>
          ${meta.hasFullScaleTemplate
            ? '<span class="mono bp-badge-pdf">1:1 PDF</span>'
            : '<span class="mono bp-badge-svg">CAD SVG</span>'}
        </div>
        <div class="bp-schematic-box">${renderCardSchematic(meta.schematicId, `${uidPrefix || 'g'}-${meta.id}`)}</div>
      </div>
      <div class="bp-cat-card-foot">
        <span class="mono bp-param-sum">${escHtml(meta.paramSummary)}</span>
        <span class="bp-open-pill">Open ${iconSvg('arrowRight', 'bp-ico-xs')}</span>
      </div>
    </div>`;
  }

  function filterCatalogItem(meta) {
    if (state.featureFilter === 'pdf-1-1' && !meta.hasFullScaleTemplate) return false;
    if (state.featureFilter === 'code-checked' && !(meta.codeStandard && (meta.codeStandard.includes('IRC') || meta.codeStandard.includes('ISO')))) return false;
    if (state.view === 'category' && state.subGroup && state.category) {
      if (state.category === 'templates') {
        if (state.subGroup === 'wrap-templates') return meta.category === 'metalworking' || meta.id.includes('pipe') || meta.id.includes('steel');
        if (state.subGroup === 'cut-templates') return meta.category !== 'metalworking' && !meta.id.includes('pipe');
      } else {
        const direct = meta.subGroup === state.subGroup;
        const cross = state.category === 'carpentry' && state.subGroup === 'straight-stairs' && meta.id === 'steel-spine-stairs';
        if (!direct && !cross) return false;
      }
    }
    return true;
  }

  function renderVisualCatalogBrowser(opts) {
    const { title, subtitle, breadcrumbs, items, categoryId, subGroups, groupedSections } = opts;
    const filteredItems = items.filter(filterCatalogItem);
    const filteredGroups = groupedSections
      ? groupedSections.map((s) => ({ ...s, items: s.items.filter(filterCatalogItem) })).filter((s) => s.items.length > 0)
      : null;
    const pdfCount = items.filter((m) => m.hasFullScaleTemplate).length;
    const codeCount = items.filter((m) => m.codeStandard && (m.codeStandard.includes('IRC') || m.codeStandard.includes('ISO'))).length;
    const gridCls = state.denseCols === 4 ? 'bp-grid bp-grid-4' : 'bp-grid bp-grid-3';

    const bcHtml = breadcrumbs.map((b, i) => {
      const sep = i > 0 ? '<span class="bp-bc-sep">&gt;</span>' : '';
      return b.onclick
        ? `${sep}<button type="button" class="bp-bc-link" onclick="${b.onclick}">${escHtml(b.label)}</button>`
        : `${sep}<span class="bp-bc-cur">${escHtml(b.label)}</span>`;
    }).join('');

    const sgHtml = (subGroups && subGroups.length && categoryId) ? `<div class="bp-sg-pills">
      <button type="button" class="bp-sg-btn ${!state.subGroup ? 'active-all' : ''}" onclick="BlueprintShell.openCategory('${categoryId}', null)">All Sub-Groups</button>
      ${subGroups.map((sg) => `<button type="button" class="bp-sg-btn ${state.subGroup === sg.id ? 'active' : ''}" onclick="BlueprintShell.openCategory('${categoryId}', '${sg.id}')">${escHtml(sg.name)}</button>`).join('')}
    </div>` : '';

    let bodyHtml = '';
    if (filteredGroups) {
      if (filteredGroups.length === 0) {
        bodyHtml = `<div class="bp-empty-card">${iconSvg('checkCircle', 'bp-ico-lg')}<p>No calculators match the current filter.</p><button type="button" class="bp-primary-btn" onclick="BlueprintShell.setFilter('all')">Reset Filters</button></div>`;
      } else {
        bodyHtml = `<div class="bp-sections">${filteredGroups.map((sec) => `
          <section class="bp-sec">
            <div class="bp-sec-head">
              <div class="bp-sec-title-wrap">
                <span class="bp-sec-bar"></span>
                <h2 class="bp-sec-title">${escHtml(sec.name)}</h2>
                <span class="mono bp-sec-accent">${escHtml(sec.accentLabel)}</span>
              </div>
              <button type="button" class="bp-sec-more" onclick="BlueprintShell.openCategory('${sec.id}', null)">Open ${escHtml(sec.name)} Library (${sec.items.length}) ${iconSvg('arrowRight', 'bp-ico-xs')}</button>
            </div>
            <div class="${gridCls}">${sec.items.map((m) => renderCatalogCard(m, sec.id)).join('')}</div>
          </section>`).join('')}</div>`;
      }
    } else if (filteredItems.length > 0) {
      bodyHtml = `<div class="${gridCls}">${filteredItems.map((m) => renderCatalogCard(m, categoryId || 'cat')).join('')}</div>`;
    } else {
      bodyHtml = `<div class="bp-empty-card">${iconSvg('checkCircle', 'bp-ico-lg')}<p>No calculators match the current filter in this sub-group.</p><button type="button" class="bp-primary-btn" onclick="BlueprintShell.resetFilters()">Reset Filters</button></div>`;
    }

    return `<div class="bp-catalog-stack">
      <div class="bp-header-card">
        <div class="bp-header-row">
          <div style="min-width:0">
            <nav class="bp-breadcrumbs" aria-label="Breadcrumb">${bcHtml}</nav>
            <div class="bp-h1-row">
              <h1 class="bp-h1">${escHtml(title)}</h1>
              <span class="mono bp-count-chip">${filteredItems.length} ${filteredItems.length === 1 ? 'Calculator' : 'Calculators'}</span>
            </div>
            ${subtitle ? `<p class="bp-subtitle">${escHtml(subtitle)}</p>` : ''}
          </div>
          <div class="bp-header-right">
            <span class="mono bp-precision-pill">Precision: 1:1 Scale · ±0.1mm</span>
            <div class="bp-density-grp">
              <button type="button" class="bp-density-btn ${state.denseCols === 4 ? 'active' : ''}" onclick="BlueprintShell.setDenseCols(4)">${iconSvg('grid', 'bp-ico-xs')} 4-Col</button>
              <button type="button" class="bp-density-btn ${state.denseCols === 3 ? 'active' : ''}" onclick="BlueprintShell.setDenseCols(3)">3-Col</button>
            </div>
          </div>
        </div>
        <div class="bp-filter-row">
          <div class="bp-filter-chips">
            <button type="button" class="bp-chip-btn ${state.featureFilter === 'all' ? 'active-navy' : ''}" onclick="BlueprintShell.setFilter('all')">All <span class="mono bp-chip-cnt">${items.length}</span></button>
            <button type="button" class="bp-chip-btn ${state.featureFilter === 'pdf-1-1' ? 'active-orange' : ''}" onclick="BlueprintShell.setFilter('pdf-1-1')">${iconSvg('printer', 'bp-ico-xs')} 1:1 Printable PDF <span class="mono bp-chip-cnt">${pdfCount}</span></button>
            <button type="button" class="bp-chip-btn ${state.featureFilter === 'code-checked' ? 'active-green' : ''}" onclick="BlueprintShell.setFilter('code-checked')">${iconSvg('shield', 'bp-ico-xs')} Code Checked <span class="mono bp-chip-cnt">${codeCount}</span></button>
          </div>
          ${sgHtml}
        </div>
      </div>
      ${bodyHtml}
    </div>`;
  }

  function renderCatalogHome() {
    const activeInd = BP_CATEGORIES.filter((c) => !c.includeFullScaleTemplates && getToolsByCategory(c.id).length > 0);
    const upcomingInd = BP_CATEGORIES.filter((c) => !c.includeFullScaleTemplates && getToolsByCategory(c.id).length === 0);
    const grouped = activeInd.map((c) => ({
      id: c.id,
      name: c.name,
      accentLabel: c.accentLabel,
      items: getToolsByCategory(c.id),
    }));

    const catalogHtml = renderVisualCatalogBrowser({
      title: 'Visual Engineering Calculators & 1:1 Templates',
      subtitle: 'Select any trade library from the left tree or pick directly by CAD schematic below. Real-time mm/inch dual geometry, IRC/ISO compliance, running tape marks, and true 1:1 multi-page PDFs.',
      breadcrumbs: [
        { label: 'All Industries' },
        { label: 'Visual CAD Parts & Calculators' },
      ],
      items: BP_TOOLS,
      groupedSections: grouped,
    });

    const slotsHtml = upcomingInd.length ? `<section class="bp-sec bp-slots-sec">
      <div class="bp-sec-head">
        <div class="bp-sec-title-wrap">
          <span class="bp-sec-bar navy"></span>
          <h2 class="bp-sec-title">Multi-Industry Library Slots (Plugin Architecture Ready)</h2>
        </div>
        <span class="mono bp-sec-sub">3-Step Registry Scaling · 10 Trade Libraries</span>
      </div>
      <div class="bp-slots-grid">
        ${upcomingInd.map((cat) => `<div class="bp-slot-card" role="button" tabindex="0" onclick="BlueprintShell.openCategory('${cat.id}', null)">
          <div>
            <div class="bp-slot-top">
              <span class="mono bp-slot-code">${cat.codePrefix}-SERIES</span>
              <span class="mono bp-slot-tag">Slot Ready</span>
            </div>
            <h3 class="bp-slot-title">${escHtml(cat.name)}</h3>
            <div class="bp-slot-sgs">${cat.subGroups.map((sg) => `<span class="bp-slot-sg">${escHtml(sg.name)}</span>`).join('')}</div>
          </div>
          <div class="bp-slot-foot"><span>Inspect Library</span>${iconSvg('arrowRight', 'bp-ico-xs')}</div>
        </div>`).join('')}
      </div>
    </section>` : '';

    const standardsHtml = `<section class="bp-std-grid">
      <div class="bp-std-card"><div class="bp-std-ico">${iconSvg('stairs', 'bp-ico-sm')}</div><div><h3>Lossless Dual Units</h3><p>Canonical mm engine converts live to 1/8&quot;, 1/16&quot;, 1/32&quot; fractions with zero rounding drift.</p></div></div>
      <div class="bp-std-card"><div class="bp-std-ico">${iconSvg('printer', 'bp-ico-sm')}</div><div><h3>True 1:1 Multi-Page PDFs</h3><p>Auto-tiles oversized jigs across US Letter or A4 with crosshairs, 10 mm laps &amp; scale bar.</p></div></div>
      <div class="bp-std-card"><div class="bp-std-ico">${iconSvg('shield', 'bp-ico-sm')}</div><div><h3>Live Code Compliance</h3><p>Instant green/amber/red checks against US IRC R311, R312, R507, R802, IBC &amp; ISO.</p></div></div>
      <div class="bp-std-card"><div class="bp-std-ico">${iconSvg('layers', 'bp-ico-sm')}</div><div><h3>Built for 300+ Calculators</h3><p>3-level Industry → SubGroup → Calculator registry with automatic search &amp; sitemap.</p></div></div>
    </section>
    <div class="bp-assurance-bar">
      <span class="mono bp-assurance-left">LIVE CAD ENGINE · SCALE 1:1 · US LETTER &amp; ISO A4 · PRECISION ±0.1mm</span>
      <span class="bp-assurance-right">${iconSvg('checkCircle', 'bp-ico-xs')} Vitest-Verified Geometry Engines · Jobsite High-Contrast Ready</span>
    </div>`;

    return `<div class="bp-page-container">${catalogHtml}${slotsHtml}${standardsHtml}</div>`;
  }

  function renderCategoryView(catId) {
    const cat = BP_CAT_MAP[catId];
    if (!cat) return renderCatalogHome();
    const items = getToolsByCategory(cat.id);
    if (items.length === 0) {
      return `<div class="bp-page-container">
        <div class="bp-header-card">
          <nav class="bp-breadcrumbs"><button type="button" class="bp-bc-link" onclick="BlueprintShell.openHome()">All Industries</button><span class="bp-bc-sep">&gt;</span><span class="bp-bc-cur">${escHtml(cat.name)}</span></nav>
          <div style="margin-top:6px"><span class="mono bp-sec-accent">${cat.codePrefix}-SERIES · ${escHtml(cat.accentLabel)}</span></div>
          <h1 class="bp-h1" style="margin-top:6px">${escHtml(cat.name)}</h1>
          <p class="bp-subtitle">${escHtml(cat.description)}</p>
        </div>
        <div class="bp-empty-card" style="margin-top:14px">
          ${iconSvg('wrench', 'bp-ico-lg')}
          <h2 style="margin:10px 0 4px;font-size:15px;font-weight:800;color:#0F172A">${escHtml(cat.name)} Library — Plugin Slot Ready</h2>
          <p style="max-width:520px;margin:0 auto;font-size:12px;color:#64748B;line-height:1.6">
            Register any new calculator plugin under category <code class="mono" style="background:#F1F5F9;padding:1px 5px;border-radius:4px">${cat.id}</code> and it automatically appears in this visual CAD grid, the left industry tree, and ⌘K search.
          </p>
          <div class="bp-slot-sgs" style="justify-content:center;margin-top:14px">${cat.subGroups.map((sg) => `<span class="bp-slot-sg" style="padding:4px 10px;font-size:11.5px">${escHtml(sg.name)}</span>`).join('')}</div>
          <div style="margin-top:16px"><button type="button" class="bp-primary-btn" onclick="BlueprintShell.openHome()">Back to All Industries Catalog</button></div>
        </div>
      </div>`;
    }
    return `<div class="bp-page-container">${renderVisualCatalogBrowser({
      title: `${cat.name} Calculators`,
      subtitle: cat.description,
      breadcrumbs: [
        { label: 'All Industries', onclick: 'BlueprintShell.openHome()' },
        { label: cat.name },
      ],
      items,
      categoryId: cat.id,
      subGroups: cat.subGroups,
    })}</div>`;
  }

  function renderToolShellHeader(toolId) {
    const meta = BP_TOOL_MAP[toolId];
    if (!meta) return '';
    const cat = BP_CAT_MAP[meta.category];
    const siblings = getSiblingTools(meta);
    return `<div class="bp-tool-prefix">
      <nav class="bp-sibling-strip" aria-label="${escHtml(cat.name)} geometry variants">
        ${siblings.map((item) => {
          const isActive = item.id === meta.id;
          return `<button type="button" class="bp-sib-pill ${isActive ? 'active' : ''}" onclick="BlueprintShell.openTool('${item.id}')">
            ${renderMiniSchematic(item.schematicId)}
            <span>${escHtml(item.shortTitle)}</span>
            ${isActive ? '<span class="bp-sib-dot" aria-hidden="true"></span>' : ''}
          </button>`;
        }).join('')}
      </nav>
      <div class="bp-tool-hdr-card">
        <div class="bp-tool-hdr-top">
          <nav class="bp-breadcrumbs" aria-label="Breadcrumb">
            <button type="button" class="bp-bc-link" onclick="BlueprintShell.openHome()">All Industries</button>
            <span class="bp-bc-sep">&gt;</span>
            <button type="button" class="bp-bc-link" onclick="BlueprintShell.openCategory('${meta.category}', null)">${escHtml(cat.name)}</button>
            <span class="bp-bc-sep">&gt;</span>
            <span class="bp-bc-cur">${escHtml(meta.shortTitle)}</span>
          </nav>
          <div class="bp-tool-badges">
            <span class="mono bp-badge-code">${escHtml(meta.code)}</span>
            <span class="bp-badge-trade">${escHtml(cat.shortName)}</span>
            ${meta.hasFullScaleTemplate ? '<span class="bp-badge-pdf">1:1 PRINTABLE TILED PDF</span>' : ''}
            <span class="mono bp-free-txt">100% Free · No Login Required</span>
          </div>
        </div>
        <div class="bp-tool-title-row">
          <h1 class="bp-tool-h1">${escHtml(meta.title)}</h1>
          <p class="bp-tool-desc">${escHtml(meta.description)}</p>
        </div>
      </div>
    </div>`;
  }

  function renderTopBar() {
    const isMetric = typeof unitSystem !== 'undefined' ? unitSystem === 'metric' : true;
    const isJobsite = document.body.classList.contains('jobsite');
    const inTool = state.view === 'tool';
    return `<div class="bp-brand-anchor ${state.sidebarCollapsed ? 'collapsed' : ''}">
      <div class="bp-brand-left">
        <button type="button" class="bp-mobile-menu-btn" onclick="BlueprintShell.toggleMobileSidebar(true)" aria-label="Open industry library menu">${iconSvg('menu', 'bp-ico-sm')}</button>
        <button type="button" class="bp-brand-btn" onclick="BlueprintShell.openHome()">
          <span class="bp-brand-compass">${iconSvg('compass', 'bp-ico-sm')}</span>
          <span class="bp-brand-title">TrueScale</span>
          <span class="bp-brand-sub">Blueprint</span>
        </button>
      </div>
      <span class="mono bp-brand-tag">1:1 CAD</span>
    </div>
    <div class="bp-topbar-right">
      <div class="bp-topbar-search-wrap">
        <button type="button" class="bp-sidebar-toggle-btn" onclick="BlueprintShell.toggleDesktopSidebar()" title="${state.sidebarCollapsed ? 'Expand Industry Library Tree' : 'Collapse Industry Library Tree'}">${iconSvg('menu', 'bp-ico-xs')}</button>
        <button type="button" class="bp-search-trigger" onclick="BlueprintShell.openSearch()" aria-label="Search calculators">
          <span class="bp-search-left">${iconSvg('search', 'bp-ico-xs')}<span class="bp-search-ph">Search ${BP_TOOLS.length}+ calculators, parts, or codes...</span></span>
          <kbd class="mono bp-kbd">⌘K</kbd>
        </button>
      </div>
      <div class="bp-topbar-controls">
        <div class="bp-unit-seg" role="group" aria-label="Global unit system toggle">
          <button type="button" id="btn-metric" class="mono bp-unit-btn ${isMetric ? 'active-metric' : ''}" onclick="setUnit('metric')">Metric</button>
          <button type="button" id="btn-imperial" class="mono bp-unit-btn ${!isMetric ? 'active-imperial' : ''}" onclick="setUnit('imperial')">Imperial</button>
        </div>
        <button type="button" id="btn-jobsite" class="bp-jobsite-btn ${isJobsite ? 'active' : ''}" onclick="toggleJobsite()" title="Toggle Standard Precision Blueprint vs Jobsite High-Contrast mode">
          ${iconSvg('contrast', 'bp-ico-xs')}
          <span class="bp-hide-md">${isJobsite ? 'Jobsite High-Contrast' : 'Jobsite Mode'}</span>
        </button>
        ${inTool ? `<div class="bp-export-group">
          <button type="button" id="btn-download-pdf" class="bp-pdf-cta" onclick="exportCompletePdf()">📄 Complete PDF</button>
          <button type="button" class="bp-util-btn" onclick="exportActiveSvg()" title="Download SVG">⬇ SVG</button>
          <button type="button" class="bp-util-btn bp-hide-md" onclick="window.print()" title="Print">🖨</button>
        </div>` : ''}
      </div>
    </div>`;
  }

  function renderSidebarInner() {
    const activeToolId = state.view === 'tool' && typeof activeTool !== 'undefined' ? activeTool : null;
    const activeMeta = activeToolId ? BP_TOOL_MAP[activeToolId] : null;
    const activeCatId = state.view === 'category' ? state.category : (activeMeta ? activeMeta.category : null);

    return `<div class="bp-sb-inner">
      <div class="bp-sb-head">
        <div class="bp-sb-head-lbl">${iconSvg('sliders', 'bp-ico-xs')}<span>Calculator Libraries</span></div>
        <button type="button" class="bp-sb-close-mobile" onclick="BlueprintShell.toggleMobileSidebar(false)" aria-label="Close library navigation">${iconSvg('x', 'bp-ico-sm')}</button>
      </div>
      <nav class="bp-sb-nav" aria-label="Industry calculator libraries">
        <button type="button" class="bp-sb-root ${state.view === 'home' ? 'active' : ''}" onclick="BlueprintShell.openHome()">
          <span class="bp-sb-row-l">${iconSvg('grid', 'bp-ico-sm')}<span>All Industries Catalog</span></span>
          <span class="mono bp-sb-badge ${state.view === 'home' ? 'orange' : ''}">${BP_TOOLS.length}</span>
        </button>
        <div class="bp-sb-list">
          ${BP_CATEGORIES.map((cat) => {
            const items = getToolsByCategory(cat.id);
            const hasItems = items.length > 0;
            const isActiveCat = activeCatId === cat.id;
            const isOpen = isActiveCat || Boolean(state.expanded[cat.id]);
            const rowCls = isActiveCat && !state.subGroup && !activeToolId ? 'active-direct' : (isActiveCat ? 'active-parent' : '');

            const subHtml = (isOpen && cat.subGroups.length) ? `<div class="bp-sb-children">
              ${cat.subGroups.map((sg) => {
                const sgItems = getToolsBySubGroup(cat.id, sg.id);
                const isSubActive = state.view === 'category' && isActiveCat && state.subGroup === sg.id;
                return `<button type="button" class="bp-sb-sg ${isSubActive ? 'active' : ''}" onclick="BlueprintShell.openCategory('${cat.id}', '${sg.id}')">
                  <span class="bp-trunc">${escHtml(sg.name)}</span>
                  ${sgItems.length ? `<span class="mono bp-sb-mini-cnt ${isSubActive ? 'orange' : ''}">${sgItems.length}</span>` : ''}
                </button>`;
              }).join('')}
              ${(hasItems && (isActiveCat || state.expanded[cat.id])) ? `<div class="bp-sb-tools">
                ${items.map((tool) => {
                  const isCur = activeToolId === tool.id;
                  return `<button type="button" class="bp-sb-tool ${isCur ? 'active' : ''}" onclick="BlueprintShell.openTool('${tool.id}')">
                    <span class="mono bp-sb-tool-code">${escHtml(tool.code)}</span>
                    <span class="bp-trunc">${escHtml(tool.shortTitle)}</span>
                  </button>`;
                }).join('')}
              </div>` : ''}
            </div>` : '';

            return `<div class="bp-sb-cat">
              <div class="bp-sb-cat-row ${rowCls}">
                <button type="button" class="bp-sb-chev" onclick="BlueprintShell.toggleExpand('${cat.id}')" aria-label="Toggle ${escHtml(cat.name)}" aria-expanded="${isOpen}">
                  ${cat.subGroups.length ? (isOpen ? iconSvg('chevDown', 'bp-ico-xs') : iconSvg('chevRight', 'bp-ico-xs')) : '<span class="bp-sb-dot"></span>'}
                </button>
                <button type="button" class="bp-sb-cat-link ${hasItems ? '' : 'empty'}" onclick="BlueprintShell.openCategory('${cat.id}', null)">
                  <span class="bp-sb-row-l">${iconSvg(cat.icon, 'bp-ico-xs')}<span class="bp-trunc">${escHtml(cat.name)}</span></span>
                  <span class="mono bp-sb-badge ${isActiveCat ? 'orange' : (hasItems ? '' : 'slot')}">${hasItems ? items.length : 'Slot'}</span>
                </button>
              </div>
              ${subHtml}
            </div>`;
          }).join('')}
        </div>
      </nav>
      <div class="bp-sb-foot">
        <div class="mono bp-sb-foot-title">Swiss Precision Engine · 1:1 mm</div>
        <div class="bp-sb-foot-sub">IRC / IBC / ISO Verified Geometry</div>
      </div>
    </div>`;
  }

  function renderFooter() {
    return `<footer class="bp-footer">
      <div class="bp-footer-inner">
        <div class="bp-footer-grid">
          <div>
            <button type="button" class="bp-footer-brand" onclick="BlueprintShell.openHome()">
              <span style="color:#EA580C;display:inline-flex">${iconSvg('compass', 'bp-ico-sm')}</span>
              <span>TrueScale Blueprint</span>
            </button>
            <p class="bp-footer-txt">Free high-precision multi-industry engineering calculators with interactive vector blueprints, code checks, and 1:1 multi-page printable PDF templates.</p>
          </div>
          <div>
            <h3 class="bp-footer-h3">Industry Libraries</h3>
            <ul class="bp-footer-list">
              ${BP_CATEGORIES.map((c) => `<li><button type="button" onclick="BlueprintShell.openCategory('${c.id}', null)">${escHtml(c.name)}</button></li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="bp-footer-h3">Engineering Disclaimer</h3>
            <p class="bp-footer-txt">All geometry and code references (US IRC, IBC, ISO, UK Part K) are provided for planning and layout assistance. Confirm final structural requirements locally and verify 1:1 print scale using the embedded 100 mm / 4&quot; calibration bar before cutting.</p>
          </div>
        </div>
        <div class="bp-footer-bot">
          <span class="mono">© 2026 TrueScale · Precision Blueprint Engine</span>
          <span>All 9 Calculators 100% Free · Offline-Ready CAD Suite</span>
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
    backdrop.innerHTML = `<div class="bp-search-card" onclick="event.stopPropagation()">
      <div class="bp-search-head">
        <span style="color:#0F4C81;display:inline-flex">${iconSvg('search', 'bp-ico-sm')}</span>
        <input id="bp-search-input" type="text" value="${escHtml(state.searchQuery)}" placeholder="Search calculators, codes (S-01, M-01), trades, or IRC standards..." oninput="BlueprintShell.onSearchInput(this.value)" />
        <button type="button" class="bp-sb-close-mobile" style="display:inline-flex" onclick="BlueprintShell.closeSearch()" aria-label="Close search">${iconSvg('x', 'bp-ico-sm')}</button>
      </div>
      <div class="bp-search-body">
        ${results.length ? `<div class="bp-search-sec-lbl">Calculators (${results.length})</div>
          <div class="bp-search-res-list">
            ${results.map((meta) => {
              const cat = BP_CAT_MAP[meta.category];
              return `<button type="button" class="bp-search-res" onclick="BlueprintShell.openTool('${meta.id}');BlueprintShell.closeSearch()">
                <div class="bp-search-res-l">
                  <div class="bp-search-ico-box">${renderMiniSchematic(meta.schematicId)}</div>
                  <div style="min-width:0;text-align:left">
                    <div class="bp-search-res-top">
                      <span class="mono bp-badge-code">${escHtml(meta.code)}</span>
                      <span class="bp-search-res-name">${escHtml(meta.shortTitle)}</span>
                      <span class="bp-badge-trade">${escHtml(cat.shortName)}</span>
                      ${meta.hasFullScaleTemplate ? '<span class="mono bp-badge-pdf">1:1 PDF</span>' : ''}
                    </div>
                    <div class="bp-search-res-sub">${escHtml(meta.paramSummary || meta.description)}</div>
                  </div>
                </div>
                <span class="bp-search-arr">${iconSvg('arrowRight', 'bp-ico-xs')}</span>
              </button>`;
            }).join('')}
          </div>`
          : `<div class="bp-search-empty">No calculators matched &ldquo;${escHtml(state.searchQuery)}&rdquo;. Try <strong>stair</strong>, <strong>pipe</strong>, <strong>M-01</strong>, or <strong>IRC</strong>.</div>`}
        <div class="bp-search-cats">
          <div class="bp-search-sec-lbl">Browse by Industry Library</div>
          <div class="bp-search-cat-pills">
            ${BP_CATEGORIES.map((c) => `<button type="button" class="bp-search-cat-btn" onclick="BlueprintShell.openCategory('${c.id}', null);BlueprintShell.closeSearch()">${iconSvg(c.icon, 'bp-ico-xs')} ${escHtml(c.name)}</button>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  }

  function syncChrome() {
    const hdr = document.getElementById('bp-topbar');
    if (hdr) hdr.innerHTML = renderTopBar();
    const sb = document.getElementById('bp-sidebar-desktop');
    if (sb) {
      sb.classList.toggle('collapsed', state.sidebarCollapsed);
      sb.innerHTML = renderSidebarInner();
    }
    const drawer = document.getElementById('bp-sidebar-drawer');
    if (drawer) {
      drawer.classList.toggle('open', state.mobileSidebarOpen);
      drawer.innerHTML = state.mobileSidebarOpen
        ? `<div class="bp-drawer-bg" onclick="BlueprintShell.toggleMobileSidebar(false)"></div><div class="bp-drawer-panel">${renderSidebarInner()}</div>`
        : '';
    }
    const ftr = document.getElementById('bp-footer-mount');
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
    syncChrome,
    renderCatalogHome,
    renderCategoryView,
    renderToolShellHeader,
    renderCardSchematic,
    renderMiniSchematic,
    openHome() {
      state.view = 'home';
      state.category = null;
      state.subGroup = null;
      state.mobileSidebarOpen = false;
      if (typeof activeTool !== 'undefined') activeTool = 'home';
      pushHash('#home');
      if (typeof renderFull === 'function') renderFull();
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    openCategory(catId, subGroupId) {
      state.view = 'category';
      state.category = catId;
      state.subGroup = subGroupId || null;
      state.expanded[catId] = true;
      state.mobileSidebarOpen = false;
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
      state.subGroup = null;
      if (meta) state.expanded[meta.category] = true;
      state.mobileSidebarOpen = false;
      if (typeof setTool === 'function') {
        setTool(toolId);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    toggleExpand(catId) {
      state.expanded[catId] = !state.expanded[catId];
      syncChrome();
    },
    toggleMobileSidebar(open) {
      state.mobileSidebarOpen = typeof open === 'boolean' ? open : !state.mobileSidebarOpen;
      syncChrome();
    },
    toggleDesktopSidebar() {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      syncChrome();
    },
    setFilter(f) {
      state.featureFilter = f;
      if (typeof renderFull === 'function') renderFull();
    },
    resetFilters() {
      state.featureFilter = 'all';
      state.subGroup = null;
      if (typeof renderFull === 'function') renderFull();
    },
    setDenseCols(n) {
      state.denseCols = n;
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
        if (!raw || raw === 'home') {
          state.view = 'home';
          return 'home';
        }
        if (raw.startsWith('category/')) {
          const rest = raw.slice('category/'.length);
          const [catId, qs] = rest.split('?');
          if (BP_CAT_MAP[catId]) {
            state.view = 'category';
            state.category = catId;
            state.expanded[catId] = true;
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
          state.expanded[state.category] = true;
          return raw;
        }
        if (raw === 'pipe-notching-calculator') {
          state.view = 'tool';
          state.category = 'metalworking';
          state.expanded.metalworking = true;
          return 'pipe-notching-fishmouth';
        }
      } catch (_) {}
      state.view = 'home';
      return 'home';
    },
  };
})();
