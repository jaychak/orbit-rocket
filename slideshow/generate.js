'use strict';
const PptxGenJS = require('pptxgenjs');
const fs = require('fs');

// ── Constants ────────────────────────────────────────────────────────────────
const IMGBASE = 'C:/Users/punar/OneDrive/Documents/code/orbit-rocket/notes/slidesmarkdown/images/';
const OUTFILE = 'C:/Users/punar/OneDrive/Documents/code/orbit-rocket/slideshow/orbit-rocket.pptx';

const C = {
  BG:     '0D0D1A',
  ACCENT: 'E8A020',
  BODY:   'E0E0E0',
  DIM:    'A0A0C0',
  CARD:   '1A1A2E',
  BORDER: '2A2A4A',
  HDR:    '0D0D1A',
  GOLD:   'C8A060',
};
const FONT = 'Calibri';
const W    = 10;
const H    = 5.625;
const M    = 0.4;
const TY   = 0.15;
const TH   = 0.75;
const CY   = 1.02;
const CYS  = 1.40;  // content Y when slide has a subtitle (avoids overlap)

// ── Helpers ──────────────────────────────────────────────────────────────────

function mkSlide(prs) {
  const sl = prs.addSlide();
  sl.background = { color: C.BG };
  return sl;
}

function addTitle(sl, text, opts) {
  const o = opts || {};
  sl.addText(text, {
    x: o.x !== undefined ? o.x : M,
    y: o.y !== undefined ? o.y : TY,
    w: o.w !== undefined ? o.w : W - M * 2,
    h: TH,
    fontFace: FONT,
    fontSize: o.fontSize || 30,
    bold: true,
    color: o.color || C.ACCENT,
    valign: 'middle',
    wrap: true,
  });
}

function addSubtitle(sl, text, y) {
  sl.addText(text, {
    x: M, y: y !== undefined ? y : TY + TH,
    w: W - M * 2, h: 0.38,
    fontFace: FONT, fontSize: 13,
    italic: true, color: C.DIM,
  });
}

function addSectionHdr(sl, text, y, opts) {
  const o = opts || {};
  sl.addText(text, {
    x: o.x !== undefined ? o.x : M,
    y, w: o.w !== undefined ? o.w : W - M * 2, h: 0.38,
    fontFace: FONT, fontSize: o.fontSize || 15,
    bold: true, color: o.color || C.ACCENT,
  });
}

function addBullets(sl, items, x, y, w, h, fontSize) {
  const n = items.length;
  const arr = items.map((raw, i) => {
    const isStr = typeof raw === 'string';
    const t = isStr ? raw : raw.text;
    const useBullet = isStr ? true : raw.bullet !== false;
    return {
      text: t,
      options: {
        bullet: useBullet ? { indent: 15 } : false,
        bold:   isStr ? false : !!raw.bold,
        italic: isStr ? false : !!raw.italic,
        color:  isStr ? C.BODY : (raw.color || C.BODY),
        paraSpaceAfter: isStr ? 6 : (raw.spaceAfter !== undefined ? raw.spaceAfter : 6),
        breakLine: i < n - 1,
      },
    };
  });
  sl.addText(arr, {
    x: x !== undefined ? x : M,
    y: y !== undefined ? y : CY,
    w: w !== undefined ? w : W - M * 2,
    h: h !== undefined ? h : H - CY - 0.2,
    fontFace: FONT, fontSize: fontSize || 14,
    color: C.BODY, valign: 'top',
  });
}

function addQuote(sl, text, x, y, w, h) {
  sl.addText('“' + text + '”', {
    x: x !== undefined ? x : M,
    y: y !== undefined ? y : CY,
    w: w !== undefined ? w : W - M * 2,
    h: h || 0.9,
    fontFace: FONT, fontSize: 14,
    italic: true, color: C.GOLD, valign: 'middle',
    wrap: true,
  });
}

