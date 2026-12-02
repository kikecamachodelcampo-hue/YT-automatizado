// "Live" layer: gives EVERY scene automatic motion using the global time window.T (seconds since scene start).
// Loaded last. Re-defines kit functions as animated versions; scenes need no changes.
/* global T, lady, gent, mascot, skeleton, inkPerson, caption, bubble, big, chapter, note, narr, newspaper, fire, dustCloud,
   check, redX, warning, calendar, pbTile, subscribeBtn, pin, ratingStars, waferBox, scroll, jar, bottle, tube, grave, coffin, skull,
   eyeBig, worldMap, phoneYT, mascot, bgWhite, paperGrain, text, el, rawLine, rawPath, INKC, C, scaled, moved, rotated, pop, bob,
   easeOut, clamp01, lerp, backOut, glowAt, sparkle, mirror, flower, feltHat, corset, jeans, xray, radiumJar, watchDial, wafer */
window.T = 0; window.EXPR = true;
const t_ = () => window.T || 0;

// ---- sound-effect events: recorded once per scene, mixed in later by mix_final.py ----
window.__sfx = [];
const __sfxSeen = {};
function sfx(type, t0 = 0, key = '') {
  const k = type + '@' + key + '@' + (+t0).toFixed(2);
  if (__sfxSeen[k]) return; __sfxSeen[k] = 1;
  const at = Math.max(t0, t_());
  if (window.__sfx.some((e) => e.type === type && Math.abs(e.t - at) < 0.12)) return;
  window.__sfx.push({ type, t: +at.toFixed(3) });
}
let __charDepth = 0;
function liveChar(orig, idleAmp = 0.006) {
  return function (x, gy, s, opts = {}) {
    if (__charDepth > 0) return orig(x, gy, s, opts);
    __charDepth++;
    try {
      const ph = (Math.abs(x) % 113) / 37;
      const dy = Math.sin((t_() + ph) * 1.5 * Math.PI) * s * idleAmp;          // breathing
      const sway = Math.sin((t_() + ph) * 0.9 * Math.PI) * 1.2;                 // tiny sway
      // characters "enter" with a quick pop the first 0.3 s, staggered by x position
      const k = 0.86 + 0.14 * pop(t_(), Math.min(0.2, (x / 1920) * 0.2), 0.3);
      scaled(x, gy, k, () => rotated(x, gy, sway, () => moved(0, dy, () => orig(x, gy, s, opts))));
    } finally { __charDepth--; }
  };
}
lady = liveChar(lady); gent = liveChar(gent); mascot = liveChar(mascot); skeleton = liveChar(skeleton, 0.01); inkPerson = liveChar(inkPerson);

