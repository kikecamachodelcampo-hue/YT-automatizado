// Drawing library injected into the browser page. Canvas is 1920x1080 SVG.
// Style: clean cartoon (Ink Explainer-like): big white round head, blue T-shirt, jeans,
// flat colour backgrounds, slightly hand-drawn outlines (rough.js, low roughness).
/* global rough, document */
const NS = 'http://www.w3.org/2000/svg';
const W = 1920, H = 1080;
const INK = '#1d1d1d';
const BASE = { roughness: 0.55, bowing: 0.6, strokeWidth: 5, stroke: INK };
let svg, rc, target;
let _gid = 0;

function init(el) { svg = el; rc = rough.svg(el); target = el; }
function add(n) { target.appendChild(n); return n; }
function o(x = {}) { return { ...BASE, seed: 1 + Math.floor(Math.random() * 1e9), ...x }; }
const fillS = (c, extra = {}) => ({ fill: c, fillStyle: 'solid', ...extra });

const line = (x1, y1, x2, y2, s = {}) => add(rc.line(x1, y1, x2, y2, o(s)));
const circle = (x, y, d, s = {}) => add(rc.circle(x, y, d, o(s)));
const ellipse = (x, y, w, h, s = {}) => add(rc.ellipse(x, y, w, h, o(s)));
const poly = (pts, s = {}) => add(rc.polygon(pts, o(s)));
const path = (d, s = {}) => add(rc.path(d, o(s)));
const rect = (x, y, w, h, s = {}) => add(rc.rectangle(x, y, w, h, o(s)));
const curve = (pts, s = {}) => add(rc.curve(pts, o(s)));

function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  (parent || target).appendChild(e);
  return e;
}
function defs() {
  return svg.querySelector('defs') || svg.insertBefore(document.createElementNS(NS, 'defs'), svg.firstChild);
}
function grad(stops, x2 = 0, y2 = 1) {
  const id = 'g' + (_gid++);
  const g = el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, defs());
  stops.forEach(([off, c]) => el('stop', { offset: off, 'stop-color': c }, g));
  return `url(#${id})`;
}
function rgrad(stops) {
  const id = 'g' + (_gid++);
  const g = el('radialGradient', { id }, defs());
  stops.forEach(([off, c, op = 1]) => el('stop', { offset: off, 'stop-color': c, 'stop-opacity': op }, g));
  return `url(#${id})`;
}
// group helper: draw inside a <g> with a transform
function group(transform, fn) {
  const g = el('g', { transform });
  const prev = target; target = g; fn(); target = prev; return g;
}
function text(x, y, t, size, { color = INK, font = 'HAND', rot = 0, anchor = 'middle', weight = 400, spacing = 2 } = {}) {
  const e = el('text', {
    x, y, 'font-family': font, 'font-size': size, fill: color, 'text-anchor': anchor,
    'font-weight': weight, 'letter-spacing': spacing, transform: `rotate(${rot} ${x} ${y})`,
  });
  e.textContent = t; return e;
}