function addImg(sl, filename, x, y, w, h) {
  const p = IMGBASE + filename;
  const pWin = p.replace(/\//g, '\\');
  if (fs.existsSync(pWin)) {
    sl.addImage({ path: p, x, y, w, h });
  } else {
    sl.addText('[img: ' + filename + ']', {
      x, y, w, h,
      fontFace: FONT, fontSize: 9, color: C.DIM,
      align: 'center', valign: 'middle',
      fill: { color: '1A1A2E' },
    });
  }
}

function addVideoBox(sl, label, x, y, w, h) {
  sl.addText('▶  ' + label, {
    x, y, w, h,
    fontFace: FONT, fontSize: 13,
    bold: true, color: C.ACCENT,
    align: 'center', valign: 'middle',
    fill: { color: '0D1030' },
    line: { color: C.ACCENT, pt: 1.5 },
  });
}

function addCaption(sl, text, x, y, w) {
  sl.addText(text, {
    x, y, w, h: 0.28,
    fontFace: FONT, fontSize: 9,
    italic: true, color: C.DIM, align: 'center',
  });
}

function mkTableRows(headers, rows, opts) {
  const o = opts || {};
  const out = [];
  if (headers && headers.length) {
    out.push(headers.map(h => ({
      text: h,
      options: { bold: true, color: C.HDR, fill: C.ACCENT, fontSize: o.fontSize || 12, margin: [4, 6, 4, 6] },
    })));
  }
  for (const row of rows) {
    out.push(row.map((cell, i) => ({
      text: cell,
      options: {
        color: (i === 0 && o.accentFirst !== false) ? C.ACCENT : C.BODY,
        fill: o.altFill && out.length % 2 === 0 ? '151525' : C.CARD,
        fontSize: o.fontSize || 12,
        margin: [3, 6, 3, 6],
      },
    })));
  }
  return out;
}

function addTable(sl, headers, rows, x, y, w, opts) {
  const o = opts || {};
  sl.addTable(mkTableRows(headers, rows, o), {
    x: x !== undefined ? x : M,
    y: y !== undefined ? y : CY,
    w: w !== undefined ? w : W - M * 2,
    border: { color: C.BORDER, pt: 0.75 },
    rowH: o.rowH || 0.33,
    colW: o.colW,
  });
}

// ── Slide 01: The Diwali Rocket ──────────────────────────────────────────────
function slide01(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The Diwali Rocket', { fontSize: 34 });
  addSubtitle(sl, 'Act 1: The Hook & The Physics');

  addImg(sl, 'bottleRocket.jpg', 5.5, CYS, 4.15, 4.05);

  addBullets(sl, [
    { text: 'Everyone\'s seen one: a bottle rocket screaming into the night sky.', bullet: false, color: C.BODY, spaceAfter: 16 },
    { text: 'What it is: a pressure vessel with a nozzle — that\'s it', spaceAfter: 8 },
    { text: 'How it works: controlled burn → gas expands → thrust', spaceAfter: 8 },
    { text: 'This is a fundamental solid rocket motor', spaceAfter: 20 },
    { text: 'Everything we build today is a scaled-up version of this.', bullet: false, italic: true, color: C.GOLD, spaceAfter: 0 },
  ], M, CYS, 5.0, 3.65, 14);
}

// ── Slide 02: The Rocket Equation ────────────────────────────────────────────
function slide02(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The Tyranny of the Rocket Equation');

  // Equation display
  sl.addText('Δv = vₑ · ln ( m₀ / m_f )', {
    x: M, y: CY, w: W - M * 2, h: 0.65,
    fontFace: 'Consolas', fontSize: 22,
    bold: true, color: C.ACCENT, align: 'center',
    fill: { color: C.CARD },
  });

  addSectionHdr(sl, 'The Cruel Paradox', 1.78);
  addBullets(sl, [
    'To carry fuel, you need more fuel to lift that fuel',
    'Going 10× faster doesn\'t need 10× more fuel — it needs exponentially more',
    'A rocket is 85–90% propellant by mass at launch',
    'Every gram of payload costs kilograms of fuel',
  ], M, 2.2, 4.8, 2.8, 13);

  addSectionHdr(sl, 'The Delta-V Ladder', 1.78, { x: 5.2, w: 4.5 });
  addTable(sl,
    ['Destination', 'Δv Required'],
    [
      ['10 km altitude', '~0.3 km/s'],
      ['40–50 km (near space)', '~1.0 km/s'],
      ['Low Earth Orbit (LEO)', '~9.4 km/s'],
    ],
    5.2, 2.2, 4.5,
    { accentFirst: true, rowH: 0.38, fontSize: 13 }
  );

  addQuote(sl, 'The gap between an expensive hobby and a rocket program lives in this equation.', M, 4.85, W - M * 2, 0.55);
}

// ── Slide 03: The Gravity Well ───────────────────────────────────────────────
function slide03(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The Gravity Well and the Stone');

  addImg(sl, 'newtonCannon.png', 5.0, CY, 4.7, 3.8);

  addSectionHdr(sl, 'Throw a Stone', CY);
  addBullets(sl, [
    'Normal throw → parabolic arc → hits the ground',
    'Throw it faster → arc curves with Earth\'s surface',
    'Throw fast enough → arc matches curvature → orbital flight',
  ], M, 1.45, 4.5, 1.5, 13);

  addSectionHdr(sl, 'The Counterintuitive Truth', 3.1);
  addBullets(sl, [
    'In LEO (400 km up), gravity is still ~90% of surface strength',
    'We are not “above” gravity',
    { text: 'We are falling sideways fast enough to miss', bold: true, color: C.ACCENT },
  ], M, 3.52, 4.5, 1.4, 13);

  sl.addText('7.8 km/s', {
    x: M, y: 5.05, w: 2.2, h: 0.4,
    fontFace: FONT, fontSize: 22, bold: true, color: C.ACCENT,
  });
  sl.addText('= 28,000 km/h — London to Sydney in 90 min', {
    x: 2.7, y: 5.08, w: 5.5, h: 0.35,
    fontFace: FONT, fontSize: 13, color: C.DIM, valign: 'middle',
  });
}

// ── Slide 04: Staging ────────────────────────────────────────────────────────
function slide04(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Staging: Throwing Away the Ship');

  addSectionHdr(sl, 'The Problem', CY);
  addBullets(sl, [
    'Why carry dead weight — empty tanks, spent engines — all the way to orbit?',
  ], M, 1.45, 4.7, 0.5, 13);

  addSectionHdr(sl, 'The Solution: Mass Fraction Is Everything', 2.05);
  addBullets(sl, [
    'Shed dead mass → accelerate the rest',
    'Each stage ignites fresh, pushing a much lighter vehicle',
  ], M, 2.47, 4.7, 0.75, 13);

  addSectionHdr(sl, 'Saturn V: The Ultimate Example', CY, { x: 5.1, w: 4.6 });
  addTable(sl,
    ['Stage', 'Function', 'Discarded At'],
    [
      ['S-IC (Stage 1)', 'Lift off pad', '~68 km, Mach 7'],
      ['S-II (Stage 2)', 'Climb to orbit', '~185 km'],
      ['S-IVB (Stage 3)', 'Trans-lunar injection', 'Beyond Earth orbit'],
    ],
    5.1, 1.45, 4.6,
    { colW: [1.6, 1.6, 1.4], rowH: 0.38, fontSize: 12 }
  );

  sl.addText('111 m tall on the pad • 43 tonne payload to the Moon', {
    x: 5.1, y: 3.0, w: 4.6, h: 0.38,
    fontFace: FONT, fontSize: 12, italic: true, color: C.DIM,
  });

  addQuote(sl, 'Staging is the engineering cheat code that makes orbital flight possible.',
    M, 3.55, W - M * 2, 0.72);
}

// ── Slide 05a: Solid vs Liquid ───────────────────────────────────────────────
function slide05a(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Solid vs Liquid: Grenades vs Plumbing');

  addSectionHdr(sl, 'Solid Rockets', CY, { x: M, w: 4.3 });
  addBullets(sl, [
    { text: 'Simple, storable, reliable', color: '80E080' },
    { text: 'Ready to launch with minimal prep', color: '80E080' },
    { text: 'Once lit — cannot throttle or stop', color: 'E08080' },
    { text: 'Example: Space Shuttle SRBs — 1.2M kg thrust each, burn 2 min', italic: true, color: C.DIM },
  ], M, 1.45, 4.3, 2.6, 13);

  addSectionHdr(sl, 'Liquid Rockets', CY, { x: 5.3, w: 4.3 });
  addBullets(sl, [
    { text: 'Higher performance', color: '80E080' },
    { text: 'Throttleable, restartable', color: '80E080' },
    { text: 'Complex — turbopumps, cryogenic propellants, plumbing', color: 'E08080' },
    { text: 'Example: SpaceX Merlin (LOX + RP-1)', italic: true, color: C.DIM },
  ], 5.3, 1.45, 4.3, 2.6, 13);

  addSectionHdr(sl, 'Specific Impulse (Isp) — The Key Metric', 3.9);
  addTable(sl,
    ['Engine Type', 'Typical Isp (sea level)'],
    [
      ['Solid propellant', '~270 s'],
      ['Liquid (Merlin, LOX/RP-1)', '~282 s'],
      ['Liquid (hydrogen/LOX)', '~450 s'],
    ],
    M, 4.3, W - M * 2,
    { colW: [6.5, 2.7], rowH: 0.3, fontSize: 12 }
  );
}

// ── Slide 05b: Stanford SSI ──────────────────────────────────────────────────
function slide05b(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'What a Serious Amateur Solid Rocket Looks Like', { fontSize: 26 });
  addSubtitle(sl, 'Stanford Student Space Initiative (SSI) — Ad Astra Per Aspera');

  // Redshift specs table
  addTable(sl,
    ['Spec', 'Value'],
    [
      ['Diameter', '10 cm'],
      ['Length', '3.2 m'],
      ['Wet mass', '26 kg'],
      ['Motor', 'Cesaroni Technology N2900'],
      ['Total impulse', '14,000–15,000 N·s'],
      ['Apogee', '10 km (cruising altitude of a airliner)'],
      ['Airframe', 'Fibreglass with carbon fibre fins'],
    ],
    M, CY, 4.6,
    { colW: [1.8, 2.8], rowH: 0.3, fontSize: 11, accentFirst: true }
  );

  addImg(sl, 'rocketCutawayStanfordSSI.png', 5.1, CY, 4.5, 2.55);
  addImg(sl, 'flightcomputerStanfordSSI.png', 5.1, 3.7, 2.1, 1.65);

  addSectionHdr(sl, 'Why It Gets Interesting at 10 km', 3.65, { x: M, w: 4.6, fontSize: 13 });
  addBullets(sl, [
    'Carbon fibre fins: supersonic stiffness keeps rocket pointed up',
    'Powered decoupling: black powder fails at low pressure; motor used instead',
    'Software-defined GPS: maintains lock under Max-Q dynamic loads',
  ], M, 4.07, 4.6, 1.35, 11);
}

