// Animation + "polish" layer: seeded randomness (no jitter between frames), easing, pop-ins,
// expressive faces, shadows, lighting and richer backgrounds. Scenes call draw(t) with t in seconds.
/* global el, rawLine, rawPath, group, text, grad, rgrad, W, H, INKC, C, headOf, svg, defs */

function seedRandom(seed) {
  let a = seed >>> 0;
  Math.random = function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (p) => 1 - Math.pow(1 - clamp01(p), 3);
const easeInOut = (p) => { p = clamp01(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
function backOut(p) { p = clamp01(p); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); }
// scale-in with overshoot at t0; returns 0 before t0
function pop(t, t0, d = 0.35) { return t < t0 ? 0 : backOut((t - t0) / d); }
function scaled(cx, cy, k, fn) { if (k <= 0.001) return; group(`translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`, fn); }
function moved(dx, dy, fn) { group(`translate(${dx} ${dy})`, fn); }
function rotated(cx, cy, deg, fn) { group(`rotate(${deg} ${cx} ${cy})`, fn); }
function lerp(a, b, p) { return a + (b - a) * clamp01(p); }
// gentle idle motion for characters
function bob(t, speed = 1.6, amp = 6, phase = 0) { return Math.sin((t + phase) * speed * Math.PI) * amp; }
function shake(t, t0, d = 0.5, amp = 14) { if (t < t0 || t > t0 + d) return [0, 0]; const k = 1 - (t - t0) / d; return [Math.sin(t * 90) * amp * k, Math.cos(t * 77) * amp * k]; }
function blinkAt(t, period = 3.1, phase = 0.4) { return ((t + phase) % period) < 0.12; }

// ---------- lighting & depth ----------
function shadow(x, gy, w = 220) { el('ellipse', { cx: x, cy: gy + 6, rx: w, ry: w * 0.12, fill: '#000', opacity: 0.16 }); }
function vignette(strength = 0.35) { el('rect', { x: 0, y: 0, width: W, height: H, fill: rgrad([[0.55, '#000', 0], [1, '#000', strength]]) }); }
function glowAt(x, y, r, color, op = 0.5) { el('circle', { cx: x, cy: y, r, fill: rgrad([[0, color, op], [1, color, 0]]) }); }
function flash(t, t0, d = 0.25, color = '#fff') { if (t < t0 || t > t0 + d) return; el('rect', { x: 0, y: 0, width: W, height: H, fill: color, opacity: 0.85 * (1 - (t - t0) / d) }); }
function sparkle(x, y, s = 1, color = '#ffd54a') { rawPath(`M${x} ${y - 40 * s} Q ${x + 6 * s} ${y - 6 * s} ${x + 40 * s} ${y} Q ${x + 6 * s} ${y + 6 * s} ${x} ${y + 40 * s} Q ${x - 6 * s} ${y + 6 * s} ${x - 40 * s} ${y} Q ${x - 6 * s} ${y - 6 * s} ${x} ${y - 40 * s} Z`, { fill: color, width: 3 }); }
function speedLines(cx, cy, t, n = 26, color = '#000', op = 0.08) { for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + t * 0.2; const r0 = 520 + (i % 3) * 60; rawLine([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * 1400, cy + Math.sin(a) * 1400]], { stroke: color, width: 10 + (i % 4) * 6 }).setAttribute('opacity', op); } }