// ---------- backgrounds ----------
function bgSolid(c = '#fbfaf5') { el('rect', { x: 0, y: 0, width: W, height: H, fill: c }); }
function sky(c1, c2) { el('rect', { x: 0, y: 0, width: W, height: H, fill: grad([[0, c1], [1, c2]]) }); }
function stars(n = 70, maxY = 600) {
  for (let i = 0; i < n; i++) el('circle', { cx: Math.random() * W, cy: Math.random() * maxY, r: 1 + Math.random() * 2.5, fill: '#fff', opacity: 0.5 + Math.random() * 0.5 });
}
function moon(x, y, d = 120) { circle(x, y, d, fillS('#f6f1d5', { stroke: '#d9d2a8', strokeWidth: 3 })); circle(x - d * 0.15, y - d * 0.1, d * 0.2, fillS('#e6dfb8', { stroke: 'none' })); }
function sun(x, y, d = 200) { circle(x, y, d, fillS('#ffc93c', { stroke: '#f0a500', strokeWidth: 4 })); }
function mountains(baseY, color = '#b9c8dc', snow = true, seedShift = 0) {
  const peaks = [[-100, baseY], [180 + seedShift, baseY - 300], [460, baseY - 120], [760 + seedShift, baseY - 380], [1080, baseY - 140], [1380 - seedShift, baseY - 330], [1700, baseY - 160], [2050, baseY - 260], [2050, baseY]];
  poly(peaks, fillS(color, { strokeWidth: 3, stroke: '#7f93ad' }));
  if (snow) for (let i = 1; i < peaks.length - 1; i += 2) {
    const [px, py] = peaks[i]; const h = (baseY - py) * 0.25;
    poly([[px, py], [px - h * 0.8, py + h], [px - h * 0.3, py + h * 0.8], [px, py + h * 1.05], [px + h * 0.35, py + h * 0.8], [px + h * 0.8, py + h]], fillS('#ffffff', { strokeWidth: 2, stroke: '#7f93ad' }));
  }
}
function snowGround(y, c = '#f3f7fb', shade = '#cfdeee') {
  path(`M-20 ${y} Q 400 ${y - 50} 900 ${y - 10} T 1940 ${y - 20} L1940 1100 L-20 1100 Z`, fillS(c, { strokeWidth: 4 }));
  for (let i = 0; i < 9; i++) { const sx = 100 + Math.random() * 1700, sy = y + 60 + Math.random() * (H - y - 80); line(sx, sy, sx + 60 + Math.random() * 80, sy - 4, { stroke: shade, strokeWidth: 4 }); }
}
function grassGround(y, c = '#8fb95b') { path(`M-20 ${y} Q 500 ${y - 30} 960 ${y} T 1940 ${y} L1940 1100 L-20 1100 Z`, fillS(c, { strokeWidth: 4 })); }
function pine(x, y, h = 260, snowy = true) {
  rect(x - h * 0.04, y - h * 0.12, h * 0.08, h * 0.14, fillS('#6b4a2f', { strokeWidth: 3 }));
  const lv = [[0.12, 0.55, 0.42], [0.42, 0.8, 0.34], [0.68, 1.0, 0.25]];
  lv.forEach(([b, t, w]) => {
    const yb = y - h * b, yt = y - h * t;
    poly([[x - h * w, yb], [x + h * w, yb], [x, yt]], fillS('#2f6b52', { strokeWidth: 3 }));
    if (snowy) poly([[x - h * w * 0.55, yb - (yb - yt) * 0.45], [x, yt], [x + h * w * 0.55, yb - (yb - yt) * 0.45], [x + h * w * 0.2, yb - (yb - yt) * 0.38], [x, yb - (yb - yt) * 0.5], [x - h * w * 0.2, yb - (yb - yt) * 0.38]], fillS('#ffffff', { strokeWidth: 2 }));
  });
}
function cloud(x, y, w = 260, c = '#ffffff') {
  [[0, 0, 0.5], [0.3, -0.18, 0.55], [0.6, 0, 0.45]].forEach(([dx, dy, d]) => circle(x + dx * w, y + dy * w, d * w, fillS(c, { stroke: 'none' })));
  el('rect', { x: x - 0.1 * w, y: y - 0.02 * w, width: 0.8 * w, height: 0.22 * w, fill: c, rx: 0.1 * w });
}
function snowflakes(n = 60, color = '#ffffff') {
  for (let i = 0; i < n; i++) el('circle', { cx: Math.random() * W, cy: Math.random() * H, r: 3 + Math.random() * 5, fill: color, opacity: 0.85 });
}
function rockHill(x, y, w, h, c = '#8b8278') {
  path(`M${x - w / 2} ${y} Q ${x - w * 0.45} ${y - h * 0.9} ${x - w * 0.1} ${y - h} Q ${x + w * 0.3} ${y - h * 1.05} ${x + w * 0.5} ${y}`, fillS(c, { strokeWidth: 5 }));
}
function caveMouth(x, y, w, h) {
  path(`M${x - w / 2} ${y} Q ${x - w / 2} ${y - h} ${x} ${y - h} Q ${x + w / 2} ${y - h} ${x + w / 2} ${y} Z`, fillS('#211b17', { strokeWidth: 5 }));
}
function caveInterior(dark = false) {
  bgSolid(dark ? '#120e0c' : '#2a221d');
  path(`M0 0 L1920 0 L1920 1080 L1650 1080 Q 1700 600 1500 300 Q 1200 120 960 130 Q 600 120 380 330 Q 200 600 270 1080 L0 1080 Z`, fillS(dark ? '#3a302a' : '#6e5c4c', { strokeWidth: 5 }));
  path(`M0 860 Q 960 780 1920 870 L1920 1080 L0 1080 Z`, fillS(dark ? '#2e2620' : '#5a4838', { strokeWidth: 5 }));
  for (let i = 0; i < 6; i++) { const rx = 120 + Math.random() * 1680; ellipse(rx, 950 + Math.random() * 80, 60 + Math.random() * 60, 30, fillS(dark ? '#3d332c' : '#7a6656', { strokeWidth: 3 })); }
}
function glowEyes(x, y, gap = 90, d = 34) {
  [-1, 1].forEach(s => {
    el('circle', { cx: x + s * gap / 2, cy: y, r: d * 1.6, fill: rgrad([[0, '#ffd23f', 0.6], [1, '#ffd23f', 0]]) });
    ellipse(x + s * gap / 2, y, d, d * 0.7, fillS('#ffe066', { stroke: '#c79a00', strokeWidth: 2 }));
    ellipse(x + s * gap / 2, y, d * 0.22, d * 0.6, fillS('#1d1d1d', { stroke: 'none' }));
  });
}
function fire(x, y, s = 1, glow = true) {
  if (glow) el('circle', { cx: x, cy: y - 60 * s, r: 260 * s, fill: rgrad([[0, '#ffb347', 0.55], [1, '#ffb347', 0]]) });
  line(x - 70 * s, y + 8 * s, x + 70 * s, y - 14 * s, { stroke: '#5a3a22', strokeWidth: 18 * s });
  line(x - 70 * s, y - 14 * s, x + 70 * s, y + 8 * s, { stroke: '#6b4a2f', strokeWidth: 18 * s });
  path(`M${x - 55 * s} ${y - 5 * s} Q ${x - 75 * s} ${y - 80 * s} ${x - 20 * s} ${y - 120 * s} Q ${x - 25 * s} ${y - 70 * s} ${x} ${y - 160 * s} Q ${x + 40 * s} ${y - 90 * s} ${x + 25 * s} ${y - 60 * s} Q ${x + 60 * s} ${y - 80 * s} ${x + 55 * s} ${y - 5 * s} Z`, fillS('#ff7b22', { stroke: '#d9480f', strokeWidth: 4 }));
  path(`M${x - 28 * s} ${y - 5 * s} Q ${x - 35 * s} ${y - 50 * s} ${x} ${y - 90 * s} Q ${x + 30 * s} ${y - 50 * s} ${x + 28 * s} ${y - 5 * s} Z`, fillS('#ffd23f', { stroke: 'none' }));
}
function spear(x1, y1, x2, y2) {
  line(x1, y1, x2, y2, { stroke: '#7a5232', strokeWidth: 7 });
  const a = Math.atan2(y2 - y1, x2 - x1), L = 40;
  poly([[x2 + Math.cos(a) * L, y2 + Math.sin(a) * L], [x2 + Math.cos(a + 1.9) * 14, y2 + Math.sin(a + 1.9) * 14], [x2 + Math.cos(a - 1.9) * 14, y2 + Math.sin(a - 1.9) * 14]], fillS('#9aa0a6', { strokeWidth: 3 }));
}
function arrow(x1, y1, x2, y2, c = INK, w = 5) {
  line(x1, y1, x2, y2, { stroke: c, strokeWidth: w });
  const a = Math.atan2(y2 - y1, x2 - x1), L = 26;
  line(x2, y2, x2 - Math.cos(a - 0.5) * L, y2 - Math.sin(a - 0.5) * L, { stroke: c, strokeWidth: w });
  line(x2, y2, x2 - Math.cos(a + 0.5) * L, y2 - Math.sin(a + 0.5) * L, { stroke: c, strokeWidth: w });
}
function hourglass(x, y, s = 1) {
  rect(x - 50 * s, y - 90 * s, 100 * s, 14 * s, fillS('#a8743f', { strokeWidth: 3 }));
  rect(x - 50 * s, y + 76 * s, 100 * s, 14 * s, fillS('#a8743f', { strokeWidth: 3 }));
  path(`M${x - 40 * s} ${y - 76 * s} L${x + 40 * s} ${y - 76 * s} Q ${x + 40 * s} ${y - 20 * s} ${x + 6 * s} ${y} Q ${x + 40 * s} ${y + 20 * s} ${x + 40 * s} ${y + 76 * s} L${x - 40 * s} ${y + 76 * s} Q ${x - 40 * s} ${y + 20 * s} ${x - 6 * s} ${y} Q ${x - 40 * s} ${y - 20 * s} ${x - 40 * s} ${y - 76 * s} Z`, fillS('#eef6fb', { strokeWidth: 3 }));
  poly([[x - 26 * s, y + 74 * s], [x + 26 * s, y + 74 * s], [x, y + 40 * s]], fillS('#e8b04b', { stroke: 'none' }));
  poly([[x - 18 * s, y - 40 * s], [x + 18 * s, y - 40 * s], [x, y - 8 * s]], fillS('#e8b04b', { stroke: 'none' }));
}
function thermometer(x, y, s = 1, level = 0.12) {
  rect(x - 22 * s, y - 300 * s, 44 * s, 300 * s, fillS('#ffffff', { strokeWidth: 4 }));
  circle(x, y + 20 * s, 80 * s, fillS('#3d8fd6', { strokeWidth: 4 }));
  rect(x - 10 * s, y - 300 * s * level, 20 * s, 300 * s * level + 10, fillS('#3d8fd6', { stroke: 'none' }));
  for (let i = 1; i < 6; i++) line(x + 22 * s, y - 50 * s * i, x + 40 * s, y - 50 * s * i, { strokeWidth: 3 });
}

