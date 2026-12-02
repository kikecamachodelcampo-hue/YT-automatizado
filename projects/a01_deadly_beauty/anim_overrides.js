// Hand-animated key moments for A01. Each function receives t (seconds since the scene started).
// Characters already breathe/blink automatically (pipeline/lib/kit_live.js); here we direct the action.
/* eslint-disable no-undef */
const look = (v, fn) => { window.LOOK = v; fn(); window.LOOK = 0; };

module.exports = {
  // ---------- intro ----------
  i06(t) {
    const [sx, sy] = shake(t, 0.35, 0.5, 18);
    moved(sx, sy, () => {
      bgWhite(); speedLines(960, 540, t, 30, '#d23c3c', 0.06);
      scaled(960, 420, pop(t, 0.05, 0.3), () => text(960, 460, 'BEAUTY TRENDS', 150, { font: 'MARK', spacing: 0 }));
      const p = clamp01((t - 0.3) / 0.22); if (t > 0.3) scaled(960, 640, lerp(2.6, 1, easeOut(p)), () => text(960, 690, 'THAT KILLED', 170, { font: 'MARK', color: '#d23c3c', spacing: 0 }));
      [[260, 300], [1660, 300], [300, 820], [1620, 820]].forEach(([x, y], i) => scaled(x, y, pop(t, 0.6 + i * 0.1), () => rotated(x, y, Math.sin(t * 3 + i) * 10, () => skull(x, y, 0.7))));
      paperGrain(0.04);
    });
  },
  // ---------- kohl ----------
  k03(t) {
    const [sx, sy] = shake(t, 0.3, 0.45, 22);
    moved(sx, sy, () => { bgWhite(); const p = clamp01(t / 0.3); scaled(960, 500, lerp(3, 1.6, easeOut(p)), () => pbTile(960, 500, 1)); if (t > 0.3) dustCloud(960, 700, 2.2, '#9aa3ad'); caption('LEAD', { color: '#9aa3ad' }); paperGrain(); });
  },
  // ---------- belladonna ----------
  b03(t) {
    bgSalon(t, { wall1: '#f1dcc4', wall2: '#e3c39c' });
    nightshade(1500, 900, 1.9);
    look(-0.3, () => lady(760, 1560, 1450, { dress: '#7d5ba6', pose: 'hold', mood: t > 1.6 ? 'happy' : 'worried', pupils: t > 1.6 }));
    const dy = lerp(-200, 120, easeInOut((t - 0.2) / 0.9));
    dropper(700, dy + 200, 1.1);
    if (t > 1.1) { const p = clamp01((t - 1.1) / 0.4); el('ellipse', { cx: 700, cy: lerp(dy + 240, 440, p), rx: 12, ry: 18, fill: '#7b4fa3' }); }
    if (t > 1.5) scaled(700, 440, pop(t, 1.5), () => text(700, 380, 'plip!', 60, { font: 'MARK', color: '#7b4fa3' }));
    vignette(0.3);
  },
  b06(t) {
    bgWhite(); glowAt(960, 500, 600, '#e9e0ff', 0.6);
    const p = easeInOut((t - 0.4) / 1.4);
    scaled(960, 500, 1 + 0.1 * p, () => eyeBig(960, 500, 1.4, { pupil: lerp(0.25, 0.95, p) }));
    if (t > 1.6) caption('ATROPINE');
  },
  // ---------- lead face paint ----------
  l05(t) {
    const B = 1.25;
    bgSalon(t);
    look(t < B ? 1 : 0, () => lady(760, 1560, 1500, { dress: '#c43b3b', hairColor: '#6a3e22', pose: 'hold', ruff: t >= B, mood: t < B ? 'neutral' : 'proud' }));
    if (t < B) { const k = easeOut(t / B); el('ellipse', { cx: 700, cy: 470, rx: 60 + 90 * k, ry: 30 + 50 * k, fill: '#ffffff', opacity: 0.85 }); }
    jar(1230, 980, 1.6, { label: 'CERUSE' });
    if (t >= B) [[430, 260], [1080, 230], [1020, 560], [470, 640], [1300, 420]].forEach(([x, y], i) => scaled(x, y, pop(t, B + i * 0.06) * (1 + 0.15 * Math.sin(t * 8 + i)), () => sparkle(x, y, 1.4)));
    vignette(0.3); flash(t, B, 0.22);
    if (t >= B) caption('PORCELAIN DOLL', { size: 110 });
  },
  l08(t) {
    bgSalon(t);
    look(t < 1.3 ? 1 : 0.6, () => lady(700, 1560, 1450, { dress: '#c43b3b', pose: 'stand', mood: t < 1 ? 'neutral' : t < 2 ? 'worried' : 'sad' }));
    [[560, 420], [830, 380], [690, 560], [780, 300], [600, 300]].forEach(([x, y], i) => { const k = pop(t, 0.6 + i * 0.35, 0.3); if (k > 0) el('ellipse', { cx: x, cy: y, rx: 34 * k, ry: 22 * k, fill: '#c97f6e', opacity: 0.85 }); });
    mirror(1400, 520, 1.2);
    vignette(0.3);
  },
  l10(t) { bgWhite(); look(1, () => mascot(480, GY, 560, { pose: 'point', mood: 'smug' })); subscribeClick(1220, 500, 1.4, 1.3); if (t > 1.6) scaled(1220, 720, pop(t, 1.6), () => text(1220, 740, '(less toxic)', 56, { color: '#555' })); paperGrain(0.04); },
  // ---------- arsenic wafers ----------
  w04(t) { bgWhite(); speedLines(560, 540, t, 30, '#000', 0.07); look(1, () => mascot(560, GY, 620, { pose: 'scared', mood: 'shocked' })); scaled(1300, 480, pop(t, 0.4), () => { wafer(1300, 480, 2.4); text(1300, 680, '...in a SNACK', 70, { font: 'MARK', color: '#d23c3c' }); }); paperGrain(0.04); },
  w06(t) {
    bgWhite(); glowAt(760, 600, 600, '#fff3c4', 0.8);
    shadow(700, 770, 240); waferBox(700, 760, 1.7);
    [0, 1, 2].forEach((i) => { const t0 = 0.5 + i * 0.22, p = clamp01((t - t0) / 0.35); if (t < t0) return; const y = lerp(-120, 770, easeOut(p)) - (p >= 1 ? Math.abs(Math.sin((t - t0 - 0.35) * 9)) * 30 * Math.exp(-(t - t0) * 4) : 0); el('circle', { cx: 1180 + i * 120, cy: y, r: 56, fill: '#efe3c3', stroke: INKC, 'stroke-width': 3 }); });
    const mx = lerp(2300, 1640, easeOut((t - 0.4) / 0.6));
    look(-1, () => mascot(mx, 960, 600, { pose: t > 1.7 ? 'scared' : 'stand', flip: true, mood: t > 1.7 ? 'worried' : 'neutral' }));
    if (t > 1.8) bubble(1640, 300, '"SAFE"??', { size: 56 });
    if (t > 2.2) caption('A REAL PRODUCT', { size: 96 });
    paperGrain(0.04);
  },
  w09(t) {
    bgWhite();
    const fall = easeInOut((t - 0.8) / 0.7);
    rotated(950, GY, -78 * fall, () => lady(950, GY, 560, { style: 'crinoline', dress: '#b06b8f', mood: fall > 0.1 ? 'shocked' : 'sad' }));
    if (t > 1.6) moved(lerp(900, 0, easeOut((t - 1.6) / 0.5)), 0, () => coffin(1450, 920, 1.3));
    paperGrain(0.04);
  },
  // ---------- arsenic green ----------
  g04(t) {
    bgBallroom();
    rotated(800, GY, Math.sin(t * 3) * 7, () => lady(800, GY, 620, { style: 'crinoline', dress: '#3fae5c', mood: 'happy' }));
    for (let k = 0; k < 4; k++) { const tp = (t + k * 0.5) % 2; dustCloud(800 + Math.sin(k) * 120, 760 - tp * 120, 0.6 + tp * 0.4); }
    look(-1, () => gent(1350, GY, 600, { hat: 'none', mood: 'happy', flip: true }));
    vignette(0.25);
  },
  g05(t) {
    bgBallroom();
    const a = t * 50;
    rotated(940, 880, Math.sin(t * 2.2) * 6, () => { moved(Math.cos(t * 2.2) * 60, 0, () => { lady(760, GY, 600, { style: 'crinoline', dress: '#3fae5c', mood: 'happy' }); skeleton(1130, GY, 600, { pose: 'cheer' }); }); });
    dustCloud(760, 700, 1.4);
    caption('THE ARSENIC WALTZ');
    [[300, 250], [1650, 300]].forEach(([x, y], i) => scaled(x, y, 0.8 + 0.2 * Math.sin(t * 4 + i), () => text(x, y, '♪', 110, { color: '#7b4fa3' })));
    vignette(0.25);
  },
  // ---------- crinoline fires ----------
  c05(t) {
    const IG = 1.3, [sx, sy] = shake(t, IG, 0.8, 16);
    moved(sx, sy, () => {
      bgSalon(t, { wall1: '#f3dcc0', wall2: '#e8c49a' }); fireplace(1530, 820, 1.15);
      if (t > IG) glowAt(820, 760, 520 * easeOut((t - IG) / 1.2), '#ff8a2a', 0.45);
      if (t > 0.2 && t < IG) { const p = (t - 0.2) / (IG - 0.2), x = lerp(1450, 930, p), y = 700 - Math.sin(p * Math.PI) * 260 + p * 180; for (let k = 0; k < 6; k++) el('circle', { cx: x + k * 18, cy: y - k * 6 * (1 - p), r: 12 - k * 1.8, fill: '#ffb030', opacity: 1 - k * 0.15 }); glowAt(x, y, 70, '#ffd54a', 0.7); }
      shadow(820, 960, 330);
      look(t < IG ? 1 : -0.5, () => moved(0, t > IG ? Math.sin(t * 19) * 6 : 0, () => lady(820, 960, 680, { style: 'crinoline', dress: '#e0a8c0', pose: t > IG ? 'scared' : 'stand', mood: t > IG ? 'scared' : 'neutral' })));
      if (t > IG) [[640, 955, 1.4], [820, 975, 1.8], [1000, 955, 1.4], [720, 900, 1.0], [930, 905, 1.1]].forEach(([x, y, s], i) => scaled(x, y, pop(t, IG + i * 0.12, 0.5), () => fire(x, y, s, false)));
      vignette(0.35);
    });
    if (t > IG + 0.4) caption('WHOOSH', { size: 130, color: '#ffb030' });
  },
  // ---------- mercury hats ----------
  h04(t) {
    bgWorkshop();
    const j = 9; moved(Math.sin(t * 47) * j, Math.cos(t * 39) * j * 0.6, () => gent(860, GY, 680, { hat: 'felt', coat: '#7a6a55', mood: 'scared', shaky: true }));
    moved(Math.sin(t * 30) * 4, -Math.abs(Math.sin(t * 9)) * 30, () => {}); // (hat hop handled by shake)
    caption('SHAKES + PARANOIA');
    vignette(0.3);
  },
  // ---------- corsets ----------
  co02(t) { bgWhite(); speedLines(960, 540, t, 30, '#7b4fa3', 0.07); const p = easeOut(t / 0.5); rotated(960, 500, (1 - p) * 360, () => scaled(960, 500, Math.max(0.01, p), () => text(960, 560, 'PLOT TWIST', 190, { font: 'MARK', color: '#7b4fa3', spacing: 0 }))); if (t > 0.7) { const e = text(960, 720, 'mostly exaggerated', 60, { color: '#444' }); e.setAttribute('opacity', clamp01((t - 0.7) / 0.3)); } paperGrain(0.04); },
  // ---------- radium ----------
  r07(t) {
    bgDark(); glowAt(860, 500, 380, '#9dff9a', 0.2 + 0.08 * Math.sin(t * 5));
    lady(860, GY, 680, { style: 'apron', dress: '#8fa6c0', hairColor: '#7a4a2a', mood: 'neutral', pose: 'hold' });
    const cyc = (t % 1.2) / 1.2, toLips = cyc < 0.5 ? easeInOut(cyc * 2) : easeInOut(2 - cyc * 2);
    brush(lerp(1150, 900, toLips), lerp(640, 470, toLips), 1.1, lerp(-30, -75, toLips));
    caption('LIP. DIP. PAINT.', { color: '#9dff9a' });
  },
  // ---------- x-rays ----------
  x04(t) {
    bgBathroom();
    xray(700, 960, 1.1, true);
    lady(1050, GY, 560, { style: 'modern', dress: '#e7a6b8', mood: t > 2 ? 'shocked' : 'happy', pose: 'sit' });
    for (let i = 0; i < 14; i++) { const t0 = 0.6 + i * 0.15; if (t < t0) continue; const p = clamp01((t - t0) / 1.2); const x = 980 + (i % 7) * 30 + Math.sin(t * 3 + i) * 20, y = lerp(560, 940, p); rawLine([[x, y], [x + 8, y + 22]], { width: 3, stroke: '#5a3a22' }); }
  },
  // ---------- lash lure ----------
  ll04(t) { bgWhite(); const p = easeInOut((t - 0.3) / 1.6); eyeBig(960, 520, 1.4, { red: p > 0.35, pupil: 0.3 }); el('ellipse', { cx: 960, cy: 520, rx: 290, ry: 190, fill: '#e04a4a', opacity: 0.35 * p }); paperGrain(0.04); },
  ll06(t) { const [sx, sy] = shake(t, 0.35, 0.5, 20); moved(sx, sy, () => { bgWhite(); stamp('100% LEGAL', { size: 190, t0: 0.1 }); paperGrain(0.04); }); },
  // ---------- lead hair dye ----------
  d08(t) { const [sx, sy] = shake(t, 0.35, 0.5, 24); moved(sx, sy, () => { bgWhite(); speedLines(960, 540, t, 34, '#d23c3c', 0.07); stamp('2022', { size: 300, rot: 0, t0: 0.1 }); paperGrain(0.04); }); },
  d10(t) { bgWhite(); phoneYT(800, 560, 1.4); look(-1, () => mascot(1350, GY, 520, { pose: 'scared', mood: t > 0.8 ? 'shocked' : 'neutral', flip: true })); if (t > 0.9) scaled(800, 380, pop(t, 0.9), () => pbTile(800, 380, 0.7)); paperGrain(0.04); },
  // ---------- outro ----------
  o08(t) { bgWhite(); mascot(520, GY, 560, { pose: t > 1.4 ? 'cheer' : 'point', mood: 'happy' }); subscribeClick(1200, 520, 1.5, 1.2); paperGrain(0.04); },
  o10(t) {
    bgWhite(); waferBox(600, 760, 1.4);
    const p = easeInOut((t - 0.4) / 0.8), bite = t > 1.3;
    look(-1, () => mascot(1350, GY, 600, { pose: 'hold', mood: bite ? 'proud' : 'happy', flip: true }));
    if (!bite) el('circle', { cx: lerp(1050, 1330, p), cy: lerp(700, 360, p), r: 50, fill: '#efe3c3', stroke: INKC, 'stroke-width': 3 });
    if (bite) scaled(1150, 300, pop(t, 1.3), () => text(1150, 300, 'CHOMP', 90, { font: 'MARK', color: '#2b6a3f' }));
    paperGrain(0.04);
  },
};