// ---------- richer interior ----------
function bgSalon(t = 0, { wall1 = '#f1d6b0', wall2 = '#e2bd8f', floorY = 820 } = {}) {
  el('rect', { x: 0, y: 0, width: W, height: floorY, fill: grad([[0, wall1], [1, wall2]]) });
  for (let i = 0; i < 24; i++) el('rect', { x: i * 80, y: 0, width: 40, height: floorY - 200, fill: '#ffffff', opacity: 0.05 });
  el('rect', { x: 0, y: floorY - 200, width: W, height: 200, fill: '#c8925f' });
  for (let i = 0; i < 9; i++) el('rect', { x: 40 + i * 215, y: floorY - 175, width: 170, height: 145, rx: 6, fill: 'none', stroke: '#a8743f', 'stroke-width': 5 });
  rawLine([[0, floorY - 200], [W, floorY - 200]], { width: 5, stroke: '#7a5232' });
  // window with curtains and light beam
  el('rect', { x: 1250, y: 90, width: 420, height: 460, fill: grad([[0, '#bfe6f5'], [1, '#e7f6fb']]), stroke: INKC, 'stroke-width': 6 });
  rawLine([[1460, 90], [1460, 550]], { width: 5 }); rawLine([[1250, 320], [1670, 320]], { width: 5 });
  rawPath(`M1210 60 Q 1260 300 1230 600 L1170 600 Q 1200 300 1150 60 Z`, { fill: '#9b2f45', width: 4 });
  rawPath(`M1710 60 Q 1660 300 1690 600 L1750 600 Q 1720 300 1770 60 Z`, { fill: '#9b2f45', width: 4 });
  rawLine([[1130, 55], [1790, 55]], { width: 12, stroke: '#b8892f' });
  const beam = el('path', { d: `M1250 550 L1670 550 L1500 ${floorY + 260} L900 ${floorY + 260} Z`, fill: '#fff7d6' }); beam.setAttribute('opacity', 0.18 + 0.03 * Math.sin(t * 2));
  // floor
  el('rect', { x: 0, y: floorY, width: W, height: H - floorY, fill: grad([[0, '#8a5a3a'], [1, '#6b4429']]) });
  for (let i = 0; i < 14; i++) rawLine([[i * 160 - 40, floorY], [i * 200 - 260, H]], { stroke: '#5a3a22', width: 2 });
  el('ellipse', { cx: 760, cy: floorY + 150, rx: 520, ry: 70, fill: '#7d2f3f', opacity: 0.85 });
  el('ellipse', { cx: 760, cy: floorY + 150, rx: 470, ry: 55, fill: 'none', stroke: '#d9a441', 'stroke-width': 5 });
  // wall frame painting
  el('rect', { x: 260, y: 150, width: 300, height: 220, fill: '#c9d9b0', stroke: '#b8892f', 'stroke-width': 14 });
  rawPath('M290 340 Q 360 240 420 300 Q 470 230 530 340 Z', { fill: '#7aa35a', width: 3 });
}