// ── Slide 05c: The German V-2 ────────────────────────────────────────────────
function slide05c(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The First Mass-Produced Rocket: The German V-2');

  addImg(sl, 'V2Cutaway3.png', 1.5, CY, 7.0, 4.3);

  sl.addText('The V-2: world\'s first long-range guided ballistic missile — and the direct ancestor of every space rocket that followed.', {
    x: M, y: H - 0.38, w: W - M * 2, h: 0.3,
    fontFace: FONT, fontSize: 11, italic: true, color: C.DIM, align: 'center',
  });
}

// ── Slide 06: The Turbopump ──────────────────────────────────────────────────
function slide06(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The Heart of the Beast: The Turbopump');

  addQuote(sl, 'A rocket engine is essentially a giant pump with a small fire attached.',
    M, CY, W - M * 2, 0.72);

  addSectionHdr(sl, 'What It Must Do', 1.85);
  addBullets(sl, [
    'Move tonnes of propellant per second into a small combustion chamber',
    'Handle cryogenic LOX at −183°C — inches from a 3,000°C combustion chamber',
    'Operate at 300+ bar pressure at the injector face (~300 atmospheres)',
  ], M, 2.27, 4.7, 1.4, 13);

  addSectionHdr(sl, 'ISRO CE-20 Cryogenic Turbopump (GSLV)', 1.85, { x: 5.2, w: 4.5 });
  addTable(sl,
    ['Parameter', 'Value'],
    [
      ['Power output', '~3,000 HP'],
      ['Physical size', 'Roughly a filing cabinet'],
      ['Rotational speed', '30,000–40,000 RPM'],
      ['Dev cost', 'A decade+, ₹4,000 crore+'],
    ],
    5.2, 2.27, 4.5,
    { colW: [2.2, 2.3], rowH: 0.36, fontSize: 12 }
  );

  addSectionHdr(sl, 'Why This Is Hard', 3.8);
  addTable(sl,
    ['Challenge', 'Scale'],
    [
      ['Temperature gradient', '3,183°C across centimetres'],
      ['Pressure', '300× atmospheric'],
      ['Reliability', 'Zero tolerance for failure'],
    ],
    M, 4.22, W - M * 2,
    { colW: [3.2, 5.9], rowH: 0.3, fontSize: 12 }
  );
}

// ── Slide 06.1a: Turbopump Deep Dive — Core Problem ─────────────────────────
function slide0601a(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Why Turbopumps Are Rocket Science', { fontSize: 27 });
  addSubtitle(sl, 'The Most Demanding Machine Ever Built');

  addTable(sl,
    ['Parameter', 'Value'],
    [
      ['Rotational speed', '90,000 RPM'],
      ['Delivery pressure', '~6,000 psi (413 bar)'],
      ['Physical size', 'Roughly the size of a loaf of bread'],
      ['Thrust produced', '~5,000 lbf (22 kN) — two small cars lifted straight up'],
    ],
    M, CY, 4.8,
    { colW: [2.1, 2.7], rowH: 0.36, fontSize: 12 }
  );

  addImg(sl, 'turbopump/turbopumpDesign.png', 5.1, CY, 2.1, 2.0);
  addImg(sl, 'turbopump/turbopumpCrossSection.png', 7.3, CY, 2.35, 2.0);
  addCaption(sl, 'Turbopump design', 5.1, CY + 2.0, 2.1);
  addCaption(sl, 'Cross-section: internal flow passages', 7.3, CY + 2.0, 2.35);

  addSectionHdr(sl, 'Why Not Just Use High-Pressure Tanks?', 3.3);
  addBullets(sl, [
    'Heavy pressure tanks = less payload = less orbit capability',
    'Solution: lightweight low-pressure tanks + tiny ultra-powerful pump',
    'The turbopump combines fluid dynamics, structural mechanics, thermal engineering, vibrations, materials science, and manufacturing into a single machine',
  ], M, 3.72, W - M * 2, 1.7, 13);
}

// ── Slide 06.1b: Cavitation ──────────────────────────────────────────────────
function slide0601b(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Cavitation: The Hidden Enemy');

  addBullets(sl, [
    { text: 'At 90,000 RPM, fluid pressure can locally drop so low that liquid suddenly forms vapour bubbles', spaceAfter: 8 },
    { text: 'Bubbles form in low-pressure zone → violently collapse microseconds later → shockwaves hammer the metal', spaceAfter: 8 },
    { text: 'Think: water turning into microscopic grenades inside the pump', bold: true, color: C.ACCENT, spaceAfter: 16 },
    { text: 'Can: destroy impeller blades, cause violent vibration, reduce pump performance, trigger catastrophic failure', color: 'E08080' },
  ], M, CY, 4.7, 2.5, 13);

  addImg(sl, 'turbopump/cavitationVisualizationNearInducerBlades.png', 5.1, CY, 2.35, 2.0);
  addImg(sl, 'turbopump/staticPressureContoursInducerHubsBlades.png', 7.55, CY, 2.1, 2.0);
  addCaption(sl, 'Cavitation near inducer blades', 5.1, CY + 2.0, 2.35);
  addCaption(sl, 'Static pressure contours — inducer raising pressure', 7.55, CY + 2.0, 2.1);

  addSectionHdr(sl, 'The Inducer: Cavitation\'s Answer', 3.25);
  addBullets(sl, [
    'A pre-compressor for liquids: gently raises pressure before the main pump stage',
    'Prevents bubbles from forming in the first place',
    'Tiny changes in blade angle, inlet diameter, or fluid temperature completely determine whether the pump survives',
  ], M, 3.67, W - M * 2, 1.75, 13);
}