// ---- text & UI elements pop in ----
const _caption = caption; caption = function (txt, o = {}) { const y = o.y || 980; sfx('pop', 0.18, txt); scaled(960, y - 30, pop(t_(), 0.18), () => _caption(txt, o)); };
const _bubble = bubble; bubble = function (x, y, txt, o = {}) { sfx('pop2', 0.45, txt); scaled(x, y + 40, pop(t_(), 0.45), () => _bubble(x, y, txt, o)); };
big = function (lines, { color = '#111', y = 520, size = 120, sub = null } = {}) {
  bgWhite();
  lines.forEach((l, i) => { sfx('thud', 0.05 + i * 0.22, l); const yy = y + i * size * 1.1 - (lines.length - 1) * size * 0.5; scaled(960, yy - size * 0.35, pop(t_(), 0.05 + i * 0.22), () => text(960, yy, l, size, { font: 'MARK', color: Array.isArray(color) ? color[i] : color, spacing: 0 })); });
  if (sub) { const op = clamp01((t_() - 0.25 - lines.length * 0.2) / 0.3); const e = text(960, y + lines.length * size * 0.75 + 40, sub, 54, { color: '#444', spacing: 2 }); e.setAttribute('opacity', op); }
  paperGrain(0.04);
};
chapter = function (title, num = '') {
  bgWhite(); sfx('whoosh', 0.05, title); if (num) sfx('thud', 0.1, num);
  if (num) scaled(960, 350, pop(t_(), 0.05), () => text(960, 380, num, 110, { color: '#d23c3c', font: 'MARK', spacing: 0 }));
  const p = easeOut((t_() - 0.15) / 0.45);
  const e = text(960 + (1 - p) * 300, 600, title, 140, { font: 'MARK', color: '#111', spacing: 0 }); e.setAttribute('opacity', clamp01(p * 1.5));
  const w = 700 * easeOut((t_() - 0.45) / 0.4); if (w > 2) rawLine([[960 - w / 2, 650], [960 + w / 2, 650]], { stroke: '#d23c3c', width: 12 });
  paperGrain(0.04);
};
note = function (x, y, lines, { size = 54, color = '#333' } = {}) {
  lines.forEach((l, i) => { const p = clamp01((t_() - 0.2 - i * 0.3) / 0.35); const e = text(x, y + i * size * 1.25 + (1 - p) * 20, l, size, { color, spacing: 2 }); e.setAttribute('opacity', p); });
};
const _newspaper = newspaper; newspaper = function (x, y, s, head, sub) { sfx('whoosh', 0, head); sfx('thud', 0.65, head); const p = easeOut(t_() / 0.7); scaled(x, y - 160 * s, Math.max(0.01, p), () => rotated(x, y - 160 * s, (1 - p) * 540, () => _newspaper(x, y, s, head, sub))); };
const _fire = fire; fire = function (x, y, s = 1, glow = true) { sfx('fire', 0, 'fire'); const k = 1 + 0.08 * Math.sin(t_() * 21 + x * 0.01) + 0.04 * Math.sin(t_() * 37 + y * 0.02); scaled(x, y, k, () => _fire(x, y, s, glow)); };
dustCloud = function (x, y, s = 1, color = '#7ed38f') { sfx('puff', 0, 'dust'); for (let i = 0; i < 26; i++) { const bx = x + (Math.random() - 0.5) * 300 * s, by = y + (Math.random() - 0.5) * 160 * s, sp = 15 + Math.random() * 40, r = (4 + Math.random() * 10) * s; el('circle', { cx: bx + Math.sin(t_() * 2 + i) * 12, cy: by - t_() * sp, r, fill: color, opacity: 0.6 }); } };
const popAt = (fn, t0, ax, ay, snd = 'pop_soft') => function (...a) { sfx(snd, t0, fn.name + (a[ax] | 0)); const [x, y] = [a[ax] !== undefined ? a[ax] : 960, a[ay] !== undefined ? a[ay] : 540]; scaled(x, y, pop(t_(), t0), () => fn(...a)); };
check = popAt(check, 0.35, 0, 1, 'ding'); redX = popAt(redX, 0.35, 0, 1, 'buzz'); warning = popAt(warning, 0.1, 0, 1, 'buzz'); calendar = popAt(calendar, 0.15, 0, 1);
pbTile = popAt(pbTile, 0.1, 0, 1); pin = popAt(pin, 0.3, 0, 1); scroll = popAt(scroll, 0.1, 0, 1); waferBox = popAt(waferBox, 0.08, 0, 1);
jar = popAt(jar, 0.2, 0, 1); bottle = popAt(bottle, 0.2, 0, 1); tube = popAt(tube, 0.2, 0, 1); grave = popAt(grave, 0.2, 0, 1); coffin = popAt(coffin, 0.3, 0, 1);
skull = popAt(skull, 0.35, 0, 1); worldMap = popAt(worldMap, 0.05, 0, 1); phoneYT = popAt(phoneYT, 0.1, 0, 1); mirror = popAt(mirror, 0.2, 0, 1);
flower = popAt(flower, 0.3, 0, 1); feltHat = popAt(feltHat, 0.25, 0, 1); corset = popAt(corset, 0.1, 0, 1); jeans = popAt(jeans, 0.45, 0, 1); wafer = popAt(wafer, 0.4, 0, 1);
const _sub = subscribeBtn; subscribeBtn = function (x, y, s = 1) { sfx('pop', 0.15, 'sub'); scaled(x, y, pop(t_(), 0.15) * (1 + 0.04 * Math.sin(t_() * 7)), () => _sub(x, y, s)); };
const _eye = eyeBig; eyeBig = function (x, y, s = 1, o = {}) { const blink = ((t_() + 0.7) % 2.8) < 0.1; scaled(x, y, pop(t_(), 0.05), () => { _eye(x, y, s, o); if (blink) el('ellipse', { cx: x, cy: y, rx: 262 * s, ry: 150 * s, fill: '#f3e0d0' }); }); };
const _stars = ratingStars; ratingStars = function (x, y, n = 1, s = 1) { scaled(x, y, pop(t_(), 0.1), () => _stars(x, y, n, s)); };
const _rad = radiumJar; radiumJar = function (x, y, s = 1) { glowAt(x, y - 90 * s, (170 + 25 * Math.sin(t_() * 4)) * s, '#7dff9a', 0.35); _rad(x, y, s); };
const _dial = watchDial; watchDial = function (x, y, s = 1, g = true) { glowAt(x, y, (230 + 30 * Math.sin(t_() * 3)) * s, '#9dff9a', 0.3); _dial(x, y, s, g); };
const _xray = xray; xray = function (x, gy, s = 1, on = true) { _xray(x, gy, s, on && ((t_() * 6) % 1) > 0.25); };

