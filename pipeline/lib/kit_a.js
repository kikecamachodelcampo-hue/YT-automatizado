// Channel A kit ("dark & weird history"): characters, backgrounds, props, captions.
// Loaded after draw.js + ink.js. Everything in 1920x1080 space.
/* global el, rawLine, rawPath, group, text, inkPerson, mascot, POSES, paperGrain, room, plant, PAL, INKC, grad, rgrad, W, H, fire */

var GY = 960; // default ground line for characters
// ---------- geometry helper (matches inkPerson) ----------
function headOf(x, gy, s, pose = 'stand') {
  const P = POSES[pose] || POSES.stand, drop = P.seated ? s * 0.33 : 0;
  const r = s * 0.17, hy = gy - s + r + drop;
  return { r, hy, sy: hy + r + s * 0.01, hipY: gy - s * 0.4 + drop, LW: Math.max(3, s * 0.009) };
}
const C = (x, y, r, o) => rawPath(`M${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`, o);

// ---------- captions (Kelevin-style bold text with outline) ----------
function caption(t, { y = 980, size = 86, color = '#ffffff' } = {}) {
  const e = text(960, y, t, size, { font: 'MARK', color, spacing: 1 });
  e.setAttribute('stroke', '#111'); e.setAttribute('stroke-width', size * 0.12); e.setAttribute('paint-order', 'stroke'); e.setAttribute('stroke-linejoin', 'round');
}
function bubble(x, y, t, { size = 46, w = null, tail = 'left' } = {}) {
  const bw = w || Math.max(180, t.length * size * 0.55 + 60), bh = size * 1.9;
  rawPath(`M${x - bw / 2} ${y - bh / 2} Q ${x - bw / 2} ${y - bh / 2 - 6} ${x - bw / 2 + 30} ${y - bh / 2} L${x + bw / 2 - 30} ${y - bh / 2} Q ${x + bw / 2} ${y - bh / 2} ${x + bw / 2} ${y - bh / 2 + 30} L${x + bw / 2} ${y + bh / 2 - 30} Q ${x + bw / 2} ${y + bh / 2} ${x + bw / 2 - 30} ${y + bh / 2} L${x + (tail === 'left' ? -bw * 0.15 : bw * 0.25)} ${y + bh / 2} L${x + (tail === 'left' ? -bw * 0.32 : bw * 0.35)} ${y + bh / 2 + 45} L${x + (tail === 'left' ? -bw * 0.3 : bw * 0.08)} ${y + bh / 2} L${x - bw / 2 + 30} ${y + bh / 2} Q ${x - bw / 2} ${y + bh / 2} ${x - bw / 2} ${y + bh / 2 - 30} Z`, { fill: '#fff', width: 4 });
  text(x, y + size * 0.35, t, size, { color: '#222', spacing: 1 });
}
function note(x, y, lines, { size = 54, color = '#333' } = {}) { lines.forEach((l, i) => text(x, y + i * size * 1.25, l, size, { color, spacing: 2 })); }