// ── Slide 06.1c: Design Workflow & Materials ─────────────────────────────────
function slide0601c(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Turbopump Engineering: Layers of Physics', { fontSize: 27 });

  addTable(sl,
    ['Design Stage', 'What It Solves'],
    [
      ['1D calculations', 'Flow rates, pressures, shaft power, cavitation limits'],
      ['2D/3D CAD', 'Blade geometry, flow passages, turbine layout'],
      ['CFD simulations', 'Pressure waves, flow separation, turbulence'],
      ['Rotor dynamics', 'Shaft vibration, resonances, bearing loads'],
      ['Finite Element Analysis', 'Thermal expansion, stress, fatigue life'],
      ['Physical testing', 'High-speed cameras, cold-flow testing, vibration validation'],
    ],
    M, CY, 5.0,
    { colW: [2.0, 3.0], rowH: 0.3, fontSize: 12 }
  );

  addSectionHdr(sl, 'Materials', CY, { x: 5.5, w: 4.1 });
  addTable(sl,
    ['Component', 'Material'],
    [
      ['Pump housings', 'Stainless steel'],
      ['Turbine blades', 'Nimonic 90'],
      ['Hot sections', 'Inconel 718'],
      ['Shaft', 'Inconel 625'],
    ],
    5.5, 1.45, 4.1,
    { colW: [2.1, 2.0], rowH: 0.3, fontSize: 12 }
  );

  addImg(sl, 'turbopump/turboPumpMaterialSelection.png', 5.5, 3.05, 4.1, 1.65);

  sl.addText('Modern rockets increasingly use additive manufacturing (metal 3D printing) to create complex internal cooling passages — shapes nearly impossible to machine conventionally.', {
    x: M, y: 4.82, w: W - M * 2, h: 0.55,
    fontFace: FONT, fontSize: 12, italic: true, color: C.DIM,
  });
}

// ── Slide 07: Manufacturing ──────────────────────────────────────────────────
function slide07(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Manufacturing the Shell');

  addTable(sl,
    ['Era', 'Material', 'Joining Method'],
    [
      ['Early rockets', 'Thick steel', 'Conventional welding'],
      ['Falcon 9', 'Aluminium-Lithium alloy', 'Friction stir welding'],
      ['Electron (Rocket Lab)', 'Carbon fibre composite', 'Layup / autoclave'],
    ],
    M, CY, W - M * 2,
    { colW: [2.5, 3.5, 3.1], rowH: 0.38, fontSize: 13 }
  );

  addSectionHdr(sl, 'Friction Stir Welding', 2.48);
  addBullets(sl, [
    'Solid-state process — no melting, no heat-affected zone',
    'Produces stronger joints than conventional welding',
    'Critical for large tank structures (Falcon 9 interstage, propellant tanks)',
  ], M, 2.88, 4.8, 1.3, 13);
  addVideoBox(sl, 'Friction Stir Welding — Watch Video', 5.2, 2.48, 4.45, 1.7);

  addSectionHdr(sl, 'Max-Q: The Moment of Maximum Stress', 4.28);
  addBullets(sl, [
    { text: 'Max-Q = maximum dynamic pressure during ascent — typically ~12–15 km, Mach 1.5–2', spaceAfter: 0 },
    { text: 'The rocket must withstand aerodynamic forces trying to tear it apart while managing internal propellant pressure', color: C.DIM },
  ], M, 4.65, W - M * 2, 0.85, 12);
}

// ── Slide 08: Elon Spreadsheet ───────────────────────────────────────────────
function slide08(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Vodka, ICBMs and a Spreadsheet on a Plane');

  addSectionHdr(sl, 'Moscow, 2001', CY, { x: M, w: 4.7 });
  addBullets(sl, [
    'Elon Musk flies to Russia to buy refurbished ICBMs',
    'Russians demand $8M per rocket',
    'Elon says no — gets laughed out of the room',
  ], M, 1.45, 4.7, 1.1, 13);

  addSectionHdr(sl, 'The Flight Home', 2.65, { x: M, w: 4.7 });
  addBullets(sl, [
    'Opens his laptop on the plane back',
    'Builds a cost-of-materials spreadsheet',
    { text: '“We can build this ourselves for less”', italic: true, color: C.GOLD },
  ], M, 3.07, 4.7, 1.1, 13);

  addSectionHdr(sl, 'The Bet', 2.65, { x: 5.2, w: 4.5 });
  addBullets(sl, [
    'Puts $100M of his own money into SpaceX (from PayPal exit)',
    'Launches from Kwajalein Atoll, middle of the Pacific',
    { text: '3 consecutive failures — each burns through the remaining runway', color: 'E08080' },
  ], 5.2, 3.07, 4.5, 1.25, 13);

  sl.addText('4th Launch — September 28, 2008', {
    x: M, y: 4.25, w: 4.7, h: 0.38,
    fontFace: FONT, fontSize: 16, bold: true, color: C.ACCENT,
  });
  sl.addText('✅  Success.  NASA contract follows within days.', {
    x: M, y: 4.65, w: 4.7, h: 0.38,
    fontFace: FONT, fontSize: 14, color: '80E080',
  });

  addVideoBox(sl, 'Falcon 9 First Launch — Watch Video', 5.2, 4.42, 4.5, 1.0);
}

// ── Slide 09: Peter Beck ─────────────────────────────────────────────────────
function slide09(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The Backyard Pioneer');

  addImg(sl, 'peterBeckRocketLab.jpg', M, CY, 2.8, 3.1);

  addSectionHdr(sl, 'Peter Beck, New Zealand, 2006', CY, { x: 3.4, w: 6.2 });
  addBullets(sl, [
    { text: 'No degree. No funding. No runway.', bold: true },
    'Builds rocket engines in his garage.',
  ], 3.4, 1.45, 6.2, 0.85, 13);

  addTable(sl,
    ['Year', 'Milestone', 'Capital'],
    [
      ['2006', 'Starts Rocket Lab', '$0'],
      ['~2007', 'First funding', '~$300K'],
      ['2009', 'Atea-1: first Southern Hemisphere private rocket', '—'],
      ['2017', 'Electron reaches space', '$75M raised'],
    ],
    3.4, 2.42, 6.2,
    { colW: [0.75, 3.8, 1.65], rowH: 0.34, fontSize: 11 }
  );

  addSectionHdr(sl, 'The Key Insight: Rutherford Engine', 4.02, { x: 3.4, w: 6.2, fontSize: 14 });
  addBullets(sl, [
    'Electric pump-fed — battery-driven turbopumps',
    'Eliminates the most complex component in a liquid rocket (the gas generator)',
    'Simpler plumbing, faster iteration, lower development cost',
  ], 3.4, 4.42, 6.2, 1.0, 12);
}

