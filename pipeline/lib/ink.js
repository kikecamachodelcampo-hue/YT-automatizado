// "Ink" style kit: muted earthy palette, thin slightly-sketchy lines, paper grain.
// Loaded after draw.js (reuses its helpers: el, add, o, rc, rawLine, rawPath, group, text, POSES...).
/* global el, rc, add, o, rawLine, rawPath, group, text, POSES, W, H, grad, rgrad */
const INKC = '#2b2b2b';
const PAL = {
  sky1: '#9fcfe2', sky2: '#d4ebf0', hills: '#b9c3c4', savanna: '#c9a66b', savannaFar: '#d9bb80', grass: '#a5844c',
  hut: '#8b6a45', hutDark: '#5e4430', tunic: '#7a5a3c', tunicDark: '#5a3f28', hair: '#2b2118', skinWhite: '#ffffff',
  wall: '#f0cfa4', floor: '#9a6a45', floorLine: '#7a4f31', wood: '#8a5a3a', plant: '#5e8f4a', card: '#fdfcf8',
  shirt: '#4a8fc9', fire1: '#f08a24', fire2: '#ffd04a', stone: '#8d8a86',
};
// thin sketchy stroke helper (rough.js, double-pass off for clean pencil look)
function sk(extra = {}) { return o({ stroke: INKC, strokeWidth: 3, roughness: 0.9, bowing: 0.8, disableMultiStroke: false, ...extra }); }
const skLine = (x1, y1, x2, y2, e = {}) => add(rc.line(x1, y1, x2, y2, sk(e)));
const skPoly = (pts, e = {}) => add(rc.polygon(pts, sk(e)));
const skPath = (d, e = {}) => add(rc.path(d, sk(e)));
const skEll = (x, y, w, h, e = {}) => add(rc.ellipse(x, y, w, h, sk(e)));
const flat = (c, e = {}) => ({ fill: c, fillStyle: 'solid', ...e });

function paperGrain(opacity = 0.09) {
  const f = el('filter', { id: 'grain', x: 0, y: 0, width: '100%', height: '100%' }, svg.querySelector('defs') || svg.insertBefore(document.createElementNS(NS, 'defs'), svg.firstChild));
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.85, numOctaves: 2, seed: 3, result: 'n' }, f);
  el('feColorMatrix', { type: 'matrix', values: '0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 1.4 -0.45' }, f);
  el('rect', { x: 0, y: 0, width: W, height: H, filter: 'url(#grain)', opacity });
}