// ---------- backgrounds ----------
function bgWhite() { el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fdfcf8' }); }
function bgDark() { el('rect', { x: 0, y: 0, width: W, height: H, fill: '#22262e' }); }
function bgEgypt() {
  el('rect', { x: 0, y: 0, width: W, height: 640, fill: grad([[0, '#8fc9e6'], [1, '#f3dfb0']]) });
  rawLine([[1250, 640], [1520, 330], [1790, 640]], { fill: '#d9b46a', width: 4, close: true });
  rawLine([[1520, 330], [1580, 640]], { stroke: '#b8924c', width: 3 });
  rawLine([[1050, 640], [1200, 470], [1350, 640]], { fill: '#e2c07a', width: 4, close: true });
  el('rect', { x: 0, y: 640, width: W, height: 440, fill: grad([[0, '#e9cf8f'], [1, '#d6b46c']]) });
  rawLine([[0, 640], [1920, 640]], { width: 3 });
  el('circle', { cx: 300, cy: 150, r: 70, fill: '#ffd54a' });
}
function bgPalace(wall = '#e8c9a0') { // renaissance / aristocratic interior
  el('rect', { x: 0, y: 0, width: W, height: 800, fill: wall });
  for (let i = 0; i < 3; i++) { const x0 = 260 + i * 560; rawPath(`M${x0} 640 L${x0} 300 Q ${x0 + 130} 150 ${x0 + 260} 300 L${x0 + 260} 640 Z`, { fill: '#bfe0ee', width: 5 }); rawLine([[x0 + 130, 205], [x0 + 130, 640]], { width: 4 }); }
  el('rect', { x: 0, y: 800, width: W, height: 280, fill: '#8a5a3a' });
  for (let i = 0; i < 12; i++) rawLine([[i * 180, 800], [i * 180 - 120, 1080]], { stroke: '#6e4529', width: 2 });
  rawLine([[0, 800], [1920, 800]], { width: 4 });
}
function bgBallroom() {
  el('rect', { x: 0, y: 0, width: W, height: 780, fill: '#f1e2c4' });
  for (let i = 0; i < 9; i++) rawLine([[i * 240 + 60, 0], [i * 240 + 60, 780]], { stroke: '#e0cca6', width: 18 });
  const cx = 960; rawLine([[cx, 0], [cx, 120]], { width: 4 });
  rawPath(`M${cx - 180} 150 Q ${cx} 230 ${cx + 180} 150`, { width: 5, fill: '#e8c35a' });
  for (let i = -3; i <= 3; i++) { el('circle', { cx: cx + i * 55, cy: 165 + Math.abs(i) * -4, r: 10, fill: '#ffd54a' }); }
  el('rect', { x: 0, y: 780, width: W, height: 300, fill: '#c9a86a' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 16; c++) if ((r + c) % 2) el('rect', { x: c * 120, y: 780 + r * 75, width: 120, height: 75, fill: '#a98a50' });
  rawLine([[0, 780], [1920, 780]], { width: 4 });
}
function bgWorkshop(wall = '#d8c3a0') {
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: wall });
  for (let k = 0; k < 2; k++) { const y = 250 + k * 190; rawLine([[1250, y], [1800, y]], { width: 8, stroke: '#6b4a2f' }); for (let j = 0; j < 6; j++) { const bx = 1280 + j * 85; rawPath(`M${bx} ${y} L${bx} ${y - 70} L${bx + 18} ${y - 90} L${bx + 42} ${y - 90} L${bx + 60} ${y - 70} L${bx + 60} ${y} Z`, { fill: ['#7fb38a', '#c96a4b', '#e8d06a', '#8fb0d8'][j % 4], width: 3 }); } }
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: '#7a5a3c' });
  rawLine([[0, 820], [1920, 820]], { width: 4 });
}
function bgLab() { bgWorkshop('#cfe0de'); }
function bgGreenWallpaper() {
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: '#3f9a5a' });
  for (let r = 0; r < 7; r++) for (let c = 0; c < 13; c++) { const x = c * 160 + (r % 2) * 80, y = r * 130 + 40; rawPath(`M${x} ${y} q 20 -30 40 0 q -20 30 -40 0`, { fill: '#8fd19b', width: 0 }); el('circle', { cx: x + 20, cy: y + 40, r: 6, fill: '#c8efc9' }); }
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: '#7a5a3c' });
  rawLine([[0, 820], [1920, 820]], { width: 4 });
}
function bgCongress() {
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: '#e9e3d6' });
  for (let i = 0; i < 7; i++) { const x = 160 + i * 270; el('rect', { x, y: 120, width: 70, height: 700, fill: '#f7f3ea' }); rawLine([[x, 120], [x, 820]], { width: 3 }); rawLine([[x + 70, 120], [x + 70, 820]], { width: 3 }); }
  el('rect', { x: 0, y: 70, width: W, height: 60, fill: '#d6cdb9' }); rawLine([[0, 130], [1920, 130]], { width: 3 });
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: '#5b3f2a' }); rawLine([[0, 820], [1920, 820]], { width: 4 });
}
function bgBathroom() {
  el('rect', { x: 0, y: 0, width: W, height: 820, fill: '#dfeff3' });
  for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) rawLine([[c * 120, r * 95], [c * 120 + 120, r * 95]], { stroke: '#c3dde3', width: 2 });
  for (let c = 0; c < 17; c++) rawLine([[c * 120, 0], [c * 120, 820]], { stroke: '#c3dde3', width: 2 });
  el('rect', { x: 0, y: 820, width: W, height: 260, fill: '#b9c7cc' }); rawLine([[0, 820], [1920, 820]], { width: 4 });
}
function bgNight() { el('rect', { x: 0, y: 0, width: W, height: H, fill: grad([[0, '#141a2e'], [1, '#2a3354']]) }); for (let i = 0; i < 60; i++) el('circle', { cx: Math.random() * W, cy: Math.random() * 700, r: 1 + Math.random() * 2, fill: '#fff', opacity: 0.7 }); }

