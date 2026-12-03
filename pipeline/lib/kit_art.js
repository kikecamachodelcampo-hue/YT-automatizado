// "Art" finishing layer: makes every scene look hand-inked instead of vector-perfect.
// - organic ink wobble (displacement filter) on the whole frame
// - characters get a soft offset shadow (depth) and a slightly thicker silhouette
// - cross-hatch shading in the corners, warm colour grade, richer paper texture
// Loaded after kit_live.js. Activated by window.ART = true (render_anim sets it).
/* global el, svg, defs, W, H, group, liveChar, lady, gent, mascot, skeleton, inkPerson, NS */
function artDefs() {
  const d = defs();
  if (d.querySelector('#ink')) return;
  // ink wobble: tiny low-frequency displacement so straight lines look hand drawn
  const f = el('filter', { id: 'ink', x: '-2%', y: '-2%', width: '104%', height: '104%' }, d);
  // gentle warm grade + a bit more contrast (ink wobble removed: 4x slower for little gain)
  el('feComponentTransfer', { in: 'SourceGraphic', result: 'g' }, f);
  const ct = f.lastChild;
  el('feFuncR', { type: 'linear', slope: 1.06, intercept: -0.015 }, ct);
  el('feFuncG', { type: 'linear', slope: 1.04, intercept: -0.02 }, ct);
  el('feFuncB', { type: 'linear', slope: 0.98, intercept: -0.025 }, ct);
  // character depth shadow
  const s = el('filter', { id: 'charShadow', x: '-20%', y: '-20%', width: '140%', height: '140%' }, d);
  el('feDropShadow', { dx: 7, dy: 9, stdDeviation: 0.6, 'flood-color': '#000', 'flood-opacity': 0.16 }, s);
  // cross-hatch pattern
  const p = el('pattern', { id: 'hatch', width: 14, height: 14, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(35)' }, d);
  el('line', { x1: 0, y1: 0, x2: 0, y2: 14, stroke: '#2b2b2b', 'stroke-width': 1.6 }, p);
  const p2 = el('pattern', { id: 'hatch2', width: 18, height: 18, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(-40)' }, d);
  el('line', { x1: 0, y1: 0, x2: 0, y2: 18, stroke: '#2b2b2b', 'stroke-width': 1.2 }, p2);
  const rg = el('radialGradient', { id: 'hatchMask', cx: '50%', cy: '45%', r: '75%' }, d);
  el('stop', { offset: '0.62', 'stop-color': '#fff', 'stop-opacity': 0 }, rg);
  el('stop', { offset: '1', 'stop-color': '#fff', 'stop-opacity': 1 }, rg);
  const m = el('mask', { id: 'edgeMask' }, d);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#hatchMask)' }, m);
  // paper fibres
  const pf = el('filter', { id: 'paper2', x: 0, y: 0, width: '100%', height: '100%' }, d);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.9 0.04', numOctaves: 2, seed: 9, result: 'n' }, pf);
  el('feColorMatrix', { type: 'matrix', values: '0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0.9 -0.35' }, pf);
}
// overlays drawn on top of every frame
function artOverlay() {
  const g = el('g', { mask: 'url(#edgeMask)', opacity: 0.16 });
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#hatch)' }, g);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#hatch2)', opacity: 0.6 }, g);
  el('rect', { x: 0, y: 0, width: W, height: H, filter: 'url(#paper2)', opacity: 0.07 });
}
// characters: drop shadow for depth (wrap the live versions)
function artChar(fn) { return function (...a) { if (!window.ART) return fn(...a); const g = el('g', { filter: 'url(#charShadow)' }); const prev = target; target = g; try { return fn(...a); } finally { target = prev; } }; }
lady = artChar(lady); gent = artChar(gent); mascot = artChar(mascot); skeleton = artChar(skeleton);
