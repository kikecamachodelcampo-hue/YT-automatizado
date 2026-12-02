/* global inkSky, inkHills, savannaGround, acacia, hut, fireRing, inkPerson, paperGrain, room, plant, desk, inkCard, text, el */
module.exports = [
  { id: 'a', text: 'camp', draw() {
    inkSky(560); inkHills(560); savannaGround(560);
    acacia(1050, 575, 1.0); acacia(1850, 572, 0.8); acacia(140, 572, 0.7);
    hut(330, 780, 380); hut(640, 750, 300);
    fireRing(1000, 900, 1.1);
    inkPerson(1290, 900, 440, { outfit: 'tunic', hair: 'messy', mood: 'happy', prop: 'spear' });
    inkPerson(1500, 890, 330, { outfit: 'tunic', hair: 'messy', mood: 'neutral' });
    inkPerson(1680, 905, 430, { outfit: 'tunic', hair: 'grey', mood: 'worried' });
    paperGrain();
  } },
  { id: 'b', text: 'room', draw() {
    room({ floorY: 800 });
    plant(1700, 860, 1.1);
    desk(1050, 900, 560);
    inkPerson(620, 930, 560, { outfit: 'tshirt', mood: 'neutral', pose: 'hold' });
    paperGrain();
  } },
  { id: 'c', text: 'card', draw() {
    inkCard('BABIES AT 12 OR 13?', { size: 66 });
    inkPerson(1700, 300, 180, { outfit: 'stick', mood: 'worried' });
    paperGrain(0.06);
  } },
];