// ---------- backgrounds ----------
function inkSky(horizon = 560) { el('rect', { x: 0, y: 0, width: W, height: horizon + 5, fill: grad([[0, PAL.sky1], [1, PAL.sky2]]) }); }
function inkHills(y, color = PAL.hills) {
  skPath(`M-20 ${y} Q 200 ${y - 70} 420 ${y - 30} Q 640 ${y - 90} 900 ${y - 25} Q 1150 ${y - 80} 1400 ${y - 35} Q 1650 ${y - 95} 1940 ${y - 30} L1940 ${y + 5} L-20 ${y + 5} Z`, flat(color, { stroke: '#8d9799', strokeWidth: 2 }));
}
function savannaGround(y = 560) {
  el('rect', { x: 0, y, width: W, height: H - y, fill: grad([[0, PAL.savannaFar], [0.35, PAL.savanna], [1, '#bf9a5c']]) });
  skLine(-10, y, 1930, y + 4, { strokeWidth: 2.5 });
  for (let i = 0; i < 140; i++) {            // grass tufts / texture strokes
    const gx = Math.random() * W, gy = y + 20 + Math.pow(Math.random(), 0.8) * (H - y - 20), h = 8 + (gy - y) * 0.05;
    skLine(gx, gy, gx - 3 + Math.random() * 6, gy - h, { stroke: PAL.grass, strokeWidth: 2, roughness: 0.5 });
    skLine(gx + 4, gy, gx + 8 + Math.random() * 4, gy - h * 0.8, { stroke: PAL.grass, strokeWidth: 2, roughness: 0.5 });
  }
}
function acacia(x, y, s = 1) {
  skPath(`M${x} ${y} Q ${x + 4 * s} ${y - 40 * s} ${x - 6 * s} ${y - 70 * s} M${x} ${y - 40 * s} Q ${x + 20 * s} ${y - 55 * s} ${x + 28 * s} ${y - 72 * s}`, { stroke: '#5e4430', strokeWidth: 3 * s });
  skPath(`M${x - 70 * s} ${y - 72 * s} Q ${x - 50 * s} ${y - 98 * s} ${x} ${y - 95 * s} Q ${x + 60 * s} ${y - 100 * s} ${x + 75 * s} ${y - 74 * s} Q ${x} ${y - 66 * s} ${x - 70 * s} ${y - 72 * s} Z`, flat('#7d8f4e', { strokeWidth: 2 }));
}
function hut(x, gy, w = 300) {
  const h = w * 0.62;
  skPath(`M${x - w / 2} ${gy} Q ${x - w / 2} ${gy - h * 1.05} ${x} ${gy - h} Q ${x + w / 2} ${gy - h * 1.02} ${x + w / 2} ${gy} Z`, flat(PAL.hut));
  for (let i = 1; i < 8; i++) { const t = i / 8, xx = x - w / 2 + w * t; skPath(`M${xx} ${gy - 4} Q ${x + (xx - x) * 0.35} ${gy - h * 0.9} ${x} ${gy - h + 4}`, { stroke: PAL.hutDark, strokeWidth: 2 }); }
  for (let j = 1; j < 4; j++) { const yy = gy - h * j / 4; const half = (w / 2) * Math.sqrt(1 - Math.pow(j / 4.2, 2)); skLine(x - half, yy, x + half, yy - 3, { stroke: PAL.hutDark, strokeWidth: 2 }); }
  skPath(`M${x - w * 0.14} ${gy} Q ${x - w * 0.14} ${gy - h * 0.48} ${x} ${gy - h * 0.48} Q ${x + w * 0.14} ${gy - h * 0.48} ${x + w * 0.14} ${gy} Z`, flat('#2e2219'));
}
function fireRing(x, y, s = 1) {
  el('ellipse', { cx: x, cy: y - 40 * s, rx: 160 * s, ry: 110 * s, fill: rgrad([[0, '#ffb347', 0.45], [1, '#ffb347', 0]]) });
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; skEll(x + Math.cos(a) * 62 * s, y + Math.sin(a) * 18 * s, 30 * s, 18 * s, flat(PAL.stone, { strokeWidth: 2 })); }
  skPath(`M${x - 38 * s} ${y} Q ${x - 50 * s} ${y - 50 * s} ${x - 12 * s} ${y - 78 * s} Q ${x - 16 * s} ${y - 45 * s} ${x + 2 * s} ${y - 100 * s} Q ${x + 30 * s} ${y - 55 * s} ${x + 18 * s} ${y - 38 * s} Q ${x + 45 * s} ${y - 52 * s} ${x + 38 * s} ${y} Z`, flat(PAL.fire1, { stroke: '#c9541a', strokeWidth: 2.5 }));
  skPath(`M${x - 18 * s} ${y} Q ${x - 22 * s} ${y - 32 * s} ${x} ${y - 58 * s} Q ${x + 20 * s} ${y - 32 * s} ${x + 18 * s} ${y} Z`, flat(PAL.fire2, { stroke: 'none' }));
}
function room({ floorY = 820, window = true } = {}) {
  el('rect', { x: 0, y: 0, width: W, height: floorY, fill: PAL.wall });
  el('rect', { x: 0, y: floorY, width: W, height: H - floorY, fill: PAL.floor });
  skLine(-10, floorY, 1930, floorY, { strokeWidth: 3 });
  for (let i = 0; i < 7; i++) skLine(-10, floorY + 30 + i * 34 + i * i * 1.5, 1930, floorY + 30 + i * 34 + i * i * 1.5, { stroke: PAL.floorLine, strokeWidth: 2 });
  for (let i = 0; i < 14; i++) { const xx = 80 + i * 140 + (i % 2) * 40, row = i % 7; const yy = floorY + 30 + row * 34 + row * row * 1.5; skLine(xx, yy, xx, yy + 34, { stroke: PAL.floorLine, strokeWidth: 2 }); }
  if (window) {
    skPoly([[120, 140], [560, 140], [560, 600], [120, 600]], flat('#bfe0ee', { strokeWidth: 4 }));
    skLine(340, 140, 340, 600, { strokeWidth: 4 }); skLine(120, 370, 560, 370, { strokeWidth: 4 });
    skPoly([[100, 600], [580, 600], [580, 625], [100, 625]], flat('#f7efe3'));
  }
}
function plant(x, gy, s = 1) {
  skPoly([[x - 45 * s, gy - 90 * s], [x + 45 * s, gy - 90 * s], [x + 35 * s, gy], [x - 35 * s, gy]], flat('#c8693f'));
  [[-60, -230], [-20, -270], [30, -250], [70, -200], [0, -200], [-80, -160]].forEach(([dx, dy]) =>
    skPath(`M${x} ${gy - 90 * s} Q ${x + dx * 0.3 * s} ${gy + dy * 0.6 * s} ${x + dx * s} ${gy + dy * s} Q ${x + dx * 0.6 * s} ${gy + dy * 0.6 * s} ${x} ${gy - 90 * s}`, flat(PAL.plant, { strokeWidth: 2.5 })));
}
function desk(x, gy, w = 520) {
  const top = gy - 230;
  skPoly([[x - w / 2, top], [x + w / 2, top], [x + w / 2, top + 26], [x - w / 2, top + 26]], flat(PAL.wood));
  skPoly([[x - w / 2 + 20, top + 26], [x - w / 2 + 44, top + 26], [x - w / 2 + 44, gy], [x - w / 2 + 20, gy]], flat(PAL.wood));
  skPoly([[x + w / 2 - 44, top + 26], [x + w / 2 - 20, top + 26], [x + w / 2 - 20, gy], [x + w / 2 - 44, gy]], flat(PAL.wood));
  // laptop + lamp
  skPoly([[x - 120, top - 150], [x + 60, top - 150], [x + 70, top - 8], [x - 110, top - 8]], flat('#4a4f57'));
  skPoly([[x - 108, top - 140], [x + 52, top - 140], [x + 60, top - 18], [x - 100, top - 18]], flat('#9fd3a8', { strokeWidth: 2 }));
  skPoly([[x - 140, top - 8], [x + 100, top - 8], [x + 110, top], [x - 150, top]], flat('#6b7078'));
  skLine(x + 180, top, x + 200, top - 110, { strokeWidth: 4 }); skLine(x + 200, top - 110, x + 160, top - 170, { strokeWidth: 4 });
  skPoly([[x + 130, top - 175], [x + 190, top - 200], [x + 200, top - 160], [x + 150, top - 145]], flat('#3d3d3d'));
  skEll(x + 185, top - 4, 70, 14, flat('#3d3d3d'));
}

