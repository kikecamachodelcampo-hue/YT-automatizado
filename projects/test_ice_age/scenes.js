// Test video (~1 min): "How long would you survive in the Ice Age?"
// Each scene: narration text + drawing function (uses globals from pipeline/lib/draw.js).
/* global sky, mountains, snowGround, pine, person, text, card, hourglass, thermometer, snowflakes, stars, moon,
   rockHill, caveMouth, caveInterior, glowEyes, bear, arrow, fire, spear, bgSolid, line, INK */
module.exports = [
  {
    id: '01', text: 'Imagine you wake up twenty thousand years ago, right in the middle of the last Ice Age.',
    draw() {
      sky('#9fc3e6', '#e8f1f9'); mountains(640, '#c3d2e4');
      pine(220, 700, 300); pine(1700, 690, 340); pine(1560, 720, 240);
      snowGround(700);
      person(960, 900, 430, { pose: 'sit', mood: 'confused' });
      text(960, 150, '20,000 YEARS AGO', 96, { color: '#1d1d1d' });
      snowflakes(50);
    },
  },
  {
    id: '02', text: 'No jacket. No phone. Just a T-shirt, some jeans... and minus thirty degrees.',
    draw() {
      bgSolid('#fbfaf5');
      person(700, 900, 560, { pose: 'hug', mood: 'cold', shiver: true });
      thermometer(1250, 720, 1.2, 0.1);
      text(1480, 520, '-30°C', 130, { color: '#2f7fd0' });
      text(700, 230, 'NO JACKET', 64, { color: '#c0392b', rot: -4 });
    },
  },
  {
    id: '03', text: 'Your body starts losing heat fast, and within minutes, your fingers go numb.',
    draw() {
      sky('#b4cde6', '#eef4fa'); mountains(600, '#cbd8e8', true, 60);
      snowGround(760);
      person(960, 960, 600, { pose: 'hold', mood: 'cold', hands: '#9cc9f0', shiver: true });
      arrow(1350, 560, 1150, 640, '#2f7fd0', 6);
      text(1430, 540, 'NUMB', 90, { color: '#2f7fd0' });
      snowflakes(70);
    },
  },
  {
    id: '04', text: 'Without any shelter, the cold could kill you before the sun even comes up.',
    draw() {
      sky('#0e1a33', '#2c4570'); stars(90, 560); moon(1580, 190, 150);
      mountains(640, '#3b5477', true, -40);
      snowGround(720, '#c9d7ea', '#9fb3cf');
      pine(300, 740, 320); pine(1650, 760, 280);
      person(940, 930, 420, { pose: 'sitHug', mood: 'cold', shiver: true });
      snowflakes(60, '#dfe9f7');
    },
  },
  {
    id: '05', text: 'You lasted... about six hours.',
    draw() {
      bgSolid('#fbfaf5'); hourglass(700, 540, 1.2);
      text(1100, 500, 'YOU LASTED', 84);
      text(1100, 620, '6 HOURS', 96, { color: '#d6455d' });
    },
  },
  {
    id: '06', text: "But let's say you get lucky, and you find a cave.",
    draw() {
      sky('#9fc3e6', '#e8f1f9'); mountains(620, '#c3d2e4');
      rockHill(1350, 820, 1100, 620); caveMouth(1380, 820, 380, 330);
      snowGround(800);
      person(560, 960, 440, { pose: 'point', mood: 'happy' });
      text(1380, 380, 'A CAVE!', 80);
    },
  },
  {
    id: '07', text: "Inside, it's dry, and out of the wind. Perfect.",
    draw() {
      caveInterior(false);
      person(900, 960, 440, { pose: 'cheer', mood: 'happy' });
      text(960, 230, 'DRY + NO WIND', 80, { color: '#fbfaf5' });
      text(1400, 380, 'PERFECT', 70, { color: '#ffd23f', rot: 6 });
    },
  },
  {
    id: '08', text: 'Except... something else already lives here.',
    draw() {
      caveInterior(true);
      glowEyes(1300, 470, 110, 46);
      person(560, 980, 440, { pose: 'scared', mood: 'scared' });
    },
  },
  {
    id: '09', text: 'A cave bear. Almost three meters tall when it stands up.',
    draw() {
      bgSolid('#fbfaf5');
      bear(1150, 980, 820);
      person(620, 980, 330, { pose: 'scared', mood: 'scared' });
      line(1650, 160, 1650, 980, { strokeWidth: 4 });
      line(1625, 160, 1675, 160, { strokeWidth: 4 }); line(1625, 980, 1675, 980, { strokeWidth: 4 });
      text(1760, 590, '3 M', 90, { color: '#d6455d' });
      text(960, 110, 'CAVE BEAR', 80);
    },
  },
  {
    id: '10', text: 'So you run... straight into a group of hunters.',
    draw() {
      sky('#9fc3e6', '#e8f1f9'); mountains(640, '#c3d2e4', true, 30);
      snowGround(760);
      person(520, 960, 420, { pose: 'run', mood: 'scared' });
      [[1220, 940, 390], [1430, 960, 410], [1640, 940, 380]].forEach(([x, y, s], i) => {
        person(x, y, s, { caveman: true, pose: 'hold', mood: i === 1 ? 'confused' : 'neutral', flip: true });
        spear(x - 30, y - s * 0.2, x - 70, y - s * 1.05);
      });
    },
  },
  {
    id: '11', text: "They don't speak your language... but they do share their fire.",
    draw() {
      sky('#101b35', '#2b3f66'); stars(80, 500); moon(300, 180, 120);
      snowGround(720, '#c9d7ea', '#9fb3cf');
      fire(960, 900, 1.3);
      person(560, 960, 400, { pose: 'sitWarm', mood: 'happy' });
      person(1330, 960, 400, { caveman: true, pose: 'sitWarm', mood: 'happy', flip: true });
      person(1560, 940, 380, { caveman: true, pose: 'sitWarm', mood: 'neutral', flip: true });
    },
  },
  {
    id: '12', text: "And that's the real secret to surviving the Ice Age: other people.",
    draw() {
      bgSolid('#fbfaf5');
      text(960, 220, 'THE SECRET?', 90);
      fire(960, 760, 0.9, false);
      person(640, 860, 330, { pose: 'cheer', mood: 'happy' });
      person(1280, 860, 330, { caveman: true, pose: 'cheer', mood: 'happy', flip: true });
      text(960, 1000, 'OTHER PEOPLE', 90, { color: '#d6455d' });
    },
  },
  {
    id: '13', text: 'You lasted... maybe a whole lifetime.',
    draw() {
      bgSolid('#fbfaf5'); hourglass(700, 540, 1.2);
      text(1100, 500, 'YOU LASTED', 84);
      text(1100, 620, 'A LIFETIME?', 96, { color: '#d6455d' });
    },
  },
];
