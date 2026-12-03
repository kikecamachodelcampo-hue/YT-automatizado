// HQ illustration layer: redraws the most-used assets with real illustration techniques
// (shading clipped to shapes, fabric folds, hair strands + highlights, detailed interiors).
// Loaded last; overrides kit functions so every scene improves without edits.
/* global el, rawLine, rawPath, group, text, grad, rgrad, W, H, INKC, C, headOf, POSES, lady, gent, mascot, defs, target, paperGrain, bgPalace, bgBathroom, bgWhite */
let __clipN = 0;
function clipTo(d, fn) {
  const id = 'cl' + (__clipN++);
  const cp = el('clipPath', { id }, defs()); el('path', { d }, cp);
  const g = el('g', { 'clip-path': `url(#${id})` }); const prev = target; target = g;
  try { fn(); } finally { target = prev; }
}
function shadeShape(d, x0, x1, { shadow = 0.22, light = 0.16, folds = [] } = {}) {
  clipTo(d, () => {
    const w = x1 - x0;
    el('rect', { x: x0 + w * 0.62, y: 0, width: w * 0.6, height: H, fill: '#000', opacity: shadow });
    el('rect', { x: x0 + w * 0.08, y: 0, width: w * 0.12, height: H, fill: '#fff', opacity: light });
    folds.forEach((f) => rawPath(f, { stroke: '#000', width: 3 }).setAttribute('opacity', 0.22));
  });
}
// recompute the dress outline exactly like kit_a.lady
function dressGeom(x, gy, s, style, pose) {
  const { r, hy, sy, hipY } = headOf(x, gy, s, pose);
  const hem = style === 'crinoline' ? gy - s * 0.02 : style === 'egypt' ? gy - s * 0.12 : hipY + s * 0.2;
  const half = style === 'crinoline' ? s * 0.45 : style === 'modern' ? s * 0.1 : s * 0.17;
  let d;
  if (style === 'crinoline') d = `M${x - s * 0.05} ${sy} L${x + s * 0.05} ${sy} L${x + s * 0.06} ${hipY - s * 0.05} Q ${x + half * 0.9} ${hipY} ${x + half} ${hem} L${x - half} ${hem} Q ${x - half * 0.9} ${hipY} ${x - s * 0.06} ${hipY - s * 0.05} Z`;
  else if (style === 'egypt') d = `M${x - s * 0.05} ${sy} L${x + s * 0.05} ${sy} L${x + s * 0.11} ${hem} L${x - s * 0.11} ${hem} Z`;
  else d = `M${x - s * 0.05} ${sy} L${x + s * 0.05} ${sy} L${x + s * 0.06} ${hipY - s * 0.04} L${x + half} ${hem} L${x - half} ${hem} L${x - s * 0.06} ${hipY - s * 0.04} Z`;
  return { d, hem, half: style === 'egypt' ? s * 0.11 : half, r, hy, sy, hipY };
}
const _ladyHQ = lady;
lady = function (x, gy, s, o = {}) {
  _ladyHQ(x, gy, s, o);
  if (!window.HQ) return;
  const style = o.style || 'gown', pose = o.pose || 'stand', flip = !!o.flip;
  group(flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    const { d, hem, half, r, hy, sy, hipY } = dressGeom(x, gy, s, style, pose);
    const folds = [];
    const nF = style === 'crinoline' ? 5 : 3;
    for (let i = 0; i < nF; i++) { const fx = x - half * 0.7 + (i / (nF - 1)) * half * 1.4; folds.push(`M${x + (fx - x) * 0.25} ${hipY} Q ${x + (fx - x) * 0.7} ${(hipY + hem) / 2} ${fx} ${hem - 4}`); }
    shadeShape(d, x - half, x + half, { folds });
    // hem trim + waist ribbon
    if (style === 'crinoline' || style === 'gown') {
      rawLine([[x - half * 0.98, hem - s * 0.018], [x + half * 0.98, hem - s * 0.018]], { stroke: '#fff', width: s * 0.008 }).setAttribute('opacity', 0.55);
      rawLine([[x - s * 0.06, hipY - s * 0.045], [x + s * 0.06, hipY - s * 0.045]], { stroke: '#000', width: s * 0.012 }).setAttribute('opacity', 0.25);
    }
    // hair strands + highlight (long hair only)
    if (!o.bob && style !== 'egypt') {
      for (let i = 0; i < 4; i++) { const sx = x + (i < 2 ? -1 : 1) * r * (0.85 + (i % 2) * 0.12); rawPath(`M${sx} ${hy - r * 0.4} Q ${sx + (i < 2 ? -1 : 1) * r * 0.08} ${hy + r * 0.4} ${sx} ${hy + r * 1.2}`, { stroke: '#000', width: Math.max(2, s * 0.004) }).setAttribute('opacity', 0.28); }
      rawPath(`M${x - r * 0.7} ${hy - r * 0.78} Q ${x - r * 0.2} ${hy - r * 1.08} ${x + r * 0.35} ${hy - r * 0.9}`, { stroke: '#fff', width: Math.max(3, s * 0.008) }).setAttribute('opacity', 0.35);
    }
  });
};
const _gentHQ = gent;
gent = function (x, gy, s, o = {}) {
  _gentHQ(x, gy, s, o);
  if (!window.HQ) return;
  const pose = o.pose || 'stand';
  group(o.flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    const { sy, hipY } = headOf(x, gy, s, pose);
    const d = `M${x - s * 0.07} ${sy} L${x + s * 0.07} ${sy} L${x + s * 0.075} ${hipY + s * 0.03} L${x - s * 0.075} ${hipY + s * 0.03} Z`;
    shadeShape(d, x - s * 0.075, x + s * 0.075, { shadow: 0.2, light: 0.12 });
    if (!o.labcoat) { // white shirt V + lapels + buttons
      rawPath(`M${x - s * 0.035} ${sy} L${x} ${sy + s * 0.09} L${x + s * 0.035} ${sy} Z`, { fill: '#f4f1ea', width: 2.5 });
      rawLine([[x - s * 0.035, sy], [x - s * 0.012, sy + s * 0.07]], { width: 2.5 }); rawLine([[x + s * 0.035, sy], [x + s * 0.012, sy + s * 0.07]], { width: 2.5 });
    } else rawLine([[x, sy], [x, hipY + s * 0.03]], { width: 2.5 });
    for (let i = 0; i < 3; i++) C(x, sy + s * (0.11 + i * 0.045), Math.max(3, s * 0.006), { fill: o.labcoat ? '#ccc' : '#c9a86a', width: 1.5 });
  });
};
// richer interiors -------------------------------------------------------
function damaskPattern(fg = '#000', op = 0.07) {
  const d = defs(); const id = 'dmk' + fg.replace('#', '') + String(op).replace('.', '');
  if (!d.querySelector('#' + id)) {
    const p = el('pattern', { id, width: 120, height: 150, patternUnits: 'userSpaceOnUse' }, d);
    const g = el('g', { opacity: op }, p);
    el('path', { d: 'M60 20 C 80 40 90 55 60 80 C 30 55 40 40 60 20 Z M60 80 C 75 95 80 115 60 130 C 40 115 45 95 60 80 Z', fill: fg }, g);
    el('circle', { cx: 0, cy: 75, r: 10, fill: fg }, g); el('circle', { cx: 120, cy: 75, r: 10, fill: fg }, g);
  }
  return `url(#${id})`;
}
const _bgPalaceHQ = bgPalace;
bgPalace = function (wall = '#e8c9a0') {
  if (!window.HQ) return _bgPalaceHQ(wall);
  el('rect', { x: 0, y: 0, width: W, height: 800, fill: grad([[0, wall], [1, '#00000000']]) });
  el('rect', { x: 0, y: 0, width: W, height: 800, fill: wall });
  el('rect', { x: 0, y: 0, width: W, height: 800, fill: damaskPattern('#5a3a22', 0.09) });
  el('rect', { x: 0, y: 0, width: W, height: 800, fill: rgrad([[0.3, '#fff', 0.18], [1, '#000', 0.12]]) });
  el('rect', { x: 0, y: 0, width: W, height: 46, fill: '#f3e6d0' }); rawLine([[0, 46], [W, 46]], { width: 4 }); rawLine([[0, 58], [W, 58]], { width: 2, stroke: '#a8743f' });
  // wainscot
  el('rect', { x: 0, y: 610, width: W, height: 190, fill: '#a8743f' }); el('rect', { x: 0, y: 610, width: W, height: 16, fill: '#c9925a' });
  for (let i = 0; i < 10; i++) { el('rect', { x: 30 + i * 195, y: 650, width: 160, height: 120, rx: 4, fill: '#9a6a3a', stroke: '#6b4429', 'stroke-width': 3 }); }
  rawLine([[0, 610], [W, 610]], { width: 4 });
  // arched windows with curtains + light
  for (let i = 0; i < 3; i++) {
    const x0 = 260 + i * 560;
    el('path', { d: `M${x0 + 40} 610 L${x0 - 60} 1080 L${x0 + 320} 1080 L${x0 + 220} 610 Z`, fill: '#fff6d8', opacity: 0.12 });
    rawPath(`M${x0} 600 L${x0} 300 Q ${x0 + 130} 150 ${x0 + 260} 300 L${x0 + 260} 600 Z`, { fill: grad([[0, '#bfe6f5'], [1, '#eaf7fb']]), width: 6 });
    rawLine([[x0 + 130, 205], [x0 + 130, 600]], { width: 4 }); rawLine([[x0, 420], [x0 + 260, 420]], { width: 4 });
    rawPath(`M${x0 - 40} 170 Q ${x0 + 10} 380 ${x0 - 20} 610 L${x0 - 70} 610 Q ${x0 - 40} 380 ${x0 - 80} 170 Z`, { fill: '#8e2a3f', width: 3.5 });
    rawPath(`M${x0 + 300} 170 Q ${x0 + 250} 380 ${x0 + 280} 610 L${x0 + 330} 610 Q ${x0 + 300} 380 ${x0 + 340} 170 Z`, { fill: '#8e2a3f', width: 3.5 });
    rawLine([[x0 - 90, 168], [x0 + 350, 168]], { width: 9, stroke: '#b8892f' });
  }
  // floor
  el('rect', { x: 0, y: 800, width: W, height: 280, fill: grad([[0, '#8a5a3a'], [1, '#5e3b24']]) });
  for (let i = 0; i < 16; i++) rawLine([[i * 150 - 60, 800], [i * 190 - 300, 1080]], { stroke: '#4a2e1a', width: 2 }).setAttribute('opacity', 0.6);
  el('rect', { x: 0, y: 800, width: W, height: 20, fill: '#000', opacity: 0.18 });
  rawLine([[0, 800], [W, 800]], { width: 4 });
};
const _bgBathHQ = bgBathroom;
bgBathroom = function () {
  if (!window.HQ) return _bgBathHQ();
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: grad([[0, '#e6f3f6'], [1, '#cfe5ea']]) });
  for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) { const x = c * 120 + (r % 2) * 60, y = r * 92; el('rect', { x: x + 3, y: y + 3, width: 114, height: 86, rx: 6, fill: '#ffffff', opacity: 0.35 }); }
  el('rect', { x: 0, y: 560, width: W, height: 260, fill: '#bcd9df' }); rawLine([[0, 560], [W, 560]], { width: 4 });
  // mirror cabinet + sink
  el('rect', { x: 1380, y: 120, width: 360, height: 300, rx: 14, fill: grad([[0, '#d8eef3'], [1, '#f7fcfd']]), stroke: INKC, 'stroke-width': 6 });
  rawLine([[1420, 170], [1500, 130]], { stroke: '#fff', width: 10 });
  rawPath('M1400 600 L1720 600 Q 1700 690 1560 700 Q 1420 690 1400 600 Z', { fill: '#fdfdfd', width: 5 });
  rawLine([[1560, 600], [1560, 560], [1600, 560]], { width: 6, stroke: '#9aa3ad' });
  el('rect', { x: 120, y: 260, width: 18, height: 220, fill: '#c9a86a' }); rawPath('M100 260 L280 260 L270 480 L110 480 Z', { fill: '#e7a6b8', width: 4 });
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: grad([[0, '#9fb3b8'], [1, '#7f9297']]) });
  for (let c = 0; c < 12; c++) rawLine([[c * 170, 820], [c * 210 - 200, 1080]], { stroke: '#6e8186', width: 2 });
  el('rect', { x: 0, y: 820, width: W, height: 18, fill: '#000', opacity: 0.15 }); rawLine([[0, 820], [W, 820]], { width: 4 });
};
const _bgWhiteHQ = bgWhite;
bgWhite = function () {
  if (!window.HQ) return _bgWhiteHQ();
  el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fbf8f1' });
  el('rect', { x: 0, y: 0, width: W, height: H, fill: rgrad([[0.45, '#ffffff', 0.6], [1, '#e9dfcc', 0.9]]) });
};

