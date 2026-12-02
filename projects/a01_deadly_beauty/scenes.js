/* global mascot, inkPerson, paperGrain, text, el, room, rawPath, rawLine */
module.exports = [
  { id: 'mascot_sheet', text: '', draw() {
    el('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#fdfcf8' });
    text(960, 110, 'mascota del canal A', 56, { color: '#333' });
    mascot(330, 930, 640, { mood: 'happy' });
    mascot(800, 930, 640, { mood: 'worried', pose: 'scared' });
    mascot(1270, 930, 640, { mood: 'neutral', pose: 'point' });
    mascot(1680, 930, 640, { mood: 'sad', pose: 'hug' });
    paperGrain(0.05);
  } },
  { id: 'chapter_card', text: '', draw() {
    el('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#ffffff' });
    text(960, 600, 'lead face paint', 150, { font: 'MARK', color: '#111', spacing: 0 });
  } },
];