// ---------- characters ----------
// outfit: 'stick' (plain), 'tshirt', 'tunic'; hair: 'none' | 'messy' | 'long' | 'grey'
function inkPerson(x, gy, s, { pose = 'stand', mood = 'neutral', outfit = 'stick', hair = 'none', flip = false, prop = null, hairColor = null, shirt = null } = {}) {
  const P = POSES[pose] || POSES.stand;
  const drop = P.seated ? s * 0.33 : 0;
  group(flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    const r = s * 0.17, hy = gy - s + r + drop, sy = hy + r + s * 0.01, hipY = gy - s * 0.4 + drop;
    const LW = Math.max(3, s * 0.009);
    const limb = (pts) => rawLine(pts, { stroke: INKC, width: LW });
    // legs
    [['lL', -1], ['lR', 1]].forEach(([k, side]) => {
      const [[kx, ky], [fx, fy]] = P[k]; const h0 = [x + side * s * 0.02, hipY];
      limb([h0, [h0[0] + kx * s * 1.1, h0[1] + ky * s * 1.1], [h0[0] + fx * s * 1.1, h0[1] + fy * s * 1.1]]);
    });
    // arms
    const hands = [['aL', -1], ['aR', 1]].map(([k, side]) => {
      const [[ex, ey], [hx2, hy2]] = P[k]; const s0 = [x + side * s * 0.01, sy + s * 0.04];
      const elb = [s0[0] + ex * s * 1.2, s0[1] + ey * s * 1.2], hand = [s0[0] + hx2 * s * 1.2, s0[1] + hy2 * s * 1.2];
      return { s0, elb, hand };
    });
    if (outfit === 'stick') limb([[x, sy], [x, hipY]]);
    if (outfit === 'tshirt') {
      rawPath(`M${x - s * 0.07} ${sy} L${x + s * 0.07} ${sy} L${x + s * 0.075} ${hipY + s * 0.03} L${x - s * 0.075} ${hipY + s * 0.03} Z`, { fill: shirt || PAL.shirt, width: LW });
    }
    if (outfit === 'tunic') {
      const hem = hipY + s * 0.14; let d = `M${x - s * 0.06} ${sy} L${x + s * 0.06} ${sy} L${x + s * 0.1} ${hem}`;
      for (let i = 0; i < 7; i++) { const xx = x + s * 0.1 - (i + 0.5) * s * 0.2 / 7, yy = hem + (i % 2 ? -s * 0.025 : s * 0.015); d += ` L${xx} ${yy}`; }
      d += ` L${x - s * 0.1} ${hem} Z`;
      rawPath(d, { fill: PAL.tunic, width: LW });
      for (let i = 0; i < 6; i++) { const fx = x - s * 0.06 + Math.random() * s * 0.12, fy = sy + s * 0.05 + Math.random() * (hem - sy - s * 0.08); rawLine([[fx, fy], [fx + s * 0.012, fy + s * 0.03]], { stroke: PAL.tunicDark, width: 2 }); }
    }
    hands.forEach(({ s0, elb, hand }) => limb([s0, elb, hand]));
    if (prop === 'spear') { const h = hands[1].hand; rawLine([[h[0] + s * 0.02, h[1] + s * 0.35], [h[0] - s * 0.04, h[1] - s * 0.55]], { stroke: '#6b4a2f', width: LW * 1.3 }); rawPath(`M${h[0] - s * 0.04} ${h[1] - s * 0.55} l ${-s * 0.015} ${-s * 0.05} l ${s * 0.03} ${s * 0.005} Z`, { fill: '#9aa0a6', width: 2 }); }
    // head
    rawPath(`M${x - r} ${hy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`, { fill: '#ffffff', width: LW });
    if (hair === 'messy' || hair === 'grey') {
      let d = ''; const n = 22;
      for (let i = 0; i <= n; i++) {
        const a = Math.PI * (1.05 + i / n * 0.9 + (i === n ? 0 : 0)), rr = r * (1.08 + (i % 2 ? 0.16 : 0.02) + Math.random() * 0.06);
        d += (i ? ' L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (hy + Math.sin(a) * rr).toFixed(1);
      }
      d += ` Q ${x + r * 0.5} ${hy - r * 0.35} ${x} ${hy - r * 0.45} Q ${x - r * 0.6} ${hy - r * 0.3} ${x - r * 1.05} ${hy + r * 0.05} Z`;
      rawPath(d, { fill: hair === 'grey' ? '#9a9a9a' : (hairColor || PAL.hair), width: 2 });
    }
    if (hair === 'long') {
      rawPath(`M${x - r * 1.05} ${hy + r * 1.3} Q ${x - r * 1.25} ${hy - r * 1.3} ${x} ${hy - r * 1.1} Q ${x + r * 1.25} ${hy - r * 1.3} ${x + r * 1.05} ${hy + r * 1.3} L${x + r * 0.75} ${hy + r * 1.25} Q ${x + r * 0.9} ${hy - r * 0.2} ${x + r * 0.2} ${hy - r * 0.5} Q ${x - r * 0.9} ${hy - r * 0.2} ${x - r * 0.75} ${hy + r * 1.25} Z`, { fill: hairColor || PAL.hair, width: 2 });
    }
    if (window.EXPR && mood !== 'none' && typeof exprFace === 'function') { exprFace(x, hy, r, LW, { mood: ({ confused: 'worried' })[mood] || mood, blink: blinkAt(window.T || 0, 3.3, (Math.abs(x) % 97) / 30), look: window.LOOK || 0 }); return; }
    // face: small dot eyes, thin mouth (Ink in-video style)
    const ey = hy + r * 0.02, ex = r * 0.3;
    [-1, 1].forEach(sd => el('ellipse', { cx: x + sd * ex, cy: ey, rx: r * 0.07, ry: r * 0.1, fill: INKC }));
    const my = hy + r * 0.42;
    if (mood === 'happy') rawPath(`M${x - r * 0.2} ${my - r * 0.05} Q ${x} ${my + r * 0.13} ${x + r * 0.2} ${my - r * 0.05}`, { width: LW * 0.9 });
    else if (mood === 'sad') rawPath(`M${x - r * 0.18} ${my + r * 0.05} Q ${x} ${my - r * 0.08} ${x + r * 0.18} ${my + r * 0.05}`, { width: LW * 0.9 });
    else if (mood === 'worried') { rawLine([[x - r * 0.15, my], [x + r * 0.15, my - r * 0.03]], { width: LW * 0.9 }); rawPath(`M${x + r * 0.75} ${hy - r * 0.3} q -10 20 0 25 q 10 -5 0 -25`, { fill: '#8ccbf0', width: 2 }); }
    else if (mood === 'scared') rawPath(`M${x - r * 0.14} ${my} a ${r * 0.14} ${r * 0.12} 0 1 0 ${r * 0.28} 0 a ${r * 0.14} ${r * 0.12} 0 1 0 ${-r * 0.28} 0`, { fill: '#3a1a1a', width: LW * 0.9 });
    else rawLine([[x - r * 0.12, my], [x + r * 0.12, my]], { width: LW * 0.9 });
  });
}
function inkCard(t, { size = 64, icon = null } = {}) {
  el('rect', { x: 0, y: 0, width: W, height: H, fill: PAL.card });
  text(960, 560, t, size, { color: '#333333', spacing: 3 });
  if (icon) icon();
}

