/* eslint-disable no-undef */
// Channel banner v2 (History Hurts). Rendered at 1920x1080 x4/3 = 2560x1440.
// Desktop shows the full-width strip y=381..699; phones only the centre x=380..1540 of it.
module.exports = [
  { id: 'banner2', text: '', draw() {
    // wall: dark plum with gold damask
    el('rect', { x: 0, y: 0, width: W, height: H, fill: grad([[0, '#d9b98a'], [1, '#c39a64']]) });
    el('rect', { x: 0, y: 0, width: W, height: H, fill: damaskPattern('#7a4a22', 0.12) });
    // spotlight behind the title
    el('ellipse', { cx: 1000, cy: 520, rx: 760, ry: 260, fill: rgrad([[0, '#fff3d6', 0.75], [0.6, '#fff3d6', 0.25], [1, '#fff3d6', 0]]) });
    // wainscot + floor
    el('rect', { x: 0, y: 640, width: W, height: 50, fill: '#7a4a2a' });
    rawLine([[0, 640], [W, 640]], { stroke: '#c79a4a', width: 4 });
    el('rect', { x: 0, y: 690, width: W, height: H - 690, fill: grad([[0, '#6b4a2f'], [1, '#3b2818']]) });
    for (let i = 0; i < 30; i++) rawLine([[i * 70, 690], [i * 70 - 40, H]], { stroke: '#2a1a10', width: 2 }).setAttribute('opacity', 0.5);
    rawLine([[0, 690], [W, 690]], { stroke: '#1a120c', width: 5 });
    // left (desktop only): Egyptian with lead eyeliner, mad hatter
    lady(100, 690, 290, { style: 'egypt', dress: '#f3ead2', hairColor: '#151515', bob: true, liner: true, mood: 'smug' });
    gent(270, 690, 290, { coat: '#4a5a3a', hat: 'felt', shaky: true, mood: 'worried' });
    // mascot points at the title
    mascot(475, 690, 300, { pose: 'point', mood: 'happy' });
    // title
    const t1 = text(1075, 520, 'HISTORY', 128, { font: 'MARK', color: '#f7ecd4', spacing: 0, anchor: 'end' });
    const t2 = text(1105, 520, 'HURTS', 128, { font: 'MARK', color: '#e0443e', spacing: 0, anchor: 'start' });
    [t1, t2].forEach((t) => { t.setAttribute('stroke', '#120e16'); t.setAttribute('stroke-width', 14); t.setAttribute('paint-order', 'stroke'); });
    rawLine([[690, 560], [1480, 552]], { stroke: '#e0443e', width: 6 });
    text(1085, 610, 'the worst ideas humans ever had, explained', 40, { color: '#2a1a10', spacing: 1 });
    // right (desktop only): crinoline on fire, skeleton, radium
    lady(1700, 690, 290, { style: 'crinoline', dress: '#cfe0f0', hairColor: '#7a4a22', mood: 'scared', onFire: true });
    skeleton(1870, 690, 290, {});
    vignette && vignette(0.5);
  } },
];