// ── Slide 10: India\'s Rocket Story ───────────────────────────────────────────
function slide10(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'India\'s Rocket Story');
  addSubtitle(sl, 'Act 3: The Story of New Space');

  addTable(sl,
    ['Year', 'Event'],
    [
      ['1979', 'SLV-3: India\'s first satellite launch attempt (partial failure)'],
      ['1980s', 'ASLV failures — hard lessons learned'],
      ['1994', 'PSLV: first successful flight — the workhorse is born'],
      ['2008', 'Chandrayaan-1: India reaches the Moon'],
      ['2014', 'Mangalyaan: Mars Orbiter Mission — first attempt succeeds'],
      ['2023', 'Chandrayaan-3: soft landing on the lunar south pole'],
    ],
    M, CYS, W - M * 2,
    { colW: [1.2, 8.0], rowH: 0.35, fontSize: 13 }
  );

  sl.addText('PSLV: 50+ consecutive launches.  LEO.  Moon.  Mars.', {
    x: M, y: 4.72, w: W - M * 2, h: 0.5,
    fontFace: FONT, fontSize: 18, bold: true, color: C.ACCENT, align: 'center',
  });

  sl.addText('Buying foreign rockets  →  Government giant rockets  →  Private 3D-printed rockets', {
    x: M, y: 5.27, w: W - M * 2, h: 0.3,
    fontFace: FONT, fontSize: 12, italic: true, color: C.DIM, align: 'center',
  });
}

// ── Slide 10.3a: ISRO Early Days — Context ───────────────────────────────────
function slide1003a(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'ISRO: The Early Days');
  addSubtitle(sl, 'From a Church on the Beach to the Stars');

  addSectionHdr(sl, 'A Nation Building Itself', CYS);
  addBullets(sl, [
    'Nehru: India could not remain dependent on foreign technology',
    'Homi Bhabha: building an advanced research ecosystem in nuclear science',
    { text: 'Vikram Sarabhai: “India should invest in space — not for prestige, but to solve real problems for millions of people.”', italic: true, color: C.GOLD },
  ], M, 1.82, 4.7, 1.4, 13);

  addTable(sl,
    ['Application', 'Why It Mattered'],
    [
      ['Communications', 'Connect a vast, fragmented nation'],
      ['Weather forecasting', 'Protect farmers and coastal communities'],
      ['Remote sensing', 'Map resources across 3.3 million km²'],
      ['Education & Disaster Mgmt', 'Reach people television and roads couldn\'t'],
    ],
    5.1, CYS, 4.6,
    { colW: [2.1, 2.5], rowH: 0.34, fontSize: 12 }
  );

  addSectionHdr(sl, 'Development-first philosophy became the DNA of ISRO.', 3.27, { fontSize: 13, color: C.GOLD });
  addBullets(sl, [
    'Not prestige. Not military power. Utility.',
    'This set India apart from the US–USSR space race — from the very beginning',
  ], M, 3.67, W - M * 2, 0.9, 13);
}

// ── Slide 10.3b: Thumba — The Church Lab ────────────────────────────────────
function slide1003b(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Thumba — Where India\'s Space Dream Was Born', { fontSize: 26 });

  const imgW = 4.4, imgH = 1.78;
  const col2 = M + imgW + 0.25;

  addImg(sl, 'magdaleneChurchExterior.png', M, CY, imgW, imgH);
  addCaption(sl, 'St. Mary Magdalene Church — India\'s first rocket workshop', M, CY + imgH, imgW);

  addImg(sl, 'magdaleneChurchKalam.png', col2, CY, imgW, imgH);
  addCaption(sl, 'Abdul Kalam preparing a Nike-Apache payload, Thumba, 1964', col2, CY + imgH, imgW);

  addImg(sl, 'rocketNoseConeBicycle.png', M, CY + imgH + 0.32, imgW, imgH);
  addCaption(sl, 'How you move rocket parts when you have no roads', M, CY + imgH * 2 + 0.32, imgW);

  addImg(sl, 'nikeApacheSoundingRocketThumba.png', col2, CY + imgH + 0.32, imgW, imgH);
  addCaption(sl, '21 November 1963: Nike-Apache lifts off — TERLS is born', col2, CY + imgH * 2 + 0.32, imgW);
}

// ── Slide 10.4a: The SLV Era ─────────────────────────────────────────────────
function slide1004a(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The SLV Era: India\'s First Orbital Rocket');
  addSubtitle(sl, 'From Sounding Rockets to Space');

  addImg(sl, 'slv3Rohini.png', M, CY, 3.2, 3.3);

  addSectionHdr(sl, 'The SLV-3', CY, { x: 3.6, w: 6.1 });
  addTable(sl,
    ['Spec', 'Value'],
    [
      ['Height', '22 m (seven storeys tall)'],
      ['Mass', '17 tonnes'],
      ['Stages', '4 — entirely solid fuelled'],
      ['Payload', '40 kg Rohini satellite'],
      ['Target orbit', 'Low Earth Orbit (LEO)'],
    ],
    3.6, 1.45, 6.1,
    { colW: [1.8, 4.3], rowH: 0.34, fontSize: 12 }
  );

  addQuote(sl,
    'Dr Werner von Braun advised ISRO in 1973 not to invest in an independent launch vehicle. But our visionaries had already decided: can a country the size of India remain content with piggy rides on Russian or American rockets?',
    M, 4.4, W - M * 2, 0.95);
}

// ── Slide 10.4b: SLV — The Flights ───────────────────────────────────────────
function slide1004b(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'SLV-3: Failure, Then Success');

  addSectionHdr(sl, '10 August 1979 — First Attempt', CY);
  addBullets(sl, [
    'For 68 seconds: soared along the predicted course to 23 km',
    'Then: fatal malfunction in the second stage control system',
    'The rocket began a twisting, rotating climb — Stage 4 never ignited',
    { text: '317 seconds after liftoff, SLV-3 plunged into the Bay of Bengal', color: 'E08080' },
    { text: '34 of 44 subsystems had performed normally. One component failed.', italic: true, color: C.DIM },
  ], M, 1.45, 4.8, 2.55, 13);

  addSectionHdr(sl, '18 July 1980 — Success', 1.45, { x: 5.2, w: 4.5 });
  addVideoBox(sl, 'SLV-3 Launch — Watch Video', 5.2, 1.85, 4.5, 1.35);

  sl.addText('₹20 crore investment. A decade of research. India in orbit.', {
    x: 5.2, y: 3.27, w: 4.5, h: 0.38,
    fontFace: FONT, fontSize: 13, color: C.GOLD, italic: true,
  });

  addImg(sl, 'SLV3EngineeringChallengees.png', 5.2, 3.7, 4.5, 1.65);

  addSectionHdr(sl, 'The Legacy', 4.12);
  addBullets(sl, [
    { text: 'SLV-3 was the proof of concept: India could master the building blocks of spaceflight', spaceAfter: 4 },
    { text: 'Its success in 1980 provided the DNA for every Indian rocket that followed', spaceAfter: 0 },
  ], M, 4.5, 4.8, 0.9, 12);
}