// ---------- Channel A mascot: plain stick figure + round glasses + red scarf ----------
function mascot(x, gy, s, { pose = 'stand', mood = 'happy', flip = false } = {}) {
  inkPerson(x, gy, s, { pose, mood, outfit: 'stick', flip });
  group(flip ? `translate(${2 * x} 0) scale(-1 1)` : '', () => {
    const P = POSES[pose] || POSES.stand, drop = P.seated ? s * 0.33 : 0;
    const r = s * 0.17, hy = gy - s + r + drop, sy = hy + r + s * 0.01, LW = Math.max(3, s * 0.009);
    // glasses
    [-1, 1].forEach(sd => rawPath(`M${x + sd * r * 0.3 - r * 0.22} ${hy + r * 0.02} a ${r * 0.22} ${r * 0.22} 0 1 0 ${r * 0.44} 0 a ${r * 0.22} ${r * 0.22} 0 1 0 ${-r * 0.44} 0`, { width: LW * 0.8 }));
    rawLine([[x - r * 0.08, hy - r * 0.02], [x + r * 0.08, hy - r * 0.02]], { width: LW * 0.8 });
    // red scarf: wrap + hanging tail
    rawPath(`M${x - r * 0.45} ${sy - r * 0.18} Q ${x} ${sy + r * 0.12} ${x + r * 0.45} ${sy - r * 0.18} L${x + r * 0.42} ${sy + r * 0.06} Q ${x} ${sy + r * 0.34} ${x - r * 0.42} ${sy + r * 0.06} Z`, { fill: '#d23c3c', width: LW * 0.8 });
    rawPath(`M${x + r * 0.15} ${sy + r * 0.15} L${x + r * 0.32} ${sy + r * 0.95} L${x + r * 0.58} ${sy + r * 0.88} L${x + r * 0.38} ${sy + r * 0.1} Z`, { fill: '#d23c3c', width: LW * 0.8 });
    rawLine([[x + r * 0.3, sy + r * 0.9], [x + r * 0.27, sy + r * 1.02]], { stroke: '#d23c3c', width: LW }); rawLine([[x + r * 0.45, sy + r * 0.88], [x + r * 0.47, sy + r * 0.99]], { stroke: '#d23c3c', width: LW });
  });
}