// ---------- characters ----------
const POSES = {
  // arm: [elbow, hand] relative to shoulder; leg: [knee, foot] relative to hip. Units of figure height.
  stand: { aL: [[-0.07, 0.12], [-0.09, 0.24]], aR: [[0.07, 0.12], [0.09, 0.24]], lL: [[-0.03, 0.18], [-0.05, 0.36]], lR: [[0.03, 0.18], [0.05, 0.36]] },
  hug: { front: true, aL: [[0.0, 0.13], [0.13, 0.07]], aR: [[0.0, 0.14], [-0.13, 0.09]], lL: [[-0.02, 0.18], [-0.03, 0.36]], lR: [[0.02, 0.18], [0.03, 0.36]] },
  run: { aL: [[-0.11, 0.07], [-0.07, -0.04]], aR: [[0.1, 0.07], [0.18, -0.02]], lL: [[-0.07, 0.17], [-0.21, 0.27]], lR: [[0.12, 0.13], [0.12, 0.36]] },
  point: { aL: [[-0.07, 0.12], [-0.09, 0.24]], aR: [[0.12, 0.0], [0.25, -0.05]], lL: [[-0.03, 0.18], [-0.05, 0.36]], lR: [[0.03, 0.18], [0.05, 0.36]] },
  cheer: { aL: [[-0.12, -0.04], [-0.17, -0.17]], aR: [[0.12, -0.04], [0.17, -0.17]], lL: [[-0.03, 0.18], [-0.06, 0.36]], lR: [[0.03, 0.18], [0.06, 0.36]] },
  scared: { aL: [[-0.12, 0.02], [-0.13, -0.1]], aR: [[0.12, 0.02], [0.13, -0.1]], lL: [[-0.05, 0.18], [-0.08, 0.36]], lR: [[0.05, 0.18], [0.08, 0.36]] },
  hold: { aL: [[-0.07, 0.12], [-0.09, 0.24]], aR: [[0.06, 0.12], [0.14, 0.06]], lL: [[-0.03, 0.18], [-0.05, 0.36]], lR: [[0.03, 0.18], [0.05, 0.36]] },
  // seated poses: legs relative to hip, hip sits at ground level
  sit: { seated: true, aL: [[0.04, 0.12], [0.16, 0.15]], aR: [[0.06, 0.12], [0.19, 0.14]], lL: [[0.14, -0.1], [0.22, 0.04]], lR: [[0.17, -0.08], [0.26, 0.04]] },
  sitHug: { seated: true, front: true, aL: [[0.07, 0.08], [0.15, -0.0]], aR: [[0.09, 0.09], [0.17, 0.01]], lL: [[0.12, -0.14], [0.2, 0.04]], lR: [[0.15, -0.12], [0.23, 0.04]] },
  sitWarm: { seated: true, aL: [[0.1, 0.08], [0.22, 0.02]], aR: [[0.11, 0.1], [0.24, 0.05]], lL: [[0.14, -0.1], [0.22, 0.04]], lR: [[0.17, -0.08], [0.26, 0.04]] },
};