// ---- new UI pieces for the YouTube-style outro ----
function likeButton(x, y, s = 1, pressed = false) {
  sfx('click', 1.2, 'like'); sfx('chime', 1.25, 'like');
  const on = pressed || t_() > 1.2;
  scaled(x, y, pop(t_(), 0.1) * (on && t_() < 1.5 ? 1.15 : 1), () => {
    el('rect', { x: x - 230 * s, y: y - 80 * s, width: 460 * s, height: 160 * s, rx: 80 * s, fill: on ? '#3a8fd0' : '#eeeeee', stroke: INKC, 'stroke-width': 5 });
    rawPath(`M${x - 150 * s} ${y + 40 * s} L${x - 150 * s} ${y - 20 * s} L${x - 110 * s} ${y - 20 * s} L${x - 80 * s} ${y - 70 * s} Q ${x - 55 * s} ${y - 80 * s} ${x - 60 * s} ${y - 40 * s} L${x - 65 * s} ${y - 20 * s} L${x - 20 * s} ${y - 20 * s} Q ${x} ${y - 15 * s} ${x - 8 * s} ${y + 10 * s} L${x - 20 * s} ${y + 40 * s} Z`, { fill: on ? '#fff' : '#555', width: 3 });
    text(x + 95 * s, y + 22 * s, on ? 'LIKED' : 'LIKE', 50 * s, { font: 'MARK', color: on ? '#fff' : '#333', spacing: 1 });
  });
  // cursor
  const p = easeOut((t_() - 0.4) / 0.7), cx = lerp(x + 420 * s, x - 60 * s, p), cy = lerp(y + 300 * s, y + 10 * s, p);
  rawPath(`M${cx} ${cy} l 0 70 l 18 -18 l 14 32 l 14 -6 l -14 -30 l 26 0 Z`, { fill: '#fff', width: 3 });
  if (on) for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3, d = 200 * s + 60 * easeOut((t_() - 1.2) / 0.5); scaled(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, pop(t_(), 1.2 + i * 0.04) * clamp01(2.2 - t_()), () => sparkle(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6, 0.7, '#3a8fd0')); }
}
function commentBox(x, y, s = 1, msg = '') {
  scaled(x, y, pop(t_(), 0.1), () => {
    el('rect', { x: x - 420 * s, y: y - 140 * s, width: 840 * s, height: 280 * s, rx: 24, fill: '#fff', stroke: INKC, 'stroke-width': 5 });
    C(x - 340 * s, y - 60 * s, 40 * s, { fill: '#f2c230', width: 4 });
    text(x - 270 * s, y - 70 * s, 'Add a comment...', 36 * s, { anchor: 'start', color: '#999' });
    const n = Math.floor(clamp01((t_() - 0.6) / 2.2) * msg.length); for (let i = 0; i < n; i += 2) sfx('key', 0.6 + (i / msg.length) * 2.2, 'k' + i);
    text(x - 380 * s, y + 40 * s, msg.slice(0, n) + (((t_() * 2) % 1) < 0.5 ? '|' : ''), 40 * s, { anchor: 'start', color: '#222', spacing: 0 });
    el('rect', { x: x + 200 * s, y: y + 80 * s, width: 180 * s, height: 50 * s, rx: 25, fill: '#3a8fd0' }); text(x + 290 * s, y + 116 * s, 'COMMENT', 26 * s, { color: '#fff' });
  });
}
function endScreen() {
  bgWhite();
  scaled(960, 170, pop(t_(), 0.05), () => text(960, 200, 'SEE YOU IN THE NEXT ONE', 84, { font: 'MARK', color: '#111', spacing: 0 }));
  // empty circle where YouTube's end-screen "subscribe" element goes
  scaled(1300, 600, pop(t_(), 0.3), () => { C(1300, 600, 190, { fill: '#fde9e7', width: 6 }); text(1300, 840, 'subscribe!', 54, { color: '#d23c3c' }); });
  arrowR(980, 620, 1080, 610, '#d23c3c');
  mascot(640, 1000, 560, { pose: 'point', mood: 'happy' });
  paperGrain(0.04);
}