// ── Slide 10.5: The ASLV Era ─────────────────────────────────────────────────
function slide1005(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The ASLV Era: Trial by Fire');
  addSubtitle(sl, '1987–1994: Four Flights, Hard Lessons, One Success');

  addTable(sl,
    ['Spec', 'Value'],
    [
      ['Height', '23.5 m'],
      ['Diameter', '1 m'],
      ['Mass', '41 tonnes'],
      ['Stages', '5 (SLV core + 2 strap-on boosters)'],
      ['Fuel', 'Entirely solid'],
      ['Target payload', '150 kg to 400 km LEO'],
    ],
    M, CY, 4.5,
    { colW: [1.8, 2.7], rowH: 0.32, fontSize: 12 }
  );

  addImg(sl, 'ASLVD1Launch.jpeg', 4.9, CY, 2.0, 3.0);

  addSectionHdr(sl, 'The Flights', CY, { x: 7.1, w: 2.65 });
  addBullets(sl, [
    { text: 'D1 (1987): core motor failed to ignite at strap-on separation', color: 'E08080' },
    { text: 'D2 (1988): flew 46 s, control law failure, aerodynamic breakup', color: 'E08080' },
    { text: 'D3 (1992): partial success, lower-than-intended orbit', color: C.GOLD },
    { text: 'D4 (1994): success — 113 kg SROSS-C2 into orbit', color: '80E080' },
  ], 7.1, 1.45, 2.65, 2.55, 11);

  addSectionHdr(sl, 'What ASLV Really Was', 4.15);
  addBullets(sl, [
    'A live test programme for every subsystem the PSLV would need',
    'Strap-on ignition, stage separation at Max-Q, aeroelastic control, closed-loop guidance at scale',
    { text: 'By the time PSLV flew in 1993, ISRO had already learned — the hard way — everything ASLV had to teach.', italic: true, color: C.GOLD },
  ], M, 4.55, W - M * 2, 1.0, 12);
}

// ── Slide 10.6a: Nambi Narayanan & Vikas Engine ──────────────────────────────
function slide1006a(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The PSLV Era: India Goes Liquid');
  addSubtitle(sl, 'Nambi Narayanan and the Vikas Engine');

  addBullets(sl, [
    { text: 'SLV / ASLV were solid-fuelled — reliable but limited', spaceAfter: 5 },
    { text: 'Polar orbits demanded liquid-fuelled power', spaceAfter: 5 },
    { text: 'That power came from one man.', bold: true, color: C.ACCENT, spaceAfter: 0 },
  ], M, CYS, 4.7, 0.82, 13);

  addVideoBox(sl, 'Rocketry — The Nambi Effect', M, 2.32, 4.7, 1.65);

  addBullets(sl, [
    'Narayanan went to France, worked with the Viking engine team',
    'Negotiated a technology transfer — gave India liquid propulsion',
    'Engine re-christened Vikas — it never failed during a launch',
    { text: 'Later accused of espionage, imprisoned. CBI found charges baseless and fabricated.', color: 'E08080', spaceAfter: 4 },
    { text: 'The Vikas engine he built remains ISRO\'s workhorse today.', italic: true, color: C.GOLD, spaceAfter: 0 },
  ], M, 4.15, 4.7, 1.38, 11);

  addSectionHdr(sl, 'The PSLV: What It Became', CYS, { x: 5.2, w: 4.5 });
  addTable(sl,
    ['Spec', 'Value'],
    [
      ['Configuration', '4-stage (alternating solid / liquid)'],
      ['Key orbit', 'Sun-synchronous polar orbit'],
      ['Record', '50+ consecutive successful launches'],
      ['Missions', 'LEO, Chandrayaan-1, Mangalyaan'],
    ],
    5.2, 1.83, 4.5,
    { colW: [1.8, 2.7], rowH: 0.36, fontSize: 12 }
  );

  sl.addText('The PSLV is not the most powerful rocket in the world.\nIt is one of the most reliable.\nReliability is worth more than almost anything else.', {
    x: 5.2, y: 3.5, w: 4.5, h: 0.9,
    fontFace: FONT, fontSize: 13, italic: true, color: C.GOLD, valign: 'top',
  });
}

// ── Slide 10.6b: PSLV Gallery — Integration ──────────────────────────────────
function slide1006b(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'PSLV — Integration & Assembly', { fontSize: 26 });

  const imgW = 4.4, imgH = 1.78;
  const col2 = M + imgW + 0.25;

  addImg(sl, 'pslv/pslvC44FirstStageInsideMobileServiceTower.png', M, CY, imgW, imgH);
  addCaption(sl, 'PSLV-C44 first stage inside the Mobile Service Tower', M, CY + imgH, imgW);

  addImg(sl, 'pslv/pslvRolloutPrior2Launch.png', col2, CY, imgW, imgH);
  addCaption(sl, 'Rollout to the launchpad', col2, CY + imgH, imgW);

  addImg(sl, 'pslv/pslvVikasEngineSecondStage.png', M, CY + imgH + 0.32, imgW, imgH);
  addCaption(sl, 'The Vikas engine — PSLV second stage', M, CY + imgH * 2 + 0.32, imgW);

  addImg(sl, 'pslv/pslvPayloadFairingIntegration.png', col2, CY + imgH + 0.32, imgW, imgH);
  addCaption(sl, 'Payload fairing integration — encapsulating the satellite', col2, CY + imgH * 2 + 0.32, imgW);
}

// ── Slide 10.6c: PSLV Gallery — Launch ───────────────────────────────────────
function slide1006c(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'PSLV — Launch Sequence', { fontSize: 26 });

  const imgW = 4.4, imgH = 1.78;
  const col2 = M + imgW + 0.25;

  addImg(sl, 'pslv/pslvC45Ignition.png', M, CY, imgW, imgH);
  addCaption(sl, 'PSLV-C45 — ignition sequence', M, CY + imgH, imgW);

  addImg(sl, 'pslv/pslvC45LiftOff.png', col2, CY, imgW, imgH);
  addCaption(sl, 'PSLV-C45 — liftoff', col2, CY + imgH, imgW);

  addImg(sl, 'pslv/pslvC50VaporCone.png', M, CY + imgH + 0.32, imgW, imgH);
  addCaption(sl, 'PSLV-C50 — vapor cone forming at transonic speed', M, CY + imgH * 2 + 0.32, imgW);

  addImg(sl, 'pslv/pslvC52NightLiftOff.png', col2, CY + imgH + 0.32, imgW, imgH);
  addCaption(sl, 'PSLV-C52 — night launch', col2, CY + imgH * 2 + 0.32, imgW);
}