// ---------- expressive face (replaces the dot face) ----------
// mood: neutral | happy | proud | sad | worried | scared | shocked | smug | disgusted
function exprFace(x, hy, r, LW, { mood = 'neutral', look = 0, blink = false, talk = 0 } = {}) {
  const ey = hy - r * 0.02, ex = r * 0.34, er = r * 0.2;
  const wide = mood === 'scared' || mood === 'shocked';
  [-1, 1].forEach((sd) => {
    const cx = x + sd * ex;
    if (blink) { rawPath(`M${cx - er} ${ey} Q ${cx} ${ey + er * 0.5} ${cx + er} ${ey}`, { width: LW * 0.9 }); return; }
    const ry = wide ? er * 1.25 : er;
    el('ellipse', { cx, cy: ey, rx: er * (wide ? 1.1 : 0.95), ry, fill: '#fff', stroke: INKC, 'stroke-width': LW * 0.8 });
    const pr = wide ? er * 0.32 : er * 0.5;
    el('circle', { cx: cx + look * er * 0.45, cy: ey + (mood === 'sad' ? er * 0.25 : 0), r: pr, fill: INKC });
    el('circle', { cx: cx + look * er * 0.45 + pr * 0.35, cy: ey - pr * 0.4, r: pr * 0.3, fill: '#fff' });
    if (mood === 'proud' || mood === 'smug') el('path', { d: `M${cx - er * 1.1} ${ey - er * 0.15} L${cx + er * 1.1} ${ey - er * 0.15} L${cx + er * 1.1} ${ey - er * 1.4} L${cx - er * 1.1} ${ey - er * 1.4} Z`, fill: '#fff' });
    if (mood === 'proud' || mood === 'smug') rawLine([[cx - er, ey - er * 0.15], [cx + er, ey - er * 0.15]], { width: LW });
  });
  // brows
  const by = ey - er * 1.55;
  const browTilt = { sad: -1, worried: -1, scared: -1.3, shocked: 0, happy: 0.2, proud: 0.5, smug: 0.6, disgusted: 1, neutral: 0 }[mood] || 0;
  [-1, 1].forEach((sd) => { const cx = x + sd * ex; rawLine([[cx - er * 0.9, by + sd * browTilt * er * 0.35 - (wide ? er * 0.4 : 0)], [cx + er * 0.9, by - sd * browTilt * er * 0.35 - (wide ? er * 0.4 : 0)]], { width: LW * 1.2 }); });
  // blush
  if (['happy', 'proud', 'smug'].includes(mood)) [-1, 1].forEach((sd) => el('ellipse', { cx: x + sd * r * 0.58, cy: hy + r * 0.3, rx: r * 0.15, ry: r * 0.08, fill: '#f2a0a0', opacity: 0.6 }));
  // mouth (talk 0..1 opens it)
  const my = hy + r * 0.46, mw = r * 0.26;
  const open = Math.max(talk, wide ? 0.9 : 0);
  if (open > 0.15 || mood === 'shocked') {
    const h = r * (0.12 + 0.28 * open);
    rawPath(`M${x - mw} ${my - h * 0.3} Q ${x} ${my - h * 0.6} ${x + mw} ${my - h * 0.3} Q ${x + mw * 0.9} ${my + h} ${x} ${my + h} Q ${x - mw * 0.9} ${my + h} ${x - mw} ${my - h * 0.3} Z`, { fill: '#4a1c1c', width: LW * 0.9 });
    el('ellipse', { cx: x, cy: my + h * 0.55, rx: mw * 0.5, ry: h * 0.28, fill: '#e8848c' });
  } else if (mood === 'happy' || mood === 'proud') rawPath(`M${x - mw} ${my - r * 0.04} Q ${x} ${my + r * 0.22} ${x + mw} ${my - r * 0.04}`, { width: LW * 1.1 });
  else if (mood === 'smug') rawPath(`M${x - mw} ${my + r * 0.02} Q ${x + mw * 0.3} ${my + r * 0.1} ${x + mw} ${my - r * 0.1}`, { width: LW * 1.1 });
  else if (mood === 'sad' || mood === 'worried') rawPath(`M${x - mw * 0.8} ${my + r * 0.08} Q ${x} ${my - r * 0.1} ${x + mw * 0.8} ${my + r * 0.08}`, { width: LW * 1.1 });
  else if (mood === 'disgusted') rawLine([[x - mw, my], [x - mw * 0.3, my - r * 0.06], [x + mw * 0.3, my + r * 0.04], [x + mw, my - r * 0.03]], { width: LW * 1.1 });
  else rawLine([[x - mw * 0.6, my], [x + mw * 0.6, my]], { width: LW * 1.1 });
  if (mood === 'worried' || mood === 'scared') rawPath(`M${x + r * 0.95} ${hy - r * 0.55} q -16 30 0 38 q 16 -8 0 -38`, { fill: '#8ccbf0', width: 2.5 });
}
// draw an expressive face on top of a character drawn with inkPerson/lady/gent/mascot
function faceOn(x, gy, s, opts = {}, pose = 'stand') {
  const { r, hy, LW } = headOf(x, gy, s, pose);
  el('ellipse', { cx: x, cy: hy + r * 0.18, rx: r * 0.86, ry: r * 0.72, fill: '#fff' });
  exprFace(x, hy, r, LW, opts);
}
function glasses2(x, gy, s, pose = 'stand') { const { r, hy, LW } = headOf(x, gy, s, pose); [-1, 1].forEach((sd) => C(x + sd * r * 0.34, hy - r * 0.02, r * 0.27, { width: LW * 0.9 })); rawLine([[x - r * 0.08, hy - r * 0.05], [x + r * 0.08, hy - r * 0.05]], { width: LW * 0.9 }); }