// subscribe button that gets clicked by a cursor at t0 and turns into SUBSCRIBED + bell
function subscribeClick(x, y, s = 1, t0 = 1.1) {
  sfx('click', t0, 'subc'); sfx('ding', t0 + 0.2, 'bell');
  const on = t_() > t0;
  scaled(x, y, pop(t_(), 0.1) * (on && t_() < t0 + 0.25 ? 1.12 : 1), () => {
    el('rect', { x: x - 230 * s, y: y - 60 * s, width: 460 * s, height: 120 * s, rx: 60 * s, fill: on ? '#cfcfcf' : '#e62117', stroke: INKC, 'stroke-width': 5 });
    text(x, y + 22 * s, on ? 'SUBSCRIBED' : 'SUBSCRIBE', 54 * s, { font: 'MARK', color: on ? '#444' : '#fff', spacing: 1 });
  });
  const p = easeOut((t_() - 0.3) / (t0 - 0.3)), cx = lerp(x + 420 * s, x + 40 * s, p), cy = lerp(y + 280 * s, y + 10 * s, p);
  rawPath(`M${cx} ${cy} l 0 70 l 18 -18 l 14 32 l 14 -6 l -14 -30 l 26 0 Z`, { fill: '#fff', width: 3 });
  if (on) { const bx = x + 330 * s, by = y, k = pop(t_(), t0 + 0.2), sw = Math.sin((t_() - t0) * 18) * 18 * Math.exp(-(t_() - t0) * 2);
    scaled(bx, by, k, () => rotated(bx, by - 50 * s, sw, () => { rawPath(`M${bx - 45 * s} ${by + 35 * s} Q ${bx - 45 * s} ${by - 55 * s} ${bx} ${by - 55 * s} Q ${bx + 45 * s} ${by - 55 * s} ${bx + 45 * s} ${by + 35 * s} L${bx + 58 * s} ${by + 48 * s} L${bx - 58 * s} ${by + 48 * s} Z`, { fill: '#f2c230', width: 4 }); C(bx, by + 62 * s, 12 * s, { fill: '#f2c230', width: 3 }); })); }
}
// big rubber-stamp slam: text drops from huge to normal with a screen shake
function stamp(txt, { color = '#d23c3c', size = 200, rot = -8, t0 = 0.1 } = {}) {
  sfx('boom', t0 + 0.2, txt);
  const p = clamp01((t_() - t0) / 0.25), k = lerp(3.2, 1, easeOut(p));
  if (t_() < t0) return;
  rotated(960, 540, rot, () => scaled(960, 540, k, () => { const e = text(960, 540 + size * 0.35, txt, size, { font: 'MARK', color, spacing: 0 }); e.setAttribute('opacity', Math.min(1, p * 2)); el('rect', { x: 960 - txt.length * size * 0.34, y: 540 - size * 0.62, width: txt.length * size * 0.68, height: size * 1.25, rx: 20, fill: 'none', stroke: color, 'stroke-width': 14 }); }));
}
// set where characters' pupils look (-1 left .. 1 right) while drawing fn
function look(v, fn) { window.LOOK = v; try { fn(); } finally { window.LOOK = 0; } }

// sound hooks for helpers defined in kit_anim.js
const _shake = shake; shake = function (t, t0, d = 0.5, amp = 14) { sfx(amp > 17 ? 'boom' : 'thud', t0, 'shake'); return _shake(t, t0, d, amp); };
const _flash = flash; flash = function (t, t0, d = 0.25, color = '#fff') { sfx('whoosh_rev', Math.max(0, t0 - 0.3), 'flash'); return _flash(t, t0, d, color); };
const _sparkle = sparkle; sparkle = function (x, y, s = 1, color) { sfx('chime', 0, 'sparkle'); return _sparkle(x, y, s, color); };
const _speed = speedLines; speedLines = function (...a) { sfx('whoosh', 0, 'speed'); return _speed(...a); };
const _endScreen = endScreen; endScreen = function () { sfx('pop', 0.2, 'end'); sfx('ding', 0.4, 'end'); return _endScreen(); };
