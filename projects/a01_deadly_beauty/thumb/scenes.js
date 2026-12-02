/* eslint-disable no-undef */
module.exports = [
  { id: 'thumb_a', text: '', draw() {
    el('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#fdf6ec' });
    el('rect', { x: 0, y: 760, width: 1920, height: 320, fill: '#e9d6bd' });
    lady(620, 1080, 900, { dress: '#c43b3b', ruff: true, hairColor: '#c2552a', blotches: true, mood: 'happy', pose: 'hold' });
    jar(940, 1000, 1.3, { label: 'LEAD', color: '#ffffff' });
    skull(1650, 820, 1.1);
    bottle(1400, 1060, 1.5, { color: '#3fae5c', skull: true, label: 'ARSENIC' });
    const t = text(1250, 330, 'pretty', 230, { font: 'MARK', color: '#111', spacing: 0 });
    const t2 = text(1250, 560, 'deadly', 260, { font: 'MARK', color: '#d23c3c', spacing: 0 });
    [t, t2].forEach(e => { e.setAttribute('stroke', '#fff'); e.setAttribute('stroke-width', 18); e.setAttribute('paint-order', 'stroke'); });
  } },
];