// ── Slide 10.2: India\'s Private Space Revolution ─────────────────────────────
function slide1002(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'India\'s Private Space Revolution', { fontSize: 27 });
  addSubtitle(sl, 'From Parts Supplier to Prime Contractor — The 2020 Reforms');

  addTable(sl,
    ['Before 2020', 'After 2020'],
    [
      ['ISRO as sole operator', 'ISRO focused on R&D + deep-space exploration'],
      ['Private firms as parts suppliers', 'Private firms as prime contractors'],
      ['Government monopoly on launches', 'Open commercial market'],
    ],
    M, CY, 5.2,
    { colW: [2.6, 2.6], rowH: 0.36, fontSize: 12, accentFirst: false }
  );

  addSectionHdr(sl, 'IN-SPACe', CY, { x: 5.5, w: 4.15 });
  addBullets(sl, [
    'Indian National Space Promotion and Authorization Centre',
    'Single-window autonomous agency under the Dept. of Space',
    'Promotes, enables, and authorises private space activities',
  ], 5.5, 1.45, 4.15, 1.1, 12);

  addImg(sl, 'skyrootAerospace.png', M, 2.75, 3.2, 2.1);
  addSectionHdr(sl, 'Skyroot Aerospace', 2.75, { x: 3.5, w: 6.15, fontSize: 14 });
  addBullets(sl, [
    'Vikram-S (2022): India\'s first private rocket — 90 km altitude in 300 seconds',
    'Vikram-1: imminent maiden orbital launch',
    'Vikram-2: 1-tonne class with cryogenic upper stage',
    '$60M raised at $1.1B valuation — India\'s only space unicorn',
  ], 3.5, 3.17, 6.15, 1.35, 12);

  addSectionHdr(sl, 'Agnikul Cosmos', 4.62);
  addBullets(sl, [
    { text: 'World\'s first 3D-printed semi-cryogenic engine (Agnilet) • Private launchpad at Sriharikota • Launched 2024', spaceAfter: 0 },
  ], M, 4.98, 5.5, 0.45, 12);
  addVideoBox(sl, 'Agnikul Launch — Watch Video', 5.6, 4.62, 4.05, 0.82);
}

// ── Slide 10.1: Space Fields ─────────────────────────────────────────────────
function slide1001(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Space Fields — India\'s Aerospike Pioneer', { fontSize: 27 });
  addSubtitle(sl, 'Founded 2021 · $6M raised · First aerospike engine developed in India');

  addSectionHdr(sl, 'Engine Specs (HTPB solid propellant)', CYS);
  addTable(sl,
    ['Parameter', 'Value'],
    [
      ['Peak thrust', '2,000 N'],
      ['Max pressure', '11 bar'],
      ['Total impulse', '54,000 N·s'],
      ['Thermal insulation', 'In-house GFRP'],
    ],
    M, 1.83, 4.0,
    { colW: [2.0, 2.0], rowH: 0.33, fontSize: 12 }
  );

  addVideoBox(sl, 'Aerospike Test at IISc Challakere — Watch Video', M, 3.3, 4.0, 0.95);

  addSectionHdr(sl, 'The Aerospike Advantage', CYS, { x: 4.65, w: 4.95 });
  addBullets(sl, [
    'Traditional bell nozzle: optimised for one altitude only',
    'Aerospike: exhaust expands along a spike — surrounding air acts as the virtual nozzle wall',
    { text: 'Result: one engine that self-optimises from sea level to vacuum', bold: true, color: C.ACCENT },
    'Opens the door to SSTO (Single Stage to Orbit) — no staging, no thrown-away hardware',
    { text: 'This was a dream of APJ Abdul Kalam — an Indian SSTO spaceplane', italic: true, color: C.GOLD },
  ], 4.65, 1.83, 4.95, 2.6, 12);

  addImg(sl, 'aerospikeDiffAltitudes.png', M, 4.22, 2.8, 1.2);
  addImg(sl, 'aerospikeDiffAltitudes1.png', 3.0, 4.22, 2.8, 1.2);
  addImg(sl, 'ventureStar.png', 5.95, 4.22, 3.75, 1.2);
  addCaption(sl, 'Aerospike vs Bell Nozzle performance', M, 5.42, 5.8);
  addCaption(sl, 'VentureStar: NASA\'s aerospike SSTO', 5.95, 5.42, 3.75);
}

// ── Slide 11: Reusability ────────────────────────────────────────────────────
function slide11(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'Reusability: Stop Throwing Away 747s');

  addSectionHdr(sl, 'The Old Model', CY);
  addBullets(sl, [
    '$10,000 / kg to LEO',
    'Every rocket — a single-use vehicle',
    { text: 'Like scrapping a Boeing 747 after every flight', bold: true },
  ], M, 1.45, 4.7, 1.1, 13);

  sl.addText('December 21, 2015', {
    x: 5.2, y: CY, w: 4.5, h: 0.38,
    fontFace: FONT, fontSize: 16, bold: true, color: C.ACCENT,
  });
  sl.addText('Falcon 9 booster lands itself back at the launch site.\nThe moment everything changed.', {
    x: 5.2, y: 1.42, w: 4.5, h: 0.75,
    fontFace: FONT, fontSize: 13, color: C.BODY,
  });

  addSectionHdr(sl, 'The Economics of Reuse', 2.65);
  addTable(sl,
    ['Vehicle', 'Cost to LEO (est.)', 'Reusability'],
    [
      ['Delta IV Heavy (old)', '~$25,000–$65,000 / kg', 'Expendable'],
      ['Falcon 9 (expendable)', '~$10,000 / kg', '—'],
      ['Falcon 9 (reused booster)', '$2,500–$6,000 / kg', 'Booster only'],
      ['Starship (projected)', '$50–$100 / kg', 'Fully reusable'],
    ],
    M, 3.05, W - M * 2,
    { colW: [3.5, 3.2, 2.5], rowH: 0.32, fontSize: 12 }
  );

  addSectionHdr(sl, 'What This Changes', 4.62);
  addBullets(sl, [
    { text: 'Mars missions · Lunar bases · Data centres in space · Constellations of thousands of satellites', spaceAfter: 0 },
    { text: '$50/kg is the threshold where space industrialisation becomes genuinely economic', italic: true, color: C.GOLD, bullet: false },
  ], M, 5.0, W - M * 2, 0.55, 12);
}

