/* eslint-disable no-undef */
module.exports = [
  { id: 'avatar', text: '', draw() {
    el('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#fdfcf8' });
    C(960, 540, 520, { fill: '#f2c230', width: 0 });
    C(960, 540, 470, { fill: '#fde68a', width: 0 });
    mascot(960, 1560, 1250, { mood: 'happy' });
  } },
  { id: 'banner', text: '', draw() {
    el('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#fbf6ea' });
    for (let i = 0; i < 40; i++) el('circle', { cx: (i * 337) % 1920, cy: (i * 191) % 1080, r: 3, fill: '#d23c3c', opacity: 0.15 });
    // safe area (YouTube: centre 1546x423 of 2560x1440 -> 1160x317 here)
    const t = text(1010, 520, 'TERRIBLY HISTORIC', 100, { font: 'MARK', color: '#111', spacing: 0 });
    t.setAttribute('stroke', '#fff'); t.setAttribute('stroke-width', 10); t.setAttribute('paint-order', 'stroke');
    text(1010, 590, 'the worst ideas humans ever had, explained', 36, { color: '#444', spacing: 1 });
    mascot(460, 700, 280, { pose: 'point', mood: 'happy' });
    bottle(1480, 650, 0.5, { color: '#b9d4a6', skull: true, label: 'As' });
    skull(1560, 560, 0.4);
    rawLine([[640, 630], [1380, 630]], { stroke: '#d23c3c', width: 8 });
  } },
];
