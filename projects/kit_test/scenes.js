/* eslint-disable */
module.exports = [
 { id: '01', text: '', draw() { bgEgypt(); lady(700, 960, 560, { style: 'egypt', bob: true, liner: true, mood: 'happy' }); gent(1100, 960, 540, { coat: '#f4f1e6', hat: 'none', mustache: false, mood: 'happy' }); caption('LEAD EYELINER'); paperGrain(); } },
 { id: '02', text: '', draw() { bgPalace(); lady(800, 960, 600, { dress: '#7d5ba6', pupils: true, mood: 'happy' }); nightshade(1350, 900, 1.6); dropper(1050, 420, 1.2); bubble(1100, 200, 'so pretty!'); paperGrain(); } },
 { id: '03', text: '', draw() { bgPalace('#d9c2e0'); lady(760, 960, 620, { dress: '#c43b3b', ruff: true, crown: true, hairColor: '#c2552a', paleFace: true, blotches: true, mood: 'neutral' }); mirror(1350, 520, 1.2); mascot(1700, 960, 420, { pose: 'scared', mood: 'worried' }); paperGrain(); } },
 { id: '04', text: '', draw() { bgWhite(); waferBox(700, 750, 1.6); [0,1,2].forEach(i => wafer(1250 + i*110, 760, 1.4)); mascot(1600, 960, 520, { pose: 'point', mood: 'worried', flip: true }); paperGrain(); } },
 { id: '05', text: '', draw() { bgBallroom(); lady(600, 960, 600, { style: 'crinoline', dress: '#3fae5c', mood: 'happy' }); skeleton(1050, 960, 600, { pose: 'cheer' }); dustCloud(620, 700, 1.4); caption('THE ARSENIC WALTZ'); paperGrain(); } },
 { id: '06', text: '', draw() { bgPalace('#efd9b8'); fireplace(1450, 820, 1.1); lady(800, 960, 600, { style: 'crinoline', dress: '#e0a8c0', mood: 'scared', pose: 'scared', onFire: true }); paperGrain(); } },
 { id: '07', text: '', draw() { bgWorkshop(); gent(700, 960, 600, { hat: 'felt', mood: 'worried', shaky: true, coat: '#7a6a55' }); bottle(1200, 800, 1.3, { color: '#c8c8d0', label: 'Hg', skull: true }); feltHat(1500, 780, 1.1); paperGrain(); } },
 { id: '08', text: '', draw() { bgWhite(); corset(650, 640, 1.4); text(960, 560, '=', 140, { font: 'MARK' }); jeans(1300, 600, 1.4); caption('MOSTLY FINE', { color: '#3aa655' }); paperGrain(); } },
 { id: '09', text: '', draw() { bgDark(); lady(650, 960, 560, { style: 'apron', dress: '#8fa6c0', bob: false, hairColor: '#7a4a2a', mood: 'happy', pose: 'hold' }); watchDial(1250, 480, 1.3); brush(1000, 600, 1.2); radiumJar(1600, 920, 1.1); paperGrain(); } },
 { id: '10', text: '', draw() { bgBathroom(); lady(650, 960, 560, { style: 'modern', dress: '#e7a6b8', mood: 'neutral' }); xray(1000, 960, 1.1); paperGrain(); } },
 { id: '11', text: '', draw() { bgCongress(); gent(700, 960, 560, { hat: 'none', coat: '#2f3b52' }); gent(1000, 960, 560, { hat: 'none', coat: '#4a3b2f', mustache: false }); scroll(1450, 560, 1.1, ['NEW LAW', '1938']); paperGrain(); } },
 { id: '12', text: '', draw() { narr(['Atlantic City?', 'no: Danbury!'], { pose: 'point' }); } },
];