// ── Slide 12: The Price of Admission ────────────────────────────────────────
function slide12(prs) {
  const sl = mkSlide(prs);
  addTitle(sl, 'The Price of Admission');

  addSectionHdr(sl, 'Capital to Orbit — A Brief History', CY);
  addTable(sl,
    ['Company', 'Amount', 'Milestone'],
    [
      ['SpaceX', '$100M (Musk\'s own)', 'Falcon 1 reaches orbit (2008)'],
      ['Rocket Lab', '$300K', 'Atea sounding rocket (2009)'],
      ['Rocket Lab', '$75M', 'Electron reaches orbit (2017)'],
    ],
    M, 1.45, W - M * 2,
    { colW: [2.0, 2.5, 4.7], rowH: 0.38, fontSize: 13 }
  );

  // First table: y=1.45 + (header+3 rows)*0.38 = 1.45+1.52 = 2.97. Add clearance.
  addSectionHdr(sl, 'The SPAC Era: Hype vs Reality (2020–21)', 3.08);
  addTable(sl,
    ['Company', 'Raised', 'Outcome'],
    [
      ['Astra', '$500M via SPAC', 'Filed for bankruptcy 2024'],
      ['Virgin Orbit', '$483M', 'Filed for bankruptcy 2023'],
      ['Relativity Space', '$1.3B', 'Failed to reach orbit, pivoted to services'],
    ],
    M, 3.47, W - M * 2,
    { colW: [2.5, 2.5, 4.2], rowH: 0.34, fontSize: 13 }
  );

  // Second table bottom: 3.47 + (header+3 rows)*0.34 = 3.47+1.36 = 4.83
  addQuote(sl, 'Execution matters more than vision. Capital efficiency is now the differentiator.',
    M, 4.93, W - M * 2, 0.55);
}

// ── Slide 14: Closing ────────────────────────────────────────────────────────
function slide14(prs) {
  // Panel 1: Physics
  const sl = mkSlide(prs);
  addTitle(sl, 'What It Takes', { fontSize: 36 });

  sl.addText('Physics sets the rules.', {
    x: M, y: 1.05, w: W - M * 2, h: 0.55,
    fontFace: FONT, fontSize: 22, bold: true, color: C.ACCENT,
  });
  sl.addText('You cannot negotiate with Tsiolkovsky.', {
    x: M, y: 1.58, w: W - M * 2, h: 0.38,
    fontFace: FONT, fontSize: 15, italic: true, color: C.DIM,
  });

  sl.addText('Engineering finds the loopholes.', {
    x: M, y: 2.1, w: W - M * 2, h: 0.55,
    fontFace: FONT, fontSize: 22, bold: true, color: C.ACCENT,
  });
  sl.addText('Staging. Advanced materials. Reusability. Every generation finds a new way to cheat the equation.', {
    x: M, y: 2.63, w: W - M * 2, h: 0.38,
    fontFace: FONT, fontSize: 15, italic: true, color: C.DIM,
  });

  sl.addText('Grit pays the tuition.', {
    x: M, y: 3.15, w: W - M * 2, h: 0.55,
    fontFace: FONT, fontSize: 22, bold: true, color: C.ACCENT,
  });
  addBullets(sl, [
    { text: 'Musk: 3 consecutive failures, last dollar on the line', spaceAfter: 5 },
    { text: 'Beck: garage years, no credentials, no permission', spaceAfter: 5 },
    { text: 'ISRO: launching rockets from a fishing village, payloads on bullock carts — and eventually landing on the Moon', spaceAfter: 0 },
  ], M, 3.73, W - M * 2, 1.05, 13);

  sl.addText('The question isn\'t whether a new entrant can build a rocket.', {
    x: M, y: 4.82, w: W - M * 2, h: 0.35,
    fontFace: FONT, fontSize: 14, italic: true, color: C.GOLD,
  });
  sl.addText('It\'s whether they have the audacity to try.', {
    x: M, y: 5.17, w: W - M * 2, h: 0.35,
    fontFace: FONT, fontSize: 16, bold: true, italic: true, color: C.ACCENT,
  });
}

function slide14b(prs) {
  const sl = mkSlide(prs);
  sl.background = { color: '060610' };
  sl.addText('AD ASTRA PER ASPERA', {
    x: 0, y: 1.8, w: W, h: 1.2,
    fontFace: FONT, fontSize: 42, bold: true, color: C.ACCENT, align: 'center',
  });
  sl.addText('To the stars through difficulties', {
    x: 0, y: 3.1, w: W, h: 0.55,
    fontFace: FONT, fontSize: 18, italic: true, color: C.DIM, align: 'center',
  });
}

// ── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  const prs = new PptxGenJS();
  prs.layout = 'LAYOUT_16x9';
  prs.title = 'From a Diwali Rocket to Low Earth Orbit';
  prs.author = 'orbit-rocket';

  console.log('Generating slides...');

  slide01(prs);    console.log('  01 Diwali Rocket');
  slide02(prs);    console.log('  02 Rocket Equation');
  slide03(prs);    console.log('  03 Gravity Well');
  slide04(prs);    console.log('  04 Staging');
  slide05a(prs);   console.log('  05a Solid vs Liquid');
  slide05b(prs);   console.log('  05b Stanford SSI');
  slide05c(prs);   console.log('  05c German V-2');
  slide06(prs);    console.log('  06 Turbopump');
  slide0601a(prs); console.log('  06.1a Turbopump Deep Dive');
  slide0601b(prs); console.log('  06.1b Cavitation');
  slide0601c(prs); console.log('  06.1c Design Workflow');
  slide07(prs);    console.log('  07 Manufacturing');
  slide08(prs);    console.log('  08 Elon Spreadsheet');
  slide09(prs);    console.log('  09 Peter Beck');
  slide10(prs);    console.log('  10 India Rockets');
  slide1003a(prs); console.log('  10.3a ISRO Early Days Context');
  slide1003b(prs); console.log('  10.3b Thumba Church Lab');
  slide1004a(prs); console.log('  10.4a SLV Era');
  slide1004b(prs); console.log('  10.4b SLV Flights');
  slide1005(prs);  console.log('  10.5 ASLV Era');
  slide1006a(prs); console.log('  10.6a Nambi Narayanan');
  slide1006b(prs); console.log('  10.6b PSLV Gallery Integration');
  slide1006c(prs); console.log('  10.6c PSLV Gallery Launch');
  slide1002(prs);  console.log('  10.2 Privatization');
  slide1001(prs);  console.log('  10.1 Space Fields');
  slide11(prs);    console.log('  11 Reusability');
  slide12(prs);    console.log('  12 Price of Admission');
  slide14(prs);    console.log('  14 Closing');
  slide14b(prs);   console.log('  14b Ad Astra');

  console.log('\nWriting file...');
  await prs.writeFile({ fileName: OUTFILE });
  console.log('Done: ' + OUTFILE);
}

main().catch(err => {
  console.error('ERROR:', err.message || err);
  process.exit(1);
});