// ---------- characters ----------
// lady: long hair + dress. dress: colour; style 'gown' | 'crinoline' | 'egypt' | 'apron' | 'modern'
function lady(x, gy, s, { dress = '#7d5ba6', style = 'gown', hairColor = '#5a3a22', mood = 'neutral', pose = 'stand', flip = false, ruff = false, crown = false, pupils = false, paleFace = false, blotches = false, liner = false, bob = false, onFire = false } = {}) {
  inkPerson(x, gy, s, { pose, mood, outfit: 'stick', hair: bob ? 'none' : 'long', hairColor, flip });
  const g = headOf(x, gy, s, pose), { r, hy, sy, hipY, LW } = g;
  group(flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    if (bob) rawPath(`M${x - r * 1.08} ${hy + r * 0.55} L${x - r * 1.1} ${hy - r * 0.3} Q ${x} ${hy - r * 1.45} ${x + r * 1.1} ${hy - r * 0.3} L${x + r * 1.08} ${hy + r * 0.55} L${x + r * 0.8} ${hy + r * 0.55} L${x + r * 0.8} ${hy - r * 0.35} Q ${x} ${hy - r * 0.7} ${x - r * 0.8} ${hy - r * 0.35} L${x - r * 0.8} ${hy + r * 0.55} Z`, { fill: '#151515', width: 2 });
    const hem = style === 'crinoline' ? gy - s * 0.02 : style === 'egypt' ? gy - s * 0.12 : hipY + s * 0.2;
    const half = style === 'crinoline' ? s * 0.45 : style === 'modern' ? s * 0.1 : s * 0.17;
    if (style === 'crinoline') {
      rawPath(`M${x - s * 0.05} ${sy} L${x + s * 0.05} ${sy} L${x + s * 0.06} ${hipY - s * 0.05} Q ${x + half * 0.9} ${hipY} ${x + half} ${hem} L${x - half} ${hem} Q ${x - half * 0.9} ${hipY} ${x - s * 0.06} ${hipY - s * 0.05} Z`, { fill: dress, width: LW });
      for (let i = 1; i < 4; i++) { const yy = hipY + (hem - hipY) * i / 4, w = s * 0.06 + (half - s * 0.06) * Math.sqrt(i / 4); rawPath(`M${x - w} ${yy} Q ${x} ${yy + 18} ${x + w} ${yy}`, { width: 2, stroke: 'rgba(0,0,0,0.35)' }); }
    } else if (style === 'egypt') {
      rawPath(`M${x - s * 0.05} ${sy} L${x + s * 0.05} ${sy} L${x + s * 0.11} ${hem} L${x - s * 0.11} ${hem} Z`, { fill: '#f4f1e6', width: LW });
      rawPath(`M${x - s * 0.09} ${sy - 2} Q ${x} ${sy + s * 0.07} ${x + s * 0.09} ${sy - 2}`, { width: LW * 2.2, stroke: '#2f8f8a' });
    } else {
      rawPath(`M${x - s * 0.05} ${sy} L${x + s * 0.05} ${sy} L${x + s * 0.06} ${hipY - s * 0.04} L${x + half} ${hem} L${x - half} ${hem} L${x - s * 0.06} ${hipY - s * 0.04} Z`, { fill: dress, width: LW });
      if (style === 'apron') rawPath(`M${x - s * 0.06} ${hipY - s * 0.02} L${x + s * 0.06} ${hipY - s * 0.02} L${x + s * 0.1} ${hem - s * 0.02} L${x - s * 0.1} ${hem - s * 0.02} Z`, { fill: '#f6f2ea', width: LW * 0.8 });
    }
    if (ruff) for (let i = 0; i < 10; i++) { const a = Math.PI * (0.05 + i / 9 * 0.9); C(x + Math.cos(a) * r * 0.75, sy + Math.sin(a) * r * 0.25 - r * 0.05, r * 0.17, { fill: '#fff', width: 2 }); }
    if (blotches) [[-0.45, 0.35], [0.5, 0.25], [0.1, 0.6], [-0.2, -0.5]].forEach(([dx, dy]) => el('ellipse', { cx: x + dx * r, cy: hy + dy * r, rx: r * 0.12, ry: r * 0.08, fill: '#c99a8a', opacity: 0.8 }));
    if (crown) rawLine([[x - r * 0.5, hy - r * 0.85], [x - r * 0.55, hy - r * 1.35], [x - r * 0.25, hy - r * 1.1], [x, hy - r * 1.45], [x + r * 0.25, hy - r * 1.1], [x + r * 0.55, hy - r * 1.35], [x + r * 0.5, hy - r * 0.85]], { fill: '#f2c230', width: LW, close: true });
    const ey = hy + r * 0.02, ex = r * 0.3;
    if (pupils) [-1, 1].forEach(sd => { C(x + sd * ex, ey, r * 0.2, { fill: '#fff', width: LW * 0.8 }); C(x + sd * ex, ey, r * 0.15, { fill: '#111', width: 0 }); });
    if (liner) [-1, 1].forEach(sd => rawLine([[x + sd * (ex - r * 0.14), ey - r * 0.06], [x + sd * (ex + r * 0.12), ey - r * 0.09], [x + sd * (ex + r * 0.3), ey - r * 0.02]], { width: LW * 1.6 }));
  });
  if (onFire) { fire(x - s * 0.15, gy - s * 0.03, s * 0.0028, false); fire(x + s * 0.2, gy, s * 0.0022, false); }
}
// gentleman: coat + hat. hat: 'top' | 'felt' | 'none'
function gent(x, gy, s, { coat = '#3b4a6b', hat = 'top', mood = 'neutral', pose = 'stand', flip = false, mustache = true, shaky = false, hairColor = null, labcoat = false, glasses = false } = {}) {
  inkPerson(x, gy, s, { pose, mood, outfit: 'tshirt', shirt: labcoat ? '#ffffff' : coat, flip, hair: hairColor ? 'messy' : 'none', hairColor });
  const { r, hy, LW } = headOf(x, gy, s, pose);
  group(flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    if (mustache) rawPath(`M${x - r * 0.3} ${hy + r * 0.32} Q ${x - r * 0.15} ${hy + r * 0.18} ${x} ${hy + r * 0.3} Q ${x + r * 0.15} ${hy + r * 0.18} ${x + r * 0.3} ${hy + r * 0.32} Q ${x} ${hy + r * 0.42} ${x - r * 0.3} ${hy + r * 0.32} Z`, { fill: '#3a2a1e', width: 1.5 });
    if (glasses) [-1, 1].forEach(sd => C(x + sd * r * 0.3, hy + r * 0.02, r * 0.2, { width: LW * 0.8 }));
    if (hat === 'top') { rawLine([[x - r * 0.62, hy - r * 0.75], [x + r * 0.62, hy - r * 0.75], [x + r * 0.55, hy - r * 1.75], [x - r * 0.55, hy - r * 1.75]], { fill: '#222', width: LW, close: true }); rawLine([[x - r * 0.95, hy - r * 0.75], [x + r * 0.95, hy - r * 0.75]], { width: LW * 2.2 }); rawLine([[x - r * 0.6, hy - r * 0.95], [x + r * 0.6, hy - r * 0.95]], { stroke: '#8a2b2b', width: LW * 1.6 }); }
    if (hat === 'felt') { rawPath(`M${x - r * 1.1} ${hy - r * 0.7} Q ${x} ${hy - r * 0.95} ${x + r * 1.1} ${hy - r * 0.7} L${x + r * 0.6} ${hy - r * 0.8} Q ${x + r * 0.6} ${hy - r * 1.55} ${x} ${hy - r * 1.55} Q ${x - r * 0.6} ${hy - r * 1.55} ${x - r * 0.6} ${hy - r * 0.8} Z`, { fill: '#6b5a48', width: LW }); }
    if (shaky) [-1, 1].forEach(side => { for (let i = 0; i < 3; i++) { const bx = x + side * (r * 1.4 + i * 14), by = hy - r * 0.3 + i * 18; rawPath(`M${bx} ${by} q ${side * 8} 8 0 16 q ${-side * 8} 8 0 16`, { width: 3 }); } });
  });
}
function skeleton(x, gy, s, { pose = 'stand', flip = false } = {}) {
  inkPerson(x, gy, s, { pose, mood: 'happy', outfit: 'stick', flip });
  const { r, hy } = headOf(x, gy, s, pose);
  [-1, 1].forEach(sd => C(x + sd * r * 0.32, hy, r * 0.2, { fill: '#111', width: 0 }));
  C(x, hy + r * 0.25, r * 0.07, { fill: '#111', width: 0 });
  for (let i = -2; i <= 2; i++) rawLine([[x + i * r * 0.12, hy + r * 0.45], [x + i * r * 0.12, hy + r * 0.62]], { width: 2.5 });
  for (let i = 0; i < 4; i++) rawLine([[x - s * 0.06, hy + r * 1.5 + i * s * 0.035], [x + s * 0.06, hy + r * 1.5 + i * s * 0.035]], { width: 3 });
}