function thickLine(x1, y1, x2, y2, color, w) {
  line(x1, y1, x2, y2, { stroke: INK, strokeWidth: w + 8, roughness: 0.3 });
  line(x1, y1, x2, y2, { stroke: color, strokeWidth: w, roughness: 0.3 });
}

function face(hx, hy, r, mood) {
  const ey = hy - r * 0.08, ex = r * 0.32;
  const eye = (x) => { el('ellipse', { cx: x, cy: ey, rx: r * 0.085, ry: r * 0.12, fill: INK }); el('circle', { cx: x + r * 0.03, cy: ey - r * 0.05, r: r * 0.025, fill: '#fff' }); };
  const brow = (x, tilt) => rawLine([[x - r * 0.14, ey - r * 0.3 - tilt], [x + r * 0.14, ey - r * 0.3 + tilt]], { width: 4.5 });
  eye(hx - ex); eye(hx + ex);
  const my = hy + r * 0.4, w = { width: 4.5 };
  switch (mood) {
    case 'happy': rawPath(`M${hx - r * 0.26} ${my - r * 0.06} Q ${hx} ${my + r * 0.2} ${hx + r * 0.26} ${my - r * 0.06}`, w); break;
    case 'big': rawPath(`M${hx - r * 0.3} ${my - r * 0.1} Q ${hx} ${my + r * 0.38} ${hx + r * 0.3} ${my - r * 0.1} Z`, { ...w, fill: '#3a1a1a' }); rawPath(`M${hx - r * 0.14} ${my + r * 0.12} Q ${hx} ${my + r * 0.02} ${hx + r * 0.14} ${my + r * 0.12} Q ${hx} ${my + r * 0.2} ${hx - r * 0.14} ${my + r * 0.12} Z`, { fill: '#e8848c', width: 0 }); break;
    case 'sad': rawPath(`M${hx - r * 0.2} ${my + r * 0.06} Q ${hx} ${my - r * 0.1} ${hx + r * 0.2} ${my + r * 0.06}`, w); brow(hx - ex, -r * 0.06); brow(hx + ex, r * 0.06); break;
    case 'scared':
      rawPath(`M${hx - r * 0.3} ${my - r * 0.02} Q ${hx - r * 0.3} ${my - r * 0.22} ${hx} ${my - r * 0.2} Q ${hx + r * 0.32} ${my - r * 0.2} ${hx + r * 0.3} ${my + r * 0.04} Q ${hx + r * 0.25} ${my + r * 0.3} ${hx} ${my + r * 0.28} Q ${hx - r * 0.3} ${my + r * 0.26} ${hx - r * 0.3} ${my - r * 0.02} Z`, { ...w, fill: '#3a1a1a' });
      rawPath(`M${hx - r * 0.16} ${my + r * 0.2} Q ${hx} ${my + r * 0.05} ${hx + r * 0.18} ${my + r * 0.2} Q ${hx} ${my + r * 0.28} ${hx - r * 0.16} ${my + r * 0.2} Z`, { fill: '#e8848c', width: 0 });
      rawLine([[hx - r * 0.24, my - r * 0.14], [hx + r * 0.24, my - r * 0.14]], { stroke: '#fff', width: 5 });
      brow(hx - ex, -r * 0.08); brow(hx + ex, r * 0.08);
      rawPath(`M${hx + r * 0.85} ${hy - r * 0.45} q -14 26 0 32 q 14 -6 0 -32`, { fill: '#7fc4f5', width: 2.5 }); break;
    case 'cold': rawLine([[hx - r * 0.25, my], [hx - r * 0.15, my - r * 0.07], [hx - r * 0.05, my], [hx + r * 0.05, my - r * 0.07], [hx + r * 0.15, my], [hx + r * 0.25, my - r * 0.07]], w);
      brow(hx - ex, -r * 0.06); brow(hx + ex, r * 0.06);
      el('ellipse', { cx: hx - r * 0.58, cy: hy + r * 0.18, rx: r * 0.12, ry: r * 0.07, fill: '#9cc9f0' }); el('ellipse', { cx: hx + r * 0.58, cy: hy + r * 0.18, rx: r * 0.12, ry: r * 0.07, fill: '#9cc9f0' }); break;
    case 'confused': rawLine([[hx - r * 0.16, my], [hx + r * 0.16, my - r * 0.06]], w); brow(hx - ex, r * 0.05); brow(hx + ex, -r * 0.1); break;
    default: rawLine([[hx - r * 0.13, my], [hx + r * 0.13, my]], w);
  }
}

