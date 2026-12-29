// =========================================================================
// 7. WALL PANEL PLANNER v3.3 — 100% FEATURE PARITY IN UNIFIED TRUESCALE CAD
// Includes: 4-Wall Room Mode + Minimap, Staircase Zone Cols & Upper Gallery,
// Board & Batten Bare Battens/Reach Ceil, Trim Gaps & 63mm Stair String Match,
// Obstacle Grid-Center & Keyboard Shortcuts, 45 Templates, 6-Step Wizard,
// WebGL 3D Studio, FFD Nesting, 7-Section Build Pack, Share/JSON Import & PDF.
// =========================================================================
(function () {
  const WP_STORAGE_KEY = 'truescale_wpp_v3_stair';

    const I18N = {
      zh: {
        room: '房间', evenRows: '均分行高', evenCols: '均分列宽', equalMargins: '四边等距', plumbAlign: '上下对齐',
        mirrorSym: '左右对称', centerMargins: '居中留白', autoAlignSuite: '辅助自动平均对齐', magneticSnap: '拖拽磁吸',
        save: '保存', controls: '参数', colours: '配色', paintColours: '油漆配色', customColour: '自定义色盘',
        roomLayout: '房间布局', plainWall: '留白墙', sameHeight: '四面墙同高',
        wallDims: '墙面尺寸', slopedCeiling: '斜顶天花', width: '墙宽', height: '墙高',
        heightLeft: '左侧高度', heightRight: '右侧高度',
        fourSideMargins: '上下左右边距与间距 (可独立调)', lock4Sides: '四边联动',
        mTop: '上边距', mBot: '下边距', mLeft: '左边距', mRight: '右边距', colGap: '左右列距', rowGap: '上下行距',
        stairPanels: '楼梯分带与分区列数', customZoneCols: '下平台 / 梯段 / 上平台 独立设列',
        zoneBefore: '下平台列', zoneFlight: '斜梯段列', zoneAfter: '上平台列',
        upperWallPanels: '腰线上方全墙画廊框', syncUpperLower: '与腰线下方列宽自动铅垂对齐',
        fullWall: '全墙', lowerWall: '下半墙', upperWall: '上半墙', rowsCols: '行与列排布',
        settings: '模式切换', battenWidth: '线条宽',
        bbTitle: '竖向板条 / 格栅 (Board & batten)', bbSub: '支持平墙与楼梯无损斜接板条',
        stairTitle: '楼梯斜墙模式 (Staircase)', stairSub: '上下平台无损斜接 · 10款楼梯模板',
        stripWidth: '板条宽度', netGap: '自动均分净距', verticals: '竖条数', gridRows: '横格行',
        topBotRails: '上下封边横轨', topRail: '顶轨', botRail: '底轨',
        partHeight: '半墙封顶', capAt: '封顶高度', reachCeiling: '通顶至天花板', panellingAboveSteps: '踏步上方高',
        theStairs: '楼梯几何参数', setupWizard: '6步向导',
        climbsLeft: '↖ 向左爬升', climbsRight: '向右爬升 ↗',
        stepHeight: '踏步高度', stepDepth: '踏步深度',
        wallBefore: '起步前下平台宽', wallAfter: '末步后上平台宽',
        ceilingLanding: '上平台净层高', stepsCount: '踏步级数',
        trimMoulding: '腰线、踢脚与斜裙板', railWidth: '线条宽', gap: '腰线留缝',
        baseboard: '踢脚线 (Baseboard)', heightShort: '踢脚高度', gapAbove: '下边距',
        stairString: '楼梯斜裙板 (Stair string)', stringShowing: '踏步法向露出宽',
        runsIntoBase: '斜接汇入踢脚线', cutoffFirst: '首末踏步齐切',
        innerPanels: '双层内嵌线框', innerBatten: '内框条宽', innerGap: '内外间距',
        obstacles: '门窗、插座与自动居中', cutList: '算料切割单', buildPack: '施工图包',
        cancel: '取消', applyTemplate: '应用模板',
        stairTplBtn: '楼梯模板', flatTplBtn: '平面模板', editStairs: '设置楼梯参数',
      },
      en: {
        room: 'Room', evenRows: 'Even rows', evenCols: 'Even cols', equalMargins: 'Equal margins', plumbAlign: 'Plumb align',
        mirrorSym: 'Symmetry', centerMargins: 'Center', autoAlignSuite: 'Assisted Auto-Align', magneticSnap: 'Snap',
        save: 'Save', controls: 'Controls', colours: 'Colours', paintColours: 'Paint Colours', customColour: 'Custom colour',
        roomLayout: 'Room', plainWall: 'Plain wall', sameHeight: 'Same on every wall',
        wallDims: 'Wall Dimensions', slopedCeiling: 'Sloped ceiling', width: 'Width', height: 'Height',
        heightLeft: 'Height at left', heightRight: 'Height at right',
        fourSideMargins: 'Top / Bottom / Left / Right & Gaps', lock4Sides: 'Lock 4 sides',
        mTop: 'Top', mBot: 'Bottom', mLeft: 'Left', mRight: 'Right', colGap: 'Col Gap', rowGap: 'Row Gap',
        stairPanels: 'Bands & Zone Columns', customZoneCols: 'Custom Hall / Flight / Landing cols',
        zoneBefore: 'Before', zoneFlight: 'Flight', zoneAfter: 'Landing',
        upperWallPanels: 'Upper wall gallery frames', syncUpperLower: 'Plumb-align with lower panels',
        fullWall: 'Full wall', lowerWall: 'Lower', upperWall: 'Upper', rowsCols: 'Rows & Columns',
        settings: 'Modes', battenWidth: 'Batten',
        bbTitle: 'Board & batten', bbSub: 'Battens or a grid, flat or raked',
        stairTitle: 'Staircase', stairSub: 'Watertight knee miters · 10 templates',
        stripWidth: 'Strip Width', netGap: 'Auto Net Gap', verticals: 'Verticals', gridRows: 'Rows',
        topBotRails: 'Top & bottom rails', topRail: 'Top rail', botRail: 'Bottom rail',
        partHeight: 'Part height', capAt: 'Cap at', reachCeiling: 'Full height to ceiling', panellingAboveSteps: 'Above steps',
        theStairs: 'The stairs', setupWizard: 'Wizard',
        climbsLeft: '↖ Climbs left', climbsRight: 'Climbs right ↗',
        stepHeight: 'Step height', stepDepth: 'Step depth',
        wallBefore: 'Wall before stairs', wallAfter: 'Wall after stairs',
        ceilingLanding: 'Ceiling above landing', stepsCount: 'Steps count',
        trimMoulding: 'Trim & Stringer', railWidth: 'Width', gap: 'Rail gap',
        baseboard: 'Baseboard', heightShort: 'Height', gapAbove: 'Bottom gap',
        stairString: 'Stair string', stringShowing: 'Showing above steps',
        runsIntoBase: 'Miters into baseboard', cutoffFirst: 'Cut off at step',
        innerPanels: 'Inner panels', innerBatten: 'Batten', innerGap: 'Inset gap',
        obstacles: 'Doors, windows & outlets', cutList: 'Cut list', buildPack: 'Build Pack',
        cancel: 'Cancel', applyTemplate: 'Apply template',
        stairTplBtn: 'Stair Templates', flatTplBtn: 'Templates', editStairs: 'Edit stairs',
      }
    };

    // =========================================================================
    // 2. CONSTANTS & TEMPLATES (ALL 10 STAIRCASE + 28 FLAT TEMPLATES)
    // =========================================================================
    const STORAGE_KEY = 'wallpanelplanner_replica_v3';
    const uid = () => Math.random().toString(36).slice(2, 9);

    const PAINT_SWATCHES = [
      { name: 'White', hex: '#ffffff' }, { name: 'Chalk', hex: '#f2efe8' },
      { name: 'Linen', hex: '#e4dcce' }, { name: 'Clay', hex: '#c9bca8' },
      { name: 'Oak', hex: '#c8a87c' },   { name: 'Sage', hex: '#93a08a' },
      { name: 'Olive', hex: '#b4a87a' }, { name: 'Forest', hex: '#535539' },
      { name: 'Slate', hex: '#58686a' }, { name: 'Terracotta', hex: '#ac6b53' },
      { name: 'Cocoa', hex: '#5f4940' }, { name: 'Ink', hex: '#2b3440' },
    ];

    const OBSTACLE_PRESETS = [
      { type: 'door', label: 'Door', w: 980, h: 1981, y: 0, treatment: 'cut-around' },
      { type: 'window', label: 'Window', w: 1200, h: 1050, y: 900, treatment: 'cut-around' },
      { type: 'outlet', label: 'Outlet', w: 146, h: 86, y: 450, treatment: 'warn-only' },
      { type: 'opening', label: 'Opening', w: 1200, h: 2040, y: 0, treatment: 'cut-around' },
      { type: 'radiator', label: 'Radiator', w: 1200, h: 600, y: 150, treatment: 'panel-behind' },
      { type: 'fireplace', label: 'Fireplace', w: 1200, h: 1000, y: 0, treatment: 'cut-around' },
      { type: 'tv', label: 'TV', w: 1230, h: 710, y: 1100, treatment: 'panel-behind' },
      { type: 'custom', label: 'Custom', w: 600, h: 600, y: 600, treatment: 'cut-around' },
    ];

    function makeBand(cols = 5, weight = 1) {
      return { id: uid(), cols, weight, colWeights: Array(cols).fill(1 / cols) };
    }
    function makeRow(zone = 'below', cols = 4, weight = 1) {
      return { id: uid(), zone, cols, weight, colWeights: Array(cols).fill(1 / cols) };
    }

    function setUniformMargins(w, g) {
      w.defaultGapMm = g;
      w.margins = { topMm: g, bottomMm: g, leftMm: g, rightMm: g, colGapMm: g, rowGapMm: g, locked: false };
      w.baseboard.gapAboveMm = g;
      w.chairRail.gapMm = g;
      if (w.boardBatten) w.boardBatten.gapWeights = null;
    }

    function createDefaultWall(name = 'Wall 1', widthMm = 3000, heightMm = 2400, roomSide = 'top') {
      return {
        id: uid(),
        name,
        roomSide,
        plainWall: false,
        widthMm,
        heightMm,
        slopedCeiling: false,
        heightLeftMm: 2400,
        heightRightMm: 1850,
        isStaircase: false,
        isBoardBatten: false,
        placement: 'lower',
        battenWidthMm: 34,
        defaultGapMm: 100,
        // Independent 4-Side Margins + Column/Row Gaps!
        margins: {
          topMm: 100,
          bottomMm: 100,
          leftMm: 100,
          rightMm: 100,
          colGapMm: 100,
          rowGapMm: 100,
          locked: false,
        },
        rows: [makeRow('below', 4, 1)],
        chairRail: { enabled: true, heightMm: 971, aboveStepsMm: 1000, widthMm: 58, gapMm: 100 },
        baseboard: { enabled: true, heightMm: 144, gapAboveMm: 100 },
        innerPanels: { enabled: false, battenWidthMm: 17, gapMm: 50 },
        boardBatten: {
          stripWidthMm: 94,
          verticalCount: 7,
          rows: 1,
          railsEnabled: true,
          topRail: true,
          bottomRail: true,
          partHeight: false,
          capAtMm: 1150,
          panellingAboveStepsMm: 900,
          reachCeiling: false,
        },
        staircase: {
          direction: 'right',
          stepHeightMm: 200,
          stepDepthMm: 235,
          steps: 13,
          wallBeforeMm: 650,
          wallAfterMm: 650,
          landingCeilingMm: 2400,
          bands: [makeBand(5, 1)],
          zoneOverride: false,
          colsBefore: 1,
          colsFlight: 3,
          colsAfter: 1,
          upperWallPanels: false,
          upperSyncWithLower: true,
          upperFlightCols: 3,
          upperColWeights: [1/3, 1/3, 1/3],
          stairString: {
            enabled: true,
            showAboveStepsMm: 48,
            joinMode: 'into-baseboard',
          },
        },
        obstacles: [],
      };
    }

    function createDefaultProject() {
      const w1 = createDefaultWall('Wall 1', 3000, 2400, 'top');
      return {
        lang: 'zh',
        unit: 'mm',
        roomMode: false,
        sameHeightAllWalls: true,
        magneticSnap: true,
        activeWallId: w1.id,
        walls: [w1],
        paint: {
          wall: '#f5efe7',
          battens: '#4a4340',
          lowerWall: '#ebe2d6',
          chairRail: '#4a4340',
        },
        cutSettings: {
          jointType: 'mitre',
          stockLengthMm: 2400,
          kerfMm: 3,
          pricePerLength: 8.5,
        },
      };
    }

    const STAIRCASE_TEMPLATES = [
      {
        id: 'st-half-wall', badge: '官方经典',
        nameZh: '半墙楼梯 (Half Wall Stairs)', nameEn: 'Half Wall Stairs',
        descZh: '单排护墙框沿扶手轨道下方延伸，上下平台折线水平过渡，四周边距均可微调。',
        descEn: 'One band of panels riding the flight under the rail. The classic staircase wainscoting.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = false; w.battenWidthMm = 34;
          setUniformMargins(w, 100);
          w.staircase.bands = [makeBand(5, 1)]; w.staircase.upperWallPanels = false;
          w.chairRail = { ...w.chairRail, enabled: true, aboveStepsMm: 1000, widthMm: 58, gapMm: 100 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 100 };
          w.staircase.stairString = { enabled: true, showAboveStepsMm: 48, joinMode: 'into-baseboard' };
          w.innerPanels.enabled = false;
        }
      },
      {
        id: 'st-double-band', badge: '官方经典',
        nameZh: '双层叠级护墙 (Double Band)', nameEn: 'Double Band',
        descZh: '压顶腰线下方堆叠两排护墙框，支持拖拽调节上下行高比例与列宽均分。',
        descEn: 'Two bands stacked under the rail, the double-row wainscoting look up the stairs.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = false; w.battenWidthMm = 34;
          setUniformMargins(w, 85);
          w.staircase.bands = [makeBand(5, 0.5), makeBand(5, 0.5)]; w.staircase.upperWallPanels = false;
          w.chairRail = { ...w.chairRail, enabled: true, aboveStepsMm: 1080, widthMm: 58, gapMm: 85 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 85 };
          w.innerPanels.enabled = false;
        }
      },
      {
        id: 'st-framed', badge: '官方经典',
        nameZh: '双框内嵌楼梯 (Framed Stairs)', nameEn: 'Framed Stairs',
        descZh: '每块平段与斜段面板内部均镶嵌一圈纤细内框木线，四角全部等法向宽半角斜接。',
        descEn: 'Slimmer frame inset in every panel for a double-frame boiserie look.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = false; w.battenWidthMm = 34;
          setUniformMargins(w, 100);
          w.staircase.bands = [makeBand(5, 1)]; w.staircase.upperWallPanels = false;
          w.chairRail = { ...w.chairRail, enabled: true, aboveStepsMm: 1050, widthMm: 58, gapMm: 100 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 100 };
          w.innerPanels = { enabled: true, battenWidthMm: 17, gapMm: 48 };
        }
      },
      {
        id: 'st-tall-band', badge: '官方经典',
        nameZh: '高护墙带 1500mm (Tall Band)', nameEn: 'Tall Band',
        descZh: '腰线抬高至踏步上方 1500mm，呈现四分之三墙高的现代庄重比例。',
        descEn: 'The rail carried up to 1500mm, the three-quarter height period look.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = false; w.battenWidthMm = 38;
          setUniformMargins(w, 100);
          w.staircase.bands = [makeBand(5, 1)]; w.staircase.upperWallPanels = false;
          w.chairRail = { ...w.chairRail, enabled: true, aboveStepsMm: 1500, widthMm: 62, gapMm: 100 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 100 };
          w.innerPanels.enabled = false;
        }
      },
      {
        id: 'st-capped-classic', badge: '官方经典',
        nameZh: '经典封顶板条 (Capped Classic)', nameEn: 'Capped Classic',
        descZh: '半高竖向板条由底轨、顶轨与模制盖板严密闭合，上下平台每个膝部均无缝半角斜接。',
        descEn: 'Part-height battens closed by a bottom rail, top rail and moulded cap, mitred watertight at every knee.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = true;
          w.margins = { topMm: 0, bottomMm: 0, leftMm: 0, rightMm: 0, colGapMm: 0, rowGapMm: 0, locked: false };
          w.boardBatten = { ...w.boardBatten, stripWidthMm: 94, verticalCount: 9, railsEnabled: true, topRail: true, bottomRail: true, panellingAboveStepsMm: 900, reachCeiling: false };
          w.chairRail = { ...w.chairRail, enabled: true, widthMm: 58 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 0 };
          w.staircase.stairString = { enabled: true, showAboveStepsMm: 48, joinMode: 'into-baseboard' };
        }
      },
      {
        id: 'st-bare-battens', badge: '官方经典',
        nameZh: '裸露斜切板条 (Bare Battens)', nameEn: 'Bare Battens',
        descZh: '只有竖向木条、无上下横轨：斜梯段木条上下两端均按楼梯坡度贴合斜切，左右边距可调。',
        descEn: 'Battens alone, no rails: on the flight both ends cut cleanly at the pitch.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = true;
          w.margins = { topMm: 0, bottomMm: 0, leftMm: 0, rightMm: 0, colGapMm: 0, rowGapMm: 0, locked: false };
          w.boardBatten = { ...w.boardBatten, stripWidthMm: 94, verticalCount: 9, railsEnabled: false, topRail: false, bottomRail: false, panellingAboveStepsMm: 900, reachCeiling: false };
          w.chairRail.enabled = false;
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 0 };
          w.staircase.stairString = { enabled: true, showAboveStepsMm: 48, joinMode: 'into-baseboard' };
        }
      },
      {
        id: 'st-slim-battens', badge: '官方经典',
        nameZh: '细木格栅封顶 (Slim Battens)', nameEn: 'Slim Battens',
        descZh: '30mm 窄木条加密均分排列，上下横轨与膝部盖板严丝合缝斜接封顶。',
        descEn: 'Narrower battens set closer together, capped and mitred across every knee.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = true;
          w.margins = { topMm: 0, bottomMm: 0, leftMm: 0, rightMm: 0, colGapMm: 0, rowGapMm: 0, locked: false };
          w.boardBatten = { ...w.boardBatten, stripWidthMm: 30, verticalCount: 22, railsEnabled: true, topRail: true, bottomRail: true, panellingAboveStepsMm: 950, reachCeiling: false };
          w.chairRail = { ...w.chairRail, enabled: true, widthMm: 58 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 0 };
          w.staircase.stairString = { enabled: true, showAboveStepsMm: 48, joinMode: 'into-baseboard' };
        }
      },
      {
        id: 'st-georgian-double', badge: '高阶拓展',
        nameZh: '乔治亚双带内嵌框 (Georgian Double)', nameEn: 'Georgian Double Boiserie',
        descZh: '黄金比例双层护墙带 + 全套内嵌子母线框，适合挑高楼梯间欧式主墙。',
        descEn: 'Proportioned two-band raked wainscoting with inset double frames throughout.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = false; w.battenWidthMm = 34;
          setUniformMargins(w, 85);
          w.staircase.bands = [makeBand(5, 0.62), makeBand(5, 0.38)]; w.staircase.upperWallPanels = false;
          w.chairRail = { ...w.chairRail, enabled: true, aboveStepsMm: 1320, widthMm: 60, gapMm: 85 };
          w.baseboard = { enabled: true, heightMm: 150, gapAboveMm: 85 };
          w.innerPanels = { enabled: true, battenWidthMm: 16, gapMm: 40 };
        }
      },
      {
        id: 'st-full-gallery', badge: '高阶拓展',
        nameZh: '全墙上下分仓画廊 (Full-Wall Stair Gallery)', nameEn: 'Full-Wall Stair Gallery',
        descZh: '腰线下方斜向护墙框 + 腰线上方直达平顶天花板的梯形画廊高框，上下竖线自动铅垂对齐。',
        descEn: 'Lower raked wainscoting paired with plumb-aligned full-height gallery frames above the dado rail.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = false; w.battenWidthMm = 36;
          setUniformMargins(w, 100);
          w.staircase.bands = [makeBand(5, 1)];
          w.staircase.upperWallPanels = true;
          w.staircase.upperSyncWithLower = true;
          w.chairRail = { ...w.chairRail, enabled: true, aboveStepsMm: 1000, widthMm: 58, gapMm: 100 };
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 100 };
          w.innerPanels = { enabled: true, battenWidthMm: 17, gapMm: 48 };
        }
      },
      {
        id: 'st-full-slats', badge: '高阶拓展',
        nameZh: '通顶全高格栅墙 (Full-Height Stair Slats)', nameEn: 'Full-Height Stair Slats',
        descZh: '现代极简竖向木格栅从楼梯斜裙板与踢脚线一路通顶延伸至水平天花板。',
        descEn: 'Floor-to-ceiling vertical slats rising continuously from stair stringer to ceiling.',
        apply: w => {
          w.isStaircase = true; w.isBoardBatten = true;
          w.margins = { topMm: 0, bottomMm: 0, leftMm: 0, rightMm: 0, colGapMm: 0, rowGapMm: 0, locked: false };
          w.boardBatten = { ...w.boardBatten, stripWidthMm: 36, verticalCount: 24, railsEnabled: false, topRail: false, bottomRail: false, panellingAboveStepsMm: 1000, reachCeiling: true };
          w.chairRail.enabled = false;
          w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 0 };
        }
      },
    ];

    const FLAT_TEMPLATES = [
      { id: 'bb-classic', category: 'Board & Batten', name: 'Classic Board & Batten', desc: '6 vertical battens with top rail over baseboard', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 100, verticalCount: 6, rows: 1, railsEnabled: true, topRail: true, bottomRail: false, partHeight: false }; w.chairRail.enabled = false; w.baseboard = { enabled: true, heightMm: 144, gapAboveMm: 0 }; } },
      { id: 'bb-slat', category: 'Board & Batten', name: 'Slat Wall', desc: '28 narrow vertical slats floor to ceiling', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 36, verticalCount: 28, rows: 1, railsEnabled: false, topRail: false, bottomRail: false, partHeight: false }; w.chairRail.enabled = false; w.baseboard = { enabled: true, heightMm: 120, gapAboveMm: 0 }; } },
      { id: 'bb-wide', category: 'Board & Batten', name: 'Wide & Minimal', desc: '4 wide architectural battens', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 140, verticalCount: 4, rows: 1, railsEnabled: true, topRail: true, bottomRail: true, partHeight: false }; w.chairRail.enabled = false; } },
      { id: 'bb-rails', category: 'Board & Batten', name: 'With Top & Bottom Rails', desc: 'Full perimeter rail framing with 7 verticals', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 90, verticalCount: 7, rows: 1, railsEnabled: true, topRail: true, bottomRail: true, partHeight: false }; w.chairRail.enabled = false; } },
      { id: 'bb-sqgrid', category: 'Board & Batten', name: 'Square Grid', desc: '5×4 shared batten square grid', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 70, verticalCount: 5, rows: 3, railsEnabled: true, topRail: true, bottomRail: true, partHeight: false }; w.chairRail.enabled = false; } },
      { id: 'bb-tworow', category: 'Board & Batten', name: 'Two-Row Grid', desc: 'Half-height two-tier batten grid with cap', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 80, verticalCount: 6, rows: 2, railsEnabled: true, topRail: true, bottomRail: true, partHeight: true, capAtMm: 1250 }; w.chairRail = { ...w.chairRail, enabled: true, heightMm: 1250, widthMm: 58 }; } },
      { id: 'bb-windowpane', category: 'Board & Batten', name: 'Windowpane', desc: '5×4 crisp architectural windowpane grid', apply: w => { w.isStaircase = false; w.isBoardBatten = true; setUniformMargins(w, 0); w.boardBatten = { ...w.boardBatten, stripWidthMm: 55, verticalCount: 5, rows: 4, railsEnabled: true, topRail: true, bottomRail: true, partHeight: false }; w.chairRail.enabled = false; } },
      { id: 'gr-single', category: 'Simple Grids', name: 'Single Panel', desc: 'One large statement perimeter frame', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 120); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 1, 1)]; } },
      { id: 'gr-2col', category: 'Simple Grids', name: 'Two Columns', desc: 'Twin full-height vertical frames', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 110); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 2, 1)]; } },
      { id: 'gr-2x2', category: 'Simple Grids', name: '2×2 Grid', desc: 'Balanced 2×2 framed grid', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 100); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 2, 0.5), makeRow('above', 2, 0.5)]; } },
      { id: 'gr-2x3', category: 'Simple Grids', name: '2×3 Grid', desc: 'Two rows of three framed panels', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 100); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 3, 0.5), makeRow('above', 3, 0.5)]; } },
      { id: 'gr-3x3', category: 'Simple Grids', name: '3×3 Grid', desc: 'Nine-panel symmetrical gallery wall', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 95); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 3, 1/3), makeRow('above', 3, 1/3), makeRow('above', 3, 1/3)]; } },
      { id: 'gr-3x4', category: 'Simple Grids', name: '3×4 Grid', desc: 'Twelve-panel feature grid', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 90); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 4, 1/3), makeRow('above', 4, 1/3), makeRow('above', 4, 1/3)]; } },
      { id: 'gr-4x4', category: 'Simple Grids', name: '4×4 Grid', desc: 'Sixteen coffered frames', apply: w => { w.isStaircase = false; w.isBoardBatten = false; setUniformMargins(w, 75); w.placement = 'full'; w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [0,1,2,3].map(() => makeRow('above', 4, 0.25)); } },
      { id: 'cl-wainscot', category: 'Classic', name: 'Wainscoting', desc: 'Traditional lower-wall frames under chair rail', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'lower'; w.battenWidthMm = 34; setUniformMargins(w, 100); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 971, widthMm: 58, gapMm: 100 }; w.innerPanels.enabled = false; w.rows = [makeRow('below', 4, 1)]; } },
      { id: 'cl-dado', category: 'Classic', name: 'Dado Split', desc: 'Tall upper frames + matched lower frames across dado', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 100); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 950, widthMm: 58, gapMm: 100 }; w.innerPanels.enabled = false; w.rows = [makeRow('above', 4, 1), makeRow('below', 4, 1)]; } },
      { id: 'cl-shaker', category: 'Classic', name: 'Shaker Lower', desc: 'Wide 68mm flat Shaker stiles under rail', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'lower'; w.battenWidthMm = 68; setUniformMargins(w, 80); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 1100, widthMm: 60, gapMm: 80 }; w.innerPanels.enabled = false; w.rows = [makeRow('below', 5, 1)]; } },
      { id: 'cl-parisian', category: 'Classic', name: 'Parisian', desc: 'Wide center bay flanked by narrow double-moulded bays', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; w.battenWidthMm = 34; setUniformMargins(w, 100); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 920, widthMm: 58, gapMm: 95 }; w.innerPanels = { enabled: true, battenWidthMm: 17, gapMm: 48 }; w.rows = [{ id: uid(), zone: 'above', cols: 3, weight: 1, colWeights: [0.24, 0.52, 0.24] }, { id: uid(), zone: 'below', cols: 3, weight: 1, colWeights: [0.24, 0.52, 0.24] }]; } },
      { id: 'cl-georgian', category: 'Classic', name: 'Georgian', desc: 'Four-column double-framed period drawing room', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; w.battenWidthMm = 38; setUniformMargins(w, 100); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 960, widthMm: 60, gapMm: 100 }; w.innerPanels = { enabled: true, battenWidthMm: 17, gapMm: 45 }; w.rows = [makeRow('above', 4, 1), makeRow('below', 4, 1)]; } },
      { id: 'cl-victorian', category: 'Classic', name: 'Victorian', desc: 'Three-tier richly proportioned period elevation', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; w.battenWidthMm = 36; setUniformMargins(w, 90); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 950, widthMm: 60, gapMm: 90 }; w.innerPanels = { enabled: true, battenWidthMm: 16, gapMm: 42 }; w.rows = [makeRow('above', 4, 0.72), makeRow('above', 4, 0.28), makeRow('below', 4, 1)]; } },
      { id: 'cl-jacobean', category: 'Classic', name: 'Jacobean', desc: 'Dense 5×3 Tudor/Jacobean oak library coffers', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; w.battenWidthMm = 52; setUniformMargins(w, 65); w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [makeRow('above', 5, 1/3), makeRow('above', 5, 1/3), makeRow('above', 5, 1/3)]; } },
      { id: 'cr-triptych', category: 'Creative', name: 'Triptych', desc: 'Hero center frame with slim flanking wings', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 105); w.chairRail.enabled = false; w.innerPanels = { enabled: true, battenWidthMm: 18, gapMm: 52 }; w.rows = [{ id: uid(), zone: 'above', cols: 3, weight: 1, colWeights: [0.22, 0.56, 0.22] }]; } },
      { id: 'cr-mondrian', category: 'Creative', name: 'Mondrian', desc: 'Asymmetric modernist composition', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 85); w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [{ id: uid(), zone: 'above', cols: 3, weight: 0.36, colWeights: [0.48, 0.22, 0.30] }, { id: uid(), zone: 'above', cols: 2, weight: 0.42, colWeights: [0.30, 0.70] }, { id: uid(), zone: 'above', cols: 3, weight: 0.22, colWeights: [0.24, 0.52, 0.24] }]; } },
      { id: 'cr-brick', category: 'Creative', name: 'Brick Pattern', desc: 'Alternating staggered row offsets', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 80); w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [{ id: uid(), zone: 'above', cols: 3, weight: 1/3, colWeights: [1/3,1/3,1/3] }, { id: uid(), zone: 'above', cols: 4, weight: 1/3, colWeights: [0.16,0.34,0.34,0.16] }, { id: uid(), zone: 'above', cols: 3, weight: 1/3, colWeights: [1/3,1/3,1/3] }]; } },
      { id: 'cr-picframe', category: 'Creative', name: 'Picture Frame', desc: 'Upper gallery frames over bare lower wall', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'upper'; setUniformMargins(w, 100); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 850, widthMm: 58, gapMm: 100 }; w.innerPanels = { enabled: true, battenWidthMm: 17, gapMm: 50 }; w.rows = [makeRow('above', 3, 1)]; } },
      { id: 'cr-artdeco', category: 'Creative', name: 'Art Deco', desc: 'Narrow stepped rhythm with tall center crown', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 85); w.chairRail = { ...w.chairRail, enabled: true, heightMm: 780, widthMm: 55, gapMm: 85 }; w.innerPanels = { enabled: true, battenWidthMm: 15, gapMm: 40 }; w.rows = [{ id: uid(), zone: 'above', cols: 5, weight: 1, colWeights: [0.14, 0.19, 0.34, 0.19, 0.14] }, { id: uid(), zone: 'below', cols: 5, weight: 1, colWeights: [0.14, 0.19, 0.34, 0.19, 0.14] }]; } },
      { id: 'cr-midcentury', category: 'Creative', name: 'Mid-Century', desc: 'Asymmetric horizontal band & vertical slats feel', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 90); w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [{ id: uid(), zone: 'above', cols: 4, weight: 0.72, colWeights: [0.45, 0.18, 0.18, 0.19] }, { id: uid(), zone: 'above', cols: 2, weight: 0.28, colWeights: [0.45, 0.55] }]; } },
      { id: 'cr-horiz', category: 'Creative', name: 'Horizontal Lines', desc: '4 stacked full-width horizontal bands', apply: w => { w.isStaircase = false; w.isBoardBatten = false; w.placement = 'full'; setUniformMargins(w, 90); w.chairRail.enabled = false; w.innerPanels.enabled = false; w.rows = [0,1,2,3].map(() => makeRow('above', 1, 0.25)); } },
    ];

  let project = createDefaultProject();
  project.lang = 'zh';
  if (project.walls && project.walls[0]) { project.walls[0].isStaircase = true; project.walls[0].isBoardBatten = false; project.walls[0].staircase.stairString.enabled = true; project.roomMode = false; }
  try {
    const saved = window.localStorage && localStorage.getItem(WP_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.walls) && parsed.walls.length) project = parsed;
    }
  } catch (_) {}
  if (typeof unitSystem !== 'undefined') {
    if (unitSystem === 'imperial' && project.unit !== 'in') project.unit = 'in';
  }

  let selectedObstacleId = null;
  let clipboardObs = null;
  let currentView = '2d';
  let wpResultTab = 'specs';
  let show3DSizes = true;
  let paintTarget = 'wall';
  let activeTplCategory = 'All';
  let pendingTemplateId = null;
  let wizardStep = 1;
  let svgGeomCache = null;
  let last2DSvgData = null;
  let undoStack = [];
  let redoStack = [];
  let activeSnapGuides = [];
  let snapToastTimer = null;

  const t = k => (I18N[project.lang] || I18N.zh)[k] || k;
  const getActiveWall = () => project.walls.find(w => w.id === project.activeWallId) || project.walls[0];
  const saveLocal = () => { try { if (window.localStorage) localStorage.setItem(WP_STORAGE_KEY, JSON.stringify(project)); } catch (_) {} };
  const pushHistory = () => {
    undoStack.push(JSON.stringify(project));
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
  };
  const mutate = (fn, rebuild = true) => {
    pushHistory();
    fn();
    saveLocal();
    if (rebuild) renderFull();
    else updateOutputsOnly();
  };
  const renderAll = () => { updateOutputsOnly(); };
  function showSnapToast(msg) {
    const el = document.getElementById('wp-snap-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('open');
    clearTimeout(snapToastTimer);
    snapToastTimer = setTimeout(() => { el.classList.remove('open'); }, 1800);
  }

    function gcd(a, b) { return b ? gcd(b, a % b) : a; }

    function formatDim(mm, unit = project.unit, withUnit = false) {
      if (!Number.isFinite(mm)) return '0';
      if (unit === 'mm') return `${Math.round(mm)}${withUnit ? 'mm' : ''}`;
      if (unit === 'cm') {
        const cm = Math.round(mm) / 10;
        return `${Number.isInteger(cm) ? cm : cm.toFixed(1)}${withUnit ? 'cm' : ''}`;
      }
      const total16 = Math.round((mm / 25.4) * 16);
      const sign = total16 < 0 ? '-' : '';
      const abs16 = Math.abs(total16);
      const whole = Math.floor(abs16 / 16);
      const rem = abs16 % 16;
      if (rem === 0) return `${sign}${whole}${withUnit ? '"' : ''}`;
      const g = gcd(rem, 16);
      return `${sign}${whole > 0 ? whole + ' ' : ''}${rem / g}/${16 / g}${withUnit ? '"' : ''}`;
    }

    function parseDim(str, unit = project.unit) {
      const s = String(str).trim().replace(/["'a-zA-Z]/g, '').trim();
      if (!s) return NaN;
      let val = NaN;
      if (unit === 'in' && s.includes('/')) {
        const parts = s.split(/\s+/);
        if (parts.length === 2 && parts[1].includes('/')) {
          const [n, d] = parts[1].split('/').map(Number);
          if (d) val = Number(parts[0]) + n / d;
        } else if (parts.length === 1) {
          const [n, d] = parts[0].split('/').map(Number);
          if (d) val = n / d;
        }
      } else {
        val = Number(s);
      }
      if (!Number.isFinite(val)) return NaN;
      return unit === 'mm' ? val : (unit === 'cm' ? val * 10 : val * 25.4);
    }

    function normalizeWeights(arr, count) {
      const c = Math.max(1, count);
      let res = Array.isArray(arr) ? arr.slice(0, c) : [];
      while (res.length < c) res.push(1 / c);
      const sum = res.reduce((a, b) => a + Math.max(0.04, b), 0);
      return res.map(v => Math.max(0.04, v) / sum);
    }

    function hexToRgb(hex) {
      const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || '#4a4340');
      return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [74, 67, 64];
    }

    function shadeHex(hex, delta) {
      const [r, g, b] = hexToRgb(hex);
      const cl = v => Math.max(0, Math.min(255, Math.round(v + delta)));
      return `rgb(${cl(r)},${cl(g)},${cl(b)})`;
    }

    // =========================================================================
    // 4. WATERTIGHT VECTOR MITER BISECTOR ENGINE (`offsetSpine` & `evalPolylineBetween`)
    //    Guarantees 0.000mm gap and 0.000mm overlap across ALL knee bends in 2D & 3D!
    // =========================================================================

    // Deduplicate near-coincident consecutive spine points
    function cleanSpine(pts) {
      const out = [];
      for (const p of pts) {
        if (!out.length || Math.hypot(p[0] - out[out.length - 1][0], p[1] - out[out.length - 1][1]) > 0.5) {
          out.push([p[0], p[1]]);
        }
      }
      return out;
    }

    // Offset a monotonic u-increasing polyline `spine` perpendicularly by signed distance `d`
    // (d > 0 shifts UPWARD in +y normal direction; d < 0 shifts DOWNWARD)
    // Endpoints at u = spine[0][0] and u = spine[last][0] stay locked vertically on the wall edges!
    function offsetSpine(rawSpine, d) {
      const spine = cleanSpine(rawSpine);
      const m = spine.length - 1;
      if (m < 1) return spine;
      if (Math.abs(d) < 1e-4) return spine.map(p => [p[0], p[1]]);

      const normals = [];
      const tangents = [];
      for (let i = 0; i < m; i++) {
        const dx = spine[i + 1][0] - spine[i][0];
        const dy = spine[i + 1][1] - spine[i][1];
        const len = Math.hypot(dx, dy) || 1;
        const tx = dx / len, ty = dy / len;
        tangents.push([tx, ty]);
        normals.push([-ty, tx]); // upward normal
      }

      const res = [];
      // Left vertical wall edge intersection (keep u = spine[0][0])
      const cos0 = Math.max(0.15, tangents[0][0]);
      res.push([spine[0][0], spine[0][1] + d / cos0]);

      // Interior knee vertices: exact half-angle miter bisector!
      for (let i = 1; i < m; i++) {
        const nPrev = normals[i - 1];
        const nCur = normals[i];
        const denom = Math.max(0.15, 1 + nPrev[0] * nCur[0] + nPrev[1] * nCur[1]);
        const bx = (nPrev[0] + nCur[0]) / denom;
        const by = (nPrev[1] + nCur[1]) / denom;
        res.push([spine[i][0] + d * bx, spine[i][1] + d * by]);
      }

      // Right vertical wall edge intersection (keep u = spine[m][0])
      const cosLast = Math.max(0.15, tangents[m - 1][0]);
      res.push([spine[m][0], spine[m][1] + d / cosLast]);
      return res;
    }

    // Build non-overlapping, watertight mitered 4-vertex quads between offset d0 and offset d1 along `spine`
    function buildMiteredBandQuads(rawSpine, d0, d1) {
      const spine = cleanSpine(rawSpine);
      if (spine.length < 2) return [];
      const low = offsetSpine(spine, Math.min(d0, d1));
      const high = offsetSpine(spine, Math.max(d0, d1));
      const quads = [];
      for (let i = 0; i < spine.length - 1; i++) {
        if (Math.hypot(low[i + 1][0] - low[i][0], low[i + 1][1] - low[i][1]) < 0.5 &&
            Math.hypot(high[i + 1][0] - high[i][0], high[i + 1][1] - high[i][1]) < 0.5) continue;
        quads.push([low[i], low[i + 1], high[i + 1], high[i]]);
      }
      return quads;
    }

    // Evaluate a u-monotonic polyline at `u`
    function evalPolylineY(poly, u) {
      if (!poly.length) return 0;
      if (u <= poly[0][0]) return poly[0][1];
      const last = poly[poly.length - 1];
      if (u >= last[0]) return last[1];
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], b = poly[i + 1];
        if (u >= a[0] - 1e-4 && u <= b[0] + 1e-4) {
          const span = b[0] - a[0];
          if (Math.abs(span) < 1e-5) return Math.max(a[1], b[1]);
          const t = (u - a[0]) / span;
          return a[1] + t * (b[1] - a[1]);
        }
      }
      return last[1];
    }

    // Extract exact polyline vertices from `ua` to `ub` INCLUDING any interior knee vertices!
    // Ensures vertical battens crossing ANY knee bend hug the rail with 0.000mm gap!
    function slicePolylineU(poly, ua, ub) {
      const pts = [[ua, evalPolylineY(poly, ua)]];
      for (let i = 1; i < poly.length - 1; i++) {
        const uKnee = poly[i][0];
        if (uKnee > ua + 0.4 && uKnee < ub - 0.4) {
          pts.push([uKnee, poly[i][1]]);
        }
      }
      pts.push([ub, evalPolylineY(poly, ub)]);
      return pts;
    }

    // Exact 4-bar mitered frame generator (with optional inner crown strip for 3D stepped moulding!)
    function makeMiteredQuadFrame(x0, x1, yBot0, mBot, yTop0, mTop, bw) {
      const w = x1 - x0;
      if (w <= bw * 2.05) return null;
      const secBot = Math.sqrt(1 + mBot * mBot);
      const secTop = Math.sqrt(1 + mTop * mTop);

      const oBL = [x0, yBot0];
      const oBR = [x1, yBot0 + mBot * w];
      const oTR = [x1, yTop0 + mTop * w];
      const oTL = [x0, yTop0];

      const ix0 = x0 + bw;
      const ix1 = x1 - bw;
      const iBL = [ix0, yBot0 + bw * secBot + mBot * bw];
      const iBR = [ix1, yBot0 + bw * secBot + mBot * (w - bw)];
      const iTR = [ix1, yTop0 - bw * secTop + mTop * (w - bw)];
      const iTL = [ix0, yTop0 - bw * secTop + mTop * bw];

      if (iTL[1] <= iBL[1] + 4 || iTR[1] <= iBR[1] + 4) return null;

      // Also compute exact mitered 3D crown ring (inset 22%..78% of bw) so 3D stepped moulding has ZERO corner gap!
      const cIns = bw * 0.22;
      const cWid = bw * 0.56;
      const cx0 = x0 + cIns, cx1 = x1 - cIns;
      const cyBL = yBot0 + cIns * secBot + mBot * cIns;
      const cyTL = yTop0 - cIns * secTop + mTop * cIns;
      const crownRing = (() => {
        const cw = cx1 - cx0;
        if (cw <= cWid * 2) return null;
        const coBL = [cx0, cyBL], coBR = [cx1, cyBL + mBot * cw];
        const coTR = [cx1, cyTL + mTop * cw], coTL = [cx0, cyTL];
        const ciBL = [cx0 + cWid, cyBL + cWid * secBot + mBot * cWid];
        const ciBR = [cx1 - cWid, cyBL + cWid * secBot + mBot * (cw - cWid)];
        const ciTR = [cx1 - cWid, cyTL - cWid * secTop + mTop * (cw - cWid)];
        const ciTL = [cx0 + cWid, cyTL - cWid * secTop + mTop * cWid];
        return {
          top: [ciTL, ciTR, coTR, coTL],
          right: [ciBR, coBR, coTR, ciTR],
          bot: [coBL, coBR, ciBR, ciBL],
          left: [coBL, ciBL, ciTL, coTL],
        };
      })();

      return {
        outer: [oBL, oBR, oTR, oTL],
        inner: [iBL, iBR, iTR, iTL],
        bars: {
          top:   [iTL, iTR, oTR, oTL],
          right: [iBR, oBR, oTR, iTR],
          bot:   [oBL, oBR, iBR, iBL],
          left:  [oBL, iBL, iTL, oTL],
        },
        crownBars: crownRing,
        lengths: {
          top: Math.hypot(w, oTR[1] - oTL[1]),
          bot: Math.hypot(w, oBR[1] - oBL[1]),
          left: oTL[1] - oBL[1],
          right: oTR[1] - oBR[1],
        },
        center: [(x0 + x1) / 2, (iBL[1] + iBR[1] + iTR[1] + iTL[1]) / 4],
        innerOpenW: ix1 - ix0,
        innerOpenH: Math.min(iTL[1] - iBL[1], iTR[1] - iBR[1]),
        perpH: ((oTL[1] - oBL[1]) + (oTR[1] - oBR[1])) / 2 * (1 / Math.max(secBot, secTop)),
        spanW: w,
      };
    }

    // =========================================================================
    // 5. UNIFIED GEOMETRY ENGINE (WATERTIGHT STAIRCASE + FLAT WALL + 4-SIDE MARGINS)
    // =========================================================================
    function rectOverlap(a, b) {
      const x0 = Math.max(a.x, b.x), y0 = Math.max(a.y, b.y);
      const x1 = Math.min(a.x + a.w, b.x + b.w), y1 = Math.min(a.y + a.h, b.y + b.h);
      return (x1 > x0 + 0.5 && y1 > y0 + 0.5) ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
    }

    function subtractIntervals(start, end, cuts) {
      let segs = [[start, end]];
      for (const [c0, c1] of cuts) {
        const next = [];
        for (const [s0, s1] of segs) {
          if (c1 <= s0 || c0 >= s1) { next.push([s0, s1]); continue; }
          if (c0 > s0) next.push([s0, c0]);
          if (c1 < s1) next.push([c1, s1]);
        }
        segs = next;
      }
      return segs.filter(([a, b]) => b - a > 12);
    }

    function computeWallGeometry(wall) {
      if (wall.isStaircase) return computeStaircaseGeometry(wall);
      return computeFlatWallGeometry(wall);
    }

    // -------------------- 5A. WATERTIGHT STAIRCASE GEOMETRY --------------------
    function computeStaircaseGeometry(wall) {
      const st = wall.staircase;
      const mg = wall.margins;
      const steps = Math.max(2, Math.round(st.steps));
      const rise = Math.max(80, st.stepHeightMm);
      const going = Math.max(100, st.stepDepthMm);
      const uBefore = Math.max(0, st.wallBeforeMm);
      const uAfter = Math.max(0, st.wallAfterMm);
      const flightRun = steps * going;
      const totalRise = steps * rise;
      const W = uBefore + flightRun + uAfter;
      const H = totalRise + Math.max(1200, st.landingCeilingMm);
      const dir = st.direction;

      // In canonical u-space (0 = lower hall start, W = upper landing end):
      // Left/Right margins map cleanly to canonical start/end margins!
      const mStart = Math.max(0, dir === 'right' ? mg.leftMm : mg.rightMm);
      const mEnd = Math.max(0, dir === 'right' ? mg.rightMm : mg.leftMm);
      const mTop = Math.max(0, mg.topMm);
      const mBot = Math.max(0, mg.bottomMm);
      const colGap = Math.max(10, mg.colGapMm);
      const rowGap = Math.max(10, mg.rowGapMm);

      const slope = rise / going;
      const hypotStep = Math.hypot(going, rise);
      const cosT = going / hypotStep;
      const thetaRad = Math.atan(slope);
      const thetaDeg = (thetaRad * 180) / Math.PI;
      const halfMiterStr = `${(thetaDeg / 2).toFixed(1)}°`;

      const toX = u => (dir === 'right' ? u : W - u);
      const mapPoly = uPoly => {
        const pts = uPoly.map(([u, y]) => [toX(u), y]);
        return dir === 'right' ? pts : pts.slice().reverse();
      };

      const u0 = uBefore;
      const u1 = uBefore + flightRun;
      const yNose = u => (u <= u0 ? 0 : (u >= u1 ? totalRise : (u - u0) * slope));

      const wallPoly = [[0, 0], [W, 0], [W, H], [0, H]];
      const trimPolys = [];
      const frameItems = [];
      const battenPolys = [];
      const cutPieces = [];
      const dividers = [];
      const warnings = [];

      // 1. Exact Step Profile & Disjoint Per-Step 3D Columns (ZERO concave 3D triangulation / ZERO z-fighting!)
      const stepTopPtsU = [[u0 + going, 0]];
      const treads3D = [];
      for (let k = 1; k <= steps; k++) {
        const uR = u0 + k * going;
        const yB = (k - 1) * rise;
        const yT = k * rise;
        const uNext = k < steps ? u0 + (k + 1) * going : W;
        if (k > 1) stepTopPtsU.push([uR, yB]);
        stepTopPtsU.push([uR, yT]);
        if (uNext > uR) stepTopPtsU.push([uNext, yT]);
        treads3D.push({
          x0: Math.min(toX(uR), toX(uNext)),
          x1: Math.max(toX(uR), toX(uNext)),
          yBot: yB,
          yTop: yT,
          isLanding: k === steps,
        });
      }
      const stepsMassU = [...stepTopPtsU, [W, 0]];
      const underStairShadowU = [[u0, 0], [u1, totalRise], [W, totalRise], [W, 0]];

      // 2. NON-OVERLAPPING, WATERTIGHT BASEBOARD + STAIR STRINGER + UPPER BASEBOARD!
      const baseEn = wall.baseboard.enabled;
      const baseH = baseEn ? Math.min(wall.baseboard.heightMm, rise * 1.9) : 0;
      const strCfg = st.stairString;
      const strEn = strCfg.enabled;
      const stringVert = strEn ? (strCfg.showAboveStepsMm / cosT) : 0;

      // Also build continuous bottom-trim top spine `bottomTrimSpineU` for Board & Batten rails/battens!
      let bottomTrimSpineU;

      if (baseEn && strEn && strCfg.joinMode === 'into-baseboard') {
        const deltaU = (baseH - stringVert) / slope;
        const uKLow = Math.max(0, Math.min(u0 + going, u0 + deltaU));
        const uKUp = W > u1 + 2 ? Math.max(u1, Math.min(W, u1 + Math.max(0, deltaU))) : u1;

        // Miter joint point on lower floor (or Riser 1) so Lower Baseboard & Stringer share ONE exact diagonal miter edge!
        const uBotJoint = Math.min(u0 + going, Math.max(0, uKLow + baseH * Math.tan(thetaRad / 2)));

        // (a) Lower Hall Baseboard (non-overlapping!)
        if (uKLow > 0.5 || uBotJoint > 0.5) {
          const lowBaseU = [[0, 0], [uBotJoint, 0], [uKLow, baseH]];
          if (uKLow > 0.5) lowBaseU.push([0, baseH]);
          trimPolys.push({ kind: 'baseboard', colorKey: 'battens', depthMm: 20, poly: mapPoly(lowBaseU), miteredTop: true });
          cutPieces.push({ category: 'Baseboard (Hall)', profileMm: baseH, lengthMm: Math.max(uKLow, uBotJoint), ends: `90° / ${halfMiterStr}` });
        }

        // (b) Sloped Stair Stringer (shares [uBotJoint, 0]->[uKLow, baseH] at bottom AND [u1, totalRise]->[uKUp, yStrTop(uKUp)] at top!)
        const yStrAt = u => (u - u0) * slope + stringVert;
        const yTopAtKUp = W > u1 + 2 ? Math.min(totalRise + baseH, yStrAt(uKUp)) : yStrAt(u1);
        const strU = [[uBotJoint, 0]];
        if (uBotJoint < u0 + going - 0.5) strU.push([u0 + going, 0]);
        // Walk up every step riser & tread from k=1 to k=steps
        for (let k = 1; k <= steps; k++) {
          const uR = u0 + k * going;
          strU.push([uR, (k - 1) * rise], [uR, k * rise]);
        }
        // Top miter edge meeting Upper Landing Baseboard at (u1, totalRise) -> (uKUp, yTopAtKUp)
        if (W > u1 + 2 && baseH < stringVert) {
          // Tall stringer eases down to shorter upper baseboard
          const uEase = Math.min(W, u1 + (stringVert - baseH) * 0.6);
          strU.push([uEase, totalRise], [uEase, totalRise + baseH], [u1, totalRise + stringVert]);
        } else {
          strU.push([uKUp, yTopAtKUp]);
        }
        strU.push([uKLow, yStrAt(uKLow)]);

        trimPolys.push({ kind: 'stringer', colorKey: 'battens', depthMm: 20, poly: mapPoly(strU), miteredTop: true });
        cutPieces.push({ category: 'Stair String', profileMm: Math.round(strCfg.showAboveStepsMm + rise * cosT), lengthMm: Math.hypot(uKUp - uKLow, yTopAtKUp - baseH), ends: `${halfMiterStr} / ${halfMiterStr}` });

        // (c) Upper Landing Baseboard (shares [u1, totalRise]->[uKUp, totalRise+baseH] seamlessly!)
        if (W - u1 > 2) {
          let upStartBot = u1, upStartTop = uKUp;
          if (baseH < stringVert) {
            upStartBot = Math.min(W, u1 + (stringVert - baseH) * 0.6);
            upStartTop = upStartBot;
          }
          if (W - upStartTop > 1) {
            const upBaseU = [[upStartBot, totalRise], [W, totalRise], [W, totalRise + baseH], [upStartTop, totalRise + baseH]];
            trimPolys.push({ kind: 'baseboard', colorKey: 'battens', depthMm: 20, poly: mapPoly(upBaseU), miteredTop: true });
            cutPieces.push({ category: 'Baseboard (Landing)', profileMm: baseH, lengthMm: W - upStartBot, ends: `${halfMiterStr} / 90°` });
          }
        }

        // Exact continuous 3-segment top spine of the baseboard+stringer assembly!
        const pts = [];
        if (uKLow > 0.5) pts.push([0, baseH]);
        pts.push([uKLow, yStrAt(uKLow)]);
        pts.push([uKUp, yTopAtKUp]);
        if (W - uKUp > 0.5) pts.push([W, totalRise + baseH]);
        bottomTrimSpineU = cleanSpine(pts);
      } else {
        // Cutoff-at-first-step OR only one of baseboard/stringer enabled
        if (baseEn) {
          const uEndLow = u0 + going;
          const hLow = Math.min(baseH, rise);
          trimPolys.push({ kind: 'baseboard', colorKey: 'battens', depthMm: 20, poly: mapPoly([[0, 0], [uEndLow, 0], [uEndLow, hLow], [0, hLow]]) });
          cutPieces.push({ category: 'Baseboard (Hall)', profileMm: hLow, lengthMm: uEndLow, ends: '90° / 90°' });
          if (W - u1 > 2) {
            trimPolys.push({ kind: 'baseboard', colorKey: 'battens', depthMm: 20, poly: mapPoly([[u1, totalRise], [W, totalRise], [W, totalRise + baseH], [u1, totalRise + baseH]]) });
            cutPieces.push({ category: 'Baseboard (Landing)', profileMm: baseH, lengthMm: W - u1, ends: '90° / 90°' });
          }
        }
        if (strEn && strCfg.showAboveStepsMm > 2) {
          const uS = u0 + going;
          const strU = [[uS, rise]];
          for (let k = 2; k <= steps; k++) {
            const uR = u0 + k * going;
            strU.push([uR, (k - 1) * rise], [uR, k * rise]);
          }
          strU.push([u1, totalRise + stringVert], [uS, rise + stringVert]);
          trimPolys.push({ kind: 'stringer', colorKey: 'battens', depthMm: 20, poly: mapPoly(strU) });
          cutPieces.push({ category: 'Stair String', profileMm: Math.round(strCfg.showAboveStepsMm + rise * cosT), lengthMm: Math.hypot(u1 - uS, totalRise - rise), ends: '90° / 90°' });
        }
        const yL = baseEn ? Math.min(baseH, rise) : 0;
        const yU = totalRise + (baseEn ? baseH : 0);
        const yStrLine = u => (u - u0) * slope + stringVert;
        const uKL = Math.max(0, Math.min(W, u0 + (yL - stringVert) / slope));
        const uKU = Math.max(uKL, Math.min(W, u0 + (yU - stringVert) / slope));
        const sp = [];
        if (uKL > 0.5) sp.push([0, yL]);
        sp.push([uKL, uKL > 0.5 ? yL : yStrLine(uKL)]);
        sp.push([uKU, W - uKU > 0.5 ? yU : yStrLine(uKU)]);
        if (W - uKU > 0.5) sp.push([W, yU]);
        bottomTrimSpineU = cleanSpine(sp);
      }

      // 3. WATERTIGHT MITERED CHAIR RAIL (Using exact vector bisector `buildMiteredBandQuads` + matching 3D bead quads!)
      const isBB = wall.isBoardBatten;
      const bb = wall.boardBatten;
      const railShown = isBB ? (bb.railsEnabled && !bb.reachCeiling && wall.chairRail.enabled) : wall.chairRail.enabled;
      const bandTopAboveSteps = isBB ? (bb.reachCeiling ? H : bb.panellingAboveStepsMm) : wall.chairRail.aboveStepsMm;
      const rw = wall.chairRail.widthMm;

      const topCapSpineU = cleanSpine([
        [0, bandTopAboveSteps],
        ...(u0 > 0.5 ? [[u0, bandTopAboveSteps]] : []),
        [u1, bandTopAboveSteps + totalRise],
        ...(W - u1 > 0.5 ? [[W, bandTopAboveSteps + totalRise]] : []),
      ]);

      let lowerPaintPoly = null;
      if (!bb.reachCeiling) {
        const paintSpine = offsetSpine(topCapSpineU, railShown ? rw * 0.5 : 0);
        lowerPaintPoly = mapPoly([[0, 0], [W, 0], ...paintSpine.slice().reverse()]);
      }

      if (railShown) {
        const railQuadsU = buildMiteredBandQuads(topCapSpineU, 0, rw);
        const beadQuadsU = buildMiteredBandQuads(topCapSpineU, rw * 0.24, rw * 0.76);
        railQuadsU.forEach((qU, qi) => {
          const beadU = beadQuadsU[qi];
          trimPolys.push({
            kind: 'chairRail', colorKey: 'chairRail', depthMm: 34,
            poly: mapPoly(qU),
            beadPoly: beadU ? mapPoly(beadU) : null,
          });
          const segLen = Math.hypot(qU[1][0] - qU[0][0], qU[1][1] - qU[0][1]);
          cutPieces.push({ category: 'Chair rail', profileMm: rw, lengthMm: segLen, ends: `${halfMiterStr} / ${halfMiterStr}` });
        });

        const uMid = (u0 + u1) / 2;
        dividers.push({ type: 'stair-rail', x: toX(uMid), y: bandTopAboveSteps + (uMid - u0) * slope + rw / (2 * cosT) });
      } else if (isBB && !bb.reachCeiling) {
        const uMid = (u0 + u1) / 2;
        dividers.push({ type: 'stair-rail', x: toX(uMid), y: bandTopAboveSteps + (uMid - u0) * slope });
      }

      // 4A. STAIRCASE + FRAMED PANELS (With 4-Side Margins, Zone Override, Upper Plumb Sync & Margin Drag Handles!)
      if (!isBB) {
        const bw = wall.battenWidthMm;
        const chairGap = wall.chairRail.enabled ? wall.chairRail.gapMm : mTop;
        const minPanelW = wall.innerPanels.enabled
          ? 2 * (bw + wall.innerPanels.gapMm + wall.innerPanels.battenWidthMm) + 32
          : 2 * bw + 44;

        const kneeHalfGap = colGap * 0.5;
        const availBefore = u0 > 0 ? (u0 - mStart - kneeHalfGap) : -1;
        const availAfter = uAfter > 0 ? (uAfter - kneeHalfGap - mEnd) : -1;
        const canFitBefore = availBefore >= minPanelW;
        const canFitAfter = availAfter >= minPanelW;

        if (u0 > 15 && !canFitBefore) {
          warnings.push(project.lang === 'zh'
            ? `下平台净宽不足最小框宽 (${formatDim(minPanelW, project.unit, true)})，已自动留白（可减小左边距或线条宽）。`
            : `Lower hall wall is narrower than min panel width (${formatDim(minPanelW, project.unit, true)}), left bare.`);
        }
        if (uAfter > 15 && !canFitAfter) {
          warnings.push(project.lang === 'zh'
            ? `上平台净宽不足最小框宽 (${formatDim(minPanelW, project.unit, true)})，已自动留白（可减小右边距或线条宽）。`
            : `Upper landing wall is narrower than min panel width (${formatDim(minPanelW, project.unit, true)}), left bare.`);
        }

        const bands = st.bands.length ? st.bands.slice(0, 2) : [makeBand(5, 1)];
        const bWeights = normalizeWeights(bands.map(b => b.weight), bands.length);

        const emitPanel = (uLeft, uRight, yBotAtULeft, mBotU, yTopAtULeft, mTopU) => {
          const xL = Math.min(toX(uLeft), toX(uRight));
          const xR = Math.max(toX(uLeft), toX(uRight));
          const pw = xR - xL;
          const yBL = dir === 'right' ? yBotAtULeft : (yBotAtULeft + mBotU * pw);
          const yTL = dir === 'right' ? yTopAtULeft : (yTopAtULeft + mTopU * pw);
          const mB = dir === 'right' ? mBotU : -mBotU;
          const mT = dir === 'right' ? mTopU : -mTopU;

          const outerFrame = makeMiteredQuadFrame(xL, xR, yBL, mB, yTL, mT, bw);
          if (!outerFrame) return;

          let innerFrame = null;
          if (wall.innerPanels.enabled) {
            const ig = wall.innerPanels.gapMm;
            const ibw = wall.innerPanels.battenWidthMm;
            const inset = bw + ig;
            const secB = Math.sqrt(1 + mB * mB);
            const secT = Math.sqrt(1 + mT * mT);
            innerFrame = makeMiteredQuadFrame(xL + inset, xR - inset, yBL + inset * secB + mB * inset, mB, yTL - inset * secT + mT * inset, mT, ibw);
          }

          const isRaked = Math.abs(mB) > 0.001 || Math.abs(mT) > 0.001;
          const endStr = isRaked ? `${(45 - thetaDeg / 2).toFixed(1)}° / ${(45 + thetaDeg / 2).toFixed(1)}°` : '45° / 45°';
          cutPieces.push(
            { category: isRaked ? 'Raked Frame Rails' : 'Horizontal Strips', profileMm: bw, lengthMm: outerFrame.lengths.top, ends: endStr },
            { category: isRaked ? 'Raked Frame Rails' : 'Horizontal Strips', profileMm: bw, lengthMm: outerFrame.lengths.bot, ends: endStr },
            { category: 'Vertical Strips', profileMm: bw, lengthMm: outerFrame.lengths.left, ends: endStr },
            { category: 'Vertical Strips', profileMm: bw, lengthMm: outerFrame.lengths.right, ends: endStr },
          );
          if (innerFrame) {
            const ibw = wall.innerPanels.battenWidthMm;
            cutPieces.push(
              { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.top, ends: endStr },
              { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.bot, ends: endStr },
              { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.left, ends: endStr },
              { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.right, ends: endStr },
            );
          }

          frameItems.push({
            frame: outerFrame,
            innerFrame,
            openW: innerFrame ? innerFrame.innerOpenW : outerFrame.innerOpenW,
            openH: innerFrame ? innerFrame.innerOpenH : outerFrame.innerOpenH,
            labelOuter: `${formatDim(outerFrame.spanW)} × ${formatDim(Math.round(outerFrame.lengths.left))}`,
            labelInner: innerFrame ? `inner ${formatDim(innerFrame.spanW)} × ${formatDim(Math.round(innerFrame.lengths.left))}` : null,
          });
        };

        const flightYBotOff = stringVert + mBot / cosT;
        const flightYTopOff = bandTopAboveSteps - chairGap / cosT;
        const flightSpanV = flightYTopOff - flightYBotOff - (bands.length - 1) * (rowGap / cosT);

        const landYBotOff = baseH + mBot;
        const landYTopOff = bandTopAboveSteps - chairGap;
        const landSpanV = landYTopOff - landYBotOff - (bands.length - 1) * rowGap;
        const landingFitsMulti = bands.length === 1 || (landSpanV * Math.min(...bWeights) >= 2 * bw + 32);

        let curFlightTop = flightYTopOff;
        let curLandTop = landYTopOff;
        let firstBandFlightCols = 3;
        let firstBandFlightWeights = [1/3, 1/3, 1/3];
        let firstBandBeforeCols = 0;
        let firstBandAfterCols = 0;

        bands.forEach((band, bIdx) => {
          let colsBefore = 0, colsFlight = 1, colsAfter = 0;
          if (st.zoneOverride) {
            colsBefore = canFitBefore ? Math.min(Math.floor(availBefore / minPanelW), Math.max(0, st.colsBefore)) : 0;
            colsAfter = canFitAfter ? Math.min(Math.floor(availAfter / minPanelW), Math.max(0, st.colsAfter)) : 0;
            colsFlight = Math.max(1, st.colsFlight);
          } else {
            const totalCols = Math.max(1, band.cols);
            if (canFitBefore && totalCols >= 2) colsBefore = Math.min(Math.floor(availBefore / minPanelW), Math.max(1, Math.round(totalCols * (u0 / W))));
            if (canFitAfter && totalCols - colsBefore >= 2) colsAfter = Math.min(Math.floor(availAfter / minPanelW), Math.max(1, Math.round(totalCols * (uAfter / W))));
            colsFlight = Math.max(1, totalCols - colsBefore - colsAfter);
          }

          const cw = normalizeWeights(band.colWeights, colsFlight);
          if (bIdx === 0) {
            firstBandFlightCols = colsFlight;
            firstBandFlightWeights = cw;
            firstBandBeforeCols = colsBefore;
            firstBandAfterCols = colsAfter;
          }

          const fBandH = flightSpanV * bWeights[bIdx];
          const fBandBot = curFlightTop - fBandH;

          if (bIdx > 0) {
            const uMid = (u0 + u1) / 2;
            dividers.push({ type: 'stair-band', x: toX(uMid), y: yNose(uMid) + curFlightTop + (rowGap / cosT) * 0.5 });
          }

          // Lower landing panels (with draggable dividers when colsBefore >= 2)
          if (colsBefore > 0 && (landingFitsMulti || bIdx === 0)) {
            const lTop = landingFitsMulti ? curLandTop : landYTopOff;
            const lBot = landingFitsMulti ? (curLandTop - landSpanV * bWeights[bIdx]) : landYBotOff;
            const spanU = availBefore - (colsBefore - 1) * colGap;
            const bwBefore = normalizeWeights(st.beforeColWeights, colsBefore);
            const bDivUs = [], bColWs = [];
            let cu = mStart;
            for (let c = 0; c < colsBefore; c++) {
              const pw = spanU * bwBefore[c];
              bColWs.push(pw);
              if (c > 0 && bIdx === 0) {
                const uDiv = cu - colGap / 2;
                bDivUs.push(uDiv);
                dividers.push({
                  type: 'stair-before-col', colIdx: c - 1, colsZone: colsBefore,
                  uStart: mStart, uEnd: mStart + availBefore,
                  uMin: cu - colGap - spanU * bwBefore[c - 1] + minPanelW,
                  uMax: cu + pw - minPanelW,
                  pad: minPanelW, gap: colGap,
                  rowDivUs: bDivUs, rowColWs: bColWs,
                  x: toX(uDiv), y: (lBot + lTop) / 2, h: (lTop - lBot) * 0.65,
                });
              }
              emitPanel(cu, cu + pw, lBot, 0, lTop, 0);
              cu += pw + colGap;
            }
          }

          // Flight panels
          const uFStart = u0 > 0 ? (u0 + kneeHalfGap) : mStart;
          const uFEnd = uAfter > 0 ? (u1 - kneeHalfGap) : (u1 - mEnd);
          const fAvailU = (uFEnd - uFStart) - (colsFlight - 1) * colGap;
          const bandDivUs = [];
          const bandColWs = [];
          if (fAvailU >= minPanelW && fBandH > (2 * bw) / cosT) {
            let cu = uFStart;
            for (let c = 0; c < colsFlight; c++) {
              const pw = fAvailU * cw[c];
              bandColWs.push(pw);
              if (c > 0) {
                const uDiv = cu - colGap / 2;
                bandDivUs.push(uDiv);
                dividers.push({
                  type: 'stair-col', bandId: band.id, colIdx: c - 1, colsFlight,
                  uStart: uFStart, uEnd: uFEnd, availU: fAvailU,
                  uMin: cu - colGap - fAvailU * cw[c - 1] + minPanelW,
                  uMax: cu + pw - minPanelW,
                  pad: minPanelW, gap: colGap,
                  rowDivUs: bandDivUs, rowColWs: bandColWs,
                  x: toX(uDiv),
                  y: yNose(uDiv) + (fBandBot + curFlightTop) / 2,
                  h: fBandH * 0.65,
                });
              }
              emitPanel(cu, cu + pw, yNose(cu) + fBandBot, slope, yNose(cu) + curFlightTop, slope);
              cu += pw + colGap;
            }
          }

          // Upper landing panels (with draggable dividers when colsAfter >= 2)
          if (colsAfter > 0 && (landingFitsMulti || bIdx === 0)) {
            const lTop = totalRise + (landingFitsMulti ? curLandTop : landYTopOff);
            const lBot = totalRise + (landingFitsMulti ? (curLandTop - landSpanV * bWeights[bIdx]) : landYBotOff);
            const spanU = availAfter - (colsAfter - 1) * colGap;
            const bwAfter = normalizeWeights(st.afterColWeights, colsAfter);
            const aDivUs = [], aColWs = [];
            let cu = u1 + kneeHalfGap;
            for (let c = 0; c < colsAfter; c++) {
              const pw = spanU * bwAfter[c];
              aColWs.push(pw);
              if (c > 0 && bIdx === 0) {
                const uDiv = cu - colGap / 2;
                aDivUs.push(uDiv);
                dividers.push({
                  type: 'stair-after-col', colIdx: c - 1, colsZone: colsAfter,
                  uStart: u1 + kneeHalfGap, uEnd: u1 + kneeHalfGap + availAfter,
                  uMin: cu - colGap - spanU * bwAfter[c - 1] + minPanelW,
                  uMax: cu + pw - minPanelW,
                  pad: minPanelW, gap: colGap,
                  rowDivUs: aDivUs, rowColWs: aColWs,
                  x: toX(uDiv), y: (lBot + lTop) / 2, h: (lTop - lBot) * 0.65,
                });
              }
              emitPanel(cu, cu + pw, lBot, 0, lTop, 0);
              cu += pw + colGap;
            }
          }

          curFlightTop = fBandBot - rowGap / cosT;
          curLandTop = curLandTop - landSpanV * bWeights[bIdx] - rowGap;
        });

        // Upper Wall Gallery Panels ABOVE Chair Rail (Supports automatic plumb-line sync OR independent columns + drag handles!)
        if (st.upperWallPanels && wall.chairRail.enabled) {
          const topCeilY = H - mTop;
          const rTopOff = bandTopAboveSteps + rw + chairGap;
          const rTopOffFlight = bandTopAboveSteps + (rw + chairGap) / cosT;

          const upBeforeCols = st.upperSyncWithLower ? firstBandBeforeCols : (canFitBefore ? 1 : 0);
          const upAfterCols = st.upperSyncWithLower ? firstBandAfterCols : (canFitAfter ? 1 : 0);

          if (upBeforeCols > 0 && topCeilY - rTopOff > 2 * bw + 60) {
            const spanU = availBefore - (upBeforeCols - 1) * colGap;
            let cu = mStart;
            for (let c = 0; c < upBeforeCols; c++) {
              const pw = spanU / upBeforeCols;
              emitPanel(cu, cu + pw, rTopOff, 0, topCeilY, 0);
              cu += pw + colGap;
            }
          }

          const uFStart = u0 > 0 ? u0 + kneeHalfGap : mStart;
          const uFEnd = uAfter > 0 ? u1 - kneeHalfGap : u1 - mEnd;
          const upCols = st.upperSyncWithLower ? firstBandFlightCols : Math.max(1, st.upperFlightCols || 3);
          const upWeights = st.upperSyncWithLower ? firstBandFlightWeights : normalizeWeights(st.upperColWeights, upCols);
          const fAvail = (uFEnd - uFStart) - (upCols - 1) * colGap;
          const upperDivUs = [];
          const upperColWs = [];
          let cu = uFStart;
          for (let c = 0; c < upCols; c++) {
            const pw = fAvail * upWeights[c];
            upperColWs.push(pw);
            const yB0 = yNose(cu) + rTopOffFlight;
            if (!st.upperSyncWithLower && c > 0) {
              const uDiv = cu - colGap / 2;
              upperDivUs.push(uDiv);
              dividers.push({
                type: 'stair-upper-col', bandId: '__upper__', colIdx: c - 1, colsFlight: upCols,
                uStart: uFStart, uEnd: uFEnd, availU: fAvail,
                uMin: cu - colGap - fAvail * upWeights[c - 1] + minPanelW,
                uMax: cu + pw - minPanelW,
                pad: minPanelW, gap: colGap,
                rowDivUs: upperDivUs, rowColWs: upperColWs,
                x: toX(uDiv),
                y: (yNose(uDiv) + rTopOffFlight + topCeilY) / 2,
                h: (topCeilY - (yNose(uDiv) + rTopOffFlight)) * 0.5,
              });
            }
            if (topCeilY - (yB0 + slope * pw) > 2 * bw + 50) {
              emitPanel(cu, cu + pw, yB0, slope, topCeilY, 0);
            }
            cu += pw + colGap;
          }

          if (upAfterCols > 0 && topCeilY - (totalRise + rTopOff) > 2 * bw + 60) {
            const spanU = availAfter - (upAfterCols - 1) * colGap;
            let cu = u1 + kneeHalfGap;
            for (let c = 0; c < upAfterCols; c++) {
              const pw = spanU / upAfterCols;
              emitPanel(cu, cu + pw, totalRise + rTopOff, 0, topCeilY, 0);
              cu += pw + colGap;
            }
          }
        }

        // Cross-band & upper/lower plumb targets for staircase flight dividers
        const stairDivGroups = new Map();
        for (const dv of dividers) {
          if (dv.type === 'stair-col' || dv.type === 'stair-upper-col') {
            stairDivGroups.set(dv.bandId, dv.rowDivUs || []);
          }
        }
        for (const dv of dividers) {
          if (dv.type === 'stair-col' || dv.type === 'stair-upper-col') {
            const sibs = [];
            for (const [gid, us] of stairDivGroups.entries()) {
              if (gid !== dv.bandId) sibs.push(...us);
            }
            dv.plumbUs = sibs;
          }
        }
      }

      // 4B. STAIRCASE + BOARD & BATTEN (100% WATERTIGHT KNEE MITERS & KNEE-SLICED BATTENS!)
      else {
        const sw = bb.stripWidthMm;
        const n = Math.max(2, bb.verticalCount);
        const spanW = Math.max(sw * 2, W - mStart - mEnd);
        const hasTopRail = bb.railsEnabled && bb.topRail && !bb.reachCeiling;
        const hasBotRail = bb.railsEnabled && bb.bottomRail;

        // Shift bottom spine upward by mBot (bottom margin), and top spine downward by (reachCeiling ? mTop : 0)
        const baseSpineShifted = offsetSpine(bottomTrimSpineU, mBot);
        const ceilingOrCapSpine = bb.reachCeiling
          ? [[0, H - mTop], [W, H - mTop]]
          : topCapSpineU;

        let botSurfaceForBattens = baseSpineShifted;
        let topSurfaceForBattens = ceilingOrCapSpine;

        // Watertight Mitered Bottom Rail Quads
        if (hasBotRail) {
          const botQuads = buildMiteredBandQuads(baseSpineShifted, 0, sw);
          botQuads.forEach(qU => {
            battenPolys.push({ kind: 'rail', poly: mapPoly(qU) });
            cutPieces.push({ category: 'Bottom Rail', profileMm: sw, lengthMm: Math.hypot(qU[1][0] - qU[0][0], qU[1][1] - qU[0][1]), ends: `${halfMiterStr} / ${halfMiterStr}` });
          });
          botSurfaceForBattens = offsetSpine(baseSpineShifted, sw);
        }

        // Watertight Mitered Top Rail Quads
        if (hasTopRail) {
          const topQuads = buildMiteredBandQuads(ceilingOrCapSpine, -sw, 0);
          topQuads.forEach(qU => {
            battenPolys.push({ kind: 'rail', poly: mapPoly(qU) });
            cutPieces.push({ category: 'Top Rail', profileMm: sw, lengthMm: Math.hypot(qU[1][0] - qU[0][0], qU[1][1] - qU[0][1]), ends: `${halfMiterStr} / ${halfMiterStr}` });
          });
          topSurfaceForBattens = offsetSpine(ceilingOrCapSpine, -sw);
        }

        // Vertical Battens: support custom gapWeights so EVERY interior batten can be dragged with symmetric magnetic snap!
        const gapCount = n - 1;
        const totalGap = Math.max(gapCount * 16, spanW - n * sw);
        const gw = normalizeWeights(bb.gapWeights, gapCount);
        const gapWs = gw.map(w => totalGap * w);
        const batCentersU = [];
        const minGap = Math.max(18, sw * 0.35);

        let curU = mStart;
        for (let i = 0; i < n; i++) {
          const ua = curU;
          const ub = ua + sw;
          const uCenter = ua + sw * 0.5;
          const botChain = slicePolylineU(botSurfaceForBattens, ua, ub);
          const topChain = slicePolylineU(topSurfaceForBattens, ua, ub).reverse();
          const minH = Math.min(topChain[0][1] - botChain[botChain.length - 1][1], topChain[topChain.length - 1][1] - botChain[0][1]);
          const maxH = Math.max(topChain[0][1] - botChain[botChain.length - 1][1], topChain[topChain.length - 1][1] - botChain[0][1]);
          if (maxH > 20 && minH > 2) {
            const polyU = [...botChain, ...topChain];
            battenPolys.push({ kind: 'vertical', poly: mapPoly(polyU) });
            const onFlight = ub > u0 + 4 && ua < u1 - 4;
            const bEnd = onFlight ? `${(90 - thetaDeg).toFixed(1)}°` : '90°';
            const tEnd = (onFlight && !bb.reachCeiling) ? `${(90 - thetaDeg).toFixed(1)}°` : '90°';
            cutPieces.push({ category: 'Vertical Battens', profileMm: sw, lengthMm: maxH, ends: `${bEnd} / ${tEnd}` });
          }
          if (i > 0 && i < n - 1) {
            batCentersU.push(uCenter);
            const leftGapW = gapWs[i - 1];
            const rightGapW = gapWs[i];
            const yBotMid = evalPolylineY(botSurfaceForBattens, uCenter);
            const yTopMid = evalPolylineY(topSurfaceForBattens, uCenter);
            dividers.push({
              type: 'bb-batten', isStair: true, battenIdx: i, gapIdx: i - 1, gapCount,
              uStart: mStart + sw, uEnd: W - mEnd - sw,
              uMin: ua - leftGapW + minGap + sw * 0.5,
              uMax: ub + rightGapW - minGap - sw * 0.5,
              leftStart: ua - leftGapW, rightEnd: ub + rightGapW,
              sw, rowDivUs: batCentersU, rowGapWs: gapWs,
              plumbUs: [u0, u1].filter(ku => ku > mStart + sw && ku < W - mEnd - sw),
              x: toX(uCenter),
              y: (yBotMid + yTopMid) * 0.5,
              h: Math.max(80, (yTopMid - yBotMid) * 0.7),
            });
          }
          if (i < gapCount) curU += sw + gapWs[i];
        }
      }

      // Outer 4-side margin handles on 2D canvas
      dividers.push(
        { type: 'margin-left', x: mg.leftMm, y: dir === 'right' ? Math.min(H * 0.35, 700) : Math.min(H * 0.7, totalRise + 600) },
        { type: 'margin-right', x: W - mg.rightMm, y: dir === 'right' ? Math.min(H * 0.7, totalRise + 600) : Math.min(H * 0.35, 700) }
      );
      if (st.upperWallPanels || (isBB && bb.reachCeiling)) {
        dividers.push({ type: 'margin-top', x: W * 0.5, y: H - mTop });
      }
      const uBotHandle = u0 > 120 ? (u0 * 0.5) : (u0 + flightRun * 0.3);
      const yBotBase = evalPolylineY(bottomTrimSpineU, uBotHandle);
      dividers.push({ type: 'margin-bot', isStair: true, baseRefY: yBotBase, x: toX(uBotHandle), y: yBotBase + mBot });

      return {
        isStaircase: true,
        W, H, wallPoly, lowerPaintPoly,
        stairData: {
          dir, steps, rise, going, uBefore, uAfter, flightRun, totalRise, thetaDeg,
          stepsMassPoly: mapPoly(stepsMassU),
          underStairShadowPoly: mapPoly(underStairShadowU),
          treads3D,
        },
        trimPolys, frameItems, battenPolys, cutPieces, dividers,
        mdfSavedMm: 0, warnings,
      };
    }

    // -------------------- 5B. FLAT WALL GEOMETRY (WITH INDEPENDENT 4-SIDE MARGINS & GAPS) --------------------
    function computeFlatWallGeometry(wall) {
      const W = wall.widthMm;
      const H = wall.slopedCeiling ? Math.max(wall.heightLeftMm, wall.heightRightMm) : wall.heightMm;
      const mg = wall.margins;
      const mLeft = Math.max(0, mg.leftMm);
      const mRight = Math.max(0, mg.rightMm);
      const mTop = Math.max(0, mg.topMm);
      const mBot = Math.max(0, mg.bottomMm);
      const colGap = Math.max(8, mg.colGapMm);
      const rowGap = Math.max(8, mg.rowGapMm);

      const topAtX = x => {
        if (!wall.slopedCeiling) return wall.heightMm;
        const t = Math.max(0, Math.min(1, x / Math.max(1, W)));
        return wall.heightLeftMm + (wall.heightRightMm - wall.heightLeftMm) * t;
      };
      const slopeM = wall.slopedCeiling ? (wall.heightRightMm - wall.heightLeftMm) / Math.max(1, W) : 0;

      const wallPoly = wall.slopedCeiling
        ? [[0, 0], [W, 0], [W, wall.heightRightMm], [0, wall.heightLeftMm]]
        : [[0, 0], [W, 0], [W, H], [0, H]];

      const trimPolys = [];
      const frameItems = [];
      const battenPolys = [];
      const cutPieces = [];
      const dividers = [];
      const warnings = [];
      let mdfSavedMm = 0;

      if (wall.plainWall) {
        return { isStaircase: false, W, H, wallPoly, lowerPaintPoly: null, stairData: null, trimPolys, frameItems, battenPolys, cutPieces, dividers, mdfSavedMm, warnings };
      }

      const baseEn = wall.baseboard.enabled;
      const baseH = baseEn ? wall.baseboard.heightMm : 0;
      const chairEn = wall.chairRail.enabled;
      const chairY = wall.chairRail.heightMm;
      const chairW = wall.chairRail.widthMm;
      const chairGap = wall.chairRail.gapMm;

      const lowerPaintPoly = chairEn ? [[0, 0], [W, 0], [W, chairY + chairW * 0.5], [0, chairY + chairW * 0.5]] : null;

      const addHorizontalTrim = (category, colorKey, depthMm, y, h) => {
        const cuts = [];
        for (const obs of wall.obstacles) {
          const isOpeningLike = obs.type === 'door' || obs.type === 'window' || obs.type === 'opening' || obs.type === 'fireplace';
          if (obs.treatment === 'warn-only') continue;
          if (!isOpeningLike && obs.treatment !== 'cut-around') continue;
          const trimPad = (obs.type === 'door' || obs.type === 'window') ? 4 : 0;
          if (rectOverlap({ x: 0, y, w: W, h }, { x: obs.xMm - trimPad, y: obs.yFromFloorMm, w: obs.widthMm + trimPad * 2, h: obs.heightMm })) {
            cuts.push([obs.xMm - trimPad, obs.xMm + obs.widthMm + trimPad]);
          }
        }
        const segs = subtractIntervals(0, W, cuts);
        const kept = segs.reduce((a, [s0, s1]) => a + (s1 - s0), 0);
        mdfSavedMm += Math.max(0, W - kept);
        for (const [s0, s1] of segs) {
          const isRail = category === 'Chair rail';
          trimPolys.push({
            kind: isRail ? 'chairRail' : 'baseboard', colorKey, depthMm,
            poly: [[s0, y], [s1, y], [s1, y + h], [s0, y + h]],
            beadPoly: isRail ? [[s0, y + h * 0.24], [s1, y + h * 0.24], [s1, y + h * 0.76], [s0, y + h * 0.76]] : null,
          });
          cutPieces.push({ category, profileMm: h, lengthMm: s1 - s0, ends: '90° / 90°' });
        }
      };

      if (baseEn) addHorizontalTrim('Baseboard', 'battens', 20, 0, baseH);
      if (chairEn) {
        addHorizontalTrim('Chair rail', 'chairRail', 32, chairY, chairW);
        dividers.push({ type: 'flat-rail', x: W / 2, y: chairY + chairW / 2 });
      }

      if (!wall.isBoardBatten) {
        const bw = wall.battenWidthMm;
        const zones = [];
        if (wall.placement === 'lower') {
          zones.push({ name: 'below', yBot: baseH + mBot, yTop: chairEn ? chairY - chairGap : Math.min(1150, H - mTop), rows: wall.rows.filter(r => r.zone === 'below') });
          if (!zones[0].rows.length) zones[0].rows = wall.rows.slice(0, 1);
        } else if (wall.placement === 'upper') {
          zones.push({ name: 'above', yBot: chairEn ? chairY + chairW + chairGap : Math.max(baseH + mBot, H * 0.4), yTop: H - mTop, rows: wall.rows.filter(r => r.zone === 'above') });
          if (!zones[0].rows.length) zones[0].rows = wall.rows.slice(0, 1);
        } else {
          if (chairEn) {
            const ab = wall.rows.filter(r => r.zone === 'above');
            const bl = wall.rows.filter(r => r.zone === 'below');
            if (ab.length) zones.push({ name: 'above', yBot: chairY + chairW + chairGap, yTop: H - mTop, rows: ab });
            if (bl.length) zones.push({ name: 'below', yBot: baseH + mBot, yTop: chairY - chairGap, rows: bl });
          } else {
            zones.push({ name: 'above', yBot: baseH + mBot, yTop: H - mTop, rows: wall.rows });
          }
        }

        const jt = project.cutSettings.jointType;
        const hTrim = jt === 'butt-vertical' ? 2 * bw : 0;
        const vTrim = jt === 'butt-horizontal' ? 2 * bw : 0;
        const endStr = jt === 'mitre' ? '45° / 45°' : '90° / 90°';

        // Collect sibling row column divider X positions for magnetic plumb snapping!
        const allColXsByRow = new Map();

        for (const z of zones) {
          const availH = z.yTop - z.yBot - (z.rows.length - 1) * rowGap;
          if (availH < bw * 2.3) continue;
          const rw = normalizeWeights(z.rows.map(r => r.weight), z.rows.length);
          let curTop = z.yTop;
          const zoneDivYs = [];
          const zoneRowHs = [];

          z.rows.forEach((row, rIdx) => {
            const rowH = availH * rw[rIdx];
            const rowY = curTop - rowH;
            zoneRowHs.push(rowH);

            if (rIdx > 0) {
              const divY = curTop + rowGap / 2;
              zoneDivYs.push(divY);
              dividers.push({
                type: 'row', rowIds: [z.rows[rIdx - 1].id, row.id],
                rowIdx: rIdx - 1, rowCount: z.rows.length,
                zoneBot: z.yBot, zoneTop: z.yTop, zoneDivYs, zoneRowHs,
                x: mLeft, y: divY, len: W - mLeft - mRight,
                yMin: rowY + 70, yMax: curTop + rowGap + availH * rw[rIdx - 1] - 70,
                equalY: divY + (availH * rw[rIdx - 1] - rowH) / 2,
              });
            }

            const cols = Math.max(1, row.cols);
            const cw = normalizeWeights(row.colWeights, cols);
            const availW = W - mLeft - mRight - (cols - 1) * colGap;
            let curX = mLeft;
            const rowXs = [];
            const rowColWs = [];

            for (let c = 0; c < cols; c++) {
              const pW = availW * cw[c];
              rowColWs.push(pW);
              if (c > 0) {
                const divX = curX - colGap / 2;
                rowXs.push(divX);
                dividers.push({
                  type: 'col', rowId: row.id, colIdx: c - 1, cols,
                  spanStart: mLeft, spanEnd: W - mRight,
                  rowDivXs: rowXs, rowColWs,
                  x: divX, y: rowY, len: rowH,
                  xMin: curX - colGap - availW * cw[c - 1] + 70,
                  xMax: curX + pW - 70,
                  availW, mLeft, colGap,
                });
              }

              let x0 = curX, x1 = curX + pW, yB = rowY, yT = rowY + rowH;
              let skip = false;
              for (const obs of wall.obstacles) {
                if (obs.treatment !== 'fit-around') continue;
                const pad = 100;
                const ox0 = obs.xMm - pad, ox1 = obs.xMm + obs.widthMm + pad;
                const oy0 = obs.yFromFloorMm - pad, oy1 = obs.yFromFloorMm + obs.heightMm + pad;
                if (x1 > ox0 && x0 < ox1 && yT > oy0 && yB < oy1) {
                  if (ox0 - x0 >= 2.5 * bw && ox1 >= x1) x1 = ox0;
                  else if (x1 - ox1 >= 2.5 * bw && ox0 <= x0) x0 = ox1;
                  else if (oy0 - yB >= 2.5 * bw && oy1 >= yT) yT = oy0;
                  else if (yT - oy1 >= 2.5 * bw && oy0 <= yB) yB = oy1;
                  else { skip = true; break; }
                }
              }
              if (skip) { curX += pW + colGap; continue; }

              const ceilL = topAtX(x0) - mTop;
              const ceilR = topAtX(x1) - mTop;
              const isClippedTop = wall.slopedCeiling && (yT > ceilL - 1 || yT > ceilR - 1);
              const yTL = isClippedTop ? Math.min(yT, ceilL) : yT;
              const mT = isClippedTop ? slopeM : 0;

              const outerFrame = makeMiteredQuadFrame(x0, x1, yB, 0, yTL, mT, bw);
              if (outerFrame) {
                let innerFrame = null;
                if (wall.innerPanels.enabled) {
                  const ig = wall.innerPanels.gapMm;
                  const ibw = wall.innerPanels.battenWidthMm;
                  const ins = bw + ig;
                  const secT = Math.sqrt(1 + mT * mT);
                  innerFrame = makeMiteredQuadFrame(x0 + ins, x1 - ins, yB + ins, 0, yTL - ins * secT + mT * ins, mT, ibw);
                }

                const frameBox = { x: x0, y: yB, w: x1 - x0, h: Math.max(outerFrame.lengths.left, outerFrame.lengths.right) };
                for (const obs of wall.obstacles) {
                  const ov = rectOverlap(frameBox, { x: obs.xMm, y: obs.yFromFloorMm, w: obs.widthMm, h: obs.heightMm });
                  if (!ov) continue;
                  if (obs.treatment === 'cut-around') mdfSavedMm += ov.w + ov.h;
                  else if (obs.treatment === 'warn-only') warnings.push(`${obs.label} 与护墙线条存在重叠。`);
                }

                cutPieces.push(
                  { category: 'Horizontal Strips', profileMm: bw, lengthMm: Math.max(40, outerFrame.lengths.top - hTrim), ends: isClippedTop ? 'Raked' : endStr },
                  { category: 'Horizontal Strips', profileMm: bw, lengthMm: Math.max(40, outerFrame.lengths.bot - hTrim), ends: endStr },
                  { category: 'Vertical Strips', profileMm: bw, lengthMm: Math.max(40, outerFrame.lengths.left - vTrim), ends: endStr },
                  { category: 'Vertical Strips', profileMm: bw, lengthMm: Math.max(40, outerFrame.lengths.right - vTrim), ends: endStr },
                );
                if (innerFrame) {
                  const ibw = wall.innerPanels.battenWidthMm;
                  cutPieces.push(
                    { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.top, ends: endStr },
                    { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.bot, ends: endStr },
                    { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.left, ends: endStr },
                    { category: 'Inner Moulding', profileMm: ibw, lengthMm: innerFrame.lengths.right, ends: endStr },
                  );
                }

                frameItems.push({
                  frame: outerFrame,
                  innerFrame,
                  openW: innerFrame ? innerFrame.innerOpenW : outerFrame.innerOpenW,
                  openH: innerFrame ? innerFrame.innerOpenH : outerFrame.innerOpenH,
                  labelOuter: `${formatDim(outerFrame.spanW)} × ${formatDim(Math.round(outerFrame.lengths.left))}`,
                  labelInner: innerFrame ? `inner ${formatDim(innerFrame.spanW)} × ${formatDim(Math.round(innerFrame.lengths.left))}` : null,
                });
              }
              curX += pW + colGap;
            }
            allColXsByRow.set(row.id, rowXs);
            curTop = rowY - rowGap;
          });
        }

        // Attach plumb sibling X targets to column dividers
        dividers.forEach(d => {
          if (d.type === 'col') {
            const sibs = [];
            for (const [rid, xs] of allColXsByRow.entries()) {
              if (rid !== d.rowId) sibs.push(...xs);
            }
            d.plumbTargets = sibs;
          }
        });
      } else {
        // Flat Wall Board & Batten (Now respects Left, Right, Top, Bottom 4-side margins!)
        const bb = wall.boardBatten;
        const sw = bb.stripWidthMm;
        const n = Math.max(2, bb.verticalCount);
        const spanW = Math.max(sw * 2, W - mLeft - mRight);
        const yBot = baseH + mBot;
        const yCap = bb.partHeight ? Math.min(bb.capAtMm, H - mTop) : (H - mTop);
        const hasTop = bb.railsEnabled && bb.topRail;
        const hasBot = bb.railsEnabled && bb.bottomRail;
        const yTopRail = hasTop ? yCap - sw : yCap;
        const yBotRail = hasBot ? yBot + sw : yBot;

        if (hasTop) {
          battenPolys.push({ kind: 'rail', poly: [[mLeft, yCap - sw], [W - mRight, yCap - sw], [W - mRight, yCap], [mLeft, yCap]] });
          cutPieces.push({ category: 'Top & Bottom Rails', profileMm: sw, lengthMm: W - mLeft - mRight, ends: '90° / 90°' });
        }
        if (hasBot) {
          battenPolys.push({ kind: 'rail', poly: [[mLeft, yBot], [W - mRight, yBot], [W - mRight, yBot + sw], [mLeft, yBot + sw]] });
          cutPieces.push({ category: 'Top & Bottom Rails', profileMm: sw, lengthMm: W - mLeft - mRight, ends: '90° / 90°' });
        }

        const rows = Math.max(1, bb.rows);
        if (rows > 1) {
          const stepH = (yTopRail - yBotRail - (rows - 1) * sw) / rows;
          for (let r = 1; r < rows; r++) {
            const ry = yBotRail + r * stepH + (r - 1) * sw;
            battenPolys.push({ kind: 'rail', poly: [[mLeft, ry], [W - mRight, ry], [W - mRight, ry + sw], [mLeft, ry + sw]] });
            cutPieces.push({ category: 'Horizontal Grid Strips', profileMm: sw, lengthMm: W - mLeft - mRight, ends: '90° / 90°' });
          }
        }

        const gapCount = n - 1;
        const totalGap = Math.max(gapCount * 16, spanW - n * sw);
        const gw = normalizeWeights(bb.gapWeights, gapCount);
        const gapWs = gw.map(w => totalGap * w);
        const batCentersX = [];
        const minGap = Math.max(18, sw * 0.35);

        let curX = mLeft;
        for (let i = 0; i < n; i++) {
          const vx = curX;
          const xCenter = vx + sw * 0.5;
          const ytL = Math.min(yTopRail, topAtX(vx) - mTop);
          const ytR = Math.min(yTopRail, topAtX(vx + sw) - mTop);
          if (Math.max(ytL, ytR) - yBotRail > 20) {
            const cuts = [];
            for (const obs of wall.obstacles) {
              if (obs.treatment === 'cut-around' && vx + sw > obs.xMm && vx < obs.xMm + obs.widthMm) {
                cuts.push([obs.yFromFloorMm, obs.yFromFloorMm + obs.heightMm]);
              }
            }
            const segs = subtractIntervals(yBotRail, Math.min(ytL, ytR), cuts);
            for (const [s0, s1] of segs) {
              const isTopSeg = Math.abs(s1 - Math.min(ytL, ytR)) < 2;
              battenPolys.push({
                kind: 'vertical',
                poly: [[vx, s0], [vx + sw, s0], [vx + sw, isTopSeg ? ytR : s1], [vx, isTopSeg ? ytL : s1]],
              });
              cutPieces.push({ category: 'Vertical Battens', profileMm: sw, lengthMm: s1 - s0, ends: wall.slopedCeiling && isTopSeg ? 'Raked' : '90° / 90°' });
            }
          }
          if (i > 0 && i < n - 1) {
            batCentersX.push(xCenter);
            const leftGapW = gapWs[i - 1];
            const rightGapW = gapWs[i];
            const yTopMid = Math.min(ytL, ytR);
            dividers.push({
              type: 'bb-batten', isStair: false, battenIdx: i, gapIdx: i - 1, gapCount,
              uStart: mLeft + sw, uEnd: W - mRight - sw,
              uMin: vx - leftGapW + minGap + sw * 0.5,
              uMax: vx + sw + rightGapW - minGap - sw * 0.5,
              leftStart: vx - leftGapW, rightEnd: vx + sw + rightGapW,
              sw, rowDivUs: batCentersX, rowGapWs: gapWs,
              plumbUs: [],
              x: xCenter,
              y: (yBotRail + yTopMid) * 0.5,
              h: Math.max(80, (yTopMid - yBotRail) * 0.7),
            });
          }
          if (i < gapCount) curX += sw + gapWs[i];
        }
      }

      // 4-Side Outer Margin Draggable Handles right on the 2D canvas!
      dividers.push(
        { type: 'margin-left', x: mLeft, y: H * 0.52 },
        { type: 'margin-right', x: W - mRight, y: H * 0.52 },
        { type: 'margin-top', x: W * 0.5, y: H - mTop },
        { type: 'margin-bot', x: W * 0.5, y: baseH + mBot }
      );

      return {
        isStaircase: false,
        W, H, wallPoly, lowerPaintPoly, stairData: null,
        trimPolys, frameItems, battenPolys, cutPieces, dividers,
        mdfSavedMm, warnings: [...new Set(warnings)],
      };
    }

    // =========================================================================
    // 6. CUT LIST & FFD 1D BIN PACKER
    // =========================================================================
    function computeProjectCutPlan() {
      const allPieces = [];
      let totalSavedMm = 0;
      for (const wall of project.walls) {
        if (wall.plainWall) continue;
        const g = computeWallGeometry(wall);
        totalSavedMm += g.mdfSavedMm;
        for (const p of g.cutPieces) {
          if (p.lengthMm <= 8) continue;
          allPieces.push({ wallName: wall.name, category: p.category, profileMm: Math.round(p.profileMm), lengthMm: Math.round(p.lengthMm), ends: p.ends });
        }
      }

      const groupedMap = new Map();
      for (const p of allPieces) {
        const key = `${p.category}|${p.profileMm}|${p.lengthMm}|${p.ends}`;
        if (!groupedMap.has(key)) groupedMap.set(key, { ...p, qty: 0 });
        groupedMap.get(key).qty += 1;
      }
      const grouped = [...groupedMap.values()].sort((a, b) => a.category.localeCompare(b.category) || b.lengthMm - a.lengthMm);

      const stockLen = project.cutSettings.stockLengthMm;
      const kerf = project.cutSettings.kerfMm;
      const byProfile = new Map();
      for (const p of allPieces) {
        if (!byProfile.has(p.profileMm)) byProfile.set(p.profileMm, []);
        byProfile.get(p.profileMm).push(p);
      }

      const bins = [];
      for (const [profileMm, pieces] of byProfile.entries()) {
        const sorted = [...pieces].sort((a, b) => b.lengthMm - a.lengthMm);
        const pBins = [];
        for (const pc of sorted) {
          const len = Math.min(pc.lengthMm, stockLen);
          let placed = false;
          for (const bin of pBins) {
            const need = len + (bin.cuts.length > 0 ? kerf : 0);
            if (bin.remaining >= need) {
              bin.cuts.push(pc);
              bin.remaining -= need;
              placed = true;
              break;
            }
          }
          if (!placed) pBins.push({ profileMm, stockLen, cuts: [pc], remaining: Math.max(0, stockLen - len) });
        }
        bins.push(...pBins);
      }

      const totalLinearMm = allPieces.reduce((a, b) => a + b.lengthMm, 0);
      const totalStockMm = bins.length * stockLen;
      const wastePct = totalStockMm > 0 ? ((totalStockMm - totalLinearMm) / totalStockMm) * 100 : 0;
      const estimatedCost = bins.length * project.cutSettings.pricePerLength; return { allPieces, totalPieces: allPieces.length, grouped, bins, packedBoards: bins, totalLinearMm, totalLinearM: totalLinearMm / 1000, totalStockMm, wastePct, totalSavedMm, estimatedCost, totalCost: estimatedCost };
    }

    function render2D() {
      const svg = document.getElementById('active-cad-svg'); if (!svg) return;
      const wall = getActiveWall();
      const geom = computeWallGeometry(wall);
      svgGeomCache = { wall, geom };

      const banner = document.getElementById('wp-warn-banner');
      if (geom.warnings.length > 0 && activeSnapGuides.length === 0) {
        if (banner) banner.textContent = geom.warnings[0];
        if (banner) banner.classList.add('open');
      } else {
        if (banner) banner.classList.remove('open');
      }

      const W = geom.W, H = geom.H;
      const padL = Math.max(250, W * 0.095);
      const padR = Math.max(130, W * 0.05);
      const padT = Math.max(140, H * 0.06);
      const padB = Math.max(230, H * 0.095);
      svg.setAttribute('viewBox', `${-padL} ${-padT} ${W + padL + padR} ${H + padT + padB}`);

      const sy = yUp => H - yUp;
      const ptsStr = poly => poly.map(([x, y]) => `${x.toFixed(1)},${sy(y).toFixed(1)}`).join(' ');

      const wallCol = project.paint.wall;
      const lowerCol = project.paint.lowerWall;
      const battenCol = project.paint.battens;
      const railCol = project.paint.chairRail;

      const fs = Math.max(46, Math.min(92, Math.max(W, H) * 0.022));
      const fsSm = fs * 0.78;
      const sw = Math.max(2.5, Math.max(W, H) * 0.0012);

      const out = [];
      out.push(`<defs>
        <linearGradient id="wall-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${shadeHex(wallCol, 10)}"/>
          <stop offset="60%" stop-color="${wallCol}"/>
          <stop offset="100%" stop-color="${shadeHex(wallCol, -10)}"/>
        </linearGradient>
        <linearGradient id="lower-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${shadeHex(lowerCol, 6)}"/>
          <stop offset="100%" stop-color="${shadeHex(lowerCol, -10)}"/>
        </linearGradient>
        <filter id="wall-shadow" x="-12%" y="-12%" width="128%" height="128%">
          <feDropShadow dx="0" dy="${Math.round(H * 0.01)}" stdDeviation="${Math.round(H * 0.012)}" flood-color="#3a2b1d" flood-opacity="0.22"/>
        </filter>
        <filter id="batten-drop" x="-15%" y="-15%" width="135%" height="135%">
          <feDropShadow dx="${Math.round(W * 0.0018)}" dy="${Math.round(H * 0.0026)}" stdDeviation="${Math.round(H * 0.0025)}" flood-color="#1d150f" flood-opacity="0.25"/>
        </filter>
        <pattern id="obs-hatch" width="${fs * 0.5}" height="${fs * 0.5}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="${fs * 0.5}" stroke="#8c7a66" stroke-width="${sw * 1.1}" stroke-opacity="0.35"/>
        </pattern>
        <clipPath id="wall-clip"><polygon points="${ptsStr(geom.wallPoly)}"/></clipPath>
      </defs>`);

      out.push(`<polygon points="${ptsStr(geom.wallPoly)}" fill="url(#wall-grad)" stroke="#c7b9a7" stroke-width="${sw * 1.4}" filter="url(#wall-shadow)"/>`);
      out.push(`<g clip-path="url(#wall-clip)">`);

      if (geom.lowerPaintPoly) {
        out.push(`<polygon points="${ptsStr(geom.lowerPaintPoly)}" fill="url(#lower-grad)"/>`);
      }

      const cTop = shadeHex(battenCol, 28);
      const cLeft = shadeHex(battenCol, 14);
      const cRight = shadeHex(battenCol, -18);
      const cBot = shadeHex(battenCol, -32);
      const cStroke = shadeHex(battenCol, -46);
      const cInnerHi = shadeHex(battenCol, 45);

      const drawMiteredFrameSVG = (mf) => {
        out.push(`<g filter="url(#batten-drop)">
          <polygon points="${ptsStr(mf.bars.top)}" fill="${cTop}" stroke="${cStroke}" stroke-width="${sw * 0.65}" stroke-linejoin="round"/>
          <polygon points="${ptsStr(mf.bars.left)}" fill="${cLeft}" stroke="${cStroke}" stroke-width="${sw * 0.65}" stroke-linejoin="round"/>
          <polygon points="${ptsStr(mf.bars.right)}" fill="${cRight}" stroke="${cStroke}" stroke-width="${sw * 0.65}" stroke-linejoin="round"/>
          <polygon points="${ptsStr(mf.bars.bot)}" fill="${cBot}" stroke="${cStroke}" stroke-width="${sw * 0.65}" stroke-linejoin="round"/>
          <polygon points="${ptsStr(mf.inner)}" fill="none" stroke="${cInnerHi}" stroke-width="${sw * 0.8}" opacity="0.55"/>
        </g>`);
      };

      // Smart Auto-Fitting Panel Labels: fit INSIDE the real (raked) opening quad, try horizontal / along-pitch / vertical,
      // keep >= 12px on screen, drop the inner line first, and hide only if even the main line cannot fit.
      const vbW = W + padL + padR, vbH = H + padT + padB;
      const pxPerMm = Math.max(1e-4, Math.min((svg.clientWidth || 1000) / vbW, (svg.clientHeight || 700) / vbH));
      const minFont = 12 / pxPerMm;
      const prefFont = Math.max(fsSm * 0.88, 13 / pxPerMm);
      const insideConvex = (poly, px, py) => {
        let sign = 0;
        for (let i = 0; i < poly.length; i++) {
          const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % poly.length];
          const cr = (bx - ax) * (py - ay) - (by - ay) * (px - ax);
          if (Math.abs(cr) < 1e-6) continue;
          const s = Math.sign(cr);
          if (sign === 0) sign = s; else if (s !== sign) return false;
        }
        return true;
      };
      const boxFits = (poly, cx, cy, ang, bw, bh) => {
        const c = Math.cos(ang), s = Math.sin(ang);
        for (const [dx, dy] of [[-bw / 2, -bh / 2], [bw / 2, -bh / 2], [bw / 2, bh / 2], [-bw / 2, bh / 2]]) {
          if (!insideConvex(poly, cx + dx * c - dy * s, cy + dx * s + dy * c)) return false;
        }
        return true;
      };
      const charW = 0.6;
      const fitLabel = (poly, cx, cy, ang, lines) => {
        // lines: [{len, scale}] -> returns the largest font (<= prefFont) whose text block fits, or 0
        const lf = (f, l) => Math.max(minFont, f * l.scale);
        const blockW = f => Math.max(...lines.map(l => l.len * charW * lf(f, l))) * 1.08;
        const blockH = f => lines.reduce((a, l) => a + lf(f, l) * 1.25, 0);
        if (!boxFits(poly, cx, cy, ang, blockW(minFont), blockH(minFont))) return 0;
        let lo = minFont, hi = prefFont;
        if (boxFits(poly, cx, cy, ang, blockW(hi), blockH(hi))) return hi;
        for (let it = 0; it < 14; it++) {
          const mid = (lo + hi) / 2;
          if (boxFits(poly, cx, cy, ang, blockW(mid), blockH(mid))) lo = mid; else hi = mid;
        }
        return lo;
      };

      for (const item of geom.frameItems) {
        drawMiteredFrameSVG(item.frame);
        if (item.innerFrame) drawMiteredFrameSVG(item.innerFrame);

        // Opening quad in SVG (y-down) coordinates, shrunk slightly so text never kisses a moulding
        const openQuadUp = (item.innerFrame || item.frame).inner;
        const qc = openQuadUp.reduce((a, p) => [a[0] + p[0] / 4, a[1] + p[1] / 4], [0, 0]);
        const quad = openQuadUp.map(([x, y]) => [qc[0] + (x - qc[0]) * 0.94, sy(qc[1] + (y - qc[1]) * 0.94)]);
        const cx = qc[0], cy = sy(qc[1]);
        const [qBL, qBR, qTR, qTL] = quad;
        const pitch = Math.atan2(((qBR[1] - qBL[1]) + (qTR[1] - qTL[1])) / 2, Math.max(1, qBR[0] - qBL[0]));
        const angles = [0];
        if (Math.abs(pitch) > 0.05) angles.push(pitch);
        angles.push(-Math.PI / 2);

        const compactOuter = item.labelOuter.replace(/\s+/g, '');
        const outerLine = { text: item.labelOuter, len: item.labelOuter.length, scale: 1 };
        const innerLine = item.labelInner ? { text: item.labelInner, len: item.labelInner.length, scale: 0.86 } : null;
        const candidates = innerLine ? [[outerLine, innerLine], [outerLine]] : [[outerLine]];
        candidates.push([{ text: compactOuter, len: compactOuter.length, scale: 1 }]);
        let best = null;
        for (const lines of candidates) {
          for (const ang of angles) {
            const f = fitLabel(quad, cx, cy, ang, lines);
            // small bias toward horizontal reading when fonts are comparable
            const score = f * (ang === 0 ? 1.08 : 1) * (lines.length === 2 ? 1.04 : 1);
            if (f > 0 && (!best || score > best.score)) best = { f, ang, lines, score };
          }
          if (best) break;
        }
        if (!best) continue;
        const f = best.f;
        const two = best.lines.length === 2;
        const innerF = Math.max(minFont, f * 0.86);
        out.push(`<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${(best.ang * 180 / Math.PI).toFixed(2)})" pointer-events="none">
          <text x="0" y="${two ? (-f * 0.55).toFixed(1) : 0}" text-anchor="middle" dominant-baseline="middle" fill="#6b5f52" font-size="${f.toFixed(1)}" class="mono">${best.lines[0].text}</text>`);
        if (two) out.push(`<text x="0" y="${(f * 0.62).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#8a7d6f" font-size="${innerF.toFixed(1)}" class="mono">${best.lines[1].text}</text>`);
        out.push(`</g>`);
      }

      // Board & Batten Strips (Rendered inside a single group shadow so mitered rail segments never cast shadows onto each other!)
      if (geom.battenPolys.length) {
        out.push(`<g filter="url(#batten-drop)">`);
        for (const b of geom.battenPolys) {
          const fill = b.kind === 'rail' ? shadeHex(battenCol, 6) : battenCol;
          out.push(`<polygon points="${ptsStr(b.poly)}" fill="${fill}" stroke="${cStroke}" stroke-width="${sw * 0.7}" stroke-linejoin="round"/>`);
        }
        out.push(`</g>`);
      }

      // Trim Polygons (Grouped per kind so mitered baseboard/stringer/chair-rail knees have ZERO internal shadow seam!)
      if (geom.trimPolys.length) {
        out.push(`<g filter="url(#batten-drop)">`);
        for (const tp of geom.trimPolys) {
          const baseCol = tp.colorKey === 'chairRail' ? railCol : shadeHex(battenCol, 8);
          out.push(`<polygon points="${ptsStr(tp.poly)}" fill="${baseCol}" stroke="${shadeHex(baseCol, -36)}" stroke-width="${sw * 0.75}" stroke-linejoin="round"/>`);
          if (tp.beadPoly) {
            out.push(`<polygon points="${ptsStr(tp.beadPoly)}" fill="${shadeHex(baseCol, 16)}" stroke="${shadeHex(baseCol, 36)}" stroke-width="${sw * 0.65}" stroke-linejoin="round" opacity="0.85"/>`);
          }
        }
        out.push(`</g>`);
      }

      // Staircase Steps Mass & Floating Edit Stairs Button
      if (geom.isStaircase && geom.stairData) {
        const sd = geom.stairData;
        out.push(`<polygon points="${ptsStr(sd.underStairShadowPoly)}" fill="#140d09" opacity="0.045"/>`);
        out.push(`<polygon points="${ptsStr(sd.stepsMassPoly)}" fill="#dad0c1" stroke="#92836f" stroke-width="${sw * 1.4}"/>`);

        const pillCx = sd.dir === 'right' ? (sd.uBefore + sd.flightRun * 0.72) : (W - (sd.uBefore + sd.flightRun * 0.72));
        const pillCy = sy(sd.totalRise * 0.34);
        const btnW = fs * 4.6, btnH = fs * 1.42;
        out.push(`<g id="svg-btn-edit-stairs" class="cursor-pointer">
          <rect x="${pillCx - btnW / 2}" y="${pillCy - btnH / 2}" width="${btnW}" height="${btnH}" rx="${btnH / 2}" fill="#f8f3ec" stroke="#d5c8b6" stroke-width="${sw * 1.1}" filter="url(#batten-drop)"/>
          <text x="${pillCx}" y="${pillCy + fs * 0.05}" text-anchor="middle" dominant-baseline="middle" fill="#2e2620" font-size="${fs * 0.7}" font-weight="600">staircase · ${t('editStairs')}</text>
        </g>`);
      }

      // Obstacles
      for (const obs of wall.obstacles) {
        const ox = obs.xMm;
        const oyTop = sy(obs.yFromFloorMm + obs.heightMm);
        const isSel = obs.id === selectedObstacleId;
        const maskFill = obs.treatment === 'cut-around' ? 'rgba(227,219,208,0.9)' : 'rgba(227,219,208,0.52)';
        const strokeCol = isSel ? '#c07a3e' : (obs.treatment === 'warn-only' ? '#d9a13c' : '#857564');

        out.push(`<g data-obs-id="${obs.id}" class="cursor-move">
          <rect x="${ox}" y="${oyTop}" width="${obs.widthMm}" height="${obs.heightMm}" fill="${maskFill}"/>
          <rect x="${ox}" y="${oyTop}" width="${obs.widthMm}" height="${obs.heightMm}" fill="url(#obs-hatch)" stroke="${strokeCol}" stroke-width="${isSel ? sw * 2.3 : sw * 1.3}"/>`);
        if (obs.type === 'door') {
          const rArc = Math.min(obs.widthMm, obs.heightMm * 0.55);
          out.push(`<path d="M ${ox},${sy(obs.yFromFloorMm + rArc)} A ${rArc},${rArc} 0 0 1 ${ox + rArc},${sy(obs.yFromFloorMm)}" fill="none" stroke="#857564" stroke-width="${sw}" stroke-dasharray="${fs * 0.25} ${fs * 0.2}"/>`);
        } else if (obs.type === 'window') {
          out.push(`<line x1="${ox + obs.widthMm / 2}" y1="${oyTop}" x2="${ox + obs.widthMm / 2}" y2="${oyTop + obs.heightMm}" stroke="#857564" stroke-width="${sw}"/>
            <line x1="${ox}" y1="${oyTop + obs.heightMm / 2}" x2="${ox + obs.widthMm}" y2="${oyTop + obs.heightMm / 2}" stroke="#857564" stroke-width="${sw}"/>`);
        }
        out.push(`<text x="${ox + obs.widthMm / 2}" y="${oyTop + obs.heightMm * 0.36}" text-anchor="middle" dominant-baseline="middle" fill="#4f4337" font-size="${Math.min(fsSm, obs.widthMm * 0.16)}" font-weight="700" class="mono">${obs.label.toUpperCase()}</text></g>`);
      }

      // LIVE MAGNETIC SNAP LASER GUIDES ON CANVAS
      for (const gLine of activeSnapGuides) {
        if (gLine.axis === 'x') {
          out.push(`<line x1="${gLine.pos}" y1="0" x2="${gLine.pos}" y2="${H}" stroke="#c07a3e" stroke-width="${sw * 2}" stroke-dasharray="${fs * 0.24} ${fs * 0.16}" pointer-events="none"/>`);
        } else {
          const yy = sy(gLine.pos);
          out.push(`<line x1="0" y1="${yy}" x2="${W}" y2="${yy}" stroke="#c07a3e" stroke-width="${sw * 2}" stroke-dasharray="${fs * 0.24} ${fs * 0.16}" pointer-events="none"/>`);
        }
      }

      // Draggable Dividers + 4-Side Margin Handles
      geom.dividers.forEach((d, idx) => {
        if (d.type === 'col' || d.type === 'stair-col' || d.type === 'stair-upper-col' || d.type === 'stair-before-col' || d.type === 'stair-after-col') {
          const cy = d.type === 'col' ? sy(d.y + d.len / 2) : sy(d.y);
          const halfL = d.type === 'col' ? d.len / 2 : d.h / 2;
          out.push(`<g data-div-idx="${idx}" class="cursor-ew-resize">
            <line x1="${d.x}" y1="${cy - halfL}" x2="${d.x}" y2="${cy + halfL}" stroke="#8a7c6e" stroke-width="${sw * 1.1}" stroke-dasharray="${fs * 0.2} ${fs * 0.2}" opacity="0.68"/>
            <rect x="${d.x - fs * 0.25}" y="${cy - fs * 0.5}" width="${fs * 0.5}" height="${fs}" rx="${fs * 0.22}" fill="#f8f3ec" stroke="#8a7c6e" stroke-width="${sw}"/>
            <circle cx="${d.x}" cy="${cy - fs * 0.2}" r="${sw}" fill="#6b5f52"/><circle cx="${d.x}" cy="${cy}" r="${sw}" fill="#6b5f52"/><circle cx="${d.x}" cy="${cy + fs * 0.2}" r="${sw}" fill="#6b5f52"/>
          </g>`);
        } else if (d.type === 'bb-batten') {
          // Subtle, easy-to-grab vertical grip on EVERY interior B&B batten
          const cy = sy(d.y);
          const hitW = Math.max(d.sw * 1.5, fs * 0.65);
          const pillW = Math.min(d.sw * 0.85, fs * 0.42);
          const pillH = fs * 0.82;
          out.push(`<g data-div-idx="${idx}" class="cursor-ew-resize" opacity="0.82">
            <rect x="${d.x - hitW / 2}" y="${cy - d.h / 2}" width="${hitW}" height="${d.h}" fill="transparent"/>
            <rect x="${d.x - pillW / 2}" y="${cy - pillH / 2}" width="${pillW}" height="${pillH}" rx="${pillW / 2}" fill="#f8f3ec" stroke="#c07a3e" stroke-width="${sw * 0.95}"/>
            <circle cx="${d.x}" cy="${cy - pillH * 0.2}" r="${sw * 0.78}" fill="#c07a3e"/>
            <circle cx="${d.x}" cy="${cy}" r="${sw * 0.78}" fill="#c07a3e"/>
            <circle cx="${d.x}" cy="${cy + pillH * 0.2}" r="${sw * 0.78}" fill="#c07a3e"/>
          </g>`);
        } else if (d.type === 'row' || d.type === 'stair-band' || d.type === 'flat-rail' || d.type === 'stair-rail') {
          const yy = sy(d.y);
          const cx = d.type === 'row' ? (d.x + d.len / 2) : d.x;
          if (d.type === 'row' || d.type === 'stair-band') {
            const lx0 = d.type === 'row' ? d.x : 0, lx1 = d.type === 'row' ? (d.x + d.len) : W;
            out.push(`<line x1="${lx0}" y1="${yy}" x2="${lx1}" y2="${yy}" stroke="#8a7c6e" stroke-width="${sw * 1.1}" stroke-dasharray="${fs * 0.22} ${fs * 0.22}" opacity="0.58"/>`);
          }
          out.push(`<g data-div-idx="${idx}" class="cursor-ns-resize">
            <rect x="${cx - fs * 0.52}" y="${yy - fs * 0.24}" width="${fs * 1.04}" height="${fs * 0.48}" rx="${fs * 0.22}" fill="#f8f3ec" stroke="#8a7c6e" stroke-width="${sw}"/>
            <circle cx="${cx - fs * 0.2}" cy="${yy}" r="${sw}" fill="#6b5f52"/><circle cx="${cx}" cy="${yy}" r="${sw}" fill="#6b5f52"/><circle cx="${cx + fs * 0.2}" cy="${yy}" r="${sw}" fill="#6b5f52"/>
          </g>`);
        } else if (d.type.startsWith('margin-')) {
          // Compact copper-accented outer margin handle!
          const yy = sy(d.y);
          const isHoriz = d.type === 'margin-left' || d.type === 'margin-right';
          const r = fs * 0.24;
          out.push(`<g data-div-idx="${idx}" class="${isHoriz ? 'cursor-ew-resize' : 'cursor-ns-resize'}" opacity="0.82">
            <circle cx="${d.x}" cy="${yy}" r="${r}" fill="#f8f3ec" stroke="#c07a3e" stroke-width="${sw * 1.2}"/>
            <circle cx="${d.x}" cy="${yy}" r="${r * 0.35}" fill="#c07a3e"/>
          </g>`);
        }
      });

      out.push(`</g>`);

      // Exterior Dimensions
      const dimOff = Math.max(95, Math.max(W, H) * 0.038);
      const tick = dimOff * 0.24;
      const pillW = fs * 4.1, pillH = fs * 1.48;
      const yDimB = H + dimOff;
      out.push(`<g id="dim-click-w" class="cursor-pointer">
        <line x1="0" y1="${yDimB}" x2="${W}" y2="${yDimB}" stroke="#8b7d6f" stroke-width="${sw * 1.1}"/>
        <line x1="${-tick}" y1="${yDimB + tick}" x2="${tick}" y2="${yDimB - tick}" stroke="#8b7d6f" stroke-width="${sw * 1.2}"/>
        <line x1="${W - tick}" y1="${yDimB + tick}" x2="${W + tick}" y2="${yDimB - tick}" stroke="#8b7d6f" stroke-width="${sw * 1.2}"/>
        <rect x="${W / 2 - pillW / 2}" y="${yDimB - pillH / 2}" width="${pillW}" height="${pillH}" rx="${fs * 0.24}" fill="#f8f3ec" stroke="#d5c8b6" stroke-width="${sw}"/>
        <text x="${W / 2}" y="${yDimB + fs * 0.05}" text-anchor="middle" dominant-baseline="middle" fill="#3a3128" font-size="${fs * 0.78}" font-weight="600" class="mono">${formatDim(W, project.unit, true)}</text>
      </g>`);

      const xDimL = -dimOff;
      const leftH = (!wall.isStaircase && wall.slopedCeiling) ? wall.heightLeftMm : H;
      out.push(`<g id="dim-click-h" class="cursor-pointer">
        <line x1="${xDimL}" y1="${sy(leftH)}" x2="${xDimL}" y2="${H}" stroke="#8b7d6f" stroke-width="${sw * 1.1}"/>
        <line x1="${xDimL - tick}" y1="${sy(leftH) + tick}" x2="${xDimL + tick}" y2="${sy(leftH) - tick}" stroke="#8b7d6f" stroke-width="${sw * 1.2}"/>
        <line x1="${xDimL - tick}" y1="${H + tick}" x2="${xDimL + tick}" y2="${H - tick}" stroke="#8b7d6f" stroke-width="${sw * 1.2}"/>
        <g transform="translate(${xDimL}, ${(sy(leftH) + H) / 2}) rotate(-90)">
          <rect x="${-pillW / 2}" y="${-pillH / 2}" width="${pillW}" height="${pillH}" rx="${fs * 0.24}" fill="#f8f3ec" stroke="#d5c8b6" stroke-width="${sw}"/>
          <text x="0" y="${fs * 0.05}" text-anchor="middle" dominant-baseline="middle" fill="#3a3128" font-size="${fs * 0.78}" font-weight="600" class="mono">${wall.isStaircase ? '≈ ' : ''}${formatDim(leftH, project.unit, true)}</text>
        </g>
      </g>`);

      svg.innerHTML = out.join('');

      const editStairsBtn = svg.querySelector('#svg-btn-edit-stairs');
      if (editStairsBtn) editStairsBtn.addEventListener('click', e => { e.stopPropagation(); window.WPStudio.openWizard(); });
      const dimWBtn = svg.querySelector('#dim-click-w');
      if (dimWBtn) dimWBtn.addEventListener('click', e => { e.stopPropagation(); editWallDimPrompt('w'); });
      const dimHBtn = svg.querySelector('#dim-click-h');
      if (dimHBtn) dimHBtn.addEventListener('click', e => { e.stopPropagation(); editWallDimPrompt('h'); });
      last2DSvgData = { vbX: -padL, vbY: -padT, vbW: W + padL + padR, vbH: H + padT + padB, innerSvg: out.join('') };
      if (typeof lastStageRender !== 'undefined' && typeof activeTool !== 'undefined' && activeTool === 'wall-panel-planner' && wpViewTab === '2d') {
        lastStageRender = { vbX: -padL, vbY: -padT, vbW: W + padL + padR, vbH: H + padT + padB, innerSvg: out.join('') };
        if (typeof updateMagnifierOnly === 'function') updateMagnifierOnly();
      }
    }


    let dragState = null;
    let svgEl = null;
    function bindSvgDrag() { svgEl = document.getElementById('active-cad-svg'); if (!svgEl || svgEl._wpBound) return; svgEl._wpBound = true;

    function svgClientToWall(e) {
      const pt = svgEl.createSVGPoint();
      pt.x = e.clientX; pt.y = e.clientY;
      const ctm = svgEl.getScreenCTM();
      if (!ctm || !svgGeomCache) return { x: 0, yUp: 0 };
      const loc = pt.matrixTransform(ctm.inverse());
      return { x: loc.x, yUp: svgGeomCache.geom.H - loc.y };
    }

    svgEl.addEventListener('pointerdown', e => {
      if (!svgGeomCache || e.target.closest('#svg-btn-edit-stairs') || e.target.closest('#dim-click-w') || e.target.closest('#dim-click-h')) return;
      const divG = e.target.closest('[data-div-idx]');
      if (divG) {
        const d = svgGeomCache.geom.dividers[Number(divG.getAttribute('data-div-idx'))];
        if (d) {
          pushHistory();
          dragState = { kind: 'divider', div: d, start: svgClientToWall(e) };
          svgEl.setPointerCapture(e.pointerId);
          e.preventDefault();
        }
        return;
      }
      const obsG = e.target.closest('[data-obs-id]');
      if (obsG) {
        const id = obsG.getAttribute('data-obs-id');
        selectedObstacleId = id;
        const wall = getActiveWall();
        const obs = wall.obstacles.find(o => o.id === id);
        if (obs) {
          pushHistory();
          const p = svgClientToWall(e);
          dragState = { kind: 'obstacle', obsId: id, offX: p.x - obs.xMm, offY: p.yUp - obs.yFromFloorMm };
          svgEl.setPointerCapture(e.pointerId);
          renderAll();
          e.preventDefault();
        }
        return;
      }
      if (selectedObstacleId) { selectedObstacleId = null; renderAll(); }
    });

    svgEl.addEventListener('pointermove', e => {
      if (!dragState || !svgGeomCache) return;
      const wall = getActiveWall();
      const geom = svgGeomCache.geom;
      const p = svgClientToWall(e);
      const snapOn = project.magneticSnap && !e.altKey;
      const SNAP_TOL = 24; // 24mm magnetic snap threshold
      activeSnapGuides = [];

      const findBestSnap = (rawVal, minVal, maxVal, tol, candidates) => {
        let best = null;
        for (const c of candidates) {
          if (!Number.isFinite(c.pos) || c.pos < minVal - 1e-3 || c.pos > maxVal + 1e-3) continue;
          const dist = Math.abs(rawVal - c.pos);
          if (dist > tol) continue;
          const score = dist - (c.priority || 0) * 1.5;
          if (!best || score < best.score) best = { ...c, dist, score };
        }
        if (!best) return { pos: rawVal, snapped: false, label: '', guides: [] };
        const clamped = Math.max(minVal, Math.min(maxVal, best.pos));
        return { pos: clamped, snapped: true, label: best.label, guides: best.guides && best.guides.length ? best.guides : [clamped] };
      };

      const snapAxisDivider = ({ rawPos, minPos, maxPos, idx, count, spanStart, spanEnd, leftStart, rightEnd, gap, allDivPositions, allSegSizes, plumbTargets = [], axisLabel = '等宽' }) => {
        const candidates = [];
        const midSpan = (spanStart + spanEnd) / 2;
        const symIdx = count - 2 - idx;
        if (symIdx >= 0 && symIdx < allDivPositions.length && symIdx !== idx) {
          const partnerPos = allDivPositions[symIdx];
          const mirrorPos = spanStart + spanEnd - partnerPos;
          const matchedSz = Math.round(idx > symIdx ? (rightEnd - (mirrorPos + gap / 2)) : (mirrorPos - gap / 2 - leftStart));
          candidates.push({
            pos: mirrorPos,
            label: `✓ 已与对称位置磁吸对齐 (${formatDim(matchedSz, project.unit, true)})`,
            guides: [mirrorPos, partnerPos],
            priority: 4,
          });
        } else if (symIdx === idx) {
          candidates.push({ pos: midSpan, label: '✓ 已磁吸对齐至对称中心线', guides: [midSpan], priority: 4 });
        }

        const eqPos = (leftStart + rightEnd) / 2;
        const eqSz = Math.round((rightEnd - leftStart - gap) / 2);
        candidates.push({ pos: eqPos, label: `✓ 相邻两格已磁吸均分 1:1 (${formatDim(eqSz, project.unit, true)})`, guides: [eqPos], priority: 3 });

        for (const tx of plumbTargets) {
          candidates.push({ pos: tx, label: '✓ 已与上下分区线条铅垂对齐', guides: [tx], priority: 3 });
        }

        for (let k = 0; k < allSegSizes.length; k++) {
          if (k === idx || k === idx + 1) continue;
          const sz = allSegSizes[k];
          if (!(sz > 0)) continue;
          const pLeft = leftStart + sz + gap / 2;
          candidates.push({ pos: pLeft, label: `✓ 已磁吸${axisLabel}对齐 (${formatDim(Math.round(sz), project.unit, true)})`, guides: [pLeft], priority: 2 });
          const pRight = rightEnd - sz - gap / 2;
          candidates.push({ pos: pRight, label: `✓ 已磁吸${axisLabel}对齐 (${formatDim(Math.round(sz), project.unit, true)})`, guides: [pRight], priority: 2 });
        }

        const netSpan = spanEnd - spanStart - (count - 1) * gap;
        if (count >= 2 && netSpan > 0) {
          const uniPos = spanStart + (idx + 1) * (netSpan / count + gap) - gap / 2;
          candidates.push({ pos: uniPos, label: `✓ 已磁吸至 ${count} 等分基准线`, guides: [uniPos], priority: 1 });
        }
        return findBestSnap(rawPos, minPos, maxPos, SNAP_TOL, candidates);
      };

      if (dragState.kind === 'obstacle') {
        const obs = wall.obstacles.find(o => o.id === dragState.obsId);
        if (!obs) return;
        let nx = Math.max(0, Math.min(geom.W - obs.widthMm, Math.round((p.x - dragState.offX) / 5) * 5));
        let ny = Math.max(0, Math.min(geom.H - obs.heightMm, Math.round((p.yUp - dragState.offY) / 5) * 5));

        if (snapOn) {
          // X-axis magnetic snap: wall center, panel centers, sibling mirror symmetry & sibling center alignment
          const obsCenterX = nx + obs.widthMm / 2;
          const xTargets = [{ pos: geom.W / 2, label: '✓ 已磁吸至墙面水平中心', priority: 4 }];
          geom.frameItems.forEach(fi => xTargets.push({ pos: fi.frame.center[0], label: '✓ 已磁吸对齐面板水平中轴', priority: 3 }));
          for (const other of wall.obstacles) {
            if (other.id === obs.id) continue;
            const oCx = other.xMm + other.widthMm / 2;
            const mirrorCx = geom.W - oCx;
            xTargets.push({ pos: mirrorCx, label: '✓ 已与对称门窗/物件水平镜像对齐', guides: [mirrorCx, oCx], priority: 4 });
            xTargets.push({ pos: oCx, label: '✓ 已与同墙物件垂直中轴对齐', guides: [oCx], priority: 2 });
          }
          const resX = findBestSnap(obsCenterX, obs.widthMm / 2, geom.W - obs.widthMm / 2, SNAP_TOL, xTargets);
          if (resX.snapped) {
            nx = resX.pos - obs.widthMm / 2;
            resX.guides.forEach(gx => activeSnapGuides.push({ axis: 'x', pos: gx }));
            showSnapToast(resX.label);
          }

          // Y-axis magnetic snap: floor (y=0), baseboard top, chair rail, wall/panel vertical center, sibling top/bottom alignment
          const baseH = wall.baseboard.enabled ? wall.baseboard.heightMm : 0;
          const yTargets = [
            { pos: 0, label: '✓ 已磁吸贴齐地面 (0mm)', guides: [0], priority: 4 },
            { pos: geom.H / 2 - obs.heightMm / 2, label: '✓ 已磁吸至墙面垂直中心', guides: [geom.H / 2], priority: 3 },
          ];
          if (baseH > 0) yTargets.push({ pos: baseH, label: '✓ 已磁吸贴齐踢脚线上沿', guides: [baseH], priority: 3 });
          if (wall.chairRail.enabled && !wall.isStaircase) {
            const crY = wall.chairRail.heightMm;
            const crTop = crY + wall.chairRail.widthMm;
            yTargets.push({ pos: crTop, label: '✓ 已磁吸贴齐腰线上沿', guides: [crTop], priority: 3 });
            yTargets.push({ pos: crY - obs.heightMm, label: '✓ 已磁吸贴齐腰线下沿', guides: [crY], priority: 3 });
          }
          geom.frameItems.forEach(fi => {
            yTargets.push({ pos: fi.frame.center[1] - obs.heightMm / 2, label: '✓ 已磁吸对齐面板垂直中轴', guides: [fi.frame.center[1]], priority: 2 });
          });
          for (const other of wall.obstacles) {
            if (other.id === obs.id) continue;
            yTargets.push({ pos: other.yFromFloorMm, label: '✓ 已与同墙物件底边齐平', guides: [other.yFromFloorMm], priority: 3 });
            yTargets.push({ pos: other.yFromFloorMm + other.heightMm - obs.heightMm, label: '✓ 已与同墙物件顶边齐平', guides: [other.yFromFloorMm + other.heightMm], priority: 3 });
          }
          const resY = findBestSnap(ny, 0, geom.H - obs.heightMm, SNAP_TOL, yTargets);
          if (resY.snapped) {
            ny = resY.pos;
            resY.guides.forEach(gy => activeSnapGuides.push({ axis: 'y', pos: gy }));
            if (!resX.snapped) showSnapToast(resY.label);
          }
        }
        obs.xMm = Math.round(nx);
        obs.yFromFloorMm = Math.round(ny);
        render2D();
        renderObstaclesSidebar();
      } else if (dragState.kind === 'divider') {
        const d = dragState.div;

        if (d.type === 'col') {
          const row = wall.rows.find(r => r.id === d.rowId);
          if (!row) return;
          let clX = Math.max(d.xMin, Math.min(d.xMax, p.x));
          const leftStart = d.xMin - 70;
          const rightEnd = d.xMax + 70;
          const span = rightEnd - leftStart - d.colGap;
          const pairSum = row.colWeights[d.colIdx] + row.colWeights[d.colIdx + 1];

          if (snapOn) {
            const snap = snapAxisDivider({
              rawPos: clX, minPos: d.xMin, maxPos: d.xMax,
              idx: d.colIdx, count: d.cols,
              spanStart: d.spanStart ?? d.mLeft, spanEnd: d.spanEnd ?? (geom.W - wall.margins.rightMm),
              leftStart, rightEnd, gap: d.colGap,
              allDivPositions: d.rowDivXs || [], allSegSizes: d.rowColWs || [],
              plumbTargets: d.plumbTargets || [], axisLabel: '等宽',
            });
            if (snap.snapped) {
              clX = snap.pos;
              snap.guides.forEach(gx => activeSnapGuides.push({ axis: 'x', pos: gx }));
              showSnapToast(snap.label);
            }
          }

          const leftW = Math.max(60, clX - d.colGap / 2 - leftStart);
          const ratio = Math.max(0.08, Math.min(0.92, leftW / Math.max(1, span)));
          row.colWeights[d.colIdx] = pairSum * ratio;
          row.colWeights[d.colIdx + 1] = pairSum * (1 - ratio);
          render2D();
        } else if (d.type === 'stair-col' || d.type === 'stair-upper-col') {
          const isUpper = d.type === 'stair-upper-col';
          const weightsOwner = isUpper ? wall.staircase : wall.staircase.bands.find(b => b.id === d.bandId);
          if (!weightsOwner) return;
          const key = isUpper ? 'upperColWeights' : 'colWeights';
          weightsOwner[key] = normalizeWeights(weightsOwner[key], d.colsFlight);
          const uCur = wall.staircase.direction === 'right' ? p.x : (geom.W - p.x);
          let clU = Math.max(d.uMin, Math.min(d.uMax, uCur));
          const leftStart = d.uMin - (d.pad || 0), rightEnd = d.uMax + (d.pad || 0);
          const gap = d.gap || wall.margins.colGapMm;

          if (snapOn) {
            const snap = snapAxisDivider({
              rawPos: clU, minPos: d.uMin, maxPos: d.uMax,
              idx: d.colIdx, count: d.colsFlight,
              spanStart: d.uStart ?? leftStart, spanEnd: d.uEnd ?? rightEnd,
              leftStart, rightEnd, gap,
              allDivPositions: d.rowDivUs || [], allSegSizes: d.rowColWs || [],
              plumbTargets: d.plumbUs || [], axisLabel: '等宽',
            });
            if (snap.snapped) {
              clU = snap.pos;
              snap.guides.forEach(gu => activeSnapGuides.push({ axis: 'x', pos: wall.staircase.direction === 'right' ? gu : geom.W - gu }));
              showSnapToast(snap.label);
            }
          }

          const pairSpan = Math.max(1, rightEnd - leftStart - gap);
          const ratio = Math.max(0.05, Math.min(0.95, (clU - gap / 2 - leftStart) / pairSpan));
          const pairSum = weightsOwner[key][d.colIdx] + weightsOwner[key][d.colIdx + 1];
          weightsOwner[key][d.colIdx] = pairSum * ratio;
          weightsOwner[key][d.colIdx + 1] = pairSum * (1 - ratio);
          render2D();
        } else if (d.type === 'stair-before-col' || d.type === 'stair-after-col') {
          const key = d.type === 'stair-before-col' ? 'beforeColWeights' : 'afterColWeights';
          wall.staircase[key] = normalizeWeights(wall.staircase[key], d.colsZone);
          const uCur = wall.staircase.direction === 'right' ? p.x : (geom.W - p.x);
          let clU = Math.max(d.uMin, Math.min(d.uMax, uCur));
          const leftStart = d.uMin - (d.pad || 0), rightEnd = d.uMax + (d.pad || 0);
          const gap = d.gap || wall.margins.colGapMm;
          if (snapOn) {
            const snap = snapAxisDivider({
              rawPos: clU, minPos: d.uMin, maxPos: d.uMax,
              idx: d.colIdx, count: d.colsZone,
              spanStart: d.uStart, spanEnd: d.uEnd,
              leftStart, rightEnd, gap,
              allDivPositions: d.rowDivUs || [], allSegSizes: d.rowColWs || [],
              plumbTargets: [], axisLabel: '等宽',
            });
            if (snap.snapped) {
              clU = snap.pos;
              snap.guides.forEach(gu => activeSnapGuides.push({ axis: 'x', pos: wall.staircase.direction === 'right' ? gu : geom.W - gu }));
              showSnapToast(snap.label);
            }
          }
          const pairSpan = Math.max(1, rightEnd - leftStart - gap);
          const ratio = Math.max(0.05, Math.min(0.95, (clU - gap / 2 - leftStart) / pairSpan));
          const pairSum = wall.staircase[key][d.colIdx] + wall.staircase[key][d.colIdx + 1];
          wall.staircase[key][d.colIdx] = pairSum * ratio;
          wall.staircase[key][d.colIdx + 1] = pairSum * (1 - ratio);
          render2D();
        } else if (d.type === 'bb-batten') {
          const bb = wall.boardBatten;
          bb.gapWeights = normalizeWeights(bb.gapWeights, d.gapCount);
          const isRev = d.isStair && wall.staircase.direction === 'left';
          const uCur = isRev ? (geom.W - p.x) : p.x;
          let clU = Math.max(d.uMin, Math.min(d.uMax, uCur));
          if (snapOn) {
            const snap = snapAxisDivider({
              rawPos: clU, minPos: d.uMin, maxPos: d.uMax,
              idx: d.gapIdx, count: d.gapCount,
              spanStart: d.uStart, spanEnd: d.uEnd,
              leftStart: d.leftStart, rightEnd: d.rightEnd, gap: d.sw,
              allDivPositions: d.rowDivUs || [], allSegSizes: d.rowGapWs || [],
              plumbTargets: d.plumbUs || [], axisLabel: '等距',
            });
            if (snap.snapped) {
              clU = snap.pos;
              snap.guides.forEach(gu => activeSnapGuides.push({ axis: 'x', pos: isRev ? geom.W - gu : gu }));
              showSnapToast(snap.label);
            }
          }
          const pairSpan = Math.max(1, d.rightEnd - d.leftStart - d.sw);
          const ratio = Math.max(0.05, Math.min(0.95, (clU - d.sw / 2 - d.leftStart) / pairSpan));
          const pairSum = bb.gapWeights[d.gapIdx] + bb.gapWeights[d.gapIdx + 1];
          bb.gapWeights[d.gapIdx] = pairSum * ratio;
          bb.gapWeights[d.gapIdx + 1] = pairSum * (1 - ratio);
          render2D();
        } else if (d.type === 'row') {
          const rTop = wall.rows.find(r => r.id === d.rowIds[0]);
          const rBot = wall.rows.find(r => r.id === d.rowIds[1]);
          if (!rTop || !rBot) return;
          let clY = Math.max(d.yMin, Math.min(d.yMax, p.yUp));
          const botStart = d.yMin - 70;
          const topEnd = d.yMax + 70;
          const rGap = wall.margins.rowGapMm;

          if (snapOn) {
            const candidates = [];
            const zBot = d.zoneBot ?? botStart, zTop = d.zoneTop ?? topEnd;
            const zDivs = d.zoneDivYs || [];
            const zHs = d.zoneRowHs || [];
            const symIdx = (d.rowCount || 2) - 2 - (d.rowIdx || 0);
            if (symIdx >= 0 && symIdx < zDivs.length && symIdx !== d.rowIdx) {
              const partnerY = zDivs[symIdx];
              const mirrorY = zBot + zTop - partnerY;
              candidates.push({ pos: mirrorY, label: '✓ 上下对称行高已磁吸对齐', guides: [mirrorY, partnerY], priority: 4 });
            }
            if (d.equalY) candidates.push({ pos: d.equalY, label: '✓ 上下两行已磁吸平均等高 (1:1)', guides: [d.equalY], priority: 3 });
            candidates.push({ pos: (zBot + zTop) / 2, label: '✓ 已磁吸至分区垂直中心', guides: [(zBot + zTop) / 2], priority: 3 });
            candidates.push({ pos: geom.H / 2, label: '✓ 已磁吸至墙面垂直中心', guides: [geom.H / 2], priority: 2 });
            for (let k = 0; k < zHs.length; k++) {
              if (k === d.rowIdx || k === d.rowIdx + 1) continue;
              const rh = zHs[k];
              if (!(rh > 0)) continue;
              candidates.push({ pos: botStart + rh + rGap / 2, label: `✓ 已磁吸等高对齐 (${formatDim(Math.round(rh), project.unit, true)})`, priority: 2 });
              candidates.push({ pos: topEnd - rh - rGap / 2, label: `✓ 已磁吸等高对齐 (${formatDim(Math.round(rh), project.unit, true)})`, priority: 2 });
            }
            const snap = findBestSnap(clY, d.yMin, d.yMax, SNAP_TOL, candidates);
            if (snap.snapped) {
              clY = snap.pos;
              snap.guides.forEach(gy => activeSnapGuides.push({ axis: 'y', pos: gy }));
              showSnapToast(snap.label);
            }
          }

          const span = topEnd - botStart - rGap;
          const botH = Math.max(60, clY - rGap / 2 - botStart);
          const pairSum = rTop.weight + rBot.weight;
          const botRatio = Math.max(0.15, Math.min(0.85, botH / Math.max(1, span)));
          rBot.weight = pairSum * botRatio;
          rTop.weight = pairSum * (1 - botRatio);
          render2D();
        } else if (d.type === 'stair-band') {
          const bands = wall.staircase.bands;
          if (bands.length >= 2) {
            const dy = p.yUp - dragState.start.yUp;
            let w0 = Math.max(0.22, Math.min(0.78, 0.5 - dy / 900));
            if (snapOn) {
              const bandTargets = [
                { pos: 0.5, label: '✓ 上下两排护墙带已磁吸平均等高 (1:1)', priority: 4 },
                { pos: 1 / 3, label: '✓ 护墙带比例已磁吸至 1:2 黄金分界', priority: 2 },
                { pos: 2 / 3, label: '✓ 护墙带比例已磁吸至 2:1 黄金分界', priority: 2 },
              ];
              const snap = findBestSnap(w0, 0.22, 0.78, 0.035, bandTargets);
              if (snap.snapped) { w0 = snap.pos; showSnapToast(snap.label); }
            }
            bands[0].weight = w0;
            bands[1].weight = 1 - w0;
            render2D();
          }
        } else if (d.type === 'flat-rail') {
          let ny = Math.round(Math.max(350, Math.min(geom.H - 350, p.yUp)) / 5) * 5;
          if (snapOn) {
            const railTargets = [
              { pos: Math.round(geom.H / 2), label: '✓ 腰线已磁吸至 1/2 墙高中心', priority: 4 },
              { pos: Math.round(geom.H / 3), label: '✓ 腰线已磁吸至 1/3 经典护墙高', priority: 3 },
              { pos: Math.round((geom.H * 2) / 3), label: '✓ 腰线已磁吸至 2/3 高腰线', priority: 3 },
              { pos: 900, label: '✓ 腰线已磁吸至 900mm 标准高', priority: 1 },
              { pos: 1000, label: '✓ 腰线已磁吸至 1000mm 标准高', priority: 1 },
              { pos: 1200, label: '✓ 腰线已磁吸至 1200mm 标准高', priority: 1 },
            ];
            const snap = findBestSnap(ny, 350, geom.H - 350, SNAP_TOL, railTargets);
            if (snap.snapped) { ny = snap.pos; activeSnapGuides.push({ axis: 'y', pos: ny }); showSnapToast(snap.label); }
          }
          wall.chairRail.heightMm = ny;
          render2D();
          syncSidebarInputs();
        } else if (d.type === 'stair-rail') {
          const st = wall.staircase;
          const yNoseMid = (st.steps * st.stepHeightMm) * 0.5;
          let na = Math.round(Math.max(400, Math.min(2200, p.yUp - yNoseMid)) / 10) * 10;
          if (snapOn) {
            const stTargets = [
              { pos: 1000, label: '✓ 已磁吸至标准 1000mm 扶手高', priority: 4 },
              { pos: 900, label: '✓ 已磁吸至 900mm 扶手高', priority: 2 },
              { pos: 1100, label: '✓ 已磁吸至 1100mm 扶手高', priority: 2 },
              { pos: 1200, label: '✓ 已磁吸至 1200mm 扶手高', priority: 2 },
              { pos: 1500, label: '✓ 已磁吸至 1500mm 高护墙', priority: 2 },
            ];
            const snap = findBestSnap(na, 400, 2200, SNAP_TOL, stTargets);
            if (snap.snapped) { na = snap.pos; showSnapToast(snap.label); }
          }
          wall.chairRail.aboveStepsMm = na;
          if (wall.isBoardBatten && !wall.boardBatten.reachCeiling) {
            wall.boardBatten.panellingAboveStepsMm = na;
          }
          render2D();
          syncSidebarInputs();
        } else if (d.type.startsWith('margin-')) {
          const mg = wall.margins;
          let val = 0;
          if (d.type === 'margin-left') {
            val = Math.round(Math.max(0, Math.min(geom.W * 0.35, p.x)) / 5) * 5;
            if (snapOn) {
              const snap = findBestSnap(val, 0, geom.W * 0.35, 20, [
                { pos: mg.rightMm, label: '✓ 左边距已与右边距对称相等', guides: [mg.rightMm, geom.W - mg.rightMm], priority: 4 },
                { pos: mg.colGapMm, label: '✓ 左边距已与列间距相等', guides: [mg.colGapMm], priority: 3 },
                { pos: mg.topMm, label: '✓ 左边距已与上边距相等', guides: [mg.topMm], priority: 2 },
                { pos: mg.bottomMm, label: '✓ 左边距已与下边距相等', guides: [mg.bottomMm], priority: 2 },
              ]);
              if (snap.snapped) { val = snap.pos; snap.guides.forEach(gx => activeSnapGuides.push({ axis: 'x', pos: gx })); showSnapToast(snap.label); }
            }
            setMarginField(wall, 'leftMm', val);
          } else if (d.type === 'margin-right') {
            val = Math.round(Math.max(0, Math.min(geom.W * 0.35, geom.W - p.x)) / 5) * 5;
            if (snapOn) {
              const snap = findBestSnap(val, 0, geom.W * 0.35, 20, [
                { pos: mg.leftMm, label: '✓ 右边距已与左边距对称相等', guides: [geom.W - mg.leftMm, mg.leftMm], priority: 4 },
                { pos: mg.colGapMm, label: '✓ 右边距已与列间距相等', guides: [geom.W - mg.colGapMm], priority: 3 },
                { pos: mg.topMm, label: '✓ 右边距已与上边距相等', guides: [geom.W - mg.topMm], priority: 2 },
                { pos: mg.bottomMm, label: '✓ 右边距已与下边距相等', guides: [geom.W - mg.bottomMm], priority: 2 },
              ]);
              if (snap.snapped) { val = snap.pos; snap.guides.forEach(gx => activeSnapGuides.push({ axis: 'x', pos: gx })); showSnapToast(snap.label); }
            }
            setMarginField(wall, 'rightMm', val);
          } else if (d.type === 'margin-top') {
            val = Math.round(Math.max(0, Math.min(geom.H * 0.35, geom.H - p.yUp)) / 5) * 5;
            if (snapOn) {
              const baseH = wall.baseboard.enabled ? wall.baseboard.heightMm : 0;
              const snap = findBestSnap(val, 0, geom.H * 0.35, 20, [
                { pos: mg.bottomMm, label: '✓ 上边距已与下边距对称相等', guides: [geom.H - mg.bottomMm, baseH + mg.bottomMm], priority: 4 },
                { pos: mg.rowGapMm, label: '✓ 上边距已与行间距相等', guides: [geom.H - mg.rowGapMm], priority: 3 },
                { pos: mg.leftMm, label: '✓ 上边距已与左边距相等', guides: [geom.H - mg.leftMm], priority: 2 },
                { pos: mg.rightMm, label: '✓ 上边距已与右边距相等', guides: [geom.H - mg.rightMm], priority: 2 },
              ]);
              if (snap.snapped) { val = snap.pos; snap.guides.forEach(gy => activeSnapGuides.push({ axis: 'y', pos: gy })); showSnapToast(snap.label); }
            }
            setMarginField(wall, 'topMm', val);
          } else if (d.type === 'margin-bot') {
            const baseRef = d.isStair ? (d.baseRefY || 0) : (wall.baseboard.enabled ? wall.baseboard.heightMm : 0);
            val = Math.round(Math.max(0, Math.min(geom.H * 0.35, p.yUp - baseRef)) / 5) * 5;
            if (snapOn) {
              const snap = findBestSnap(val, 0, geom.H * 0.35, 20, [
                { pos: mg.topMm, label: '✓ 下边距已与上边距对称相等', guides: [baseRef + mg.topMm, geom.H - mg.topMm], priority: 4 },
                { pos: mg.rowGapMm, label: '✓ 下边距已与行间距相等', guides: [baseRef + mg.rowGapMm], priority: 3 },
                { pos: mg.leftMm, label: '✓ 下边距已与左边距相等', guides: [baseRef + mg.leftMm], priority: 2 },
                { pos: mg.rightMm, label: '✓ 下边距已与右边距相等', guides: [baseRef + mg.rightMm], priority: 2 },
              ]);
              if (snap.snapped) { val = snap.pos; snap.guides.forEach(gy => activeSnapGuides.push({ axis: 'y', pos: gy })); showSnapToast(snap.label); }
            }
            setMarginField(wall, 'bottomMm', val);
          }
          render2D();
          syncSidebarInputs();
        }
      }
    });

    svgEl.addEventListener('pointerup', () => {
      if (dragState) {
        dragState = null;
        activeSnapGuides = [];
        saveLocal();
        renderAll();
      }
    });

    // =========================================================================
    // 9. ASSISTED AUTO-ALIGNMENT ACTIONS (辅助自动平均对齐 6 大一键功能)
    // =========================================================================
    }
    function setMarginField(wall, field, v) {
      if (wall.margins.locked) {
        wall.margins.topMm = v;
        wall.margins.bottomMm = v;
        wall.margins.leftMm = v;
        wall.margins.rightMm = v;
        wall.margins.colGapMm = v;
        wall.margins.rowGapMm = v;
        wall.defaultGapMm = v;
        wall.baseboard.gapAboveMm = v;
        wall.chairRail.gapMm = v;
      } else {
        wall.margins[field] = v;
        if (field === 'bottomMm') wall.baseboard.gapAboveMm = v;
        if (field === 'colGapMm') wall.defaultGapMm = v;
      }
    }

    function actionEvenCols() {
      mutate(() => {
        const w = getActiveWall();
        w.boardBatten.gapWeights = null;
        if (w.isStaircase) {
          w.staircase.bands.forEach(b => { b.colWeights = Array(b.cols).fill(1 / b.cols); });
          w.staircase.upperColWeights = Array(w.staircase.upperFlightCols || 3).fill(1 / (w.staircase.upperFlightCols || 3));
          w.staircase.beforeColWeights = null;
          w.staircase.afterColWeights = null;
        } else {
          w.rows.forEach(r => { r.colWeights = Array(r.cols).fill(1 / r.cols); });
        }
      });
      showSnapToast('✓ 所有列宽与竖条间距已完成自动平均分配');
    }

    function actionEvenRows() {
      mutate(() => {
        const w = getActiveWall();
        if (w.isStaircase) {
          const n = w.staircase.bands.length;
          w.staircase.bands.forEach(b => { b.weight = 1 / n; });
        } else {
          w.rows.forEach(r => { r.weight = 1; });
        }
      });
      showSnapToast('✓ 所有行高/分带高度已完成自动平均分配');
    }

    function actionEqualMargins() {
      const w0 = getActiveWall();
      mutate(() => {
        const w = getActiveWall();
        if (w.isBoardBatten) {
          // B&B: battens are evenly distributed between the side margins -> balance left/right only
          const avgLR = Math.round((w.margins.leftMm + w.margins.rightMm) / 2);
          w.margins.leftMm = avgLR; w.margins.rightMm = avgLR;
        } else {
          setUniformMargins(w, w.margins.colGapMm || 100);
        }
      });
      showSnapToast(w0.isBoardBatten ? '✓ 左右边距已统一，竖条自动等距分布' : '✓ 上下左右四周边距及行列留缝已全部统一相等');
    }

    function actionPlumbAlign() {
      mutate(() => {
        const w = getActiveWall();
        if (w.isStaircase) {
          w.staircase.upperSyncWithLower = true;
          if (w.staircase.bands.length >= 2) {
            w.staircase.bands[1].cols = w.staircase.bands[0].cols;
            w.staircase.bands[1].colWeights = [...w.staircase.bands[0].colWeights];
          }
        } else if (w.rows.length >= 2) {
          const master = w.rows[0];
          w.rows.forEach(r => {
            r.cols = master.cols;
            r.colWeights = [...normalizeWeights(master.colWeights, master.cols)];
          });
        }
      });
      showSnapToast('✓ 跨行/跨腰线上下分区竖向线条已全部铅垂对齐');
    }

    function actionMirrorSymmetry() {
      mutate(() => {
        const w = getActiveWall();
        const avgLR = Math.round((w.margins.leftMm + w.margins.rightMm) / 2);
        w.margins.leftMm = avgLR;
        w.margins.rightMm = avgLR;
        const symArr = (arr, n) => {
          const nw = normalizeWeights(arr, n);
          return nw.map((v, i) => (v + nw[n - 1 - i]) / 2);
        };
        if (w.isBoardBatten && w.boardBatten.verticalCount >= 3) {
          w.boardBatten.gapWeights = symArr(w.boardBatten.gapWeights, w.boardBatten.verticalCount - 1);
        }
        if (w.isStaircase) {
          w.staircase.bands.forEach(b => { b.colWeights = symArr(b.colWeights, b.colWeights.length || b.cols); });
          if (w.staircase.upperColWeights) w.staircase.upperColWeights = symArr(w.staircase.upperColWeights, w.staircase.upperFlightCols || 3);
          if (w.staircase.beforeColWeights) w.staircase.beforeColWeights = symArr(w.staircase.beforeColWeights, w.staircase.beforeColWeights.length);
          if (w.staircase.afterColWeights) w.staircase.afterColWeights = symArr(w.staircase.afterColWeights, w.staircase.afterColWeights.length);
        } else {
          w.rows.forEach(r => { r.colWeights = symArr(r.colWeights, r.cols); });
        }
      });
      showSnapToast('✓ 左右边距、列宽与竖条间距已自动镜像对称');
    }

    function actionCenterMargins() {
      mutate(() => {
        const w = getActiveWall();
        const avgLR = Math.round((w.margins.leftMm + w.margins.rightMm) / 2);
        const avgTB = Math.round((w.margins.topMm + w.margins.bottomMm) / 2);
        w.margins.leftMm = avgLR; w.margins.rightMm = avgLR;
        w.margins.topMm = avgTB; w.margins.bottomMm = avgTB;
        w.baseboard.gapAboveMm = avgTB;
      });
      showSnapToast('✓ 上下、左右边距已自动居中配平');
    }


    let canvas3D = null;
    let hud3DSvg = null;
    let gl = null, progSolid = null, progFloor = null, bufSolid = null, bufFloor = null;
    let solidVertexCount = 0;

    let camYaw = -0.44, camPitch = 0.23, camDist = 7800, camPanX = 0, camPanY = 0;
    let drag3D = null;

    function initWebGL() {
      canvas3D = document.getElementById('wp-canvas-3d');
      hud3DSvg = document.getElementById('wp-hud-3d-svg');
      if (!canvas3D) return false;
      if (gl && gl.canvas === canvas3D) return true;
      try {
        gl = canvas3D.getContext('webgl', { antialias: true, alpha: false, depth: true, preserveDrawingBuffer: true }) || canvas3D.getContext('experimental-webgl', { antialias: true, alpha: false, depth: true, preserveDrawingBuffer: true });
      } catch (_) { gl = null; }
      const fb = document.getElementById('wp-webgl-fallback');
      if (!gl) { if (fb) fb.style.display = 'flex'; return false; }
      if (fb) fb.style.display = 'none';

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const link = (vs, fs) => {
        const p = gl.createProgram();
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
        gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(p);
        return p;
      };

      progSolid = link(`
        attribute vec3 aPos;
        attribute vec3 aNorm;
        attribute vec3 aCol;
        attribute float aAo;
        uniform mat4 uMVP;
        varying vec3 vNorm;
        varying vec3 vCol;
        varying vec3 vWorld;
        varying float vAo;
        void main() {
          vNorm = aNorm; vCol = aCol; vWorld = aPos; vAo = aAo;
          gl_Position = uMVP * vec4(aPos, 1.0);
        }
      `, `
        precision highp float;
        varying vec3 vNorm;
        varying vec3 vCol;
        varying vec3 vWorld;
        varying float vAo;
        uniform vec3 uCamPos;
        void main() {
          vec3 N = normalize(vNorm);
          vec3 L1 = normalize(vec3(-0.42, 0.78, 0.56));
          vec3 L2 = normalize(vec3(0.55, 0.35, 0.65));
          vec3 V = normalize(uCamPos - vWorld);
          vec3 H = normalize(L1 + V);
          float diff1 = max(dot(N, L1), 0.0);
          float diff2 = max(dot(N, L2), 0.0);
          float hemi = 0.5 + 0.5 * N.y;
          vec3 ambient = mix(vec3(0.86, 0.80, 0.73), vec3(1.0, 0.98, 0.95), hemi) * 0.48;
          float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.11;
          float floorAo = smoothstep(0.0, 240.0, vWorld.y) * 0.12 + 0.88;
          vec3 lit = vCol * (ambient + diff1 * 0.52 + diff2 * 0.16) * floorAo * vAo + vec3(spec * vAo);
          gl_FragColor = vec4(clamp(lit, 0.0, 1.0), 1.0);
        }
      `);

      progFloor = link(`
        attribute vec3 aPos;
        uniform mat4 uMVP;
        varying vec3 vWorld;
        void main() {
          vWorld = aPos;
          gl_Position = uMVP * vec4(aPos, 1.0);
        }
      `, `
        precision highp float;
        varying vec3 vWorld;
        uniform vec4 uShadowBox;
        uniform vec3 uBgCol;
        void main() {
          float plankIdx = floor(vWorld.z / 185.0);
          float uPlank = fract(vWorld.z / 185.0);
          float vPlank = fract((vWorld.x + plankIdx * 470.0) / 1450.0);
          float seamZ = smoothstep(0.0, 0.03, uPlank) * smoothstep(1.0, 0.97, uPlank);
          float seamX = smoothstep(0.0, 0.008, vPlank) * smoothstep(1.0, 0.992, vPlank);
          float seam = 0.82 + 0.18 * (seamZ * seamX);
          float pHash = fract(sin(plankIdx * 12.9898) * 43758.5453);
          float grain = sin(vWorld.x * 0.014 + sin(vWorld.z * 0.09) * 2.2 + pHash * 6.28) * 0.5 + 0.5;
          vec3 wood = mix(vec3(0.76, 0.62, 0.46), vec3(0.68, 0.53, 0.37), grain * 0.45 + pHash * 0.32) * seam;
          float dx = max(max(uShadowBox.x - vWorld.x, vWorld.x - uShadowBox.y), 0.0);
          float dz = max(max(uShadowBox.z - vWorld.z, vWorld.z - uShadowBox.w), 0.0);
          wood *= mix(0.64, 1.0, smoothstep(0.0, 480.0, length(vec2(dx, dz))));
          float fade = smoothstep(3400.0, 8200.0, length(vWorld.xz));
          gl_FragColor = vec4(mix(wood, uBgCol, fade), 1.0);
        }
      `);

      bufSolid = gl.createBuffer();
      bufFloor = gl.createBuffer();
      const R = 9600;
      gl.bindBuffer(gl.ARRAY_BUFFER, bufFloor);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -R, -1.5, -R,   R, -1.5, -R,   R, -1.5,  R,
        -R, -1.5, -R,   R, -1.5,  R,  -R, -1.5,  R,
      ]), gl.STATIC_DRAW);
      return true;
    }

    function mat4Perspective(fovRad, aspect, near, far) {
      const f = 1.0 / Math.tan(fovRad / 2), nf = 1 / (near - far);
      return new Float32Array([f / aspect, 0, 0, 0,  0, f, 0, 0,  0, 0, (far + near) * nf, -1,  0, 0, (2 * far * near) * nf, 0]);
    }

    function mat4LookAt(eye, target, up) {
      let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
      let len = Math.hypot(zx, zy, zz) || 1; zx /= len; zy /= len; zz /= len;
      let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
      len = Math.hypot(xx, xy, xz) || 1; xx /= len; xy /= len; xz /= len;
      const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
      return new Float32Array([
        xx, yx, zx, 0,  xy, yy, zy, 0,  xz, yz, zz, 0,
        -(xx * eye[0] + xy * eye[1] + xz * eye[2]), -(yx * eye[0] + yy * eye[1] + yz * eye[2]), -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1
      ]);
    }

    function mat4Mul(a, b) {
      const out = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
        out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
      return out;
    }

    // Deduplicate consecutive near-identical vertices before ear-clipping so triangulation NEVER fails on sawtooth stringers!
    function dedupPoly2D(raw) {
      const out = [];
      for (const p of raw) {
        if (!out.length || Math.hypot(p[0] - out[out.length - 1][0], p[1] - out[out.length - 1][1]) > 0.6) {
          out.push(p);
        }
      }
      if (out.length > 2 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) <= 0.6) {
        out.pop();
      }
      return out;
    }

    function triangulate2D(rawPoly) {
      const poly = dedupPoly2D(rawPoly);
      const n = poly.length;
      if (n < 3) return { poly, tris: [] };
      if (n === 3) return { poly, tris: [[0, 1, 2]] };
      if (n === 4) return { poly, tris: [[0, 1, 2], [0, 2, 3]] };

      let s = 0;
      for (let i = 0; i < n; i++) {
        const p = poly[i], q = poly[(i + 1) % n];
        s += p[0] * q[1] - q[0] * p[1];
      }
      const sign = s >= 0 ? 1 : -1;
      const cross = (a, b, c) => ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) * sign;
      const ptInTri = (p, a, b, c) => cross(a, b, p) >= -1e-2 && cross(b, c, p) >= -1e-2 && cross(c, a, p) >= -1e-2;

      const idx = poly.map((_, i) => i);
      const tris = [];
      let guard = 0;
      while (idx.length > 3 && guard++ < n * n + 30) {
        let earFound = false;
        // Pass 1: strict convex interior-free ear; Pass 2: relaxed collinear tolerance
        for (const eps of [1e-2, -1e-1]) {
          for (let i = 0; i < idx.length; i++) {
            const iP = idx[(i - 1 + idx.length) % idx.length], iC = idx[i], iN = idx[(i + 1) % idx.length];
            const a = poly[iP], b = poly[iC], c = poly[iN];
            if (cross(a, b, c) <= eps) continue;
            let hit = false;
            for (let j = 0; j < idx.length; j++) {
              const k = idx[j];
              if (k === iP || k === iC || k === iN) continue;
              if (ptInTri(poly[k], a, b, c)) { hit = true; break; }
            }
            if (!hit) { tris.push([iP, iC, iN]); idx.splice(i, 1); earFound = true; break; }
          }
          if (earFound) break;
        }
        if (!earFound) break;
      }
      if (idx.length === 3) tris.push([idx[0], idx[1], idx[2]]);
      return { poly, tris };
    }

    function buildScene3DMesh() {
      const verts = [];
      const activeWall = getActiveWall();
      let shadowBox = [-1500, 1500, -250, 250];

      const pushTri = (p0, p1, p2, colRgb, ao = 1.0) => {
        const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
        const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const l = Math.hypot(nx, ny, nz);
        if (l < 1e-5) return;
        nx /= l; ny /= l; nz /= l;
        for (const p of [p0, p1, p2]) verts.push(p[0], p[1], p[2], nx, ny, nz, colRgb[0], colRgb[1], colRgb[2], ao);
      };

      const pushQuad = (p0, p1, p2, p3, colRgb, ao = 1.0) => {
        pushTri(p0, p1, p2, colRgb, ao);
        pushTri(p0, p2, p3, colRgb, ao);
      };

      const rgbNorm = hex => hexToRgb(hex).map(v => v / 255);

      const extrudeWallPoly = (rawPoly, z0, z1, colRgb, toW, aoFront = 1.0, aoSide = 0.9) => {
        if (!rawPoly || rawPoly.length < 3) return;
        const cleaned = dedupPoly2D(rawPoly);
        if (cleaned.length < 3) return;
        let sArea = 0;
        for (let i = 0; i < cleaned.length; i++) {
          const a = cleaned[i], b = cleaned[(i + 1) % cleaned.length];
          sArea += a[0] * b[1] - b[0] * a[1];
        }
        const ccw = sArea >= 0 ? cleaned : cleaned.slice().reverse();
        const { poly, tris } = triangulate2D(ccw);

        for (const [i0, i1, i2] of tris) {
          pushTri(toW(poly[i0][0], poly[i0][1], z1), toW(poly[i1][0], poly[i1][1], z1), toW(poly[i2][0], poly[i2][1], z1), colRgb, aoFront);
        }
        if (z0 < -1) {
          for (const [i0, i1, i2] of tris) {
            pushTri(toW(poly[i0][0], poly[i0][1], z0), toW(poly[i2][0], poly[i2][1], z0), toW(poly[i1][0], poly[i1][1], z0), colRgb, aoSide * 0.92);
          }
        }
        for (let i = 0; i < poly.length; i++) {
          const a = poly[i], b = poly[(i + 1) % poly.length];
          if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.8) continue;
          pushQuad(toW(a[0], a[1], z0), toW(b[0], b[1], z0), toW(b[0], b[1], z1), toW(a[0], a[1], z1), colRgb, aoSide);
        }
      };

      const addWallToScene = (wall, origin, dirU, dirN, extendSlabEnds = 0) => {
        const g = computeWallGeometry(wall);
        const toW = (u, y, n) => [origin[0] + dirU[0] * u + dirN[0] * n, y, origin[2] + dirU[2] * u + dirN[2] * n];

        const cWall = rgbNorm(project.paint.wall);
        const cLower = rgbNorm(project.paint.lowerWall);
        const cBatten = rgbNorm(project.paint.battens);
        const cRail = rgbNorm(project.paint.chairRail);

        const subtractRects2D = (outer, holes) => {
          const valid = holes
            .map(h => ({
              x0: Math.max(outer.x0, Math.min(outer.x1, h.x0)),
              y0: Math.max(outer.y0, Math.min(outer.y1, h.y0)),
              x1: Math.max(outer.x0, Math.min(outer.x1, h.x1)),
              y1: Math.max(outer.y0, Math.min(outer.y1, h.y1)),
            }))
            .filter(h => h.x1 - h.x0 > 1 && h.y1 - h.y0 > 1);
          if (!valid.length) return [outer];
          const xs = [...new Set([outer.x0, outer.x1, ...valid.flatMap(h => [h.x0, h.x1])])].sort((a, b) => a - b);
          const ys = [...new Set([outer.y0, outer.y1, ...valid.flatMap(h => [h.y0, h.y1])])].sort((a, b) => a - b);
          const strips = [];
          for (let j = 0; j < ys.length - 1; j++) {
            const y0 = ys[j], y1 = ys[j + 1];
            if (y1 - y0 < 0.5) continue;
            const ym = (y0 + y1) / 2;
            let runX0 = null;
            for (let i = 0; i < xs.length - 1; i++) {
              const x0 = xs[i], x1 = xs[i + 1];
              if (x1 - x0 < 0.5) continue;
              const xm = (x0 + x1) / 2;
              const inHole = valid.some(h => xm > h.x0 && xm < h.x1 && ym > h.y0 && ym < h.y1);
              if (!inHole) { if (runX0 === null) runX0 = x0; }
              else if (runX0 !== null) { strips.push({ x0: runX0, y0, x1: x0, y1 }); runX0 = null; }
            }
            if (runX0 !== null) strips.push({ x0: runX0, y0, x1: xs[xs.length - 1], y1 });
          }
          return strips;
        };

        // Collect true cut-through openings (doors, windows, archways/openings)
        const cutoutHoles = wall.obstacles
          .filter(o => o.type === 'door' || o.type === 'window' || o.type === 'opening')
          .map(o => ({ x0: o.xMm, y0: o.yFromFloorMm, x1: o.xMm + o.widthMm, y1: o.yFromFloorMm + o.heightMm }));

        // 1. Wall Slab (-110 .. 0mm) with GENUINE HOLLOW CUTOUTS for doors, windows & openings!
        const wallHAtX = x => {
          if (!g.isStaircase && wall.slopedCeiling) {
            const t = Math.max(0, Math.min(1, x / Math.max(1, g.W)));
            return wall.heightLeftMm + (wall.heightRightMm - wall.heightLeftMm) * t;
          }
          return g.H;
        };
        if (cutoutHoles.length > 0) {
          const outerRect = { x0: -extendSlabEnds, y0: 0, x1: g.W + extendSlabEnds, y1: g.H };
          const subRects = subtractRects2D(outerRect, cutoutHoles);
          for (const sr of subRects) {
            const tL = Math.min(sr.y1, wallHAtX(sr.x0));
            const tR = Math.min(sr.y1, wallHAtX(sr.x1));
            if (tL <= sr.y0 + 0.5 && tR <= sr.y0 + 0.5) continue;
            extrudeWallPoly([[sr.x0, sr.y0], [sr.x1, sr.y0], [sr.x1, Math.max(sr.y0 + 1, tR)], [sr.x0, Math.max(sr.y0 + 1, tL)]], -110, 0, cWall, toW, 1.0, 0.92);
          }
        } else {
          const slabPoly = extendSlabEnds > 0
            ? [[-extendSlabEnds, 0], [g.W + extendSlabEnds, 0], [g.W + extendSlabEnds, g.wallPoly[2][1]], [-extendSlabEnds, g.wallPoly[3][1]]]
            : g.wallPoly;
          extrudeWallPoly(slabPoly, -110, 0, cWall, toW, 1.0, 0.92);
        }

        // 2. Lower Wall Two-Tone Paint Coat (z = 0.5 .. 2.0mm) — also hollowed out around openings!
        if (g.lowerPaintPoly) {
          if (cutoutHoles.length > 0 && !g.isStaircase) {
            const lpH = g.lowerPaintPoly[2][1];
            const paintSubs = subtractRects2D({ x0: 0, y0: 0, x1: g.W, y1: lpH }, cutoutHoles);
            for (const sr of paintSubs) {
              extrudeWallPoly([[sr.x0, sr.y0], [sr.x1, sr.y0], [sr.x1, sr.y1], [sr.x0, sr.y1]], 0.5, 2.0, cLower, toW, 1.0, 1.0);
            }
          } else {
            extrudeWallPoly(g.lowerPaintPoly, 0.5, 2.0, cLower, toW, 1.0, 1.0);
          }
        }

        // 3. Framed Panels (With exact mitered 3D crown ring!)
        for (const item of g.frameItems) {
          for (const bar of Object.values(item.frame.bars)) {
            extrudeWallPoly(bar, 2.0, 16.5, cBatten, toW, 1.0, 0.86);
          }
          if (item.frame.crownBars) {
            for (const cbar of Object.values(item.frame.crownBars)) {
              extrudeWallPoly(cbar, 16.5, 21.0, cBatten, toW, 1.03, 0.9);
            }
          }
          if (item.innerFrame) {
            for (const bar of Object.values(item.innerFrame.bars)) {
              extrudeWallPoly(bar, 2.0, 12.0, cBatten, toW, 0.99, 0.86);
            }
          }
        }

        // 4. Board & Batten Strips (All rails & vertical battens sit cleanly at z = 2.0 .. 18mm with exact shared miter planes!)
        for (const b of g.battenPolys) {
          const d = b.kind === 'rail' ? 19.5 : 17.5;
          extrudeWallPoly(b.poly, 2.0, d, cBatten, toW, 1.0, 0.87);
        }

        // 5. Trim Polygons (Baseboard, Stringer, Chair Rail + Watertight Mitered 3D Bead!)
        for (const tp of g.trimPolys) {
          const col = tp.colorKey === 'chairRail' ? cRail : cBatten;
          extrudeWallPoly(tp.poly, 2.0, tp.depthMm, col, toW, 1.0, 0.86);
          if (tp.beadPoly) {
            extrudeWallPoly(tp.beadPoly, tp.depthMm, tp.depthMm + 7.5, col, toW, 1.03, 0.89);
          }
        }

        // 6. 3D STAIRCASE CARRIAGE & OAK TREADS (BUILT FROM DISJOINT CONVEX RECTANGULAR STEP COLUMNS = ZERO Z-FIGHTING EVER!)
        if (g.isStaircase && g.stairData) {
          const sd = g.stairData;
          const stairWidthZ = 960;
          const treadThick = 28;
          const noseOver = 22;
          const cStairBody = [0.95, 0.925, 0.885];
          const cTreadOak = [0.72, 0.57, 0.40];

          for (const tr of sd.treads3D) {
            if (tr.x1 - tr.x0 < 1) continue;
            // Solid disjoint step support block under this tread (x0 .. x1, y = 0 .. yTop - treadThick)
            const bodyTop = Math.max(4, tr.yTop - treadThick);
            const colPoly = [[tr.x0, 0], [tr.x1, 0], [tr.x1, bodyTop], [tr.x0, bodyTop]];
            // Note: start at z = 22 so it sits cleanly IN FRONT OF the 20mm wall stringer/baseboard without overlapping!
            extrudeWallPoly(colPoly, 20.5, stairWidthZ, cStairBody, toW, 0.98, 0.93);

            // Solid Oak Bullnose Tread sitting cleanly ON TOP of bodyTop .. yTop
            const txL = sd.dir === 'right' ? (tr.x0 - noseOver) : tr.x0;
            const txR = sd.dir === 'right' ? tr.x1 : (tr.x1 + noseOver);
            const treadPoly = [[txL, bodyTop], [txR, bodyTop], [txR, tr.yTop], [txL, tr.yTop]];
            extrudeWallPoly(treadPoly, 20.5, stairWidthZ + 18, cTreadOak, toW, 1.02, 0.88);
          }
        }

        // 7. REALISTIC ARCHITECTURAL 3D OBSTACLES (True hollow reveals, paneled door, sash window, column radiator, fireplace, TV, outlet!)
        const boxPoly = (ax, ay, bx, by) => [[ax, ay], [bx, ay], [bx, by], [ax, by]];
        for (const obs of wall.obstacles) {
          const x0 = obs.xMm, x1 = obs.xMm + obs.widthMm, y0 = obs.yFromFloorMm, y1 = obs.yFromFloorMm + obs.heightMm;
          const ow = obs.widthMm, oh = obs.heightMm;

          if (obs.type === 'opening') {
            // Truly HOLLOW archway/opening through the 110mm wall with clean jamb lining & optional subtle trim
            const jT = 18;
            const cJamb = [0.93, 0.90, 0.86];
            extrudeWallPoly(boxPoly(x0, y0, x0 + jT, y1), -110, 2, cJamb, toW, 0.98, 0.88);
            extrudeWallPoly(boxPoly(x1 - jT, y0, x1, y1), -110, 2, cJamb, toW, 0.98, 0.88);
            extrudeWallPoly(boxPoly(x0 + jT, y1 - jT, x1 - jT, y1), -110, 2, cJamb, toW, 0.98, 0.88);
            if (y0 > 2) extrudeWallPoly(boxPoly(x0 + jT, y0, x1 - jT, y0 + jT), -110, 2, cJamb, toW, 0.98, 0.88);
            const cf = makeMiteredQuadFrame(x0 - 28, x1 + 28, y0, 0, y1 + 28, 0, 44);
            if (cf) for (const b of [cf.bars.top, cf.bars.left, cf.bars.right]) extrudeWallPoly(b, 2, 16, [0.95, 0.93, 0.90], toW, 1.0, 0.89);

          } else if (obs.type === 'door') {
            // Deep 110mm jamb lining + front/back mitered architrave + recessed 4-panel Shaker door leaf + brass lever handle!
            const jT = 24;
            const cTrim = [0.95, 0.93, 0.89];
            const cLeaf = [0.89, 0.85, 0.79];
            const cPanel = [0.84, 0.79, 0.72];
            const cBrass = [0.76, 0.60, 0.30];
            // 110mm deep door jambs
            extrudeWallPoly(boxPoly(x0, y0, x0 + jT, y1), -110, 2, cTrim, toW, 0.97, 0.87);
            extrudeWallPoly(boxPoly(x1 - jT, y0, x1, y1), -110, 2, cTrim, toW, 0.97, 0.87);
            extrudeWallPoly(boxPoly(x0 + jT, y1 - jT, x1 - jT, y1), -110, 2, cTrim, toW, 0.97, 0.87);
            // Front & back mitered architrave casing
            const cf = makeMiteredQuadFrame(x0 - 38, x1 + 38, y0, 0, y1 + 38, 0, 62);
            if (cf) {
              for (const b of [cf.bars.top, cf.bars.left, cf.bars.right]) {
                extrudeWallPoly(b, 2, 24, cTrim, toW, 1.0, 0.88);
                extrudeWallPoly(b, -126, -110, cTrim, toW, 0.96, 0.88);
              }
            }
            // Recessed door leaf (sits 28mm back inside the jamb: z = -68 .. -28)
            const lx0 = x0 + jT + 3, lx1 = x1 - jT - 3, ly0 = y0 + 6, ly1 = y1 - jT - 3;
            const lw = lx1 - lx0, lh = ly1 - ly0;
            if (lw > 160 && lh > 300) {
              // Core recessed panel slab
              extrudeWallPoly(boxPoly(lx0, ly0, lx1, ly1), -64, -36, cPanel, toW, 0.96, 0.86);
              // Raised Shaker stiles & rails on front (-36..-24) and back (-76..-64)
              const stW = Math.min(95, lw * 0.14);
              const botR = Math.min(180, lh * 0.11), midR = Math.min(115, lh * 0.07), topR = Math.min(110, lh * 0.07);
              const midY = ly0 + lh * 0.42;
              const leafBars = [
                boxPoly(lx0, ly0, lx0 + stW, ly1),
                boxPoly(lx1 - stW, ly0, lx1, ly1),
                boxPoly(lx0 + stW, ly0, lx1 - stW, ly0 + botR),
                boxPoly(lx0 + stW, midY, lx1 - stW, midY + midR),
                boxPoly(lx0 + stW, ly1 - topR, lx1 - stW, ly1),
              ];
              // Center vertical mullion if wide enough (4-panel door)
              if (lw > 520) {
                const mx = (lx0 + lx1) / 2;
                const mW = Math.min(68, lw * 0.09);
                leafBars.push(boxPoly(mx - mW / 2, ly0 + botR, mx + mW / 2, midY));
                leafBars.push(boxPoly(mx - mW / 2, midY + midR, mx + mW / 2, ly1 - topR));
              }
              for (const lb of leafBars) {
                extrudeWallPoly(lb, -36, -24, cLeaf, toW, 1.0, 0.88);
                extrudeWallPoly(lb, -76, -64, cLeaf, toW, 0.96, 0.88);
              }
              // Brushed brass lever handle + rosette + keyhole
              const hx = lx1 - stW * 0.55;
              const hy = Math.min(ly1 - 200, Math.max(ly0 + 200, ly0 + 960));
              extrudeWallPoly(boxPoly(hx - 24, hy - 24, hx + 24, hy + 24), -24, -14, cBrass, toW, 1.05, 0.85);
              extrudeWallPoly(boxPoly(hx - 9, hy - 9, hx + 9, hy + 9), -14, 14, cBrass, toW, 1.05, 0.85);
              extrudeWallPoly(boxPoly(hx - 108, hy - 8, hx + 10, hy + 8), 10, 24, cBrass, toW, 1.08, 0.85);
              // Hinge knuckles on left edge
              for (const hyFrac of [0.14, 0.5, 0.86]) {
                const hgY = ly0 + lh * hyFrac;
                extrudeWallPoly(boxPoly(lx0 - 5, hgY - 28, lx0 + 5, hgY + 28), -26, -16, [0.45, 0.43, 0.40], toW, 1.0, 0.85);
              }
            }

          } else if (obs.type === 'window') {
            // Truly HOLLOW window cutout with deep 110mm plaster reveal, projecting oak/white sill, recessed sash & mullions!
            const jT = 22;
            const cFrame = [0.95, 0.94, 0.91];
            const cSill = [0.92, 0.89, 0.84];
            const cSash = [0.96, 0.95, 0.93];
            // Deep 110mm window jambs (hollow through!)
            extrudeWallPoly(boxPoly(x0, y0, x0 + jT, y1), -110, 2, cFrame, toW, 0.97, 0.87);
            extrudeWallPoly(boxPoly(x1 - jT, y0, x1, y1), -110, 2, cFrame, toW, 0.97, 0.87);
            extrudeWallPoly(boxPoly(x0 + jT, y1 - jT, x1 - jT, y1), -110, 2, cFrame, toW, 0.97, 0.87);
            // Projecting interior window sill + apron
            extrudeWallPoly(boxPoly(x0 - 48, y0 - 26, x1 + 48, y0 + 16), -112, 48, cSill, toW, 1.02, 0.87);
            extrudeWallPoly(boxPoly(x0 - 30, y0 - 68, x1 + 30, y0 - 26), 2, 22, cFrame, toW, 0.98, 0.87);
            // Outer casing on top & sides
            const wf = makeMiteredQuadFrame(x0 - 34, x1 + 34, y0, 0, y1 + 34, 0, 56);
            if (wf) for (const b of [wf.bars.top, wf.bars.left, wf.bars.right]) extrudeWallPoly(b, 2, 22, cFrame, toW, 1.0, 0.88);
            // Recessed sash frame + cross mullions (leaving glass panes genuinely HOLLOW / see-through!)
            const sx0 = x0 + jT, sx1 = x1 - jT, sy0 = y0 + 16, sy1 = y1 - jT;
            const sf = makeMiteredQuadFrame(sx0, sx1, sy0, 0, sy1, 0, 38);
            if (sf) for (const b of Object.values(sf.bars)) extrudeWallPoly(b, -74, -44, cSash, toW, 1.0, 0.88);
            // Center vertical mullion + horizontal transom bar
            const mx = (sx0 + sx1) / 2, my = (sy0 + sy1) / 2;
            if (sx1 - sx0 > 320) extrudeWallPoly(boxPoly(mx - 14, sy0 + 36, mx + 14, sy1 - 36), -68, -48, cSash, toW, 1.0, 0.88);
            if (sy1 - sy0 > 360) extrudeWallPoly(boxPoly(sx0 + 36, my - 13, sx1 - 36, my + 13), -68, -48, cSash, toW, 1.0, 0.88);
            // Small latch handle on center mullion
            extrudeWallPoly(boxPoly(mx - 7, my - 28, mx + 7, my + 28), -48, -32, [0.42, 0.40, 0.38], toW, 1.0, 0.85);

          } else if (obs.type === 'outlet') {
            // Realistic beveled wall outlet faceplate + duplex recessed slots + screw dots
            const cPlate = [0.96, 0.95, 0.93];
            const cSlot = [0.22, 0.21, 0.20];
            extrudeWallPoly(boxPoly(x0, y0, x1, y1), 2, 9, cPlate, toW, 1.02, 0.9);
            const padX = ow * 0.14, padY = oh * 0.14;
            extrudeWallPoly(boxPoly(x0 + padX, y0 + padY, x1 - padX, y1 - padY), 9, 10.5, [0.92, 0.91, 0.89], toW, 1.0, 0.9);
            // Two socket receptacles (side-by-side if wide, stacked if tall)
            const wide = ow >= oh * 1.25;
            const centers = wide
              ? [[x0 + ow * 0.32, y0 + oh * 0.5], [x0 + ow * 0.68, y0 + oh * 0.5]]
              : [[x0 + ow * 0.5, y0 + oh * 0.32], [x0 + ow * 0.5, y0 + oh * 0.68]];
            const swS = Math.max(3, Math.min(ow, oh) * 0.05);
            const shS = Math.max(7, Math.min(ow, oh) * 0.14);
            for (const [cx, cy] of centers) {
              extrudeWallPoly(boxPoly(cx - shS * 0.8, cy - shS * 0.4, cx - shS * 0.8 + swS, cy + shS * 0.5), 10.5, 12.2, cSlot, toW, 1.0, 0.85);
              extrudeWallPoly(boxPoly(cx + shS * 0.8 - swS, cy - shS * 0.4, cx + shS * 0.8, cy + shS * 0.5), 10.5, 12.2, cSlot, toW, 1.0, 0.85);
              extrudeWallPoly(boxPoly(cx - swS * 0.6, cy - shS * 0.9, cx + swS * 0.6, cy - shS * 0.55), 10.5, 12.2, cSlot, toW, 1.0, 0.85);
            }

          } else if (obs.type === 'radiator') {
            // Realistic multi-column steel/cast-iron wall radiator with wall brackets, collector pipes & TRV valve!
            const cRad = [0.93, 0.92, 0.90];
            const cPipe = [0.68, 0.67, 0.65];
            // Wall mounting brackets
            for (const bx of [x0 + ow * 0.18, x1 - ow * 0.18]) {
              extrudeWallPoly(boxPoly(bx - 12, y0 + oh * 0.18, bx + 12, y0 + oh * 0.24), 2, 36, cPipe, toW, 0.95, 0.85);
              extrudeWallPoly(boxPoly(bx - 12, y1 - oh * 0.24, bx + 12, y1 - oh * 0.18), 2, 36, cPipe, toW, 0.95, 0.85);
            }
            // Top & bottom collector manifolds
            extrudeWallPoly(boxPoly(x0 + 10, y0 + 26, x1 - 10, y0 + 58), 48, 96, cRad, toW, 0.97, 0.88);
            extrudeWallPoly(boxPoly(x0 + 10, y1 - 58, x1 - 10, y1 - 26), 48, 96, cRad, toW, 0.97, 0.88);
            // Vertical column fins
            const cols = Math.max(5, Math.min(20, Math.round(ow / 52)));
            const pitch = ow / cols;
            const finW = Math.max(14, pitch * 0.54);
            for (let ci = 0; ci < cols; ci++) {
              const fx0 = x0 + ci * pitch + (pitch - finW) * 0.5;
              extrudeWallPoly(boxPoly(fx0, y0, fx0 + finW, y1), 34, 112, cRad, toW, 1.02, 0.88);
            }
            // Side TRV thermostatic valve knob
            extrudeWallPoly(boxPoly(x1, y0 + 28, x1 + 38, y0 + 54), 58, 86, cPipe, toW, 1.0, 0.85);
            extrudeWallPoly(boxPoly(x1 + 20, y0 + 54, x1 + 42, y0 + 108), 58, 86, [0.96, 0.96, 0.95], toW, 1.02, 0.88);

          } else if (obs.type === 'fireplace') {
            // Classic architectural fireplace: projecting stone hearth, surround legs, mantel shelf & dark firebox with warm embers!
            const cStone = [0.92, 0.89, 0.84];
            const cHearth = [0.28, 0.27, 0.26];
            const cFirebox = [0.13, 0.12, 0.12];
            const legW = Math.max(120, ow * 0.16);
            const lintelH = Math.max(140, oh * 0.17);
            const hearthH = 54;
            // Projecting hearth slab at base
            extrudeWallPoly(boxPoly(x0 - 80, y0, x1 + 80, y0 + hearthH), 2, 220, cHearth, toW, 0.98, 0.88);
            // Dark recessed firebox back & surround interior
            extrudeWallPoly(boxPoly(x0 + legW, y0 + hearthH, x1 - legW, y1 - lintelH), 2, 28, cFirebox, toW, 0.95, 0.88);
            // Warm glowing firewood / ember accent inside firebox
            const fbW = (x1 - legW) - (x0 + legW);
            extrudeWallPoly(boxPoly(x0 + legW + fbW * 0.22, y0 + hearthH + 14, x1 - legW - fbW * 0.22, y0 + hearthH + 62), 28, 68, [0.32, 0.20, 0.13], toW, 1.0, 0.88);
            extrudeWallPoly(boxPoly(x0 + legW + fbW * 0.30, y0 + hearthH + 42, x1 - legW - fbW * 0.30, y0 + hearthH + 86), 34, 62, [0.88, 0.44, 0.14], toW, 1.05, 0.92);
            // Left & right surround legs + top lintel
            extrudeWallPoly(boxPoly(x0, y0 + hearthH, x0 + legW, y1 - lintelH), 2, 108, cStone, toW, 1.0, 0.88);
            extrudeWallPoly(boxPoly(x1 - legW, y0 + hearthH, x1, y1 - lintelH), 2, 108, cStone, toW, 1.0, 0.88);
            extrudeWallPoly(boxPoly(x0 - 16, y1 - lintelH, x1 + 16, y1 - 46), 2, 118, cStone, toW, 1.0, 0.88);
            // Projecting mantel shelf on top
            extrudeWallPoly(boxPoly(x0 - 64, y1 - 46, x1 + 64, y1 + 18), 2, 178, cStone, toW, 1.03, 0.88);

          } else if (obs.type === 'tv') {
            // Wall-mounted flat-screen TV: VESA bracket + slim matte-black aluminum bezel + glossy dark display
            const cBezel = [0.14, 0.14, 0.15];
            const cScreen = [0.07, 0.08, 0.10];
            extrudeWallPoly(boxPoly(x0 + ow * 0.28, y0 + oh * 0.28, x1 - ow * 0.28, y1 - oh * 0.28), 2, 24, [0.22, 0.22, 0.23], toW, 0.95, 0.85);
            extrudeWallPoly(boxPoly(x0, y0, x1, y1), 24, 42, cBezel, toW, 1.0, 0.86);
            const bz = Math.max(12, Math.min(22, ow * 0.016));
            extrudeWallPoly(boxPoly(x0 + bz, y0 + bz * 1.3, x1 - bz, y1 - bz), 42, 46, cScreen, toW, 1.06, 0.92);
            // Subtle standby indicator
            extrudeWallPoly(boxPoly((x0 + x1) / 2 - 14, y0 + 4, (x0 + x1) / 2 + 14, y0 + 10), 42, 46.5, [0.75, 0.78, 0.82], toW, 1.0, 0.9);

          } else {
            // Custom architectural obstacle box with subtle beveled frame
            extrudeWallPoly(boxPoly(x0, y0, x1, y1), 2, 22, [0.84, 0.80, 0.75], toW, 0.98, 0.88);
            const cf = makeMiteredQuadFrame(x0, x1, y0, 0, y1, 0, Math.min(24, ow * 0.12, oh * 0.12));
            if (cf) for (const b of Object.values(cf.bars)) extrudeWallPoly(b, 22, 30, [0.90, 0.87, 0.82], toW, 1.0, 0.88);
          }
        }
      };

      if (project.roomMode && !activeWall.isStaircase) {
        const roomW = project.walls[0]?.widthMm || 3000;
        const roomD = project.walls[1]?.widthMm || 2600;
        shadowBox = [-roomW / 2 - 110, roomW / 2 + 110, -roomD / 2 - 110, roomD / 2 + 110];
        const sideCfg = {
          top:    { orig: [-roomW / 2, 0, -roomD / 2], u: [1, 0, 0],  n: [0, 0, 1], ext: 110 },
          right:  { orig: [roomW / 2, 0, -roomD / 2],  u: [0, 0, 1],  n: [-1, 0, 0], ext: 0 },
          bottom: { orig: [roomW / 2, 0, roomD / 2],   u: [-1, 0, 0], n: [0, 0, -1], ext: 110 },
          left:   { orig: [-roomW / 2, 0, roomD / 2],  u: [0, 0, -1], n: [1, 0, 0], ext: 0 },
        };
        const camDirX = -Math.sin(camYaw), camDirZ = -Math.cos(camYaw);
        for (const w of project.walls) {
          if (w.isStaircase) continue;
          const cfg = sideCfg[w.roomSide || 'top'];
          if (!cfg) continue;
          if (cfg.n[0] * camDirX + cfg.n[2] * camDirZ < -0.18) continue;
          addWallToScene(w, cfg.orig, cfg.u, cfg.n, cfg.ext);
        }
      } else {
        const g = computeWallGeometry(activeWall);
        const zBack = g.isStaircase ? -380 : -140;
        addWallToScene(activeWall, [-g.W / 2, 0, zBack], [1, 0, 0], [0, 0, 1], 0);
        shadowBox = [-g.W / 2 - 110, g.W / 2 + 110, zBack - 120, g.isStaircase ? (zBack + 985) : (zBack + 45)];
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, bufSolid);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);
      solidVertexCount = verts.length / 10;
      return shadowBox;
    }

    function render3D() {
      if (wpViewTab !== '3d' || !initWebGL()) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas3D.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const pw = Math.round(rect.width * dpr), ph = Math.round(rect.height * dpr);
      if (canvas3D.width !== pw || canvas3D.height !== ph) { canvas3D.width = pw; canvas3D.height = ph; }

      const activeWall = getActiveWall();
      const g = computeWallGeometry(activeWall);
      const shadowBox = buildScene3DMesh();

      gl.viewport(0, 0, pw, ph);
      const bgCol = [0.875, 0.843, 0.796];
      gl.clearColor(bgCol[0], bgCol[1], bgCol[2], 1.0);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const centerY = g.H * (g.isStaircase ? 0.44 : 0.46) + camPanY;
      const target = [camPanX, centerY, g.isStaircase ? 100 : 0];
      const eye = [
        target[0] + camDist * Math.cos(camPitch) * Math.sin(camYaw),
        target[1] + camDist * Math.sin(camPitch),
        target[2] + camDist * Math.cos(camPitch) * Math.cos(camYaw),
      ];

      // Tighter near/far ratio (180 .. 22000) gives maximum 24-bit Z-buffer precision!
      const proj = mat4Perspective((38 * Math.PI) / 180, rect.width / rect.height, 180, 22000);
      const view = mat4LookAt(eye, target, [0, 1, 0]);
      const mvp = mat4Mul(proj, view);

      gl.useProgram(progFloor);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufFloor);
      const aPosF = gl.getAttribLocation(progFloor, 'aPos');
      gl.enableVertexAttribArray(aPosF);
      gl.vertexAttribPointer(aPosF, 3, gl.FLOAT, false, 12, 0);
      gl.uniformMatrix4fv(gl.getUniformLocation(progFloor, 'uMVP'), false, mvp);
      gl.uniform4fv(gl.getUniformLocation(progFloor, 'uShadowBox'), shadowBox);
      gl.uniform3fv(gl.getUniformLocation(progFloor, 'uBgCol'), bgCol);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (solidVertexCount > 0) {
        gl.useProgram(progSolid);
        gl.bindBuffer(gl.ARRAY_BUFFER, bufSolid);
        const bindAttr = (name, size, offset) => {
          const loc = gl.getAttribLocation(progSolid, name);
          if (loc >= 0) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, offset); }
        };
        bindAttr('aPos', 3, 0); bindAttr('aNorm', 3, 12); bindAttr('aCol', 3, 24); bindAttr('aAo', 1, 36);
        gl.uniformMatrix4fv(gl.getUniformLocation(progSolid, 'uMVP'), false, mvp);
        gl.uniform3fv(gl.getUniformLocation(progSolid, 'uCamPos'), eye);
        gl.drawArrays(gl.TRIANGLES, 0, solidVertexCount);
      }

      render3DHud(mvp, rect.width, rect.height, activeWall, g);
    }

    function projectWorldToScreen(mvp, wx, wy, wz, sw, sh) {
      const cx = mvp[0] * wx + mvp[4] * wy + mvp[8] * wz + mvp[12];
      const cy = mvp[1] * wx + mvp[5] * wy + mvp[9] * wz + mvp[13];
      const cw = mvp[3] * wx + mvp[7] * wy + mvp[11] * wz + mvp[15];
      return cw <= 80 ? null : [((cx / cw) * 0.5 + 0.5) * sw, (0.5 - (cy / cw) * 0.5) * sh];
    }

    function render3DHud(mvp, sw, sh, wall, g) {
      hud3DSvg.setAttribute('viewBox', `0 0 ${sw} ${sh}`);
      if (!show3DSizes) { hud3DSvg.innerHTML = ''; return; }
      const zBack = (project.roomMode && !wall.isStaircase) ? -(project.walls[1]?.widthMm || 2600) / 2 : (g.isStaircase ? -380 : -140);
      const xOff = -g.W / 2;
      const els = [];
      const draw3DDimLine = (pA, pB, label) => {
        const sA = projectWorldToScreen(mvp, pA[0], pA[1], pA[2], sw, sh);
        const sB = projectWorldToScreen(mvp, pB[0], pB[1], pB[2], sw, sh);
        if (!sA || !sB) return;
        const mx = (sA[0] + sB[0]) / 2, my = (sA[1] + sB[1]) / 2;
        const tw = Math.max(66, label.length * 7.6 + 16);
        els.push(`<line x1="${sA[0]}" y1="${sA[1]}" x2="${sB[0]}" y2="${sB[1]}" stroke="#7e7060" stroke-width="1.3" stroke-dasharray="4 3"/>
          <circle cx="${sA[0]}" cy="${sA[1]}" r="2.6" fill="#c07a3e"/><circle cx="${sB[0]}" cy="${sB[1]}" r="2.6" fill="#c07a3e"/>
          <rect x="${mx - tw / 2}" y="${my - 11}" width="${tw}" height="22" rx="6" fill="rgba(248,243,236,0.94)" stroke="#c07a3e" stroke-width="1.2"/>
          <text x="${mx}" y="${my + 1}" text-anchor="middle" dominant-baseline="middle" fill="#2e2620" font-size="12" font-weight="600" class="mono">${label}</text>`);
      };
      draw3DDimLine([xOff, g.H + 140, zBack], [xOff + g.W, g.H + 140, zBack], formatDim(g.W, project.unit, true));
      const leftH = (!wall.isStaircase && wall.slopedCeiling) ? wall.heightLeftMm : g.H;
      draw3DDimLine([xOff - 150, 0, zBack], [xOff - 150, leftH, zBack], `${wall.isStaircase ? '≈ ' : ''}${formatDim(leftH, project.unit, true)}`);

      g.frameItems.slice(0, 10).forEach(it => {
        const pt = projectWorldToScreen(mvp, xOff + it.frame.center[0], it.frame.center[1], zBack + 26, sw, sh);
        if (pt && it.frame.spanW > 280) {
          const tw = it.labelOuter.length * 6.8 + 12;
          els.push(`<rect x="${pt[0] - tw / 2}" y="${pt[1] - 9}" width="${tw}" height="18" rx="5" fill="rgba(248,243,236,0.86)" stroke="#d5c8b6"/>
            <text x="${pt[0]}" y="${pt[1] + 0.5}" text-anchor="middle" dominant-baseline="middle" fill="#3a3128" font-size="12" class="mono">${it.labelOuter}</text>`);
        }
      });
      hud3DSvg.innerHTML = els.join('');
    }

    function bind3DEvents() {
      canvas3D = document.getElementById('wp-canvas-3d');
      if (!canvas3D || canvas3D._wp3dBound) return; canvas3D._wp3dBound = true;
      canvas3D.addEventListener('contextmenu', e => e.preventDefault());
    canvas3D.addEventListener('pointerdown', e => {
      drag3D = { x: e.clientX, y: e.clientY, yaw: camYaw, pitch: camPitch, panX: camPanX, panY: camPanY, isPan: e.button === 2 || e.shiftKey };
      canvas3D.setPointerCapture(e.pointerId);
    });
    canvas3D.addEventListener('pointermove', e => {
      if (!drag3D) return;
      const dx = e.clientX - drag3D.x, dy = e.clientY - drag3D.y;
      if (drag3D.isPan) {
        const scale = camDist * 0.0011;
        camPanX = drag3D.panX - dx * Math.cos(camYaw) * scale;
        camPanY = drag3D.panY + dy * scale;
      } else {
        camYaw = drag3D.yaw - dx * 0.0075;
        camPitch = Math.max(-0.08, Math.min(1.18, drag3D.pitch + dy * 0.0065));
      }
      render3D();
    });
    canvas3D.addEventListener('pointerup', () => { drag3D = null; });
    canvas3D.addEventListener('wheel', e => { e.preventDefault(); camDist = Math.max(1800, Math.min(15000, camDist + e.deltaY * 4.2)); render3D(); }, { passive: false });

    }
    function setCamPreset(mode) { const g = computeWallGeometry(getActiveWall()); camPanX = 0; camPanY = 0; camDist = Math.max(g.W, g.H) * (g.isStaircase ? 1.66 : 1.54); if (mode === 'front') { camYaw = 0; camPitch = 0.08; } else if (mode === 'iso-left') { camYaw = -0.48; camPitch = 0.23; } else if (mode === 'iso-right') { camYaw = 0.48; camPitch = 0.23; } render3D(); }
    if (false) document.querySelectorAll('.cam-preset-btn').forEach(b => b.addEventListener('click', () => {
      const mode = b.getAttribute('data-cam');
      const g = computeWallGeometry(getActiveWall());
      camPanX = 0; camPanY = 0;
      camDist = Math.max(g.W, g.H) * (g.isStaircase ? 1.66 : 1.54);
      if (mode === 'front') { camYaw = 0; camPitch = 0.08; }
      else if (mode === 'iso-left') { camYaw = -0.48; camPitch = 0.23; }
      else if (mode === 'iso-right') { camYaw = 0.48; camPitch = 0.23; }
      render3D();
    }));

    function buildStairTemplateThumbSVG(tpl) {
      const tmp = createDefaultWall('Thumb');
      tmp.staircase.steps = 5; tmp.staircase.stepHeightMm = 200; tmp.staircase.stepDepthMm = 250;
      tmp.staircase.wallBeforeMm = 680; tmp.staircase.wallAfterMm = 680; tmp.staircase.landingCeilingMm = 1400;
      tpl.apply(tmp);
      if (!tmp.isBoardBatten) tmp.staircase.bands.forEach(b => { b.cols = 4; b.colWeights = [0.25,0.25,0.25,0.25]; });
      else tmp.boardBatten.verticalCount = tmp.boardBatten.stripWidthMm < 50 ? 13 : 7;
      const g = computeWallGeometry(tmp);
      const sy = y => g.H - y;
      const pts = poly => poly.map(([x, y]) => `${x.toFixed(0)},${sy(y).toFixed(0)}`).join(' ');
      const p = [`<rect x="0" y="0" width="${g.W}" height="${g.H}" fill="#4b4540"/>`];
      if (g.stairData) p.push(`<polygon points="${pts(g.stairData.stepsMassPoly)}" fill="#5d5650"/>`);
      if (!tmp.isBoardBatten) {
        for (const it of g.frameItems) {
          p.push(`<polygon points="${pts(it.frame.outer)}" fill="#f2ece3"/>`);
          if (tmp.innerPanels.enabled && it.innerFrame) {
            p.push(`<polygon points="${pts(it.frame.inner)}" fill="none" stroke="#857c73" stroke-width="26"/>`);
            p.push(`<polygon points="${pts(it.innerFrame.outer)}" fill="none" stroke="#857c73" stroke-width="20"/>`);
          }
        }
      } else {
        for (const b of g.battenPolys) p.push(`<polygon points="${pts(b.poly)}" fill="#f2ece3"/>`);
      }
      for (const tp of g.trimPolys) if (tp.kind === 'chairRail') p.push(`<polygon points="${pts(tp.poly)}" fill="#f5efe6"/>`);
      return `<svg viewBox="-120 -60 ${g.W + 240} ${g.H + 140}" class="w-full h-full">${p.join('')}</svg>`;
    }

    function buildFlatTemplateThumbSVG(tpl) {
      const tmp = createDefaultWall('FlatThumb', 3000, 2400);
      tpl.apply(tmp);
      const g = computeWallGeometry(tmp);
      const sy = y => g.H - y;
      const pts = poly => poly.map(([x, y]) => `${x.toFixed(0)},${sy(y).toFixed(0)}`).join(' ');
      const p = [`<rect x="0" y="0" width="${g.W}" height="${g.H}" fill="#4b4540"/>`];
      for (const it of g.frameItems) {
        for (const bar of Object.values(it.frame.bars)) p.push(`<polygon points="${pts(bar)}" fill="#f2ece3"/>`);
        if (it.innerFrame) for (const bar of Object.values(it.innerFrame.bars)) p.push(`<polygon points="${pts(bar)}" fill="#d8cfc3"/>`);
      }
      for (const b of g.battenPolys) p.push(`<polygon points="${pts(b.poly)}" fill="#f2ece3"/>`);
      for (const tp of g.trimPolys) if (tp.kind === 'chairRail') p.push(`<polygon points="${pts(tp.poly)}" fill="#c07a3e"/>`);
      return `<svg viewBox="-80 -80 ${g.W + 160} ${g.H + 160}" class="w-full h-full">${p.join('')}</svg>`;
    }


  function editWallDimPrompt(axis) {
    const w = getActiveWall();
    const zh = project.lang === 'zh';
    if (w.isStaircase) {
      showSnapToast(zh ? '楼梯尺寸由踏步高/深/级数驱动' : 'Staircase span is driven by steps/rise/run');
      return;
    }
    const cur = axis === 'w' ? w.widthMm : (w.slopedCeiling ? w.heightLeftMm : w.heightMm);
    const label = axis === 'w'
      ? (zh ? '输入墙宽 (' + project.unit + '):' : 'Enter wall width (' + project.unit + '):')
      : (zh ? '输入墙高 (' + project.unit + '):' : 'Enter wall height (' + project.unit + '):');
    const raw = window.prompt(label, formatDim(cur));
    if (raw === null) return;
    const v = parseDim(raw);
    if (!Number.isFinite(v) || v < 400) return;
    mutate(() => {
      if (axis === 'w') w.widthMm = Math.max(400, Math.min(14000, v));
      else {
        const clamped = Math.max(600, Math.min(7000, v));
        if (w.slopedCeiling) w.heightLeftMm = clamped;
        else {
          w.heightMm = clamped;
          if (project.sameHeightAllWalls) project.walls.forEach(x => { x.heightMm = clamped; });
        }
      }
    }, true);
  }

  // ===== COMPLIANCE & GEOMETRY CHECKS =====
  function computeChecks(w, g, plan) {
    const zh = project.lang === 'zh';
    const checks = [];
    const st = w.staircase;
    const stockLen = project.cutSettings.stockLengthMm || 2400;
    const maxCut = (plan.allPieces || []).reduce((m, p) => Math.max(m, p.lengthMm), 0);
    checks.push({
      lbl: zh ? '标准条长校核' : 'Max Cut vs Stock Length',
      act: formatDim(maxCut, project.unit, true),
      req: '≤ ' + formatDim(stockLen, project.unit, true),
      st: maxCut <= stockLen ? 'pass' : 'fail',
      src: zh ? '标准条长' : 'Stock mm',
      cell: 'wpcell-obs'
    });
    if (w.isStaircase) {
      const pitchDeg = Math.atan2(st.stepHeightMm, Math.max(1, st.stepDepthMm)) * 180 / Math.PI;
      checks.push({
        lbl: zh ? '楼梯斜接坡角' : 'Stair Rake & Miter Angle',
        act: pitchDeg.toFixed(1) + '° / ' + (pitchDeg / 2).toFixed(1) + '°',
        req: '22° – 48°',
        st: pitchDeg >= 22 && pitchDeg <= 48 ? 'pass' : 'warning',
        src: zh ? '踏步高/深' : 'Step H / D',
        cell: 'wpcell-mode'
      });
    }
    const minMargin = Math.min(w.margins.topMm, w.margins.leftMm, w.margins.rightMm);
    checks.push({
      lbl: zh ? '四周边距余量' : 'Perimeter Edge Margins',
      act: 'Min ' + formatDim(minMargin, project.unit, true),
      req: '≥ 20 mm',
      st: minMargin >= 20 ? 'pass' : 'warning',
      src: zh ? '四周边距' : '4-Side Margins',
      cell: 'wpcell-dims'
    });
    const hasWarnObs = (g.warnings && g.warnings.length > 0);
    checks.push({
      lbl: zh ? '障碍物碰撞检测' : 'Obstacle Clearance',
      act: hasWarnObs ? (g.warnings.length + (zh ? ' 处干涉' : ' collision(s)')) : (w.obstacles.length + (zh ? ' 个已避让' : ' clear')),
      req: zh ? '无截断冲突' : 'No unmitigated clashes',
      st: hasWarnObs ? 'warning' : 'pass',
      src: zh ? '障碍物策略' : 'Obstacles',
      cell: 'wpcell-obs'
    });
    const wastePct = plan.wastePct || 0;
    checks.push({
      lbl: zh ? 'FFD 排料损耗率' : 'FFD Stock Waste Rate',
      act: wastePct.toFixed(1) + '%',
      req: '≤ 22%',
      st: wastePct <= 22 ? 'pass' : 'warning',
      src: zh ? '开料设置' : 'Stock / Joint',
      cell: 'wpcell-obs'
    });
    const fails = checks.filter(c => c.st === 'fail').length;
    const warns = checks.filter(c => c.st === 'warning').length;
    const level = fails > 0 ? 'fail' : warns > 0 ? 'warn' : 'pass';
    const summary = fails > 0
      ? (zh ? '超长警告 (' + fails + ' 项超出标准条长)' : 'Stock Over-Length (' + fails + ' fail)')
      : warns > 0
      ? (zh ? '工程提示 (' + warns + ' 项建议核查)' : 'Engineering Notice (' + warns + ' warning)')
      : (zh ? '✓ 几何与开料校验全部通过' : '✓ All Geometry & Stock Checks Pass');
    return { checks, fails, warns, level, summary };
  }

  // ===== VISUAL FFD STOCK NESTING SVG (ZERO OVERLAPS) =====
  function buildNestingSvg(plan) {
    const boards = plan.packedBoards || [];
    const stockLen = project.cutSettings.stockLengthMm || 2400;
    const palette = ['#0F4C81', '#EA580C', '#059669', '#7C3AED', '#0284C7', '#D97706'];
    const W = 920, rowH = 54, topPad = 52, botPad = 36;
    const showBoards = boards.slice(0, 14);
    const H = Math.max(260, topPad + showBoards.length * rowH + botPad);
    const barX = 110, barW = W - 210;
    const o = [];
    o.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#FFFFFF"/>');
    o.push('<text x="24" y="28" fill="#0F4C81" font-size="14" font-weight="800">FFD STOCK BOARD CUTTING NESTING (' + boards.length + ' boards × ' + formatDim(stockLen, project.unit, true) + ' · Waste ' + (plan.wastePct || 0).toFixed(1) + '%)</text>');
    o.push('<line x1="24" y1="38" x2="' + (W - 24) + '" y2="38" stroke="#E2E8F0" stroke-width="1.2"/>');
    if (!showBoards.length) {
      o.push('<text x="' + (W / 2) + '" y="' + (H / 2) + '" text-anchor="middle" fill="#64748B" font-size="13">No moulding cuts generated.</text>');
    }
    showBoards.forEach((b, bi) => {
      const y = topPad + bi * rowH;
      const bLen = b.stockLen || stockLen;
      const usedMm = bLen - (b.remaining || 0);
      const pct = Math.min(100, Math.round((usedMm / Math.max(1, bLen)) * 100));
      o.push('<text x="24" y="' + (y + 18) + '" fill="#0F172A" font-size="11.5" font-weight="800" class="mono">#' + (bi + 1) + ' (' + Math.round(b.profileMm || 40) + 'mm)</text>');
      o.push('<rect x="' + barX + '" y="' + (y + 4) + '" width="' + barW + '" height="24" rx="4" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>');
      let cx = barX;
      (b.cuts || []).forEach((c, ci) => {
        const over = c.lengthMm > bLen;
        const wPx = Math.max(2, Math.min(barW - (cx - barX), (c.lengthMm / Math.max(1, bLen)) * barW));
        const col = over ? '#DC2626' : palette[ci % palette.length];
        o.push('<rect x="' + cx.toFixed(1) + '" y="' + (y + 4) + '" width="' + wPx.toFixed(1) + '" height="24" rx="2" fill="' + col + '" stroke="#FFFFFF" stroke-width="1"/>');
        if (wPx >= 42) {
          o.push('<text x="' + (cx + wPx / 2).toFixed(1) + '" y="' + (y + 20) + '" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="800" class="mono">' + formatDim(c.lengthMm, project.unit, false) + '</text>');
        }
        cx += wPx;
      });
      o.push('<text x="' + (barX + barW + 10) + '" y="' + (y + 15) + '" fill="#0F4C81" font-size="10.5" font-weight="800" class="mono">' + pct + '%</text>');
      o.push('<text x="' + (barX + barW + 10) + '" y="' + (y + 27) + '" fill="#64748B" font-size="9.5" class="mono">-' + formatDim(Math.max(0, b.remaining || 0), project.unit, true) + '</text>');
    });
    if (boards.length > 14) {
      o.push('<text x="24" y="' + (H - 12) + '" fill="#64748B" font-size="10.5" font-weight="700">+ ' + (boards.length - 14) + ' more boards (download Complete PDF / CSV for full list)</text>');
    }
    return { vbX: 0, vbY: 0, vbW: W, vbH: H, innerSvg: o.join('') };
  }

  // ===== 7-SECTION PRINTABLE BUILD PACK =====
  function buildBuildPackHtml(w, g, plan, ck) {
    const zh = project.lang === 'zh';
    const u = project.unit;
    const st = w.staircase;
    const theta = w.isStaircase ? (Math.atan2(st.stepHeightMm, Math.max(1, st.stepDepthMm)) * 180 / Math.PI) : 0;
    const wallRows = project.walls.map(wl => {
      const wg = computeWallGeometry(wl);
      const modeLbl = wl.plainWall ? (zh ? '留白墙' : 'Plain') : wl.isStaircase ? (wl.isBoardBatten ? 'Stair B&B' : 'Stair Framed') : wl.isBoardBatten ? 'Board & Batten' : ('Framed (' + wl.placement + ')');
      return '<tr><td><strong>' + wl.name + '</strong>' + (project.roomMode ? ' <span class="mono" style="color:#64748B">[' + wl.roomSide + ']</span>' : '') + '</td><td>' + modeLbl + '</td><td class="mono">' + formatDim(wg.W, u, true) + ' × ' + formatDim(wg.H, u, true) + '</td><td class="mono">' + (wl.obstacles || []).length + '</td><td class="mono">' + wg.cutPieces.length + ' pcs</td></tr>';
    }).join('');
    const cutRows = (plan.grouped || []).map(gr => '<tr><td>' + gr.category + '</td><td class="mono">' + formatDim(gr.profileMm, u, true) + '</td><td class="mono" style="color:var(--blue);font-weight:800">' + formatDim(gr.lengthMm, u, true) + '</td><td class="mono">' + gr.ends + '</td><td class="mono" style="font-weight:800">×' + gr.qty + '</td><td class="mono">' + ((gr.lengthMm * gr.qty) / 1000).toFixed(2) + ' m</td></tr>').join('');
    const binRows = (plan.packedBoards || []).map((b, i) => '<tr><td class="mono">#' + (i + 1) + '</td><td class="mono">' + formatDim(b.profileMm || 40, u, true) + '</td><td class="mono">' + (b.cuts || []).map(c => formatDim(c.lengthMm, u, false)).join(' + ') + '</td><td class="mono">' + formatDim(Math.max(0, b.remaining || 0), u, true) + '</td></tr>').join('');
    const toolsList = zh
      ? ['斜切锯 (Miter Saw，支持 0°–45° 精密角度)', '激光水平仪 / 1200mm 靠尺与铅垂线', '18Ga 气动直钉枪 (Brad Nailer) + 32mm/45mm 蚊钉', '木工免钉胶 (Construction Adhesive) + 可涂漆丙烯酸填缝剂', '220 目砂纸、木器腻子、底漆与墙面同色面漆']
      : ['Compound Miter Saw (0°–45° positive detents)', 'Cross-line Laser Level + 4ft Spirit Level', '18Ga Brad Nailer with 1-1/4" & 1-3/4" brads', 'High-grab Construction Adhesive + Paintable Acrylic Caulk', '220-grit sanding sponge, wood filler, primer & topcoat'];
    const stepsList = zh
      ? [
          '1. 墙面找平与弹线：按 2D 立面图标注的四周边距 (T' + Math.round(w.margins.topMm) + '/B' + Math.round(w.margins.bottomMm) + '/L' + Math.round(w.margins.leftMm) + '/R' + Math.round(w.margins.rightMm) + 'mm) 用激光水平仪弹出控制线。',
          w.isStaircase ? '2. 校验楼梯斜角与斜裙板：实测坡角 ' + theta.toFixed(1) + '°（折弯半角 ' + (theta / 2).toFixed(1) + '°），先定位踢脚线与斜裙板交汇点。' : '2. 安装踢脚线与腰线：先固定底部踢脚线与腰线（若有），复核水平度后再放样面板网格。',
          '3. 集中按 FFD 排料图下料：同一规格长件优先下料，严格保留 ' + project.cutSettings.kerfMm + 'mm 锯缝余量并在背面编号。',
          '4. 试拼与上胶钉固：优先安装外框竖条与横条（' + project.cutSettings.jointType + ' 工艺），对角线校验方正后再加装双层内框。',
          '5. 障碍物避让收口：门窗/插座处按设定避让策略（Cut around / Fit around）精修切口并打胶密封。',
          '6. 批腻打磨与分色涂装：钉眼批木器腻子、所有接缝打可涂漆美容胶，干透后滚涂底漆与面漆两遍。'
        ]
      : [
          '1. Layout & Laser Lines: Snap perimeter margins (T' + Math.round(w.margins.topMm) + '/B' + Math.round(w.margins.bottomMm) + '/L' + Math.round(w.margins.leftMm) + '/R' + Math.round(w.margins.rightMm) + 'mm) using a cross-line laser.',
          w.isStaircase ? '2. Verify Stair Rake & String: Confirm actual pitch ' + theta.toFixed(1) + '° (knee bisector ' + (theta / 2).toFixed(1) + '°) and lock baseboard-to-stringer miter junction.' : '2. Install Baseboard & Chair Rail: Fix horizontal datum trims level before mounting wall battens.',
          '3. Batch Cut via FFD Nesting: Cut longest pieces first per stock bar, allowing ' + project.cutSettings.kerfMm + 'mm saw kerf, and label backs.',
          '4. Dry-Fit & Fasten: Glue and brad-nail outer frames (' + project.cutSettings.jointType + ' joints), check diagonals, then add inner mouldings.',
          '5. Obstacle Detailing: Cope/return moulding cleanly around outlets, doors, and windows per assigned treatment.',
          '6. Fill, Caulk & Paint: Fill nail holes, caulk all wall-to-batten seams with paintable acrylic caulk, prime and finish with two coats.'
        ];
    return '<div class="wp-bp-wrap">'
      + '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;border-bottom:2px solid var(--blue);padding-bottom:8px">'
      + '<div><div style="font-size:15px;font-weight:800;color:var(--blue)">' + (zh ? '施工图包 · 7 章节全套工程指导 (Build Pack)' : '7-Section Construction Build Pack') + '</div>'
      + '<div style="font-size:10.5px;color:#475569">' + w.name + ' · ' + formatDim(g.W, u, true) + ' × ' + formatDim(g.H, u, true) + ' · ' + ck.summary + '</div></div>'
      + '<div style="display:flex;gap:6px;flex-wrap:wrap">'
      + '<button class="pill-btn" onclick="window.print()">🖨️ ' + (zh ? '打印图包' : 'Print Pack') + '</button>'
      + '<button class="pill-btn" onclick="WPStudio.exportCsv()">📄 CSV</button>'
      + '<button class="pill-btn orange-solid" onclick="exportCompletePdf()">⬇ Complete 2-Page PDF</button>'
      + '</div></div>'
      + '<div class="wp-bp-kpis">'
      + '<div class="wp-bp-kpi"><div class="k">' + (zh ? '切割总件数' : 'Total Cut Pieces') + '</div><div class="v">' + plan.totalPieces + ' pcs</div></div>'
      + '<div class="wp-bp-kpi"><div class="k">' + (zh ? '净线条总长' : 'Net Linear Length') + '</div><div class="v">' + (plan.totalLinearM || 0).toFixed(2) + ' m</div></div>'
      + '<div class="wp-bp-kpi"><div class="k">' + (zh ? '需购标准条' : 'Stock Boards') + '</div><div class="v" style="color:var(--blue)">' + plan.packedBoards.length + ' × ' + formatDim(project.cutSettings.stockLengthMm, u, true) + '</div></div>'
      + '<div class="wp-bp-kpi"><div class="k">' + (zh ? '预估材料费 / 损耗' : 'Est. Cost / Waste') + '</div><div class="v" style="color:var(--orange)">$' + (plan.totalCost || 0).toFixed(2) + ' (' + (plan.wastePct || 0).toFixed(1) + '%)</div></div>'
      + '</div>'
      + '<div class="wp-bp-sec"><h4><span>1. ' + (zh ? '全墙与房间汇总' : 'Project & All-Walls Summary') + '</span><span class="mono">' + project.walls.length + ' ' + (zh ? '面墙' : 'wall(s)') + '</span></h4><table class="data-table"><thead><tr><th>Wall</th><th>Mode</th><th>Dimensions</th><th>Obstacles</th><th>Cuts</th></tr></thead><tbody>' + wallRows + '</tbody></table></div>'
      + '<div class="wp-bp-sec"><h4><span>2. ' + (zh ? '关键几何、配色与斜切锯角参考' : 'Geometry, Paint & Miter Saw Angles') + '</span><span class="mono">' + (w.isStaircase ? theta.toFixed(1) + '° / ' + (theta / 2).toFixed(1) + '°' : '90° / 45°') + '</span></h4><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;font-size:11px"><div><strong>' + (zh ? '油漆配色' : 'Paint') + ':</strong> Wall ' + project.paint.wall + ' · Batten ' + project.paint.battens + '</div><div><strong>' + (zh ? '角接工艺' : 'Joint') + ':</strong> ' + project.cutSettings.jointType + ' · Kerf ' + project.cutSettings.kerfMm + 'mm</div><div><strong>' + (zh ? '护墙条宽' : 'Profile') + ':</strong> ' + formatDim(w.isBoardBatten ? w.boardBatten.stripWidthMm : w.battenWidthMm, u, true) + '</div></div></div>'
      + '<div class="wp-bp-sec"><h4><span>3. ' + (zh ? '分组下料清单 (Grouped Cut List)' : 'Grouped Cut List') + '</span><span class="mono">' + (plan.grouped || []).length + ' groups</span></h4><table class="data-table"><thead><tr><th>Component</th><th>Profile</th><th>Cut Length</th><th>Ends</th><th>Qty</th><th>Subtotal</th></tr></thead><tbody>' + cutRows + '</tbody></table></div>'
      + '<div class="wp-bp-sec"><h4><span>4. ' + (zh ? 'FFD 标准条排料下料单' : 'FFD Stock Bar Nesting Plan') + '</span><span class="mono">' + plan.packedBoards.length + ' bars</span></h4><table class="data-table"><thead><tr><th>Bar</th><th>Profile</th><th>Cut Sequence (' + u + ')</th><th>Offcut</th></tr></thead><tbody>' + binRows + '</tbody></table></div>'
      + '<div class="wp-bp-sec"><h4><span>5. ' + (zh ? '必备工具与辅材清单' : 'Tools & Materials Checklist') + '</span></h4><ul style="margin:0;padding-left:18px;line-height:1.6">' + toolsList.map(x => '<li>' + x + '</li>').join('') + '</ul></div>'
      + '<div class="wp-bp-sec"><h4><span>6. ' + (zh ? '标准施工工艺步骤' : 'Step-by-Step Installation Sequence') + '</span></h4><ol style="margin:0;padding-left:18px;line-height:1.65">' + stepsList.map(x => '<li>' + x.replace(/^\d+\.\s*/, '') + '</li>').join('') + '</ol></div>'
      + '<div class="wp-bp-sec"><h4><span>7. ' + (zh ? '现场复尺与验收核对' : 'Site Verification & QA Checks') + '</span></h4><div style="display:flex;flex-wrap:wrap;gap:6px">' + ck.checks.map(c => '<span class="badge ' + (c.st === 'pass' ? 'badge-blue' : 'badge-orange') + '">' + c.lbl + ': ' + c.act + ' (' + c.st.toUpperCase() + ')</span>').join('') + '</div></div>'
      + '</div>';
  }

  // ===== ROOM MINIMAP SVG (4-WALL MODE) =====
  function buildRoomMinimapSvg(w) {
    const sides = [
      { id: 'top', x1: 12, y1: 10, x2: 64, y2: 10 },
      { id: 'right', x1: 64, y1: 10, x2: 64, y2: 52 },
      { id: 'bottom', x1: 64, y1: 52, x2: 12, y2: 52 },
      { id: 'left', x1: 12, y1: 52, x2: 12, y2: 10 }
    ];
    return '<svg id="wp-room-minimap" width="68" height="54" viewBox="0 0 76 62" style="background:#FFF;border:1px solid #CBD5E1;border-radius:6px;flex-shrink:0">'
      + '<rect x="12" y="10" width="52" height="42" fill="rgba(15,76,129,0.08)" stroke="#94A3B8" stroke-width="1.5"/>'
      + sides.map(s => '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="' + (w.roomSide === s.id ? '#EA580C' : '#0F4C81') + '" stroke-opacity="' + (w.roomSide === s.id ? 1 : 0.35) + '" stroke-width="' + (w.roomSide === s.id ? 5 : 2.5) + '" stroke-linecap="round" style="cursor:pointer" onclick="WPStudio.selectRoomSide(\'' + s.id + '\')"/>').join('')
      + '</svg>';
  }

  // ===== BUILD UNIFIED TRUESCALE .param-deck SHELL (100% FEATURE PARITY) =====
  function buildShell() {
    const w = getActiveWall();
    const st = w.staircase, bb = w.boardBatten, mg = w.margins;
    const zh = project.lang === 'zh';
    const u = project.unit;
    const mode = w.isStaircase ? 'staircase' : w.isBoardBatten ? 'board-batten' : 'framed';
    const selObs = (w.obstacles || []).find(o => o.id === selectedObstacleId) || (w.obstacles[0] || null);
    if (selObs && !selectedObstacleId) selectedObstacleId = selObs.id;
    const lumPresets = [['1x2', 38.1], ['1x3', 63.5], ['1x4', 88.9], ['1x6', 139.7], ['1x8', 184.15]];

    const rakeDeg = Math.atan2(st.stepHeightMm, Math.max(1, st.stepDepthMm)) * 180 / Math.PI;
    const cosT = st.stepDepthMm / Math.hypot(st.stepDepthMm, st.stepHeightMm);
    const strVertMm = Math.round(st.stairString.showAboveStepsMm / Math.max(0.1, cosT));
    const effW = (w.isStaircase ? (st.wallBeforeMm + st.steps * st.stepDepthMm + st.wallAfterMm) : w.widthMm) - mg.leftMm - mg.rightMm;
    const netGap = (effW - bb.verticalCount * bb.stripWidthMm) / Math.max(1, bb.verticalCount - 1);
    const hideChair = w.isStaircase && w.isBoardBatten && (!bb.railsEnabled || bb.reachCeiling);
    const showRoomBar = project.roomMode && !w.isStaircase;

    const sideNames = zh ? { top: '北/上墙', right: '东/右墙', bottom: '南/下墙', left: '西/左墙' } : { top: 'Top', right: 'Right', bottom: 'Bottom', left: 'Left' };
    const obsBtns = OBSTACLE_PRESETS.map(pr => '<button class="ctrl-btn" style="height:20px;font-size:9.5px;padding:0 5px" onclick="WPStudio.addObs(\'' + pr.type + '\')">+' + pr.label + '</button>').join('');

    return `
      <div class="param-deck">
        <div class="deck-topbar">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px">
            ${project.walls.map(wl => `<button class="wp-wall-tab ${wl.id === w.id ? 'active' : ''}" ondblclick="WPStudio.renameWall('${wl.id}')" onclick="WPStudio.selectWall('${wl.id}')">${wl.name}${project.walls.length > 1 ? ` <span onclick="event.stopPropagation();WPStudio.removeWall('${wl.id}')" style="opacity:.75">×</span>` : ''}</button>`).join('')}
            <button class="ctrl-btn" onclick="WPStudio.addWall()">+ ${zh ? '加墙' : 'Wall'}</button>
            <label class="chk" title="${zh ? '4面墙房间模式（楼梯模式不可用）' : '4-Wall Room Mode'}"><input type="checkbox" id="wp-chk-room" ${showRoomBar ? 'checked' : ''} ${w.isStaircase ? 'disabled' : ''} onchange="WPStudio.toggleRoom(this.checked)"/> ${zh ? '4墙房间' : 'Room'}</label>
            <button class="ctrl-btn" style="background:#EFF6FF;border-color:#93C5FD;color:#0F4C81" onclick="WPStudio.openTemplates()">⊞ ${zh ? '模板库' : 'Templates'} (${w.isStaircase ? STAIRCASE_TEMPLATES.length : FLAT_TEMPLATES.length})</button>
            <button class="ctrl-btn" onclick="WPStudio.togglePaint(event)" style="display:inline-flex;align-items:center;gap:4px">
              <span class="wp-color-dot" style="background:${project.paint.wall}"></span>
              <span class="wp-color-dot" style="background:${project.paint.battens};margin-left:-7px"></span>
              ${zh ? '配色' : 'Paint'}
            </button>
            <button class="ctrl-btn" onclick="WPStudio.openShare()">💾 ${zh ? '保存/分享' : 'Save/Share'}</button>
            <div class="seg-group" title="${zh ? '切换长度单位' : 'Length Unit'}">
              ${['mm', 'cm', 'in'].map(un => `<button class="seg-item mono ${u === un ? 'active' : ''}" style="padding:1px 5px;font-size:9.5px" onclick="WPStudio.setUnit('${un}')">${un}</button>`).join('')}
            </div>
            <button class="ctrl-btn" id="wp-btn-lang" onclick="WPStudio.toggleLang()">${zh ? 'EN' : '中文'}</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px">
            <button class="ctrl-btn" onclick="WPStudio.evenCols()">${zh ? '均分列' : 'Even Cols'}</button>
            <button class="ctrl-btn" onclick="WPStudio.evenRows()">${zh ? '均分行' : 'Even Rows'}</button>
            <button class="ctrl-btn" onclick="WPStudio.equalMargins()">${zh ? '四边等距' : 'Eq Margins'}</button>
            <button class="ctrl-btn" onclick="WPStudio.plumbAlign()">${zh ? '铅垂对齐' : 'Plumb'}</button>
            <button class="ctrl-btn" onclick="WPStudio.mirrorSym()">${zh ? '左右对称' : 'Sym'}</button>
            <button class="ctrl-btn" onclick="WPStudio.centerMargins()">${zh ? '居中留白' : 'Center'}</button>
            <button class="ctrl-btn" style="${project.magneticSnap ? 'border-color:#EA580C;color:#C2410C;background:#FFF7ED' : ''}" onclick="WPStudio.toggleSnap()">🧲 ${zh ? (project.magneticSnap ? '磁吸:开' : '磁吸:关') : (project.magneticSnap ? 'Snap:ON' : 'Snap:OFF')}</button>
            <button class="ctrl-btn" onclick="WPStudio.undo()" ${undoStack.length ? '' : 'disabled'} title="Ctrl+Z">↶</button>
            <button class="ctrl-btn" onclick="WPStudio.redo()" ${redoStack.length ? '' : 'disabled'} title="Ctrl+Shift+Z">↷</button>
            <button class="ctrl-btn" onclick="WPStudio.resetDefaults()">${zh ? '恢复默认' : 'Reset'}</button>
          </div>
        </div>

        ${showRoomBar ? `
        <div class="wp-subbar" id="wp-room-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            ${buildRoomMinimapSvg(w)}
            <div>
              <div style="font-weight:800;color:var(--blue);margin-bottom:4px">🏠 ${zh ? '4墙房间布局导航 (Room Minimap)' : '4-Wall Room Layout Navigation'}</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap">
                ${['top', 'right', 'bottom', 'left'].map(sd => `<button class="ctrl-btn" style="height:21px;font-size:10px;${w.roomSide === sd ? 'background:var(--orange);color:#FFF;border-color:var(--orange)' : ''}" onclick="WPStudio.selectRoomSide('${sd}')">${sideNames[sd]}</button>`).join('')}
              </div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <label class="chk"><input type="checkbox" id="wp-chk-plain" ${w.plainWall ? 'checked' : ''} onchange="WPStudio.setWallField('plainWall',this.checked,true)"/> ${zh ? '留白墙 (不铺护墙板)' : 'Plain Wall (No Panelling)'}</label>
            <label class="chk"><input type="checkbox" id="wp-chk-sameh" ${project.sameHeightAllWalls ? 'checked' : ''} onchange="WPStudio.setSameHeight(this.checked)"/> ${zh ? '四面墙同高' : 'Same Height All Walls'}</label>
          </div>
        </div>` : ''}

        <div class="param-matrix">
          <!-- CELL 1: WALL DIMENSIONS & 4-SIDE MARGINS -->
          <div class="p-cell" id="wpcell-dims">
            <div class="p-cell-title">
              <span>1. ${zh ? '墙面尺寸与四周边距' : 'Wall Dimensions & 4-Side Margins'}</span>
              <span class="mono" id="wp-lbl-dimsum" style="color:var(--blue)"></span>
            </div>
            ${!w.isStaircase ? `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <div class="s-row">
                  <div class="s-head"><span>${zh ? '墙宽' : 'Width'} (${u})</span><span class="s-val mono" id="wp-val-w">${formatDim(w.widthMm, u, true)}</span></div>
                  <input type="range" class="cad-slider" min="1200" max="6000" step="10" value="${Math.round(w.widthMm)}" oninput="WPStudio.slideWall('widthMm',Number(this.value))"/>
                </div>
                <div class="s-row">
                  <div class="s-head"><span>${zh ? '墙高' : 'Height'} (${u})</span><span class="s-val mono" id="wp-val-h">${formatDim(w.heightMm, u, true)}</span></div>
                  <input type="range" class="cad-slider" min="1200" max="4000" step="10" value="${Math.round(w.heightMm)}" oninput="WPStudio.slideWall('heightMm',Number(this.value))"/>
                </div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
                <label class="chk"><input type="checkbox" ${w.slopedCeiling ? 'checked' : ''} onchange="WPStudio.setWallField('slopedCeiling',this.checked,true)"/> ${zh ? '斜顶天花' : 'Sloped Ceiling'}</label>
                ${w.slopedCeiling ? `<div style="display:flex;gap:5px;align-items:center;font-size:10px;font-weight:700">${zh ? '左高' : 'L'}:<input class="wp-num-inp" style="width:58px" value="${formatDim(w.heightLeftMm)}" onchange="WPStudio.setWallDimStr('heightLeftMm',this.value,600,7000)"/> ${zh ? '右高' : 'R'}:<input class="wp-num-inp" style="width:58px" value="${formatDim(w.heightRightMm)}" onchange="WPStudio.setWallDimStr('heightRightMm',this.value,600,7000)"/></div>` : ''}
                <label class="chk"><input type="checkbox" ${mg.locked ? 'checked' : ''} onchange="WPStudio.setMarginLock(this.checked)"/> ${zh ? '四边联动' : 'Lock 4-Sides'}</label>
              </div>
            ` : `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:10.5px;padding:2px 0;flex-wrap:wrap">
                <span class="badge badge-blue mono" id="wp-stair-angle-badge">📐 ${rakeDeg.toFixed(1)}° / ${(rakeDeg / 2).toFixed(1)}° · ${formatDim(st.wallBeforeMm + st.steps * st.stepDepthMm + st.wallAfterMm, u, true)} × ${formatDim(st.steps * st.stepHeightMm + st.landingCeilingMm, u, true)}</span>
                <label class="chk"><input type="checkbox" ${mg.locked ? 'checked' : ''} onchange="WPStudio.setMarginLock(this.checked)"/> ${zh ? '四边联动' : 'Lock 4-Sides'}</label>
              </div>
            `}
            <div class="wp-mini-grid-6" style="border-top:1px solid #E2E8F0;padding-top:4px">
              ${[['topMm', zh ? '上边距' : 'Top'], ['bottomMm', zh ? '下边距' : 'Bot'], ['leftMm', zh ? '左边距' : 'Left'], ['rightMm', zh ? '右边距' : 'Right'], ['colGapMm', zh ? '列距' : 'Col Gap'], ['rowGapMm', zh ? '行距' : 'Row Gap']].map(([k, lbl]) => `
                <label class="wp-num-wrap"><span>${lbl}</span><input class="wp-num-inp" value="${formatDim(mg[k] || 0)}" onchange="WPStudio.setMarginStr('${k}',this.value)"/></label>
              `).join('')}
            </div>
          </div>

          <!-- CELL 2: PANELLING MODE, ROWS / B&B / STAIRCASE -->
          <div class="p-cell" id="wpcell-mode">
            <div class="p-cell-title">
              <span>2. ${zh ? '护墙模式、行列分带与楼梯' : 'Panelling Mode, Rows & Staircase'}</span>
              ${w.isStaircase ? `<button class="ctrl-btn" style="height:18px;font-size:9.5px;color:var(--orange);border-color:#FDBA74" onclick="WPStudio.openWizard()">🧭 ${zh ? '6步楼梯向导' : '6-Step Wizard'}</button>` : `<span class="mono" style="color:var(--blue)">${mode.toUpperCase()}</span>`}
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px">
              <div class="seg-group">
                <button class="seg-item ${mode === 'framed' ? 'active' : ''}" onclick="WPStudio.setMode('framed')">${zh ? '框式护墙' : 'Framed'}</button>
                <button class="seg-item ${mode === 'board-batten' ? 'active' : ''}" onclick="WPStudio.setMode('board-batten')">${zh ? '竖向板条' : 'Board & Batten'}</button>
                <button class="seg-item ${mode === 'staircase' ? 'active' : ''}" onclick="WPStudio.setMode('staircase')">${zh ? '楼梯斜墙' : 'Staircase'}</button>
              </div>
              ${w.isStaircase ? `<label class="chk"><input type="checkbox" ${w.isBoardBatten ? 'checked' : ''} onchange="WPStudio.toggleBB(this.checked)"/> ${zh ? '楼梯板条(B&B)' : 'B&B on Stairs'}</label>` : !w.isBoardBatten ? `
                <div class="seg-group">
                  ${[['full', zh ? '全墙' : 'Full'], ['lower', zh ? '下半' : 'Lower'], ['upper', zh ? '上半' : 'Upper']].map(([pl, lb]) => `<button class="seg-item ${w.placement === pl ? 'active' : ''}" style="padding:2px 6px" onclick="WPStudio.setPlacement('${pl}')">${lb}</button>`).join('')}
                </div>` : ''}
            </div>

            ${!w.isStaircase && !w.isBoardBatten ? `
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <div class="s-row" style="flex:1;min-width:120px">
                  <div class="s-head"><span>${zh ? '护墙条宽' : 'Batten Width'}</span><span class="s-val mono" id="wp-val-bw">${formatDim(w.battenWidthMm, u, true)}</span></div>
                  <input type="range" class="cad-slider" min="15" max="150" step="1" value="${Math.round(w.battenWidthMm)}" oninput="WPStudio.slideWall('battenWidthMm',Number(this.value))"/>
                </div>
                <div style="display:flex;gap:2px">${lumPresets.map(([lbl, mm]) => `<button class="ctrl-btn" style="padding:0 4px;height:19px;font-size:9px" onclick="WPStudio.setWallField('battenWidthMm',${mm},true)">${lbl}</button>`).join('')}</div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center">
                ${w.rows.map((row, idx) => `<div class="wp-row-chip"><span>${row.zone === 'above' ? (zh ? '上' : 'Up') : 'R'}${idx + 1}</span><button class="wp-step-btn" style="width:auto;padding:0 3px;font-size:8.5px" title="${zh ? '均分本行' : 'Even row'}" onclick="WPStudio.evenSingleRow('${row.id}')">${zh ? '均' : 'Eq'}</button><button class="wp-step-btn" onclick="WPStudio.stepRow('${row.id}',-1)">−</button><span class="mono">${row.cols}</span><button class="wp-step-btn" onclick="WPStudio.stepRow('${row.id}',1)">+</button>${w.rows.length > 1 ? `<button class="wp-step-btn" style="color:#DC2626" onclick="WPStudio.delRow('${row.id}')">×</button>` : ''}</div>`).join('')}
                <button class="ctrl-btn" style="height:20px;font-size:9.5px" onclick="WPStudio.addRow('below')">+ ${zh ? '加行' : 'Row'}</button>
                ${w.placement === 'full' ? `<button class="ctrl-btn" style="height:20px;font-size:9.5px" onclick="WPStudio.addRow('above')">+ ${zh ? '上墙行' : 'Above'}</button>` : ''}
              </div>
            ` : ''}

            ${w.isBoardBatten ? `
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <div class="s-row" style="flex:1;min-width:120px">
                  <div class="s-head"><span>${zh ? '板条宽' : 'Strip Width'}</span><span class="s-val mono" id="wp-val-sw">${formatDim(bb.stripWidthMm, u, true)}</span></div>
                  <input type="range" class="cad-slider" min="20" max="180" step="1" value="${Math.round(bb.stripWidthMm)}" oninput="WPStudio.slideBB('stripWidthMm',Number(this.value))"/>
                </div>
                <span class="badge badge-blue mono" id="wp-bb-netgap" title="${zh ? '实时均分净距' : 'Live Net Gap'}">${zh ? '净距' : 'Gap'}: ${formatDim(netGap, u, true)}</span>
                <div class="wp-row-chip"><span>${zh ? '竖条' : 'Verts'}</span><button class="wp-step-btn" onclick="WPStudio.stepBB('verticalCount',-1,2,45)">−</button><span class="mono">${bb.verticalCount}</span><button class="wp-step-btn" onclick="WPStudio.stepBB('verticalCount',1,2,45)">+</button></div>
                ${!w.isStaircase ? `<div class="wp-row-chip"><span>${zh ? '横格' : 'Rows'}</span><button class="wp-step-btn" onclick="WPStudio.stepBB('rows',-1,1,8)">−</button><span class="mono">${bb.rows}</span><button class="wp-step-btn" onclick="WPStudio.stepBB('rows',1,1,8)">+</button></div>` : ''}
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:10px">
                <label class="chk" title="${zh ? '关闭可实现楼梯裸板条(Bare Battens)' : 'Uncheck for Bare Battens'}"><input type="checkbox" id="wp-chk-bbrails" ${bb.railsEnabled ? 'checked' : ''} onchange="WPStudio.setBBRailsMaster(this.checked)"/> ${zh ? '上下横轨' : 'Rails'}</label>
                ${bb.railsEnabled ? `
                  <label class="chk"><input type="checkbox" ${bb.topRail ? 'checked' : ''} onchange="WPStudio.setBB('topRail',this.checked,false)"/> ${zh ? '顶轨' : 'Top'}</label>
                  <label class="chk"><input type="checkbox" ${bb.bottomRail ? 'checked' : ''} onchange="WPStudio.setBB('bottomRail',this.checked,false)"/> ${zh ? '底轨' : 'Bot'}</label>
                ` : ''}
                ${!w.isStaircase ? `
                  <label class="chk"><input type="checkbox" ${bb.partHeight ? 'checked' : ''} onchange="WPStudio.setBB('partHeight',this.checked,true)"/> ${zh ? '半墙封顶' : 'Part H'}</label>
                  ${bb.partHeight ? `<input class="wp-num-inp" style="width:58px" value="${formatDim(bb.capAtMm)}" onchange="WPStudio.setBBStr('capAtMm',this.value,400,6000)"/>` : ''}
                ` : `
                  <label class="chk"><input type="checkbox" id="wp-chk-reach" ${bb.reachCeiling ? 'checked' : ''} onchange="WPStudio.setBB('reachCeiling',this.checked,true)"/> ${zh ? '通顶天花' : 'Reach Ceil'}</label>
                  ${!bb.reachCeiling ? `<label style="display:inline-flex;align-items:center;gap:4px;font-weight:700">${zh ? '踏步上方高' : 'Above'}:<input class="wp-num-inp" style="width:56px" value="${formatDim(bb.panellingAboveStepsMm)}" onchange="WPStudio.setBBStr('panellingAboveStepsMm',this.value,350,3500)"/></label>` : ''}
                `}
              </div>
            ` : ''}

            ${w.isStaircase ? `
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">
                <div class="s-row"><div class="s-head"><span>${zh ? '踏步高' : 'Step H'}</span><span class="s-val mono" id="wp-val-sh">${formatDim(st.stepHeightMm, u, true)}</span></div><input type="range" class="cad-slider" min="140" max="240" step="2" value="${Math.round(st.stepHeightMm)}" oninput="WPStudio.slideStair('stepHeightMm',Number(this.value))"/></div>
                <div class="s-row"><div class="s-head"><span>${zh ? '踏步深' : 'Step D'}</span><span class="s-val mono" id="wp-val-sd">${formatDim(st.stepDepthMm, u, true)}</span></div><input type="range" class="cad-slider" min="180" max="340" step="2" value="${Math.round(st.stepDepthMm)}" oninput="WPStudio.slideStair('stepDepthMm',Number(this.value))"/></div>
                <div class="s-row"><div class="s-head"><span>${zh ? '级数' : 'Steps'}</span><span class="s-val mono" id="wp-val-sn">${st.steps}</span></div><input type="range" class="cad-slider" min="3" max="22" step="1" value="${st.steps}" oninput="WPStudio.slideStair('steps',Number(this.value))"/></div>
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:5px;border-top:1px solid #E2E8F0;padding-top:4px">
                <div class="seg-group">
                  <button class="seg-item ${st.direction === 'left' ? 'active' : ''}" style="padding:1px 5px" onclick="WPStudio.setStair('direction','left',true)">↖ ${zh ? '左升' : 'L'}</button>
                  <button class="seg-item ${st.direction === 'right' ? 'active' : ''}" style="padding:1px 5px" onclick="WPStudio.setStair('direction','right',true)">${zh ? '右升' : 'R'} ↗</button>
                </div>
                <label class="wp-num-wrap" style="width:52px"><span>${zh ? '下平台' : 'Before'}</span><input class="wp-num-inp" value="${formatDim(st.wallBeforeMm)}" onchange="WPStudio.setStairStr('wallBeforeMm',this.value,0,5000)"/></label>
                <label class="wp-num-wrap" style="width:52px"><span>${zh ? '上平台' : 'After'}</span><input class="wp-num-inp" value="${formatDim(st.wallAfterMm)}" onchange="WPStudio.setStairStr('wallAfterMm',this.value,0,5000)"/></label>
                <label class="wp-num-wrap" style="width:56px"><span>${zh ? '上层高' : 'Land Ceil'}</span><input class="wp-num-inp" value="${formatDim(st.landingCeilingMm)}" onchange="WPStudio.setStairStr('landingCeilingMm',this.value,1200,5500)"/></label>
                ${!w.isBoardBatten ? `
                  ${st.bands.map((bd, idx) => `<div class="wp-row-chip"><span>B${idx + 1}</span><button class="wp-step-btn" style="width:auto;padding:0 3px;font-size:8.5px" title="${zh ? '均分本带' : 'Even band'}" onclick="WPStudio.evenSingleBand('${bd.id}')">${zh ? '均' : 'Eq'}</button><button class="wp-step-btn" onclick="WPStudio.stepBand('${bd.id}',-1)">−</button><span class="mono">${bd.cols}</span><button class="wp-step-btn" onclick="WPStudio.stepBand('${bd.id}',1)">+</button>${st.bands.length > 1 ? `<button class="wp-step-btn" style="color:#DC2626" onclick="WPStudio.delBand('${bd.id}')">×</button>` : ''}</div>`).join('')}
                  ${st.bands.length < 2 ? `<button class="ctrl-btn" style="height:20px;font-size:9px" onclick="WPStudio.addBand()">+B</button>` : ''}
                ` : ''}
              </div>
              ${!w.isBoardBatten ? `
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:10px;border-top:1px dashed #E2E8F0;padding-top:4px">
                <label class="chk"><input type="checkbox" id="wp-chk-zov" ${st.zoneOverride ? 'checked' : ''} onchange="WPStudio.setStair('zoneOverride',this.checked,true)"/> ${zh ? '分区独立列' : 'Zone Cols'}</label>
                ${st.zoneOverride ? `
                  <label style="display:inline-flex;align-items:center;gap:2px;font-weight:700">${zh ? '下' : 'B'}:<input id="wp-inp-zb" class="wp-num-inp" style="width:34px" type="number" min="0" max="6" value="${st.colsBefore}" onchange="WPStudio.setStair('colsBefore',Math.max(0,Math.min(6,Number(this.value)||0)),false)"/></label>
                  <label style="display:inline-flex;align-items:center;gap:2px;font-weight:700">${zh ? '梯' : 'F'}:<input id="wp-inp-zf" class="wp-num-inp" style="width:34px" type="number" min="1" max="10" value="${st.colsFlight}" onchange="WPStudio.setStairFlightCols(Number(this.value)||3)"/></label>
                  <label style="display:inline-flex;align-items:center;gap:2px;font-weight:700">${zh ? '上' : 'A'}:<input id="wp-inp-za" class="wp-num-inp" style="width:34px" type="number" min="0" max="6" value="${st.colsAfter}" onchange="WPStudio.setStair('colsAfter',Math.max(0,Math.min(6,Number(this.value)||0)),false)"/></label>
                ` : ''}
                <label class="chk"><input type="checkbox" id="wp-chk-upgal" ${st.upperWallPanels ? 'checked' : ''} onchange="WPStudio.setStair('upperWallPanels',this.checked,true)"/> ${zh ? '上墙画廊' : 'Gallery'}</label>
                ${st.upperWallPanels ? `
                  <label class="chk"><input type="checkbox" id="wp-chk-upsync" ${st.upperSyncWithLower ? 'checked' : ''} onchange="WPStudio.setStair('upperSyncWithLower',this.checked,true)"/> ${zh ? '同步下方' : 'Sync'}</label>
                  ${!st.upperSyncWithLower ? `<div class="wp-row-chip"><span>${zh ? '上列' : 'Up'}</span><button class="wp-step-btn" onclick="WPStudio.stepUpperCols(-1)">−</button><span class="mono" id="wp-upcols-val">${st.upperFlightCols || 3}</span><button class="wp-step-btn" onclick="WPStudio.stepUpperCols(1)">+</button></div>` : ''}
                ` : ''}
              </div>` : ''}
            ` : ''}
          </div>

          <!-- CELL 3: TRIM, CHAIR RAIL, BASEBOARD, STAIR STRING & INNER MOULDING -->
          <div class="p-cell" id="wpcell-trim">
            <div class="p-cell-title">
              <span>3. ${zh ? '腰线、踢脚线、斜裙板与双层内框' : 'Chair Rail, Baseboard, String & Inner Frame'}</span>
              <span class="mono" style="color:var(--blue)">TRIM</span>
            </div>
            ${!hideChair ? `
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <label class="chk" style="min-width:54px"><input type="checkbox" ${w.chairRail.enabled ? 'checked' : ''} onchange="WPStudio.setRail('enabled',this.checked,true)"/> ${zh ? '腰线' : 'Rail'}</label>
              ${!(w.isStaircase && w.isBoardBatten) ? `
                <div class="s-row" style="flex:1;min-width:90px">
                  <div class="s-head"><span>${w.isStaircase ? (zh ? '踏步上方' : 'Above') : (zh ? '高度' : 'Height')}</span><span class="s-val mono" id="wp-val-ch">${formatDim(w.isStaircase ? w.chairRail.aboveStepsMm : w.chairRail.heightMm, u, true)}</span></div>
                  <input type="range" class="cad-slider" min="600" max="1700" step="5" value="${Math.round(w.isStaircase ? w.chairRail.aboveStepsMm : w.chairRail.heightMm)}" ${w.chairRail.enabled ? '' : 'disabled'} oninput="WPStudio.slideRail('${w.isStaircase ? 'aboveStepsMm' : 'heightMm'}',Number(this.value))"/>
                </div>` : ''}
              <div class="s-row" style="width:76px">
                <div class="s-head"><span>${zh ? '条宽' : 'W'}</span><span class="s-val mono" id="wp-val-cw">${formatDim(w.chairRail.widthMm, u, false)}</span></div>
                <input type="range" class="cad-slider" min="25" max="120" step="1" value="${Math.round(w.chairRail.widthMm)}" ${w.chairRail.enabled ? '' : 'disabled'} oninput="WPStudio.slideRail('widthMm',Number(this.value))"/>
              </div>
              ${!w.isBoardBatten ? `<label class="wp-num-wrap" style="width:48px"><span>${zh ? '留缝' : 'Gap'}</span><input class="wp-num-inp" id="wp-inp-chairgap" ${w.chairRail.enabled ? '' : 'disabled'} value="${formatDim(w.chairRail.gapMm)}" onchange="WPStudio.setRailStr('gapMm',this.value,0,600)"/></label>` : ''}
            </div>` : ''}

            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <label class="chk" style="min-width:54px"><input type="checkbox" ${w.baseboard.enabled ? 'checked' : ''} onchange="WPStudio.setBase('enabled',this.checked,true)"/> ${zh ? '踢脚' : 'Base'}</label>
              <div class="s-row" style="flex:1;min-width:90px">
                <div class="s-head"><span>${zh ? '踢脚高' : 'Height'}</span><span class="s-val mono" id="wp-val-bh">${formatDim(w.baseboard.heightMm, u, true)}</span></div>
                <input type="range" class="cad-slider" min="40" max="260" step="2" value="${Math.round(w.baseboard.heightMm)}" ${w.baseboard.enabled ? '' : 'disabled'} oninput="WPStudio.slideBase('heightMm',Number(this.value))"/>
              </div>
              <label class="wp-num-wrap" style="width:48px"><span>${zh ? '上留缝' : 'Gap'}</span><input class="wp-num-inp" id="wp-inp-basegap" ${w.baseboard.enabled ? '' : 'disabled'} value="${formatDim(mg.bottomMm)}" onchange="WPStudio.setMarginStr('bottomMm',this.value)"/></label>
              ${w.isStaircase && st.stairString.enabled ? `<button class="wp-match-btn" id="wp-btn-match-str" title="${zh ? '一键令踢脚线铅垂高度齐平斜裙板' : 'Match baseboard height to stair string vertical rise'}" onclick="WPStudio.matchStairString()">⚡ ${formatDim(strVertMm, u, true)}</button>` : ''}
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;border-top:1px solid #E2E8F0;padding-top:4px">
              ${!w.isBoardBatten ? `
                <label class="chk"><input type="checkbox" id="wp-chk-inner" ${w.innerPanels.enabled ? 'checked' : ''} onchange="WPStudio.setInner('enabled',this.checked,true)"/> ${zh ? '双层内框' : 'Inner'}</label>
                <label class="wp-num-wrap" style="width:48px"><span>${zh ? '内框宽' : 'In W'}</span><input class="wp-num-inp" id="wp-inp-inbw" ${w.innerPanels.enabled ? '' : 'disabled'} value="${formatDim(w.innerPanels.battenWidthMm)}" onchange="WPStudio.setInnerStr('battenWidthMm',this.value,8,120)"/></label>
                <label class="wp-num-wrap" style="width:48px"><span>${zh ? '内间距' : 'In Gap'}</span><input class="wp-num-inp" id="wp-inp-ingap" ${w.innerPanels.enabled ? '' : 'disabled'} value="${formatDim(w.innerPanels.gapMm)}" onchange="WPStudio.setInnerStr('gapMm',this.value,12,350)"/></label>
              ` : ''}
              ${w.isStaircase ? `
                <label class="chk"><input type="checkbox" ${st.stairString.enabled ? 'checked' : ''} onchange="WPStudio.setString('enabled',this.checked,true)"/> ${zh ? '斜裙板' : 'String'}</label>
                <label class="wp-num-wrap" style="width:48px"><span>${zh ? '露出宽' : 'Show'}</span><input class="wp-num-inp" id="wp-inp-strshow" ${st.stairString.enabled ? '' : 'disabled'} value="${formatDim(st.stairString.showAboveStepsMm)}" onchange="WPStudio.setStringStr('showAboveStepsMm',this.value,10,280)"/></label>
                <div class="seg-group">
                  <button class="seg-item ${st.stairString.joinMode === 'into-baseboard' ? 'active' : ''}" style="padding:1px 5px" onclick="WPStudio.setString('joinMode','into-baseboard',true)">${zh ? '汇入踢脚' : 'Into Base'}</button>
                  <button class="seg-item ${st.stairString.joinMode === 'cutoff-first-step' ? 'active' : ''}" style="padding:1px 5px" onclick="WPStudio.setString('joinMode','cutoff-first-step',true)">${zh ? '首末齐切' : 'Cutoff'}</button>
                </div>
              ` : ''}
            </div>
          </div>

          <!-- CELL 4: 8 OBSTACLES & STOCK CUT SETTINGS -->
          <div class="p-cell" id="wpcell-obs">
            <div class="p-cell-title">
              <span>4. ${zh ? '门窗插座障碍物与开料工艺' : 'Obstacles (8 Types) & Stock Cut Settings'}</span>
              <span style="display:inline-flex;align-items:center;gap:5px">
                <span class="mono" style="color:var(--blue)">${w.obstacles.length} ${zh ? '个' : 'obs'}</span>
                ${w.obstacles.length ? `<button class="ctrl-btn" id="wp-btn-clear-obs" style="height:17px;font-size:9px;color:#DC2626;border-color:#FCA5A5" onclick="WPStudio.clearObstacles()">${zh ? '清空' : 'Clear'}</button>` : ''}
              </span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:3px">${obsBtns}</div>
            ${w.obstacles.length ? `
              <div style="display:flex;flex-wrap:wrap;gap:3px">
                ${w.obstacles.map(o => `<span class="wp-obs-chip ${o.id === selectedObstacleId ? 'active' : ''}" onclick="WPStudio.selectObs('${o.id}')">${o.label} <span onclick="event.stopPropagation();WPStudio.delObs('${o.id}')" style="color:#DC2626">×</span></span>`).join('')}
              </div>
              ${selObs ? `
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                  <label class="wp-num-wrap"><span>Left</span><input class="wp-num-inp" value="${formatDim(selObs.xMm)}" onchange="WPStudio.updateObsStr('${selObs.id}','xMm',this.value)"/></label>
                  <label class="wp-num-wrap"><span>Floor</span><input class="wp-num-inp" value="${formatDim(selObs.yFromFloorMm)}" onchange="WPStudio.updateObsStr('${selObs.id}','yFromFloorMm',this.value)"/></label>
                  <label class="wp-num-wrap"><span>W</span><input class="wp-num-inp" value="${formatDim(selObs.widthMm)}" onchange="WPStudio.updateObsStr('${selObs.id}','widthMm',this.value)"/></label>
                  <label class="wp-num-wrap"><span>H</span><input class="wp-num-inp" value="${formatDim(selObs.heightMm)}" onchange="WPStudio.updateObsStr('${selObs.id}','heightMm',this.value)"/></label>
                </div>
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <select class="ctrl-select" style="flex:1;min-width:110px;height:21px;font-size:10px" onchange="WPStudio.updateObs('${selObs.id}','treatment',this.value)">
                    <option value="cut-around" ${selObs.treatment === 'cut-around' ? 'selected' : ''}>${zh ? 'Cut around (截断省料)' : 'Cut around'}</option>
                    <option value="fit-around" ${selObs.treatment === 'fit-around' ? 'selected' : ''}>${zh ? 'Fit around (100mm 缩框)' : 'Fit around'}</option>
                    <option value="panel-behind" ${selObs.treatment === 'panel-behind' ? 'selected' : ''}>${zh ? 'Panel behind (背后通铺)' : 'Panel behind'}</option>
                    <option value="warn-only" ${selObs.treatment === 'warn-only' ? 'selected' : ''}>${zh ? 'Warn only (仅碰撞警告)' : 'Warn only'}</option>
                  </select>
                  <button class="ctrl-btn" style="height:21px;font-size:9.5px" onclick="WPStudio.centerObsX('${selObs.id}')">${zh ? '居中X' : 'Center X'}</button>
                  <button class="ctrl-btn" id="wp-btn-grid-ctr" style="height:21px;font-size:9.5px;border-color:#93C5FD;color:var(--blue)" onclick="WPStudio.snapObsToPanel('${selObs.id}')">${zh ? '贴齐格心' : 'Grid Ctr'}</button>
                </div>
              ` : ''}
            ` : ''}
            <div style="display:grid;grid-template-columns:1.25fr 1fr .65fr .75fr;gap:4px;border-top:1px solid #E2E8F0;padding-top:4px">
              <label class="wp-num-wrap"><span>${zh ? '角接工艺' : 'Joint'}</span><select class="ctrl-select" style="height:22px" onchange="WPStudio.setCut('jointType',this.value)">
                <option value="mitre" ${project.cutSettings.jointType === 'mitre' ? 'selected' : ''}>45° Mitre</option>
                <option value="butt-h" ${project.cutSettings.jointType === 'butt-h' ? 'selected' : ''}>Butt (H)</option>
                <option value="butt-v" ${project.cutSettings.jointType === 'butt-v' ? 'selected' : ''}>Butt (V)</option>
              </select></label>
              <label class="wp-num-wrap"><span>${zh ? '标准条长' : 'Stock'}</span><select class="ctrl-select mono" style="height:22px" onchange="WPStudio.setCut('stockLengthMm',Number(this.value))">
                ${[2400, 3050, 3600].map(len => `<option value="${len}" ${project.cutSettings.stockLengthMm === len ? 'selected' : ''}>${len}</option>`).join('')}
              </select></label>
              <label class="wp-num-wrap"><span>${zh ? '锯缝' : 'Kerf'}</span><input class="wp-num-inp" type="number" min="0" max="8" value="${project.cutSettings.kerfMm}" onchange="WPStudio.setCut('kerfMm',Number(this.value)||0)"/></label>
              <label class="wp-num-wrap"><span>$/len</span><input class="wp-num-inp" type="number" min="0" step="0.5" value="${project.cutSettings.pricePerLength}" onchange="WPStudio.setCut('pricePerLength',Number(this.value)||0)"/></label>
            </div>
          </div>
        </div>
      </div>

      <div id="wp-banner-mount"></div>

      <div class="card stage-card">
        <div class="stage-bar">
          <div class="tabs">
            <button class="tab-btn ${wpViewTab === '2d' ? 'active' : ''}" onclick="WPStudio.setViewTab('2d')">1. ${zh ? '2D 交互立面图' : 'Plan 2D Elevation'}</button>
            <button class="tab-btn ${wpViewTab === '3d' ? 'active' : ''}" onclick="WPStudio.setViewTab('3d')">2. ${zh ? '3D 实景与洞口 (WebGL)' : '3D Room & Cutouts (WebGL)'}</button>
            <button class="tab-btn ${wpViewTab === 'nesting' ? 'active' : ''}" onclick="WPStudio.setViewTab('nesting')">3. ${zh ? 'FFD 板材排料图' : 'FFD Stock Cutting Plan'}</button>
            <button class="tab-btn ${wpViewTab === 'buildpack' ? 'active' : ''}" onclick="WPStudio.setViewTab('buildpack')">4. ${zh ? '施工图包 (Build Pack)' : 'Build Pack (7-Sec Guide)'}</button>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            ${wpViewTab !== '3d' && wpViewTab !== 'buildpack' ? `<button class="pill-btn ${magEnabled ? 'active' : ''}" id="btn-mag-toggle" onclick="toggleMagnifier()">🔍 ${magEnabled ? 'Circular Lens ON' : 'Circular Lens OFF'}</button>` : ''}
            <button class="pill-btn" onclick="WPStudio.exportCsv()">📄 CSV</button>
            <button class="pill-btn" onclick="exportActiveSvg()">⬇ ${wpViewTab === '3d' ? 'PNG' : 'SVG'}</button>
            <button class="pill-btn orange-solid" id="btn-download-pdf" onclick="exportCompletePdf()">⬇ Download Complete PDF</button>
          </div>
        </div>
        <div id="mag-bar-mount"></div>
        <div id="wp-stage-mount"></div>
      </div>

      <div class="card results-card">
        <div class="stage-bar" style="padding:8px 14px">
          <div class="tabs">
            <button class="tab-btn ${wpResultTab === 'specs' ? 'active' : ''}" onclick="WPStudio.setResTab('specs')">${zh ? '工程规格与斜切锯角' : 'Specs & Saw Angles'}</button>
            <button class="tab-btn ${wpResultTab === 'cutlist' ? 'active' : ''}" onclick="WPStudio.setResTab('cutlist')">${zh ? '分组下料单与成本' : 'Grouped Cut List & Cost'}</button>
          </div>
          <span class="mono" id="wp-summary-pill" style="font-size:11px;font-weight:700;color:var(--blue)"></span>
        </div>
        <div id="wp-results-mount" style="padding:12px 14px"></div>
      </div>

      <!-- PAINT POPOVER -->
      <div class="wp-paint-pop" id="wp-paint-pop" onclick="event.stopPropagation()"></div>

      <!-- 45 TEMPLATES MODAL -->
      <div class="wp-modal-backdrop" id="wp-modal-templates" onclick="if(event.target===this)WPStudio.closeModals()">
        <div class="wp-modal-card">
          <div class="wp-modal-head">
            <div><strong id="wp-tpl-title" style="font-size:14px">Templates</strong><div id="wp-tpl-sub" style="font-size:11px;color:#64748B"></div></div>
            <div style="display:flex;align-items:center;gap:6px"><div id="wp-tpl-tabs" class="seg-group"></div><button class="ctrl-btn" onclick="WPStudio.closeModals()">✕</button></div>
          </div>
          <div class="wp-modal-body"><div id="wp-tpl-grid" class="wp-tpl-grid"></div></div>
          <div class="wp-modal-foot">
            <span style="font-size:11px;color:#64748B">${zh ? '单击选中 · 双击直接应用（45 款官方预设）' : 'Click to preview · Double-click to apply'}</span>
            <div style="display:flex;gap:6px"><button class="pill-btn" onclick="WPStudio.closeModals()">${zh ? '取消' : 'Cancel'}</button><button class="pill-btn orange-solid" onclick="WPStudio.applySelectedTpl()">${zh ? '应用模板' : 'Apply Template'}</button></div>
          </div>
        </div>
      </div>

      <!-- 6-STEP STAIRCASE WIZARD MODAL -->
      <div class="wp-modal-backdrop" id="wp-modal-wizard" onclick="if(event.target===this)WPStudio.closeModals()">
        <div class="wp-modal-card narrow">
          <div class="wp-modal-head">
            <strong id="wp-wiz-title" style="font-size:14px">Staircase Wizard</strong>
            <button class="ctrl-btn" onclick="WPStudio.closeModals()">✕</button>
          </div>
          <div class="wp-modal-body" id="wp-wiz-body"></div>
          <div class="wp-modal-foot">
            <button class="pill-btn" id="wp-wiz-back" onclick="WPStudio.wizStep(-1)">← ${zh ? '上一步' : 'Back'}</button>
            <button class="pill-btn orange-solid" id="wp-wiz-next" onclick="WPStudio.wizStep(1)">${zh ? '下一步' : 'Next'} →</button>
          </div>
        </div>
      </div>

      <!-- SAVE / SHARE / JSON IMPORT MODAL -->
      <div class="wp-modal-backdrop" id="wp-modal-share" onclick="if(event.target===this)WPStudio.closeModals()">
        <div class="wp-modal-card narrow">
          <div class="wp-modal-head">
            <strong style="font-size:14px">💾 ${zh ? '保存、分享与 JSON 导入还原' : 'Save, Share & JSON Import'}</strong>
            <button class="ctrl-btn" onclick="WPStudio.closeModals()">✕</button>
          </div>
          <div class="wp-modal-body" style="display:flex;flex-direction:column;gap:12px">
            <div>
              <div style="font-size:11px;font-weight:800;color:#334155;margin-bottom:4px">${zh ? '项目参数深链 (Share Link)' : 'Share Deep-Link'}</div>
              <div style="display:flex;gap:6px">
                <input id="wp-share-link" readonly class="wp-num-inp" style="height:28px;font-size:11px;padding:0 8px"/>
                <button class="pill-btn active" id="wp-btn-copy-link" onclick="WPStudio.copyShareLink()">${zh ? '复制' : 'Copy'}</button>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="pill-btn" onclick="WPStudio.exportJson()">⬇ ${zh ? '导出 JSON 工程文件' : 'Export JSON'}</button>
              <button class="pill-btn" onclick="WPStudio.exportCsv()">📄 ${zh ? '导出 CSV 切割单' : 'Export CSV'}</button>
              <label class="pill-btn" style="cursor:pointer">⬆ ${zh ? '从 JSON 文件导入' : 'Import JSON File'}<input type="file" accept=".json,application/json" style="display:none" onchange="WPStudio.importJsonFile(this)"/></label>
            </div>
            <div>
              <div style="font-size:11px;font-weight:800;color:#334155;margin-bottom:4px">${zh ? '或直接粘贴 JSON 方案代码还原' : 'Or Paste JSON Design to Restore'}</div>
              <textarea id="wp-import-json-txt" rows="4" placeholder='{"walls":[...]}' style="width:100%;font-family:var(--mono);font-size:10.5px;border:1px solid #CBD5E1;border-radius:7px;padding:8px"></textarea>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
                <span id="wp-import-status" style="font-size:11px;color:#64748B"></span>
                <button class="pill-btn orange-solid" onclick="WPStudio.importJsonText()">${zh ? '还原方案' : 'Restore JSON'}</button>
              </div>
            </div>
          </div>
          <div class="wp-modal-foot">
            <button class="pill-btn" style="color:#DC2626;border-color:#FCA5A5" onclick="WPStudio.resetDefaults();WPStudio.closeModals()">${zh ? '恢复出厂默认' : 'Reset Default'}</button>
            <button class="pill-btn" onclick="WPStudio.closeModals()">${zh ? '关闭' : 'Close'}</button>
          </div>
        </div>
      </div>
    `;
  }

  function updateOutputsOnly() {
    if (typeof activeTool !== 'undefined' && activeTool !== 'wall-panel-planner') return;
    const w = getActiveWall();
    const g = computeWallGeometry(w);
    const plan = computeProjectCutPlan();
    const ck = computeChecks(w, g, plan);
    const u = project.unit, zh = project.lang === 'zh';

    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setT('wp-lbl-dimsum', formatDim(g.W, u, true) + ' × ' + formatDim(g.H, u, true));
    setT('wp-val-w', formatDim(w.widthMm, u, true));
    setT('wp-val-h', formatDim(w.heightMm, u, true));
    setT('wp-val-bw', formatDim(w.battenWidthMm, u, true));
    setT('wp-val-sw', formatDim(w.boardBatten.stripWidthMm, u, true));
    setT('wp-val-sh', formatDim(w.staircase.stepHeightMm, u, true));
    setT('wp-val-sd', formatDim(w.staircase.stepDepthMm, u, true));
    setT('wp-val-sn', String(w.staircase.steps));
    setT('wp-val-ch', formatDim(w.isStaircase ? w.chairRail.aboveStepsMm : w.chairRail.heightMm, u, true));
    setT('wp-val-cw', formatDim(w.chairRail.widthMm, u, false));
    setT('wp-val-bh', formatDim(w.baseboard.heightMm, u, true));
    if (w.isBoardBatten) {
      const effW = g.W - w.margins.leftMm - w.margins.rightMm;
      const ng = (effW - w.boardBatten.verticalCount * w.boardBatten.stripWidthMm) / Math.max(1, w.boardBatten.verticalCount - 1);
      setT('wp-bb-netgap', (zh ? '净距' : 'Gap') + ': ' + formatDim(ng, u, true));
    }
    if (w.isStaircase) {
      const st = w.staircase;
      const rd = Math.atan2(st.stepHeightMm, Math.max(1, st.stepDepthMm)) * 180 / Math.PI;
      setT('wp-stair-angle-badge', '📐 ' + rd.toFixed(1) + '° / ' + (rd / 2).toFixed(1) + '° · ' + formatDim(g.W, u, true) + ' × ' + formatDim(g.H, u, true));
    }
    setT('wp-summary-pill', plan.totalPieces + ' cuts · ' + (plan.totalLinearM || 0).toFixed(2) + ' m · ' + plan.packedBoards.length + ' boards · $' + (plan.totalCost || 0).toFixed(2));

    const bMount = document.getElementById('wp-banner-mount');
    if (bMount) {
      const cls = ck.level === 'pass' ? 'code-pass' : ck.level === 'warn' ? 'code-warn' : 'code-fail';
      const issuePills = ck.checks.filter(c => c.st !== 'pass').map(c =>
        '<button class="src-tag ' + c.st + '" onclick="event.stopPropagation();highlightCell(\'' + c.cell + '\')">'
        + (c.st === 'fail' ? '✕' : '⚠') + ' ' + c.lbl + ' (' + c.act + ') ← ' + c.src + '</button>'
      ).join(' ');
      bMount.innerHTML = '<div class="code-strip ' + cls + '" style="margin-bottom:8px">'
        + '<div class="code-strip-head" onclick="toggleCodeDetails()">'
        + '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
        + '<strong>' + ck.summary + '</strong>'
        + '<span class="mono" style="opacity:.85">' + w.name + ' · ' + formatDim(g.W, u, true) + ' × ' + formatDim(g.H, u, true) + ' · ' + plan.packedBoards.length + ' boards</span>'
        + issuePills
        + '</div><span style="font-size:10.5px;white-space:nowrap">' + (showCodeDetails ? (zh ? '收起校核 ▴' : 'Hide Checks ▴') : (zh ? '展开校核 ▾' : 'Check Details ▾')) + '</span></div>'
        + (showCodeDetails ? '<div class="code-details">' + ck.checks.map(c =>
          '<div class="code-check-item ' + (c.st === 'pass' ? '' : ('is-' + c.st)) + '">'
          + '<div class="code-check-top"><span style="display:inline-flex;align-items:center;gap:5px"><span class="dot ' + c.st + '"></span><strong>' + c.lbl + '</strong></span><span class="mono">' + c.act + '</span></div>'
          + '<div class="code-check-bot"><span style="opacity:.75">' + c.req + '</span><button class="src-tag ' + c.st + '" onclick="event.stopPropagation();highlightCell(\'' + c.cell + '\')">← ' + c.src + '</button></div></div>'
        ).join('') + '</div>' : '')
        + '</div>';
    }

    const stg = document.getElementById('wp-stage-mount');
    if (stg) {
      if (wpViewTab === '2d') {
        if (!document.getElementById('active-cad-svg') || stg.getAttribute('data-mode') !== '2d') {
          stg.setAttribute('data-mode', '2d');
          stg.innerHTML = '<div class="stage-canvas" id="stage-canvas">'
            + '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:10.5px;color:#475569;flex-wrap:wrap;gap:4px">'
            + '<span class="mono" style="font-weight:800;color:var(--blue)">' + w.name.toUpperCase() + ' · ' + (w.isStaircase ? (zh ? '楼梯斜墙立面图' : 'RAKED STAIRCASE ELEVATION') : (zh ? '平面护墙立面图' : 'FLAT WALL ELEVATION')) + '</span>'
            + '<span>' + (zh ? '💡 拖拽分栏/板条/边距/障碍物 (24mm磁吸) · 方向键微调 · Ctrl+D复制 · 点击外围尺寸改值' : '💡 Drag dividers/obstacles (24mm snap) · Arrows nudge · Ctrl+D dup · Click outer dims to edit') + '</span>'
            + '</div>'
            + '<div id="wp-snap-toast" class="wp-snap-toast"></div>'
            + '<div id="wp-warn-banner" class="wp-warn-banner"></div>'
            + '<svg id="active-cad-svg" class="cad-svg" style="width:100%;max-height:540px;height:auto;display:block;touch-action:none" preserveAspectRatio="xMidYMid meet" onmousemove="if(typeof onSvgMove===\'function\')onSvgMove(event)" onmouseleave="if(typeof onSvgLeave===\'function\')onSvgLeave()" onclick="if(typeof onSvgClick===\'function\')onSvgClick(event)"></svg>'
            + '<div id="mag-loupe-mount"></div>'
            + '</div>';
          if (typeof attachMagnifierEvents === 'function') attachMagnifierEvents();
          bindSvgDrag();
        }
        render2D();
      } else if (wpViewTab === '3d') {
        if (!document.getElementById('wp-canvas-3d') || stg.getAttribute('data-mode') !== '3d') {
          stg.setAttribute('data-mode', '3d');
          gl = null;
          stg.innerHTML = '<div class="wp-3d-wrap">'
            + '<div class="wp-3d-bar">'
            + '<div style="display:flex;gap:5px;flex-wrap:wrap">'
            + '<button class="ctrl-btn" onclick="WPStudio.camPreset(\'front\')">' + (zh ? '正视' : 'Front') + '</button>'
            + '<button class="ctrl-btn" onclick="WPStudio.camPreset(\'iso-left\')">' + (zh ? '左轴测' : 'Iso Left') + '</button>'
            + '<button class="ctrl-btn" onclick="WPStudio.camPreset(\'iso-right\')">' + (zh ? '右轴测' : 'Iso Right') + '</button>'
            + '<button class="ctrl-btn" id="wp-btn-3dsizes" onclick="WPStudio.toggle3DSizes()">Sizes: ' + (show3DSizes ? 'ON' : 'OFF') + '</button>'
            + '</div>'
            + '<div class="wp-3d-hint">' + (zh ? '左键旋转 · Shift/右键平移 · 滚轮缩放 · 真中空洞口 & 橡木楼梯' : 'Drag Orbit · Shift/Right-Drag Pan · Scroll Zoom') + '</div>'
            + '</div>'
            + '<canvas id="wp-canvas-3d"></canvas>'
            + '<svg id="wp-hud-3d-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></svg>'
            + '<div id="wp-webgl-fallback" class="wp-webgl-fb"><div style="font-size:15px;font-weight:800;color:var(--blue)">3D WebGL Preview Unavailable in This Browser Context</div><div style="font-size:12px;max-width:420px">Your embedded viewer does not expose a hardware/software WebGL context. All 2D Elevation, FFD Nesting, Build Pack and Complete PDF features work at 100% precision.</div><button class="pill-btn orange-solid" onclick="WPStudio.setViewTab(\'2d\')">← Back to 2D Elevation</button></div>'
            + '</div>';
          bind3DEvents();
          camDist = Math.max(g.W, g.H) * (g.isStaircase ? 1.66 : 1.54);
        }
        render3D();
        updateMagnifierOnly();
      } else if (wpViewTab === 'nesting') {
        const nest = buildNestingSvg(plan);
        stg.setAttribute('data-mode', 'nesting');
        stg.innerHTML = '<div class="stage-canvas" id="stage-canvas">'
          + '<svg id="active-cad-svg" class="cad-svg" viewBox="0 0 ' + nest.vbW + ' ' + nest.vbH + '" style="width:100%;max-height:540px;height:auto;display:block" onmousemove="if(typeof onSvgMove===\'function\')onSvgMove(event)" onmouseleave="if(typeof onSvgLeave===\'function\')onSvgLeave()" onclick="if(typeof onSvgClick===\'function\')onSvgClick(event)">' + nest.innerSvg + '</svg>'
          + '<div id="mag-loupe-mount"></div></div>';
        lastStageRender = nest;
        if (typeof attachMagnifierEvents === 'function') attachMagnifierEvents();
        updateMagnifierOnly();
      } else if (wpViewTab === 'buildpack') {
        stg.setAttribute('data-mode', 'buildpack');
        stg.innerHTML = buildBuildPackHtml(w, g, plan, ck);
        updateMagnifierOnly();
      }
    }

    const rMount = document.getElementById('wp-results-mount');
    if (rMount) {
      if (wpResultTab === 'specs') {
        const theta = w.isStaircase ? (Math.atan2(w.staircase.stepHeightMm, Math.max(1, w.staircase.stepDepthMm)) * 180 / Math.PI) : 0;
        const rows = [
          [zh ? '墙面总尺寸' : 'Wall Dimensions', formatDim(g.W, u, true) + ' × ' + formatDim(g.H, u, true)],
          [zh ? '护墙模式' : 'Panelling Mode', w.plainWall ? (zh ? '留白墙' : 'Plain Wall') : w.isStaircase ? (w.isBoardBatten ? 'Staircase B&B' : 'Staircase Framed') : w.isBoardBatten ? 'Board & Batten' : ('Framed (' + w.placement + ')')],
          [zh ? '四周边距' : '4-Side Margins', 'T' + formatDim(w.margins.topMm) + ' / B' + formatDim(w.margins.bottomMm) + ' / L' + formatDim(w.margins.leftMm) + ' / R' + formatDim(w.margins.rightMm) + ' ' + u],
          [zh ? '列距 / 行距' : 'Col / Row Gaps', formatDim(w.margins.colGapMm, u, true) + ' / ' + formatDim(w.margins.rowGapMm, u, true)],
          [zh ? '护墙条宽' : 'Batten / Strip Width', formatDim(w.isBoardBatten ? w.boardBatten.stripWidthMm : w.battenWidthMm, u, true)],
          [zh ? '腰线 (Chair Rail)' : 'Chair Rail / Dado', w.chairRail.enabled ? (formatDim(w.isStaircase ? w.chairRail.aboveStepsMm : w.chairRail.heightMm, u, true) + ' · W' + formatDim(w.chairRail.widthMm, u, true) + ' · Gap ' + formatDim(w.chairRail.gapMm, u, true)) : (zh ? '已关闭' : 'Disabled')],
          [zh ? '踢脚线与斜裙板' : 'Baseboard & String', (w.baseboard.enabled ? 'Base ' + formatDim(w.baseboard.heightMm, u, true) : 'No Base') + (w.isStaircase && w.staircase.stairString.enabled ? (' · String ' + formatDim(w.staircase.stairString.showAboveStepsMm, u, true)) : '')],
          [zh ? '双层内框' : 'Inner Raised Moulding', w.innerPanels.enabled ? ('W ' + formatDim(w.innerPanels.battenWidthMm, u, true) + ' · Gap ' + formatDim(w.innerPanels.gapMm, u, true)) : (zh ? '单层框' : 'Off')],
          [zh ? '锯切角度参考' : 'Saw Mitre Angles', w.isStaircase ? ('Ends ' + theta.toFixed(1) + '° · Knee ' + (theta / 2).toFixed(1) + '°') : '90° Square / 45° Mitre'],
          [zh ? '开料与估算成本' : 'Stock & Est. Cost', plan.packedBoards.length + ' × ' + formatDim(project.cutSettings.stockLengthMm, u, true) + ' · $' + (plan.totalCost || 0).toFixed(2) + ' (' + (plan.wastePct || 0).toFixed(1) + '% waste)']
        ];
        rMount.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:6px">'
          + rows.map(([k, v]) => '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 9px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:6px;font-size:11px"><span style="color:#475569;font-weight:600">' + k + '</span><span class="mono" style="font-weight:800;color:var(--text)">' + v + '</span></div>').join('')
          + '</div>';
      } else {
        const grouped = plan.grouped || [];
        rMount.innerHTML = '<div style="overflow-x:auto"><table class="data-table"><thead><tr><th>' + (zh ? '构件' : 'Component') + '</th><th>' + (zh ? '截面' : 'Profile') + '</th><th>' + (zh ? '下料长' : 'Cut Length') + '</th><th>' + (zh ? '端面角' : 'Ends') + '</th><th>' + (zh ? '数量' : 'Qty') + '</th><th>' + (zh ? '小计' : 'Subtotal') + '</th></tr></thead><tbody>'
          + grouped.map(gr => '<tr><td><strong>' + gr.category + '</strong></td><td class="mono">' + formatDim(gr.profileMm, u, true) + '</td><td class="mono" style="color:var(--blue);font-weight:800">' + formatDim(gr.lengthMm, u, true) + '</td><td class="mono">' + gr.ends + '</td><td class="mono" style="font-weight:800">×' + gr.qty + '</td><td class="mono">' + ((gr.lengthMm * gr.qty) / 1000).toFixed(2) + ' m</td></tr>').join('')
          + '</tbody></table></div>';
      }
    }
  }

  function renderPaintPop() {
    const pop = document.getElementById('wp-paint-pop');
    if (!pop) return;
    const zh = project.lang === 'zh';
    const cur = project.paint[paintTarget];
    pop.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">'
      + '<strong style="font-size:12px">' + (zh ? '油漆配色方案 (12色 + 自定义)' : 'Paint Colours (12 + Custom)') + '</strong>'
      + '<button class="ctrl-btn" style="height:20px" onclick="WPStudio.togglePaint()">✕</button></div>'
      + '<div class="seg-group" style="width:100%">'
      + '<button class="seg-item ' + (paintTarget === 'wall' ? 'active' : '') + '" style="flex:1" onclick="WPStudio.setPaintTarget(\'wall\')">' + (zh ? '墙面底色' : 'Wall Paint') + '</button>'
      + '<button class="seg-item ' + (paintTarget === 'battens' ? 'active' : '') + '" style="flex:1" onclick="WPStudio.setPaintTarget(\'battens\')">' + (zh ? '护墙线条' : 'Moulding') + '</button></div>'
      + '<div class="wp-swatch-grid">' + PAINT_SWATCHES.map(sw => '<button class="wp-swatch-btn ' + (cur.toLowerCase() === sw.hex.toLowerCase() ? 'active' : '') + '" onclick="WPStudio.pickSwatch(\'' + sw.hex + '\')"><span class="wp-swatch-dot" style="background:' + sw.hex + '"></span><span>' + sw.name + '</span></button>').join('') + '</div>'
      + '<div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #E2E8F0;padding-top:7px">'
      + '<span style="font-size:10.5px;font-weight:700">' + (zh ? '自定义色盘' : 'Custom Hex') + '</span>'
      + '<label style="display:flex;align-items:center;gap:6px"><input type="color" value="' + cur + '" oninput="WPStudio.setCustomPaint(this.value)" style="width:28px;height:22px;border:none;cursor:pointer"/><span class="mono" style="font-size:10.5px;font-weight:700" id="wp-custom-hex">' + cur + '</span></label></div>';
  }

  function renderTemplates() {
    const w = getActiveWall(), zh = project.lang === 'zh';
    const title = document.getElementById('wp-tpl-title');
    const sub = document.getElementById('wp-tpl-sub');
    const tabs = document.getElementById('wp-tpl-tabs');
    const grid = document.getElementById('wp-tpl-grid');
    if (!grid) return;
    if (w.isStaircase) {
      title.textContent = zh ? '楼梯斜墙模板库 (10 款)' : 'Staircase Templates (10)';
      sub.textContent = zh ? '全模式支持四周边距、分区列数与上墙画廊微调' : 'All margins, zone columns & upper gallery remain adjustable';
      tabs.innerHTML = '';
      if (!pendingTemplateId || !STAIRCASE_TEMPLATES.some(x => x.id === pendingTemplateId)) pendingTemplateId = STAIRCASE_TEMPLATES[0].id;
      grid.innerHTML = STAIRCASE_TEMPLATES.map(tpl => '<button class="wp-tpl-card ' + (tpl.id === pendingTemplateId ? 'selected' : '') + '" onclick="WPStudio.selectTpl(\'' + tpl.id + '\')" ondblclick="WPStudio.applyTplNow(\'' + tpl.id + '\')">'
        + '<div class="wp-tpl-thumb">' + buildStairTemplateThumbSVG(tpl) + '</div>'
        + '<div style="font-size:11.5px;font-weight:800">' + (zh ? tpl.nameZh : tpl.nameEn) + ' <span class="badge badge-blue" style="font-size:9px">' + tpl.badge + '</span></div>'
        + '<div style="font-size:10px;color:#64748B">' + (zh ? tpl.descZh : tpl.descEn) + '</div></button>').join('');
    } else {
      title.textContent = zh ? '平面墙护墙模板库 (35 款)' : 'Flat Wall Panelling Templates (35)';
      sub.textContent = zh ? '开启「楼梯斜墙」模式可切换至 10 款楼梯专属模板' : 'Switch to Staircase mode for 10 dedicated staircase templates';
      const cats = ['All', 'Board & Batten', 'Simple Grids', 'Classic', 'Creative'];
      tabs.innerHTML = cats.map(c => '<button class="seg-item ' + (c === activeTplCategory ? 'active' : '') + '" style="padding:2px 7px;font-size:10px" onclick="WPStudio.setTplCat(\'' + c + '\')">' + c + '</button>').join('');
      const list = activeTplCategory === 'All' ? FLAT_TEMPLATES : FLAT_TEMPLATES.filter(x => x.category === activeTplCategory);
      if (!pendingTemplateId || !list.some(x => x.id === pendingTemplateId)) pendingTemplateId = list[0].id;
      grid.innerHTML = list.map(tpl => '<button class="wp-tpl-card ' + (tpl.id === pendingTemplateId ? 'selected' : '') + '" onclick="WPStudio.selectTpl(\'' + tpl.id + '\')" ondblclick="WPStudio.applyTplNow(\'' + tpl.id + '\')">'
        + '<div class="wp-tpl-thumb">' + buildFlatTemplateThumbSVG(tpl) + '</div>'
        + '<div style="font-size:11.5px;font-weight:800">' + tpl.name + '</div>'
        + '<div style="font-size:10px;color:#64748B">' + tpl.desc + '</div></button>').join('');
    }
  }

  function renderWizard() {
    const w = getActiveWall(), st = w.staircase, u = project.unit, zh = project.lang === 'zh';
    const cosT = st.stepDepthMm / Math.hypot(st.stepDepthMm, st.stepHeightMm);
    const strVert = Math.round(st.stairString.showAboveStepsMm / Math.max(0.1, cosT));
    const title = document.getElementById('wp-wiz-title');
    const body = document.getElementById('wp-wiz-body');
    const back = document.getElementById('wp-wiz-back');
    const next = document.getElementById('wp-wiz-next');
    if (!body) return;
    title.textContent = zh ? ('🧭 6 步楼梯现场测量向导 · 步骤 ' + wizardStep + ' / 6') : ('🧭 6-Step Staircase Wizard · Step ' + wizardStep + ' / 6');
    back.style.visibility = wizardStep === 1 ? 'hidden' : 'visible';
    next.textContent = wizardStep === 6 ? (zh ? '✓ 开始设计' : '✓ Start Designing') : (zh ? '下一步 →' : 'Next →');
    if (wizardStep === 1) {
      body.innerHTML = '<div style="font-weight:800;margin-bottom:10px">' + (zh ? '1. 面对这面墙站立，楼梯向哪一侧爬升？' : '1. Facing this wall, which way do the stairs rise?') + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
        + '<button class="wp-wiz-choice ' + (st.direction === 'left' ? 'active' : '') + '" onclick="WPStudio.setStair(\'direction\',\'left\',false);WPStudio.renderWizard()">↖ ' + (zh ? '向左上方爬升 (Up-Left)' : 'Rise Up-Left') + '</button>'
        + '<button class="wp-wiz-choice ' + (st.direction === 'right' ? 'active' : '') + '" onclick="WPStudio.setStair(\'direction\',\'right\',false);WPStudio.renderWizard()">' + (zh ? '向右上方爬升 (Up-Right)' : 'Rise Up-Right') + ' ↗</button></div>';
    } else if (wizardStep === 2) {
      body.innerHTML = '<div style="font-weight:800;margin-bottom:10px">' + (zh ? '2. 单级踏步高度与深度 (' + u + ')' : '2. Single Step Rise & Tread Depth (' + u + ')') + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
        + '<label class="wp-num-wrap"><span>' + (zh ? '踏步高度' : 'Step Rise') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(st.stepHeightMm) + '" onchange="WPStudio.setStairStr(\'stepHeightMm\',this.value,100,280)"/></label>'
        + '<label class="wp-num-wrap"><span>' + (zh ? '踏步深度' : 'Step Depth') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(st.stepDepthMm) + '" onchange="WPStudio.setStairStr(\'stepDepthMm\',this.value,140,420)"/></label></div>';
    } else if (wizardStep === 3) {
      body.innerHTML = '<div style="font-weight:800;margin-bottom:10px">' + (zh ? '3. 贴墙共有多少级踏步？' : '3. Total Number of Steps Along Wall') + '</div>'
        + '<div style="display:flex;align-items:center;gap:10px"><button class="ctrl-btn" style="height:30px;width:34px" onclick="WPStudio.setStair(\'steps\',Math.max(2,' + (st.steps - 1) + '),false);WPStudio.renderWizard()">−</button>'
        + '<input class="wp-num-inp" style="height:30px;width:90px;text-align:center;font-size:14px" type="number" min="2" max="26" value="' + st.steps + '" onchange="WPStudio.setStair(\'steps\',Math.max(2,Math.min(26,Number(this.value)||13)),false)"/>'
        + '<button class="ctrl-btn" style="height:30px;width:34px" onclick="WPStudio.setStair(\'steps\',Math.min(26,' + (st.steps + 1) + '),false);WPStudio.renderWizard()">+</button></div>';
    } else if (wizardStep === 4) {
      body.innerHTML = '<div style="font-weight:800;margin-bottom:10px">' + (zh ? '4. 下平台、上平台墙宽与上平台层高 (' + u + ')' : '4. Landing Widths & Upper Ceiling Height (' + u + ')') + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">'
        + '<label class="wp-num-wrap"><span>' + (zh ? '下平台宽' : 'Before') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(st.wallBeforeMm) + '" onchange="WPStudio.setStairStr(\'wallBeforeMm\',this.value,0,5000)"/></label>'
        + '<label class="wp-num-wrap"><span>' + (zh ? '上平台宽' : 'After') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(st.wallAfterMm) + '" onchange="WPStudio.setStairStr(\'wallAfterMm\',this.value,0,5000)"/></label>'
        + '<label class="wp-num-wrap"><span>' + (zh ? '上层高' : 'Land Ceil') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(st.landingCeilingMm) + '" onchange="WPStudio.setStairStr(\'landingCeilingMm\',this.value,1200,5500)"/></label></div>';
    } else if (wizardStep === 5) {
      body.innerHTML = '<div style="font-weight:800;margin-bottom:10px">' + (zh ? '5. 墙面底部既有收口板配置' : '5. Existing Bottom Trim & Stair String') + '</div>'
        + '<div style="display:flex;flex-direction:column;gap:8px">'
        + '<label class="wp-wiz-choice" style="display:flex;justify-content:space-between;align-items:center"><span>' + (zh ? '楼梯斜裙板 (Stair String)' : 'Stair Stringer Moulding') + '</span><input type="checkbox" ' + (st.stairString.enabled ? 'checked' : '') + ' onchange="WPStudio.setString(\'enabled\',this.checked,false)"/></label>'
        + '<label class="wp-wiz-choice" style="display:flex;justify-content:space-between;align-items:center"><span>' + (zh ? '上下平台踢脚线 (Baseboard)' : 'Landing Baseboard') + '</span><input type="checkbox" ' + (w.baseboard.enabled ? 'checked' : '') + ' onchange="WPStudio.setBase(\'enabled\',this.checked,false)"/></label></div>';
    } else {
      body.innerHTML = '<div style="font-weight:800;margin-bottom:10px">' + (zh ? '6. 斜裙板露出与踢脚线齐平汇入 (' + u + ')' : '6. Stair String Show & Baseboard Alignment (' + u + ')') + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">'
        + '<label class="wp-num-wrap"><span>' + (zh ? '斜裙板法向露出' : 'String Show') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(st.stairString.showAboveStepsMm) + '" onchange="WPStudio.setStringStr(\'showAboveStepsMm\',this.value,10,280);WPStudio.renderWizard()"/></label>'
        + '<label class="wp-num-wrap"><span>' + (zh ? '踢脚线高度' : 'Baseboard H') + '</span><input class="wp-num-inp" style="height:30px;font-size:12px" value="' + formatDim(w.baseboard.heightMm) + '" onchange="WPStudio.setBaseStr(\'heightMm\',this.value,20,500)"/></label></div>'
        + '<button class="pill-btn active" style="width:100%" onclick="WPStudio.matchStairString();WPStudio.renderWizard()">⚡ ' + (zh ? '一键对齐斜裙板铅垂高度 (' : 'Match Stair String Vertical Height (') + formatDim(strVert, u, true) + ')</button>';
    }
  }

  // ===== KEYBOARD SHORTCUTS (Arrows 10/50/1mm, Ctrl+C/V/D, Del, Ctrl+Z/Shift+Z) =====
  if (!window._wpKeyBound) {
    window._wpKeyBound = true;
    window.addEventListener('keydown', e => {
      if (typeof activeTool !== 'undefined' && activeTool !== 'wall-panel-planner') return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') {
        e.preventDefault();
        if (e.shiftKey) window.WPStudio.redo(); else window.WPStudio.undo();
        return;
      }
      const w = getActiveWall();
      const obs = (w.obstacles || []).find(o => o.id === selectedObstacleId);
      if ((e.ctrlKey || e.metaKey) && k === 'c' && obs) {
        e.preventDefault();
        clipboardObs = JSON.parse(JSON.stringify(obs));
        showSnapToast(project.lang === 'zh' ? '✓ 已复制障碍物 (Ctrl+V 粘贴)' : '✓ Obstacle copied (Ctrl+V to paste)');
        return;
      }
      if ((e.ctrlKey || e.metaKey) && k === 'v' && clipboardObs) {
        e.preventDefault();
        mutate(() => {
          const nw = JSON.parse(JSON.stringify(clipboardObs));
          nw.id = uid();
          nw.xMm = Math.round(nw.xMm + 60);
          w.obstacles.push(nw);
          selectedObstacleId = nw.id;
        }, true);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && k === 'd' && obs) {
        e.preventDefault();
        mutate(() => {
          const nw = JSON.parse(JSON.stringify(obs));
          nw.id = uid();
          nw.xMm = Math.round(nw.xMm + 60);
          w.obstacles.push(nw);
          selectedObstacleId = nw.id;
        }, true);
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && obs) {
        e.preventDefault();
        window.WPStudio.delObs(obs.id);
        return;
      }
      if (obs && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 50 : e.altKey ? 1 : 10;
        const g = computeWallGeometry(w);
        mutate(() => {
          if (e.key === 'ArrowLeft') obs.xMm = Math.max(0, Math.round(obs.xMm - step));
          if (e.key === 'ArrowRight') obs.xMm = Math.min(Math.max(0, g.W - obs.widthMm), Math.round(obs.xMm + step));
          if (e.key === 'ArrowUp') obs.yFromFloorMm = Math.min(Math.max(0, g.H - obs.heightMm), Math.round(obs.yFromFloorMm + step));
          if (e.key === 'ArrowDown') obs.yFromFloorMm = Math.max(0, Math.round(obs.yFromFloorMm - step));
        }, false);
      }
    });
    document.addEventListener('click', () => {
      const p = document.getElementById('wp-paint-pop');
      if (p) p.classList.remove('open');
    });
  }

  window.WPStudio = {
    buildShell,
    mountShell() { updateOutputsOnly(); },
    updateOutputsOnly,
    syncUnit(u) { if (project.unit !== u) { project.unit = u; saveLocal(); } },
    setUnit(u) {
      project.unit = u;
      if (typeof unitSystem !== 'undefined') unitSystem = (u === 'in' ? 'imperial' : 'metric');
      saveLocal();
      renderFull();
    },
    getProject() { return project; },
    getActiveGeom() { return computeWallGeometry(getActiveWall()); },
    getCutPlan() { return computeProjectCutPlan(); },
    getChecks() { const w = getActiveWall(); const g = computeWallGeometry(w); return computeChecks(w, g, computeProjectCutPlan()); },
    getLast2DSvg() { return last2DSvgData; },
    getNestingSvg() { return buildNestingSvg(computeProjectCutPlan()); },
    setViewTab(tab) { wpViewTab = tab; currentView = tab; magPinned = false; magHovering = false; renderFull(); },
    setResTab(tab) { wpResultTab = tab; renderFull(); },
    camPreset(m) { setCamPreset(m); },
    toggle3DSizes() { show3DSizes = !show3DSizes; const b = document.getElementById('wp-btn-3dsizes'); if (b) b.textContent = 'Sizes: ' + (show3DSizes ? 'ON' : 'OFF'); render3D(); },
    toggleLang() { project.lang = project.lang === 'zh' ? 'en' : 'zh'; saveLocal(); renderFull(); },
    toggleSnap() { project.magneticSnap = !project.magneticSnap; saveLocal(); renderFull(); },
    undo() { if (!undoStack.length) return; redoStack.push(JSON.stringify(project)); project = JSON.parse(undoStack.pop()); saveLocal(); renderFull(); },
    redo() { if (!redoStack.length) return; undoStack.push(JSON.stringify(project)); project = JSON.parse(redoStack.pop()); saveLocal(); renderFull(); },
    resetDefaults() {
      const lang = project.lang, un = project.unit;
      mutate(() => { project = createDefaultProject(); project.lang = lang; project.unit = un; if (project.walls && project.walls[0]) { project.walls[0].isStaircase = true; project.walls[0].isBoardBatten = false; project.roomMode = false; } selectedObstacleId = null; }, true);
    },
    selectWall(id) { project.activeWallId = id; selectedObstacleId = null; saveLocal(); renderFull(); },
    renameWall(id) {
      const w = project.walls.find(x => x.id === id);
      if (!w) return;
      const nn = window.prompt(project.lang === 'zh' ? '重命名墙面:' : 'Rename wall:', w.name);
      if (nn && nn.trim()) mutate(() => { w.name = nn.trim().slice(0, 24); }, true);
    },
    addWall() {
      mutate(() => {
        const sides = ['top', 'right', 'bottom', 'left'];
        const nw = createDefaultWall('Wall ' + (project.walls.length + 1), 3000, getActiveWall().heightMm, sides[project.walls.length % 4]);
        project.walls.push(nw); project.activeWallId = nw.id;
      }, true);
    },
    removeWall(id) {
      if (project.walls.length <= 1) return;
      mutate(() => { project.walls = project.walls.filter(w => w.id !== id); project.activeWallId = project.walls[0].id; }, true);
    },
    toggleRoom(on) {
      mutate(() => {
        if (getActiveWall().isStaircase) { project.roomMode = false; return; }
        project.roomMode = !!on;
        if (project.roomMode && project.walls.length < 4) {
          const sides = ['top', 'right', 'bottom', 'left'];
          const used = new Set(project.walls.map(w => w.roomSide));
          let idx = project.walls.length + 1;
          for (const s of sides) if (!used.has(s)) project.walls.push(createDefaultWall('Wall ' + (idx++), (s === 'right' || s === 'left') ? 2600 : 3000, project.walls[0].heightMm, s));
        }
      }, true);
    },
    selectRoomSide(side) {
      const target = project.walls.find(w => w.roomSide === side);
      if (target) { project.activeWallId = target.id; selectedObstacleId = null; saveLocal(); renderFull(); }
      else mutate(() => { getActiveWall().roomSide = side; }, true);
    },
    setSameHeight(on) {
      mutate(() => {
        project.sameHeightAllWalls = !!on;
        if (on) { const h = getActiveWall().heightMm; project.walls.forEach(w => { w.heightMm = h; }); }
      }, true);
    },
    setMode(m) {
      mutate(() => {
        const w = getActiveWall();
        if (m === 'framed') { w.isStaircase = false; w.isBoardBatten = false; if (w.margins.bottomMm === 0) { w.margins.bottomMm = w.margins.colGapMm || 100; w.baseboard.gapAboveMm = w.margins.bottomMm; } }
        else if (m === 'board-batten') { w.isStaircase = false; w.isBoardBatten = true; w.margins.bottomMm = 0; w.baseboard.gapAboveMm = 0; }
        else if (m === 'staircase') { w.isStaircase = true; w.isBoardBatten = false; project.roomMode = false; }
      }, true);
    },
    toggleBB(on) {
      mutate(() => {
        const w = getActiveWall();
        w.isBoardBatten = !!on;
        if (w.isBoardBatten) { w.margins.bottomMm = 0; w.baseboard.gapAboveMm = 0; }
        else if (w.margins.bottomMm === 0) { w.margins.bottomMm = w.margins.colGapMm || 100; w.baseboard.gapAboveMm = w.margins.bottomMm; }
      }, true);
    },
    setPlacement(pl) {
      mutate(() => {
        const w = getActiveWall();
        w.placement = pl;
        if (pl === 'full' && w.chairRail.enabled) {
          if (!w.rows.some(r => r.zone === 'above')) w.rows.unshift(makeRow('above', 4, 1));
          if (!w.rows.some(r => r.zone === 'below')) w.rows.push(makeRow('below', 4, 1));
        } else if (pl === 'lower' && !w.rows.some(r => r.zone === 'below')) w.rows.push(makeRow('below', 4, 1));
        else if (pl === 'upper' && !w.rows.some(r => r.zone === 'above')) w.rows.unshift(makeRow('above', 4, 1));
      }, true);
    },
    slideWall(k, v) {
      const w = getActiveWall();
      w[k] = v;
      if (k === 'heightMm' && project.sameHeightAllWalls) project.walls.forEach(x => { x.heightMm = v; });
      saveLocal(); updateOutputsOnly();
    },
    setWallField(k, v, rebuild) {
      mutate(() => {
        const w = getActiveWall(); w[k] = v;
        if (k === 'heightMm' && project.sameHeightAllWalls) project.walls.forEach(x => { x.heightMm = v; });
      }, rebuild);
    },
    setWallDimStr(k, str, lo, hi) {
      const v = parseDim(str);
      if (Number.isFinite(v)) this.setWallField(k, Math.max(lo, Math.min(hi, v)), false);
      else renderFull();
    },
    setMarginLock(on) { mutate(() => { getActiveWall().margins.locked = !!on; }, true); },
    setMargin(k, v) { mutate(() => { setMarginField(getActiveWall(), k, v); }, true); },
    setMarginStr(k, str) {
      const v = parseDim(str);
      if (Number.isFinite(v)) mutate(() => { setMarginField(getActiveWall(), k, Math.max(0, Math.min(2500, v))); }, true);
      else renderFull();
    },
    evenSingleRow(id) {
      mutate(() => { const r = getActiveWall().rows.find(x => x.id === id); if (r) r.colWeights = Array(r.cols).fill(1 / r.cols); }, false);
      showSnapToast(project.lang === 'zh' ? '✓ 当前行各列已平均等宽' : '✓ Row columns equalized');
    },
    stepRow(id, delta) { mutate(() => { const r = getActiveWall().rows.find(x => x.id === id); if (!r) return; r.cols = Math.max(1, Math.min(12, r.cols + delta)); r.colWeights = Array(r.cols).fill(1 / r.cols); }, true); },
    delRow(id) { mutate(() => { const w = getActiveWall(); if (w.rows.length > 1) w.rows = w.rows.filter(r => r.id !== id); }, true); },
    addRow(zone) { mutate(() => { const w = getActiveWall(); if (zone === 'above') w.rows.unshift(makeRow('above', 4, 1)); else w.rows.push(makeRow(zone || 'below', 4, 1)); }, true); },
    slideBB(k, v) { getActiveWall().boardBatten[k] = v; saveLocal(); updateOutputsOnly(); },
    setBB(k, v, rebuild) { mutate(() => { getActiveWall().boardBatten[k] = v; }, rebuild); },
    setBBStr(k, str, lo, hi) { const v = parseDim(str); if (Number.isFinite(v)) mutate(() => { getActiveWall().boardBatten[k] = Math.max(lo, Math.min(hi, v)); }, false); else renderFull(); },
    setBBRailsMaster(on) {
      mutate(() => {
        const bb = getActiveWall().boardBatten;
        bb.railsEnabled = !!on;
        if (bb.railsEnabled && !bb.topRail && !bb.bottomRail) { bb.topRail = true; bb.bottomRail = true; }
      }, true);
    },
    stepBB(k, d, lo, hi) { mutate(() => { const bb = getActiveWall().boardBatten; bb[k] = Math.max(lo, Math.min(hi, bb[k] + d)); if (k === 'verticalCount') bb.gapWeights = null; }, true); },
    slideStair(k, v) { getActiveWall().staircase[k] = v; saveLocal(); updateOutputsOnly(); },
    setStair(k, v, rebuild) { mutate(() => { getActiveWall().staircase[k] = v; }, rebuild); },
    setStairStr(k, str, lo, hi) { const v = parseDim(str); if (Number.isFinite(v)) mutate(() => { getActiveWall().staircase[k] = Math.max(lo, Math.min(hi, v)); }, false); else renderFull(); },
    setStairFlightCols(n) {
      mutate(() => {
        const st = getActiveWall().staircase;
        st.colsFlight = Math.max(1, Math.min(10, n));
        st.bands.forEach(b => { b.colWeights = Array(st.colsFlight).fill(1 / st.colsFlight); });
      }, false);
    },
    stepUpperCols(d) {
      mutate(() => {
        const st = getActiveWall().staircase;
        st.upperFlightCols = Math.max(1, Math.min(10, (st.upperFlightCols || 3) + d));
        st.upperColWeights = Array(st.upperFlightCols).fill(1 / st.upperFlightCols);
      }, true);
    },
    evenSingleBand(id) {
      mutate(() => { const b = getActiveWall().staircase.bands.find(x => x.id === id); if (b) b.colWeights = Array(b.cols).fill(1 / b.cols); }, false);
      showSnapToast(project.lang === 'zh' ? '✓ 当前分带已自动均分列宽' : '✓ Band columns equalized');
    },
    stepBand(id, d) { mutate(() => { const b = getActiveWall().staircase.bands.find(x => x.id === id); if (!b) return; b.cols = Math.max(1, Math.min(12, b.cols + d)); b.colWeights = Array(b.cols).fill(1 / b.cols); }, true); },
    delBand(id) { mutate(() => { const st = getActiveWall().staircase; if (st.bands.length > 1) st.bands = st.bands.filter(b => b.id !== id); }, true); },
    addBand() { mutate(() => { const bands = getActiveWall().staircase.bands; if (bands.length < 2) { bands[0].weight = 0.5; bands.push(makeBand(bands[0].cols, 0.5)); } }, true); },
    slideRail(k, v) { getActiveWall().chairRail[k] = v; saveLocal(); updateOutputsOnly(); },
    setRail(k, v, rebuild) { mutate(() => { getActiveWall().chairRail[k] = v; }, rebuild); },
    setRailStr(k, str, lo, hi) { const v = parseDim(str); if (Number.isFinite(v)) mutate(() => { getActiveWall().chairRail[k] = Math.max(lo, Math.min(hi, v)); }, false); else renderFull(); },
    slideBase(k, v) { getActiveWall().baseboard[k] = v; saveLocal(); updateOutputsOnly(); },
    setBase(k, v, rebuild) { mutate(() => { getActiveWall().baseboard[k] = v; }, rebuild); },
    setBaseStr(k, str, lo, hi) { const v = parseDim(str); if (Number.isFinite(v)) mutate(() => { getActiveWall().baseboard[k] = Math.max(lo, Math.min(hi, v)); }, false); else renderFull(); },
    matchStairString() {
      mutate(() => {
        const w = getActiveWall(), st = w.staircase;
        const cosT = st.stepDepthMm / Math.hypot(st.stepDepthMm, st.stepHeightMm);
        w.baseboard.enabled = true;
        w.baseboard.heightMm = Math.round(st.stairString.showAboveStepsMm / Math.max(0.1, cosT));
      }, true);
      showSnapToast(project.lang === 'zh' ? '✓ 踢脚线已齐平汇入楼梯斜裙板' : '✓ Baseboard matched to stair string');
    },
    slideInner(k, v) { getActiveWall().innerPanels[k] = v; saveLocal(); updateOutputsOnly(); },
    setInner(k, v, rebuild) { mutate(() => { getActiveWall().innerPanels[k] = v; }, rebuild); },
    setInnerStr(k, str, lo, hi) { const v = parseDim(str); if (Number.isFinite(v)) mutate(() => { getActiveWall().innerPanels[k] = Math.max(lo, Math.min(hi, v)); }, false); else renderFull(); },
    setString(k, v, rebuild) { mutate(() => { getActiveWall().staircase.stairString[k] = v; }, rebuild); },
    setStringStr(k, str, lo, hi) { const v = parseDim(str); if (Number.isFinite(v)) mutate(() => { getActiveWall().staircase.stairString[k] = Math.max(lo, Math.min(hi, v)); }, true); else renderFull(); },
    addObs(type) {
      const pr = OBSTACLE_PRESETS.find(x => x.type === type) || OBSTACLE_PRESETS[0];
      mutate(() => {
        const w = getActiveWall(), g = computeWallGeometry(w), id = uid();
        w.obstacles.push({ id, type: pr.type, label: pr.label, xMm: Math.max(0, Math.round((g.W - pr.w) / 2)), yFromFloorMm: pr.y, widthMm: Math.min(pr.w, g.W - 80), heightMm: Math.min(pr.h, g.H - 80), treatment: pr.treatment });
        selectedObstacleId = id;
      }, true);
    },
    clearObstacles() { mutate(() => { getActiveWall().obstacles = []; selectedObstacleId = null; }, true); },
    selectObs(id) { selectedObstacleId = id; renderFull(); },
    delObs(id) { mutate(() => { const w = getActiveWall(); w.obstacles = w.obstacles.filter(o => o.id !== id); if (selectedObstacleId === id) selectedObstacleId = w.obstacles[0] ? w.obstacles[0].id : null; }, true); },
    updateObs(id, k, v) { mutate(() => { const o = getActiveWall().obstacles.find(x => x.id === id); if (o) o[k] = v; }, false); },
    updateObsStr(id, k, str) {
      const v = parseDim(str);
      if (Number.isFinite(v) && v >= 0) mutate(() => { const o = getActiveWall().obstacles.find(x => x.id === id); if (o) o[k] = v; }, false);
      else renderFull();
    },
    centerObsX(id) {
      mutate(() => { const w = getActiveWall(), g = computeWallGeometry(w), o = w.obstacles.find(x => x.id === id); if (o) o.xMm = Math.max(0, Math.round((g.W - o.widthMm) / 2)); }, true);
      showSnapToast(project.lang === 'zh' ? '✓ 障碍物已水平居中' : '✓ Obstacle centered');
    },
    snapObsToPanel(id) {
      mutate(() => {
        const w = getActiveWall(), g = computeWallGeometry(w), obs = w.obstacles.find(x => x.id === id);
        if (!obs || !g.frameItems.length) return;
        const ocx = obs.xMm + obs.widthMm / 2, ocy = obs.yFromFloorMm + obs.heightMm / 2;
        let best = g.frameItems[0], bestD = Infinity;
        for (const fi of g.frameItems) {
          const d = Math.hypot(fi.frame.center[0] - ocx, fi.frame.center[1] - ocy);
          if (d < bestD) { bestD = d; best = fi; }
        }
        obs.xMm = Math.max(0, Math.round(best.frame.center[0] - obs.widthMm / 2));
        if (obs.type !== 'door' && obs.type !== 'opening' && obs.type !== 'fireplace') {
          obs.yFromFloorMm = Math.max(0, Math.round(best.frame.center[1] - obs.heightMm / 2));
        }
      }, true);
      showSnapToast(project.lang === 'zh' ? '✓ 已贴齐最近面板几何中心' : '✓ Snapped to nearest panel center');
    },
    setCut(k, v) { project.cutSettings[k] = v; saveLocal(); updateOutputsOnly(); },
    evenCols: () => { actionEvenCols(); renderFull(); },
    evenRows: () => { actionEvenRows(); renderFull(); },
    equalMargins: () => { actionEqualMargins(); renderFull(); },
    plumbAlign: () => { actionPlumbAlign(); renderFull(); },
    mirrorSym: () => { actionMirrorSymmetry(); renderFull(); },
    centerMargins: () => { actionCenterMargins(); renderFull(); },
    openTemplates() { renderTemplates(); document.getElementById('wp-modal-templates').classList.add('open'); },
    setTplCat(c) { activeTplCategory = c; renderTemplates(); },
    selectTpl(id) { pendingTemplateId = id; renderTemplates(); },
    applyTplNow(id) { pendingTemplateId = id; this.applySelectedTpl(); },
    applySelectedTpl() {
      const w = getActiveWall();
      const list = w.isStaircase ? STAIRCASE_TEMPLATES : FLAT_TEMPLATES;
      const found = list.find(x => x.id === pendingTemplateId);
      if (found) mutate(() => found.apply(w), true);
      document.getElementById('wp-modal-templates').classList.remove('open');
    },
    openWizard() { wizardStep = 1; renderWizard(); document.getElementById('wp-modal-wizard').classList.add('open'); },
    wizStep(delta) {
      wizardStep += delta;
      if (wizardStep > 6) { document.getElementById('wp-modal-wizard').classList.remove('open'); renderFull(); return; }
      wizardStep = Math.max(1, wizardStep); renderWizard();
    },
    renderWizard,
    openShare() {
      const w = getActiveWall(), g = computeWallGeometry(w);
      const inp = document.getElementById('wp-share-link');
      if (inp) inp.value = 'https://truescale.calc/wall-panel-planner?w=' + Math.round(g.W) + '&h=' + Math.round(g.H) + '&stair=' + (w.isStaircase ? 1 : 0) + '&bb=' + (w.isBoardBatten ? 1 : 0);
      const st = document.getElementById('wp-import-status');
      if (st) st.textContent = '';
      document.getElementById('wp-modal-share').classList.add('open');
    },
    copyShareLink() {
      const inp = document.getElementById('wp-share-link');
      const btn = document.getElementById('wp-btn-copy-link');
      if (inp && navigator.clipboard) navigator.clipboard.writeText(inp.value).catch(() => {});
      if (btn) { const o = btn.textContent; btn.textContent = project.lang === 'zh' ? '✓ 已复制' : '✓ Copied'; setTimeout(() => { btn.textContent = o; }, 1400); }
    },
    importJsonText() {
      const ta = document.getElementById('wp-import-json-txt');
      const st = document.getElementById('wp-import-status');
      try {
        const parsed = JSON.parse(ta.value);
        if (!parsed || !Array.isArray(parsed.walls) || !parsed.walls.length) throw new Error('Missing walls[]');
        mutate(() => { project = parsed; selectedObstacleId = null; }, true);
        document.getElementById('wp-modal-share').classList.remove('open');
        showSnapToast(project.lang === 'zh' ? '✓ JSON 方案已还原' : '✓ JSON design restored');
      } catch (err) {
        if (st) st.textContent = '✕ Invalid JSON: ' + err.message;
      }
    },
    importJsonFile(input) {
      const f = input && input.files && input.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const ta = document.getElementById('wp-import-json-txt');
        if (ta) ta.value = String(reader.result || '');
        window.WPStudio.importJsonText();
      };
      reader.readAsText(f);
    },
    closeModals() { document.querySelectorAll('.wp-modal-backdrop').forEach(m => m.classList.remove('open')); },
    togglePaint(ev) { if (ev) ev.stopPropagation(); const p = document.getElementById('wp-paint-pop'); if (!p) return; p.classList.toggle('open'); if (p.classList.contains('open')) renderPaintPop(); },
    setPaintTarget(tgt) { paintTarget = tgt; renderPaintPop(); },
    pickSwatch(hex) { project.paint[paintTarget] = hex; saveLocal(); renderPaintPop(); updateOutputsOnly(); },
    setCustomPaint(hex) { project.paint[paintTarget] = hex; saveLocal(); const hc = document.getElementById('wp-custom-hex'); if (hc) hc.textContent = hex; updateOutputsOnly(); },
    exportCsv() {
      const plan = computeProjectCutPlan();
      const lines = ['Component,Profile(mm),CutLength(mm),Ends,Qty,Subtotal(m)'];
      (plan.grouped || []).forEach(g => lines.push('"' + g.category + '",' + g.profileMm + ',' + g.lengthMm + ',"' + g.ends + '",' + g.qty + ',' + ((g.lengthMm * g.qty) / 1000).toFixed(2)));
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' })); a.download = 'TrueScale-WallPanel-CutList.csv'; a.click();
    },
    exportJson() {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' })); a.download = 'TrueScale-WallPanel-Design.json'; a.click();
    }
  };
})();