// ---------- props ----------
function nightshade(x, y, s = 1) {
  rawPath(`M${x} ${y} Q ${x + 10 * s} ${y - 150 * s} ${x - 20 * s} ${y - 260 * s}`, { stroke: '#4b6b3a', width: 6 * s });
  [[-60, -120], [50, -170], [-50, -220], [40, -90]].forEach(([dx, dy]) => rawPath(`M${x} ${y + dy * s} q ${dx * s} -30 ${dx * 1.6 * s} 10 q ${-dx * s} 20 ${-dx * 1.6 * s} -10`, { fill: '#5e8f4a', width: 2.5 }));
  [[-30, -255], [25, -200]].forEach(([dx, dy]) => rawPath(`M${x + dx * s} ${y + dy * s} l ${-18 * s} ${40 * s} l ${36 * s} 0 Z`, { fill: '#7b4fa3', width: 2.5 }));
  [[-70, -150], [80, -125], [60, -60]].forEach(([dx, dy]) => { C(x + dx * s, y + dy * s, 16 * s, { fill: '#151515', width: 2 }); el('circle', { cx: x + dx * s + 5 * s, cy: y + dy * s - 6 * s, r: 4 * s, fill: '#fff' }); });
}
function bottle(x, y, s = 1, { color = '#7b4fa3', label = '', skull = false, glow = null } = {}) {
  if (glow) el('circle', { cx: x, cy: y - 90 * s, r: 160 * s, fill: rgrad([[0, glow, 0.6], [1, glow, 0]]) });
  rawPath(`M${x - 18 * s} ${y - 200 * s} L${x + 18 * s} ${y - 200 * s} L${x + 18 * s} ${y - 150 * s} Q ${x + 70 * s} ${y - 130 * s} ${x + 70 * s} ${y - 80 * s} L${x + 70 * s} ${y} L${x - 70 * s} ${y} L${x - 70 * s} ${y - 80 * s} Q ${x - 70 * s} ${y - 130 * s} ${x - 18 * s} ${y - 150 * s} Z`, { fill: color, width: 4 });
  el('rect', { x: x - 22 * s, y: y - 230 * s, width: 44 * s, height: 32 * s, fill: '#8a5a3a', stroke: INKC, 'stroke-width': 3 });
  const ly = skull ? 70 : 100;
  if (label) { el('rect', { x: x - 58 * s, y: y - ly * s, width: 116 * s, height: 60 * s, fill: '#f7f1df', stroke: INKC, 'stroke-width': 2.5 }); text(x, y - (ly - 40) * s, label, Math.min(30, 190 / Math.max(1, label.length)) * s, { spacing: 0 }); }
  if (skull) { C(x, y - 128 * s, 16 * s, { fill: '#fff', width: 2.5 }); rawLine([[x - 20 * s, y - 104 * s], [x + 20 * s, y - 92 * s]], { width: 3 }); rawLine([[x + 20 * s, y - 104 * s], [x - 20 * s, y - 92 * s]], { width: 3 }); }
}
function jar(x, y, s = 1, { color = '#ffffff', label = '' } = {}) {
  el('rect', { x: x - 80 * s, y: y - 120 * s, width: 160 * s, height: 120 * s, rx: 18 * s, fill: '#e8e0d0', stroke: INKC, 'stroke-width': 4 });
  el('rect', { x: x - 88 * s, y: y - 150 * s, width: 176 * s, height: 36 * s, rx: 8 * s, fill: '#c9a86a', stroke: INKC, 'stroke-width': 4 });
  rawPath(`M${x - 70 * s} ${y - 112 * s} Q ${x} ${y - 140 * s} ${x + 70 * s} ${y - 112 * s}`, { fill: color, width: 2 });
  if (label) text(x, y - 45 * s, label, 34 * s, { spacing: 0 });
}
function eyeBig(x, y, s = 1, { pupil = 0.35, red = false } = {}) {
  rawPath(`M${x - 260 * s} ${y} Q ${x} ${y - 200 * s} ${x + 260 * s} ${y} Q ${x} ${y + 200 * s} ${x - 260 * s} ${y} Z`, { fill: red ? '#ffe3e0' : '#fff', width: 6 });
  C(x, y, 110 * s, { fill: '#6b8fb5', width: 4 }); C(x, y, 110 * s * pupil + 20 * s, { fill: '#111', width: 0 }); el('circle', { cx: x + 35 * s, cy: y - 35 * s, r: 16 * s, fill: '#fff' });
  if (red) for (let i = 0; i < 6; i++) { const a = Math.PI * 2 * i / 6; rawPath(`M${x + Math.cos(a) * 240 * s} ${y + Math.sin(a) * 90 * s} q ${-Math.cos(a) * 40 * s} 10 ${-Math.cos(a) * 80 * s} ${-Math.sin(a) * 30 * s}`, { stroke: '#d34a4a', width: 3 }); }
}
function dropper(x, y, s = 1) {
  rawLine([[x, y], [x, y - 160 * s]], { width: 14 * s, stroke: '#cfe7f2' }); rawLine([[x - 8 * s, y - 10 * s], [x - 8 * s, y - 160 * s]], { width: 2 }); rawLine([[x + 8 * s, y - 10 * s], [x + 8 * s, y - 160 * s]], { width: 2 });
  rawPath(`M${x - 20 * s} ${y - 160 * s} Q ${x - 25 * s} ${y - 240 * s} ${x} ${y - 240 * s} Q ${x + 25 * s} ${y - 240 * s} ${x + 20 * s} ${y - 160 * s} Z`, { fill: '#2b2b2b', width: 3 });
  rawPath(`M${x} ${y + 15 * s} q -12 20 0 26 q 12 -6 0 -26`, { fill: '#7b4fa3', width: 2 });
}
function pbTile(x, y, s = 1, sym = 'Pb', name = 'LEAD', color = '#9aa3ad') {
  el('rect', { x: x - 110 * s, y: y - 110 * s, width: 220 * s, height: 220 * s, rx: 12, fill: color, stroke: INKC, 'stroke-width': 5 });
  text(x, y + 25 * s, sym, 120 * s, { font: 'HAND', weight: 700, spacing: 0 }); text(x, y + 85 * s, name, 30 * s, { spacing: 2 });
}
function waferBox(x, y, s = 1) {
  el('rect', { x: x - 170 * s, y: y - 230 * s, width: 340 * s, height: 230 * s, fill: '#f3e6c8', stroke: INKC, 'stroke-width': 5 });
  el('rect', { x: x - 170 * s, y: y - 230 * s, width: 340 * s, height: 44 * s, fill: '#8a2b2b', stroke: INKC, 'stroke-width': 5 });
  text(x, y - 196 * s, 'DR. CAMPBELL\'S', 28 * s, { color: '#fff', spacing: 1 });
  text(x, y - 135 * s, 'SAFE', 56 * s, { font: 'MARK', color: '#2b6a3f', spacing: 0 });
  text(x, y - 85 * s, 'ARSENIC', 44 * s, { font: 'MARK', spacing: 0 }); text(x, y - 40 * s, 'complexion wafers', 26 * s, {});
}
function wafer(x, y, s = 1) { C(x, y, 40 * s, { fill: '#efe3c3', width: 3 }); for (let i = -1; i <= 1; i++) rawLine([[x - 25 * s, y + i * 12 * s], [x + 25 * s, y + i * 12 * s]], { width: 1.5, stroke: '#b9a77d' }); }
function newspaper(x, y, s = 1, head = 'ARSENIC!', sub = '') {
  rawLine([[x - 260 * s, y - 330 * s], [x + 260 * s, y - 320 * s], [x + 250 * s, y + 20 * s], [x - 250 * s, y + 10 * s]], { fill: '#f2eee3', width: 4, close: true });
  text(x, y - 270 * s, 'THE DAILY NEWS', 30 * s, { spacing: 3 }); rawLine([[x - 230 * s, y - 250 * s], [x + 230 * s, y - 245 * s]], { width: 3 });
  text(x, y - 175 * s, head, 70 * s, { font: 'MARK', spacing: 0 }); if (sub) text(x, y - 120 * s, sub, 32 * s, {});
  for (let i = 0; i < 4; i++) rawLine([[x - 220 * s, y - 80 * s + i * 22 * s], [x + 220 * s, y - 78 * s + i * 22 * s]], { width: 2, stroke: '#999' });
}
function mirror(x, y, s = 1) { el('ellipse', { cx: x, cy: y, rx: 110 * s, ry: 150 * s, fill: '#cfe7f2', stroke: '#b8892f', 'stroke-width': 16 * s }); rawLine([[x - 40 * s, y - 60 * s], [x + 10 * s, y - 100 * s]], { stroke: '#fff', width: 8 }); rawLine([[x, y + 150 * s], [x, y + 300 * s]], { stroke: '#b8892f', width: 18 * s }); }
function fireplace(x, gy, s = 1) {
  el('rect', { x: x - 200 * s, y: gy - 300 * s, width: 400 * s, height: 300 * s, fill: '#b5654a', stroke: INKC, 'stroke-width': 5 });
  el('rect', { x: x - 240 * s, y: gy - 330 * s, width: 480 * s, height: 40 * s, fill: '#8a5a3a', stroke: INKC, 'stroke-width': 5 });
  rawPath(`M${x - 130 * s} ${gy} L${x - 130 * s} ${gy - 170 * s} Q ${x} ${gy - 250 * s} ${x + 130 * s} ${gy - 170 * s} L${x + 130 * s} ${gy} Z`, { fill: '#2a1f1a', width: 4 });
  fire(x, gy - 20 * s, 0.8 * s, true);
}
function candle(x, gy, s = 1) { el('rect', { x: x - 18 * s, y: gy - 120 * s, width: 36 * s, height: 120 * s, fill: '#f7f1df', stroke: INKC, 'stroke-width': 3 }); el('circle', { cx: x, cy: gy - 150 * s, r: 60 * s, fill: rgrad([[0, '#ffd54a', 0.6], [1, '#ffd54a', 0]]) }); rawPath(`M${x} ${gy - 180 * s} q -16 26 0 50 q 16 -24 0 -50`, { fill: '#ffb030', width: 2 }); }
function feltHat(x, y, s = 1) { rawPath(`M${x - 190 * s} ${y} Q ${x} ${y - 40 * s} ${x + 190 * s} ${y} L${x + 105 * s} ${y - 15 * s} Q ${x + 105 * s} ${y - 150 * s} ${x} ${y - 150 * s} Q ${x - 105 * s} ${y - 150 * s} ${x - 105 * s} ${y - 15 * s} Z`, { fill: '#6b5a48', width: 5 }); rawLine([[x - 100 * s, y - 40 * s], [x + 100 * s, y - 40 * s]], { stroke: '#3a2a1e', width: 14 * s }); }
function corset(x, y, s = 1) {
  rawPath(`M${x - 110 * s} ${y - 220 * s} Q ${x - 50 * s} ${y - 80 * s} ${x - 105 * s} ${y + 40 * s} L${x + 105 * s} ${y + 40 * s} Q ${x + 50 * s} ${y - 80 * s} ${x + 110 * s} ${y - 220 * s} Q ${x} ${y - 250 * s} ${x - 110 * s} ${y - 220 * s} Z`, { fill: '#e7b7c4', width: 5 });
  for (let i = 0; i < 6; i++) { const yy = y - 190 * s + i * 38 * s; rawLine([[x - 14 * s, yy], [x + 14 * s, yy + 20 * s]], { width: 2.5 }); rawLine([[x + 14 * s, yy], [x - 14 * s, yy + 20 * s]], { width: 2.5 }); }
  [-1, 1].forEach(sd => rawLine([[x + sd * 60 * s, y - 225 * s], [x + sd * 45 * s, y + 38 * s]], { width: 2, stroke: '#a0566b' }));
}
function jeans(x, y, s = 1) { rawPath(`M${x - 90 * s} ${y - 200 * s} L${x + 90 * s} ${y - 200 * s} L${x + 100 * s} ${y + 120 * s} L${x + 20 * s} ${y + 120 * s} L${x} ${y - 60 * s} L${x - 20 * s} ${y + 120 * s} L${x - 100 * s} ${y + 120 * s} Z`, { fill: '#4a6fa5', width: 5 }); rawLine([[x - 90 * s, y - 170 * s], [x + 90 * s, y - 170 * s]], { width: 3 }); }
function xray(x, gy, s = 1, on = true) {
  rawLine([[x, gy], [x, gy - 520 * s]], { width: 16 * s, stroke: '#6b7078' }); rawLine([[x, gy - 520 * s], [x + 260 * s, gy - 520 * s]], { width: 16 * s, stroke: '#6b7078' });
  rawPath(`M${x + 200 * s} ${gy - 560 * s} L${x + 340 * s} ${gy - 560 * s} L${x + 360 * s} ${gy - 440 * s} L${x + 180 * s} ${gy - 440 * s} Z`, { fill: '#a7adb5', width: 4 });
  el('rect', { x: x - 70 * s, y: gy - 30 * s, width: 140 * s, height: 30 * s, fill: '#555', stroke: INKC, 'stroke-width': 3 });
  if (on) for (let i = -2; i <= 2; i++) rawLine([[x + 270 * s + i * 20 * s, gy - 440 * s], [x + 270 * s + i * 60 * s, gy - 200 * s]], { stroke: '#7fe0ff', width: 4 });
}
function radiumJar(x, y, s = 1) { bottle(x, y, s, { color: '#7dff9a', label: 'RADIUM', glow: '#7dff9a' }); }
function watchDial(x, y, s = 1, glow = true) {
  if (glow) el('circle', { cx: x, cy: y, r: 220 * s, fill: rgrad([[0, '#9dff9a', 0.5], [1, '#9dff9a', 0]]) });
  C(x, y, 150 * s, { fill: '#1d2330', width: 6 });
  for (let i = 1; i <= 12; i++) { const a = Math.PI * 2 * i / 12 - Math.PI / 2; text(x + Math.cos(a) * 110 * s, y + Math.sin(a) * 110 * s + 12 * s, String(i), 34 * s, { color: '#9dff9a', spacing: 0 }); }
  rawLine([[x, y], [x, y - 80 * s]], { stroke: '#9dff9a', width: 6 }); rawLine([[x, y], [x + 60 * s, y + 20 * s]], { stroke: '#9dff9a', width: 6 });
}
function brush(x, y, s = 1, ang = -30) { group(`rotate(${ang} ${x} ${y})`, () => { rawLine([[x, y], [x, y - 220 * s]], { width: 12 * s, stroke: '#c9a86a' }); rawPath(`M${x - 10 * s} ${y} L${x + 10 * s} ${y} L${x} ${y + 40 * s} Z`, { fill: '#9dff9a', width: 3 }); }); }
function skull(x, y, s = 1) { C(x, y, 90 * s, { fill: '#fff', width: 5 }); el('rect', { x: x - 50 * s, y: y + 50 * s, width: 100 * s, height: 50 * s, fill: '#fff', stroke: INKC, 'stroke-width': 5 }); [-1, 1].forEach(sd => C(x + sd * 35 * s, y, 22 * s, { fill: '#111', width: 0 })); rawPath(`M${x} ${y + 25 * s} l -10 20 l 20 0 Z`, { fill: '#111', width: 0 }); for (let i = -1; i <= 1; i++) rawLine([[x + i * 25 * s, y + 55 * s], [x + i * 25 * s, y + 100 * s]], { width: 3 }); }
function warning(x, y, s = 1, t = 'WARNING') { rawLine([[x, y - 170 * s], [x + 190 * s, y + 120 * s], [x - 190 * s, y + 120 * s]], { fill: '#ffd23f', width: 8, close: true }); text(x, y + 60 * s, '!', 170 * s, { font: 'MARK', spacing: 0 }); if (t) text(x, y + 210 * s, t, 54 * s, { font: 'MARK', spacing: 1 }); }
function scroll(x, y, s = 1, lines = ['LAW', '1938']) {
  rawPath(`M${x - 220 * s} ${y - 260 * s} L${x + 220 * s} ${y - 260 * s} L${x + 220 * s} ${y + 220 * s} L${x - 220 * s} ${y + 220 * s} Z`, { fill: '#f3e6c8', width: 5 });
  [-260, 220].forEach(dy => el('ellipse', { cx: x, cy: y + dy * s, rx: 240 * s, ry: 26 * s, fill: '#e2cfa3', stroke: INKC, 'stroke-width': 5 }));
  lines.forEach((l, i) => text(x, y - 120 * s + i * 95 * s, l, 70 * s, { font: i === 0 ? 'MARK' : 'HAND', spacing: 1 }));
  for (let i = 0; i < 3; i++) rawLine([[x - 160 * s, y + 90 * s + i * 30 * s], [x + 160 * s, y + 90 * s + i * 30 * s]], { width: 2, stroke: '#999' });
}
function calendar(x, y, s = 1, big = '2022', small = 'YEAR') { el('rect', { x: x - 170 * s, y: y - 200 * s, width: 340 * s, height: 340 * s, rx: 20, fill: '#fff', stroke: INKC, 'stroke-width': 6 }); el('rect', { x: x - 170 * s, y: y - 200 * s, width: 340 * s, height: 90 * s, rx: 20, fill: '#d23c3c', stroke: INKC, 'stroke-width': 6 }); text(x, y - 135 * s, small, 46 * s, { color: '#fff', spacing: 3 }); text(x, y + 70 * s, big, 130 * s, { font: 'MARK', spacing: 0 }); }
function tube(x, y, s = 1, label = 'CREAM', color = '#f2d7e2') { rawPath(`M${x - 70 * s} ${y - 300 * s} L${x + 70 * s} ${y - 300 * s} L${x + 80 * s} ${y - 20 * s} L${x - 80 * s} ${y - 20 * s} Z`, { fill: color, width: 5 }); el('rect', { x: x - 45 * s, y: y - 20 * s, width: 90 * s, height: 50 * s, fill: '#fff', stroke: INKC, 'stroke-width': 4 }); text(x, y - 150 * s, label, 34 * s, { spacing: 0 }); }
function redX(x, y, s = 1) { rawLine([[x - 150 * s, y - 150 * s], [x + 150 * s, y + 150 * s]], { stroke: '#d23c3c', width: 26 * s }); rawLine([[x + 150 * s, y - 150 * s], [x - 150 * s, y + 150 * s]], { stroke: '#d23c3c', width: 26 * s }); }
function check(x, y, s = 1) { rawLine([[x - 110 * s, y], [x - 30 * s, y + 90 * s], [x + 130 * s, y - 110 * s]], { stroke: '#3aa655', width: 30 * s }); }
function ratingStars(x, y, n = 1, s = 1) { for (let i = 0; i < 5; i++) { const cx = x + (i - 2) * 110 * s; let d = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = (k % 2 ? 22 : 50) * s; d += (k ? 'L' : 'M') + (cx + Math.cos(a) * rr) + ' ' + (y + Math.sin(a) * rr); } rawPath(d + 'Z', { fill: i < n ? '#ffc93c' : '#e6e1d6', width: 4 }); } }
function flower(x, y, s = 1, color = '#3fae5c') { for (let i = 0; i < 6; i++) { const a = Math.PI * 2 * i / 6; el('ellipse', { cx: x + Math.cos(a) * 34 * s, cy: y + Math.sin(a) * 34 * s, rx: 30 * s, ry: 20 * s, fill: color, stroke: INKC, 'stroke-width': 3, transform: `rotate(${a * 57.3} ${x + Math.cos(a) * 34 * s} ${y + Math.sin(a) * 34 * s})` }); } C(x, y, 20 * s, { fill: '#ffd54a', width: 3 }); }
function dustCloud(x, y, s = 1, color = '#7ed38f') { for (let i = 0; i < 26; i++) el('circle', { cx: x + (Math.random() - 0.5) * 300 * s, cy: y + (Math.random() - 0.5) * 160 * s, r: (4 + Math.random() * 10) * s, fill: color, opacity: 0.6 }); }
function coffin(x, gy, s = 1) { rawLine([[x - 60 * s, gy], [x - 90 * s, gy - 300 * s], [x - 40 * s, gy - 400 * s], [x + 40 * s, gy - 400 * s], [x + 90 * s, gy - 300 * s], [x + 60 * s, gy]], { fill: '#6b4a2f', width: 5, close: true }); rawLine([[x, gy - 330 * s], [x, gy - 200 * s]], { stroke: '#e8d06a', width: 10 * s }); rawLine([[x - 45 * s, gy - 290 * s], [x + 45 * s, gy - 290 * s]], { stroke: '#e8d06a', width: 10 * s }); }
function arrowR(x1, y1, x2, y2, c = '#d23c3c') { rawLine([[x1, y1], [x2, y2]], { stroke: c, width: 8 }); const a = Math.atan2(y2 - y1, x2 - x1); rawLine([[x2 - Math.cos(a - 0.5) * 40, y2 - Math.sin(a - 0.5) * 40], [x2, y2], [x2 - Math.cos(a + 0.5) * 40, y2 - Math.sin(a + 0.5) * 40]], { stroke: c, width: 8 }); }
function phoneYT(x, y, s = 1) { el('rect', { x: x - 130 * s, y: y - 240 * s, width: 260 * s, height: 480 * s, rx: 30 * s, fill: '#222', stroke: INKC, 'stroke-width': 5 }); el('rect', { x: x - 110 * s, y: y - 200 * s, width: 220 * s, height: 380 * s, fill: '#fff' }); el('rect', { x: x - 100 * s, y: y - 180 * s, width: 200 * s, height: 115 * s, fill: '#d9d9d9' }); rawPath(`M${x - 20 * s} ${y - 150 * s} L${x + 25 * s} ${y - 122 * s} L${x - 20 * s} ${y - 95 * s} Z`, { fill: '#e33', width: 0 }); for (let i = 0; i < 3; i++) el('rect', { x: x - 100 * s, y: y - 40 * s + i * 50 * s, width: 200 * s, height: 30 * s, fill: '#eee' }); }
function subscribeBtn(x, y, s = 1) { el('rect', { x: x - 210 * s, y: y - 55 * s, width: 420 * s, height: 110 * s, rx: 55 * s, fill: '#e62117', stroke: INKC, 'stroke-width': 5 }); text(x, y + 22 * s, 'SUBSCRIBE', 62 * s, { font: 'MARK', color: '#fff', spacing: 2 }); }
function wig(x, y, s = 1) { for (let i = 0; i < 9; i++) C(x - 80 * s + (i % 3) * 80 * s, y - (Math.floor(i / 3)) * 70 * s, 50 * s, { fill: '#f0ece6', width: 3 }); }
function worldMap(x, y, s = 1) { el('ellipse', { cx: x, cy: y, rx: 420 * s, ry: 230 * s, fill: '#bfe0ee', stroke: INKC, 'stroke-width': 5 }); [[-220, -60, 140, 110], [-120, 90, 70, 80], [60, -70, 120, 90], [120, 60, 110, 70], [260, -40, 110, 90], [300, 120, 60, 40]].forEach(([dx, dy, w, h]) => el('ellipse', { cx: x + dx * s, cy: y + dy * s, rx: w * s * 0.6, ry: h * s * 0.6, fill: '#e2c07a', stroke: INKC, 'stroke-width': 3 })); }
function pin(x, y, s = 1) { rawPath(`M${x} ${y} Q ${x - 40 * s} ${y - 50 * s} ${x - 40 * s} ${y - 80 * s} A ${40 * s} ${40 * s} 0 1 1 ${x + 40 * s} ${y - 80 * s} Q ${x + 40 * s} ${y - 50 * s} ${x} ${y} Z`, { fill: '#d23c3c', width: 4 }); C(x, y - 80 * s, 14 * s, { fill: '#fff', width: 0 }); }
function grave(x, gy, s = 1, t = 'RIP') { rawPath(`M${x - 110 * s} ${gy} L${x - 110 * s} ${gy - 220 * s} Q ${x} ${gy - 320 * s} ${x + 110 * s} ${gy - 220 * s} L${x + 110 * s} ${gy} Z`, { fill: '#b9bec4', width: 5 }); text(x, gy - 160 * s, t, 60 * s, { font: 'MARK', spacing: 0 }); }

// ---------- scene shortcuts ----------
function chapter(t, num = '') { bgWhite(); if (num) text(960, 380, num, 90, { color: '#d23c3c', font: 'MARK', spacing: 0 }); text(960, 600, t, 140, { font: 'MARK', color: '#111', spacing: 0 }); paperGrain(0.04); }
function narr(lines, { pose = 'point', mood = 'happy', side = 'left', size = 64 } = {}) {
  bgWhite(); const mx = side === 'left' ? 520 : 1400; mascot(mx, 950, 620, { pose, mood, flip: side !== 'left' });
  note(side === 'left' ? 1240 : 680, 430 - (lines.length - 1) * size * 0.6, lines, { size }); paperGrain(0.04);
}
function big(lines, { color = '#111', y = 520, size = 120, sub = null } = {}) { bgWhite(); lines.forEach((l, i) => text(960, y + i * size * 1.1 - (lines.length - 1) * size * 0.5, l, size, { font: 'MARK', color: Array.isArray(color) ? color[i] : color, spacing: 0 })); if (sub) text(960, y + lines.length * size * 0.75 + 40, sub, 54, { color: '#444', spacing: 2 }); paperGrain(0.04); }