// ---- more interiors / exteriors ----
function woodWall(y0, y1, base = '#b98a5a', dark = '#8a5a32') {
  el('rect', { x: 0, y: y0, width: W, height: y1 - y0, fill: grad([[0, base], [1, dark]]) });
  for (let i = 0; i < 26; i++) { const x = i * 76; rawLine([[x, y0], [x, y1]], { stroke: '#5e3b20', width: 2 }).setAttribute('opacity', 0.45); if (i % 3 === 0) C(x + 38, y0 + 120 + (i * 53) % 400, 6, { fill: '#6b4429', width: 0 }); }
}
const _bgWorkshopHQ = bgWorkshop;
bgWorkshop = function (wall = '#d8c3a0') {
  if (!window.HQ) return _bgWorkshopHQ(wall);
  woodWall(0, 820, '#c79a68', '#8f6238');
  // window with light shaft
  rawPath('M150 120 L520 120 L520 470 L150 470 Z', { fill: grad([[0, '#d6eef7'], [1, '#f5fbfd']]), width: 7 }); rawLine([[335, 120], [335, 470]], { width: 5 }); rawLine([[150, 295], [520, 295]], { width: 5 });
  el('path', { d: 'M150 470 L520 470 L820 1080 L260 1080 Z', fill: '#fff4d2', opacity: 0.16 });
  // shelves with jars/bottles
  for (let k = 0; k < 2; k++) { const y = 250 + k * 190; el('rect', { x: 1230, y, width: 600, height: 18, fill: '#6b4429', stroke: INKC, 'stroke-width': 3 }); for (let j = 0; j < 6; j++) { const bx = 1260 + j * 92; rawPath(`M${bx} ${y} L${bx} ${y - 70} Q ${bx} ${y - 90} ${bx + 20} ${y - 92} L${bx + 40} ${y - 92} Q ${bx + 60} ${y - 90} ${bx + 60} ${y - 70} L${bx + 60} ${y} Z`, { fill: ['#7fb38a', '#c96a4b', '#e8d06a', '#8fb0d8'][(j + k) % 4], width: 3 }); el('rect', { x: bx + 8, y: y - 60, width: 12, height: 50, fill: '#fff', opacity: 0.35 }); } }
  // hanging tools
  rawLine([[700, 140], [1100, 140]], { width: 6, stroke: '#5e3b20' }); [760, 860, 980].forEach((x, i) => { rawLine([[x, 140], [x, 200 + i * 20]], { width: 3 }); el('rect', { x: x - 14, y: 200 + i * 20, width: 28, height: 70, rx: 6, fill: '#9aa3ad', stroke: INKC, 'stroke-width': 3 }); });
  // workbench + floor
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: grad([[0, '#7a5a3c'], [1, '#4f3722']]) });
  el('rect', { x: 0, y: 820, width: W, height: 20, fill: '#000', opacity: 0.2 }); rawLine([[0, 820], [W, 820]], { width: 4 });
};
const _bgLabHQ = bgLab;
bgLab = function () {
  if (!window.HQ) return _bgLabHQ();
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: grad([[0, '#dcebea'], [1, '#bdd5d3']]) });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 20; c++) el('rect', { x: c * 100 + (r % 2) * 50, y: 560 + r * 52, width: 96, height: 48, fill: '#fff', opacity: 0.25 });
  // chalkboard with formulas
  el('rect', { x: 120, y: 110, width: 560, height: 320, fill: '#2f4a3a', stroke: '#8a5a32', 'stroke-width': 14 });
  ['As + O2 → ?', 'Pb3O4', 'Hg + heat', 'Ra-226 ☢'].forEach((t, i) => text(400, 180 + i * 70, t, 40, { color: '#e8efe6', spacing: 1 }));
  // shelves + glassware
  for (let k = 0; k < 2; k++) { const y = 250 + k * 190; el('rect', { x: 1230, y, width: 600, height: 16, fill: '#8a8f96', stroke: INKC, 'stroke-width': 3 }); for (let j = 0; j < 5; j++) { const bx = 1280 + j * 110; rawPath(`M${bx} ${y} L${bx + 70} ${y} L${bx + 45} ${y - 60} L${bx + 45} ${y - 100} L${bx + 25} ${y - 100} L${bx + 25} ${y - 60} Z`, { fill: ['#bfe6f5', '#d9f2c9', '#f2d7e2', '#fff1b3', '#d9d0e8'][j], width: 3 }); } }
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: grad([[0, '#8f9a9c'], [1, '#6c7779']]) });
  rawLine([[0, 820], [W, 820]], { width: 4 });
};
const _bgBallHQ = bgBallroom;
bgBallroom = function () {
  if (!window.HQ) return _bgBallHQ();
  el('rect', { x: 0, y: 0, width: W, height: 780, fill: grad([[0, '#f6e8c9'], [1, '#e3c99a']]) });
  el('rect', { x: 0, y: 0, width: W, height: 780, fill: damaskPattern('#a8743f', 0.12) });
  for (let i = 0; i < 6; i++) { const x = 80 + i * 360; el('rect', { x, y: 60, width: 90, height: 720, fill: grad([[0, '#fffaf0'], [1, '#e8dcc4']]), stroke: INKC, 'stroke-width': 4 }); el('rect', { x: x - 15, y: 40, width: 120, height: 30, fill: '#f3e6d0', stroke: INKC, 'stroke-width': 4 }); }
  // chandelier
  const cx = 960; rawLine([[cx, 0], [cx, 110]], { width: 5 });
  rawPath(`M${cx - 220} 150 Q ${cx} 250 ${cx + 220} 150`, { width: 8, stroke: '#b8892f' }); rawPath(`M${cx - 140} 190 Q ${cx} 260 ${cx + 140} 190`, { width: 6, stroke: '#b8892f' });
  for (let i = -4; i <= 4; i++) { const x = cx + i * 52, y = 160 + Math.abs(i) * -6 + 40; el('circle', { cx: x, cy: y - 30, r: 40, fill: rgrad([[0, '#ffd54a', 0.5], [1, '#ffd54a', 0]]) }); el('rect', { x: x - 6, y: y - 24, width: 12, height: 26, fill: '#fff8e6', stroke: INKC, 'stroke-width': 2 }); rawPath(`M${x} ${y - 40} q -7 10 0 16 q 7 -6 0 -16`, { fill: '#ffb030', width: 1.5 }); }
  el('rect', { x: 0, y: 780, width: W, height: 300, fill: '#c9a86a' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 16; c++) if ((r + c) % 2) el('rect', { x: c * 120, y: 780 + r * 75, width: 120, height: 75, fill: '#9b7c44' });
  el('rect', { x: 0, y: 780, width: W, height: 300, fill: grad([[0, '#ffffff22'], [1, '#00000055']]) });
  rawLine([[0, 780], [W, 780]], { width: 4 });
};
const _bgEgyptHQ = bgEgypt;
bgEgypt = function () {
  if (!window.HQ) return _bgEgyptHQ();
  el('rect', { x: 0, y: 0, width: W, height: 660, fill: grad([[0, '#6fb6dc'], [0.7, '#cfe6ee'], [1, '#f6e3b8']]) });
  el('circle', { cx: 300, cy: 160, r: 160, fill: rgrad([[0, '#fff2b0', 0.8], [1, '#fff2b0', 0]]) }); el('circle', { cx: 300, cy: 160, r: 70, fill: '#ffd54a' });
  // distant dunes + pyramids with shaded faces
  rawPath('M0 600 Q 300 540 600 590 T 1200 580 T 1920 570 L1920 660 L0 660 Z', { fill: '#e8c98a', width: 0 });
  [[1520, 300, 330], [1180, 460, 180]].forEach(([px, py, h]) => { rawLine([[px - h, 640], [px, py], [px + h, 640]], { fill: '#e2bd77', width: 4, close: true }); rawLine([[px, py], [px + h * 0.25, 640], [px + h, 640]], { fill: '#b98f4a', width: 3, close: true }); for (let k = 1; k < 7; k++) { const y = py + (640 - py) * k / 7; rawLine([[px - h * k / 7, y], [px + h * k / 7 * 0.25, y]], { stroke: '#a37a3a', width: 2 }).setAttribute('opacity', 0.5); } });
  // palm tree
  rawPath('M260 660 Q 250 520 300 400', { stroke: '#7a5232', width: 18 }); [[-120, -20], [-80, -70], [20, -90], [110, -40], [90, 20], [-60, 30]].forEach(([dx, dy]) => rawPath(`M300 400 Q ${300 + dx * 0.5} ${400 + dy - 40} ${300 + dx} ${400 + dy}`, { stroke: '#4d8a3a', width: 16 }));
  el('rect', { x: 0, y: 640, width: W, height: 440, fill: grad([[0, '#ecd295'], [1, '#c9a45e']]) });
  for (let i = 0; i < 18; i++) { const y = 700 + i * 22, x = (i * 173) % 1700; rawPath(`M${x} ${y} q 60 -12 120 0 t 120 0`, { stroke: '#b8924c', width: 2.5 }).setAttribute('opacity', 0.6); }
  rawLine([[0, 640], [W, 640]], { width: 3 });
};
const _bgCongressHQ = bgCongress;
bgCongress = function () {
  if (!window.HQ) return _bgCongressHQ();
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: grad([[0, '#efe9dc'], [1, '#d9cfba']]) });
  // flags
  [300, 1620].forEach((x) => { rawLine([[x, 140], [x, 760]], { width: 8, stroke: '#b8892f' }); for (let k = 0; k < 7; k++) el('rect', { x: x + 6, y: 160 + k * 26, width: 230, height: 13, fill: k % 2 ? '#fff' : '#c43b3b' }); el('rect', { x: x + 6, y: 160, width: 100, height: 92, fill: '#2f3b6b' }); });
  for (let i = 0; i < 6; i++) { const x = 520 + i * 180; el('rect', { x, y: 120, width: 70, height: 700, fill: grad([[0, '#fffdf7'], [1, '#e9e1cf']]), stroke: INKC, 'stroke-width': 3 }); }
  el('rect', { x: 0, y: 70, width: W, height: 60, fill: '#d6cdb9', stroke: INKC, 'stroke-width': 3 });
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: grad([[0, '#6b4429'], [1, '#3f2716']]) });
  el('rect', { x: 0, y: 820, width: W, height: 18, fill: '#000', opacity: 0.2 }); rawLine([[0, 820], [W, 820]], { width: 4 });
};
const _bgDarkHQ = bgDark;
bgDark = function () {
  if (!window.HQ) return _bgDarkHQ();
  // dim workshop at night (watch-dial factory / cold open)
  el('rect', { x: 0, y: 0, width: W, height: H, fill: grad([[0, '#1d222c'], [1, '#2b2f3a']]) });
  for (let i = 0; i < 26; i++) rawLine([[i * 76, 0], [i * 76, 800]], { stroke: '#3a404d', width: 2 });
  [480, 1440].forEach((x) => { rawLine([[x, 0], [x, 120]], { width: 3, stroke: '#555' }); rawPath(`M${x - 60} 160 L${x + 60} 160 L${x + 30} 120 L${x - 30} 120 Z`, { fill: '#3a3f4a', width: 3 }); el('path', { d: `M${x - 60} 160 L${x + 60} 160 L${x + 260} 820 L${x - 260} 820 Z`, fill: '#fff4c8', opacity: 0.05 }); });
  el('rect', { x: 0, y: 800, width: W, height: 280, fill: '#161a21' }); rawLine([[0, 800], [W, 800]], { width: 3, stroke: '#444' });
};