// clean (non-rough) svg polyline helper
function rawLine(pts, { stroke = INK, width = 5, fill = 'none', cap = 'round', join = 'round', close = false } = {}) {
  const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + (close ? ' Z' : '');
  return el('path', { d, stroke, 'stroke-width': width, fill, 'stroke-linecap': cap, 'stroke-linejoin': join });
}
function rawPath(d, { stroke = INK, width = 5, fill = 'none' } = {}) {
  return el('path', { d, stroke, 'stroke-width': width, fill, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
}
// cartoon glove hand: round fist with knuckle bumps
function glove(x, y, d, color = '#ffffff', dir = 1) {
  const r = d / 2;
  rawPath(`M${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`, { fill: color, width: 4 });
  for (let i = -1; i <= 1; i++) rawPath(`M${x + dir * r * 0.55} ${y + i * r * 0.55} a ${r * 0.38} ${r * 0.38} 0 1 0 0.1 0`, { fill: color, width: 3.5 });
  rawPath(`M${x - dir * r * 0.2} ${y - r * 0.2} q ${dir * r * 0.3} ${r * 0.1} ${dir * r * 0.45} ${r * 0.5}`, { width: 3 });
}

// person standing at (x, gy) = point between the feet on the ground; s = height in px
function person(x, gy, s, { pose = 'stand', mood = 'neutral', flip = false, shirt = '#3d8fd6', pants = '#4a6fa5', caveman = false, hands = '#ffffff', shiver = false } = {}) {
  const P = POSES[pose] || POSES.stand;
  const drop = P.seated ? s * 0.33 : 0;
  group(flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    const r = s * 0.21;                                   // big head
    const hy = gy - s + r + drop;
    const sy = hy + r + s * 0.015;                        // shoulders
    const hipY = gy - s * 0.34 + drop;
    const sh = (side) => [x + side * s * 0.085, sy + s * 0.03];
    const hp = (side) => [x + side * s * 0.042, hipY];
    // legs (clean jeans with outline)
    [['lL', -1], ['lR', 1]].forEach(([k, side]) => {
      const [hx0, hy0] = hp(side), [[kx, ky], [fx, fy]] = P[k];
      const knee = [hx0 + kx * s, hy0 + ky * s], foot = [hx0 + fx * s, hy0 + fy * s];
      const pts = [[hx0, hy0 - s * 0.02], knee, foot];
      if (caveman) { rawLine(pts, { width: 6 }); }
      else { rawLine(pts, { width: s * 0.075 + 9, cap: 'butt' }); rawLine(pts, { stroke: pants, width: s * 0.075, cap: 'butt' }); }
      const fw = s * 0.1, fh = s * 0.045, fwd = (foot[0] >= hx0 - 2 ? 1 : -1) * (P.seated ? 1 : side) ;
      const fxc = foot[0] + fwd * s * 0.025, fyc = foot[1] - fh * 0.2;
      rawPath(`M${fxc - fw / 2} ${fyc + fh / 2} Q ${fxc - fw / 2} ${fyc - fh / 2} ${fxc} ${fyc - fh / 2} Q ${fxc + fw / 2} ${fyc - fh / 2} ${fxc + fw / 2} ${fyc + fh / 2} Z`,
        { fill: caveman ? '#7a5232' : '#ffffff', width: 4 });
      if (!caveman) rawLine([[fxc - fw / 2, fyc + fh * 0.25], [fxc + fw / 2, fyc + fh * 0.25]], { width: 3 });
    });
    const arms = [['aL', -1], ['aR', 1]].map(([k, side]) => {
      const [sx0, sy0] = sh(side), [[ex, ey], [hx2, hy2]] = P[k];
      const k2 = 1.25; return { side, sx0, sy0, elbow: [sx0 + ex * s * k2, sy0 + ey * s * k2], hand: [sx0 + hx2 * s * k2, sy0 + hy2 * s * k2] };
    });
    const armLines = () => arms.forEach(({ sx0, sy0, elbow, hand }) => rawLine([[sx0, sy0], elbow, hand], { width: 6 }));
    const sleeves = () => arms.forEach(({ side, sx0, sy0, elbow }) => {
      const dx = elbow[0] - sx0, dy = elbow[1] - sy0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      const len = s * 0.075, w0 = s * 0.035, w1 = s * 0.045;
      const nx = -uy, ny = ux, bx = sx0 - ux * s * 0.01, by = sy0 - uy * s * 0.01;
      rawLine([[bx + nx * w0, by + ny * w0], [bx + ux * len + nx * w1, by + uy * len + ny * w1], [bx + ux * len - nx * w1, by + uy * len - ny * w1], [bx - nx * w0, by - ny * w0]], { fill: caveman ? '#a8743f' : shirt, width: 4.5, close: true });
    });
    if (!P.front) armLines();
    // torso: loose T-shirt / fur tunic
    const top = sy - s * 0.005, hem = hipY + s * 0.035;
    if (caveman) {
      rawLine([[x - s * 0.09, top + s * 0.01], [x + s * 0.02, top], [x + s * 0.1, top + s * 0.04], [x + s * 0.115, hem], [x + s * 0.05, hem - s * 0.025], [x, hem + s * 0.01], [x - s * 0.05, hem - s * 0.02], [x - s * 0.11, hem + s * 0.005]], { fill: '#a8743f', width: 4.5, close: true });
      rawLine([[x - s * 0.05, top + s * 0.08], [x - s * 0.03, top + s * 0.11]], { stroke: '#6b4a2f', width: 3 });
      rawLine([[x + s * 0.04, hem - s * 0.09], [x + s * 0.07, hem - s * 0.06]], { stroke: '#6b4a2f', width: 3 });
    } else {
      rawPath(`M${x - s * 0.035} ${top} L${x - s * 0.095} ${top + s * 0.015} Q ${x - s * 0.1} ${(top + hem) / 2} ${x - s * 0.105} ${hem} L${x + s * 0.105} ${hem} Q ${x + s * 0.1} ${(top + hem) / 2} ${x + s * 0.095} ${top + s * 0.015} L${x + s * 0.035} ${top} Q ${x} ${top + s * 0.03} ${x - s * 0.035} ${top} Z`, { fill: shirt, width: 4.5 });
      rawPath(`M${x - s * 0.03} ${hem - s * 0.06} q ${s * 0.02} ${s * 0.02} ${s * 0.01} ${s * 0.05}`, { stroke: '#2b6cb0', width: 3 });
    }
    sleeves();
    if (P.front) armLines();
    arms.forEach(({ side, hand }) => glove(hand[0], hand[1], s * 0.072, hands, side));
    // head
    rawPath(`M${x - r} ${hy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`, { fill: '#ffffff', width: 5.5 });
    if (caveman) {
      rawPath(`M${x - r * 1.0} ${hy - r * 0.05} Q ${x - r * 1.25} ${hy - r * 1.1} ${x - r * 0.3} ${hy - r * 1.15} Q ${x + r * 0.2} ${hy - r * 1.35} ${x + r * 0.8} ${hy - r * 0.95} Q ${x + r * 1.3} ${hy - r * 0.5} ${x + r * 1.0} ${hy + r * 0.05} Q ${x + r * 0.7} ${hy - r * 0.55} ${x + r * 0.1} ${hy - r * 0.6} Q ${x - r * 0.6} ${hy - r * 0.55} ${x - r * 1.0} ${hy - r * 0.05} Z`, { fill: '#4a2e1a', width: 4 });
    }
    face(x, hy, r, mood);
    if (shiver) [-1, 1].forEach(side => { for (let i = 0; i < 3; i++) { const bx = x + side * (s * 0.2 + i * 14), by = sy + s * 0.05 + i * 16; rawPath(`M${bx} ${by} q ${side * 8} 8 0 16 q ${-side * 8} 8 0 16`, { width: 3 }); } });
  });
}

function bear(x, gy, s, { mood = 'angry' } = {}) {
  const fur = '#6b4226', light = '#a0703f';
  ellipse(x - s * 0.12, gy - s * 0.06, s * 0.14, s * 0.12, fillS(fur, { strokeWidth: 5 }));
  ellipse(x + s * 0.12, gy - s * 0.06, s * 0.14, s * 0.12, fillS(fur, { strokeWidth: 5 }));
  ellipse(x, gy - s * 0.4, s * 0.48, s * 0.7, fillS(fur, { strokeWidth: 5 }));
  ellipse(x, gy - s * 0.36, s * 0.28, s * 0.45, fillS(light, { stroke: 'none' }));
  // raised arms with claws
  [-1, 1].forEach(side => {
    line(x + side * s * 0.18, gy - s * 0.6, x + side * s * 0.36, gy - s * 0.8, { stroke: INK, strokeWidth: s * 0.1 + 8, roughness: 0.3 });
    line(x + side * s * 0.18, gy - s * 0.6, x + side * s * 0.36, gy - s * 0.8, { stroke: fur, strokeWidth: s * 0.1, roughness: 0.3 });
    for (let i = -1; i <= 1; i++) line(x + side * s * 0.38 + i * 10, gy - s * 0.84, x + side * s * 0.4 + i * 14, gy - s * 0.9, { stroke: '#f5f0e6', strokeWidth: 5 });
  });
  const hy = gy - s * 0.84;
  circle(x - s * 0.11, hy - s * 0.1, s * 0.1, fillS(fur, { strokeWidth: 5 }));
  circle(x + s * 0.11, hy - s * 0.1, s * 0.1, fillS(fur, { strokeWidth: 5 }));
  circle(x, hy, s * 0.3, fillS(fur, { strokeWidth: 5 }));
  ellipse(x, hy + s * 0.06, s * 0.15, s * 0.11, fillS(light, { strokeWidth: 4 }));
  ellipse(x, hy + s * 0.03, s * 0.06, s * 0.035, fillS(INK, { stroke: 'none' }));
  circle(x - s * 0.06, hy - s * 0.04, s * 0.03, fillS(INK, { stroke: 'none' }));
  circle(x + s * 0.06, hy - s * 0.04, s * 0.03, fillS(INK, { stroke: 'none' }));
  if (mood === 'angry') { line(x - s * 0.1, hy - s * 0.1, x - s * 0.03, hy - s * 0.07, { strokeWidth: 5 }); line(x + s * 0.1, hy - s * 0.1, x + s * 0.03, hy - s * 0.07, { strokeWidth: 5 }); }
  path(`M${x - s * 0.05} ${hy + s * 0.09} Q ${x} ${hy + s * 0.15} ${x + s * 0.05} ${hy + s * 0.09}`, fillS('#a8322a', { strokeWidth: 3 }));
}

// standard white "card" with handwritten centered lines: [[text, size, color]]
function card(lines, { y0 = 470, gap = 120, bg = '#fbfaf5' } = {}) {
  bgSolid(bg);
  lines.forEach(([t, size, color], i) => text(960, y0 + i * gap, t, size, { color: color || INK }));
}
