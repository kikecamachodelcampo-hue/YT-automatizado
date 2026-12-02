// Demo: 3 scenes of A01 redone with animation, close-ups, expressive faces and lit backgrounds.
// Uses the narration already generated for A01 (render with --audio-from ../a01_deadly_beauty).
/* eslint-disable no-undef */
module.exports = [
  { id: 'l05', text: 'You spread it on thick, and boom, porcelain doll.', draw(t) {
    const B = 1.25; // "boom"
    scaled(960, 540, 1 + 0.025 * t, () => {
      bgSalon(t);
      moved(0, bob(t, 1.2, 5), () => {
        lady(760, 1560, 1500, { dress: '#c43b3b', hairColor: '#6a3e22', pose: 'hold', ruff: t >= B });
        faceOn(760, 1560, 1500, { mood: t < B ? 'neutral' : 'proud', blink: blinkAt(t), look: t < B ? 1 : 0 }, 'hold');
        if (t < B) { const k = easeOut(t / B); el('ellipse', { cx: 700, cy: 470, rx: 60 + 90 * k, ry: 30 + 50 * k, fill: '#ffffff', opacity: 0.85 }); }
      });
      jar(1230, 980, 1.6, { label: 'CERUSE' });
      if (t < B) moved(0, Math.sin(t * 12) * 20, () => rawPath('M1080 640 q 40 -60 120 -30', { width: 10, stroke: '#ffffff' }));
      if (t >= B) [[430, 260], [1080, 230], [1020, 560], [470, 640], [1300, 420]].forEach(([x, y], i) => scaled(x, y, pop(t, B + i * 0.06) * (1 + 0.15 * Math.sin(t * 8 + i)), () => sparkle(x, y, 1.4)));
      vignette(0.3);
    });
    flash(t, B, 0.22);
    scaled(960, 970, pop(t, B + 0.1), () => caption('PORCELAIN DOLL', { size: 110 }));
  } },
  { id: 'c05', text: 'One little spark, and the airy fabric over the cage went up in seconds,', draw(t) {
    const IG = 1.3; // ignition
    const [sx, sy] = shake(t, IG, 0.8, 16);
    moved(sx, sy, () => {
      bgSalon(t, { wall1: '#f3dcc0', wall2: '#e8c49a' });
      fireplace(1530, 820, 1.15);
      if (t > IG) glowAt(820, 760, 520 * easeOut((t - IG) / 1.2), '#ff8a2a', 0.45);
      // the spark travels from the fireplace to the dress
      if (t > 0.2 && t < IG) { const p = (t - 0.2) / (IG - 0.2), x = lerp(1450, 930, p), y = 700 - Math.sin(p * Math.PI) * 260 + p * 180; for (let k = 0; k < 6; k++) el('circle', { cx: x + k * 18, cy: y - k * 6 * (1 - p), r: 12 - k * 1.8, fill: '#ffb030', opacity: 1 - k * 0.15 }); glowAt(x, y, 70, '#ffd54a', 0.7); }
      shadow(820, 960, 330);
      moved(0, t > IG ? bob(t, 6, 6) : bob(t, 1.2, 4), () => {
        lady(820, 960, 680, { style: 'crinoline', dress: '#e0a8c0', pose: t > IG ? 'scared' : 'stand' });
        faceOn(820, 960, 680, { mood: t > IG ? 'scared' : 'neutral', look: t < IG ? (t > 0.3 ? 1 : 0) : -0.5, blink: t < IG && blinkAt(t) }, t > IG ? 'scared' : 'stand');
      });
      if (t > IG) [[640, 955, 1.4], [820, 975, 1.8], [1000, 955, 1.4], [720, 900, 1.0], [930, 905, 1.1]].forEach(([x, y, s], i) => {
        const k = pop(t, IG + i * 0.12, 0.5) * (1 + 0.12 * Math.sin(t * 22 + i * 1.7));
        scaled(x, y, k, () => fire(x, y, s, false));
      });
      vignette(0.35);
    });
    if (t > IG + 0.4) scaled(960, 970, pop(t, IG + 0.4), () => caption('WHOOSH', { size: 130, color: '#ffb030' }));
  } },
  { id: 'w06', text: '"Dr. Campbell\'s Safe Arsenic Complexion Wafers".', draw(t) {
    bgWhite(); glowAt(760, 600, 600, '#fff3c4', 0.8);
    scaled(700, 760, pop(t, 0.05, 0.4), () => { shadow(700, 770, 240); waferBox(700, 760, 1.7); });
    [0, 1, 2].forEach((i) => {
      const t0 = 0.5 + i * 0.22, p = clamp01((t - t0) / 0.35);
      if (t < t0) return;
      const y = lerp(-120, 770, easeOut(p)) - (p >= 1 ? Math.abs(Math.sin((t - t0 - 0.35) * 9)) * 30 * Math.exp(-(t - t0) * 4) : 0);
      wafer(1180 + i * 120, y, 1.5);
    });
    const mx = lerp(2300, 1640, easeOut((t - 0.4) / 0.6));
    shadow(mx, 965, 150);
    moved(0, bob(t, 1.4, 4), () => {
      mascot(mx, 960, 600, { pose: t > 1.7 ? 'scared' : 'stand', flip: true });
      faceOn(mx, 960, 600, { mood: t > 1.7 ? 'worried' : 'neutral', look: -1, blink: blinkAt(t, 2.6) }, t > 1.7 ? 'scared' : 'stand');
      glasses2(mx, 960, 600, t > 1.7 ? 'scared' : 'stand');
    });
    scaled(1640, 300, pop(t, 1.8), () => bubble(1640, 300, '"SAFE"??', { size: 56, tail: 'left' }));
    scaled(960, 990, pop(t, 2.2), () => caption('A REAL PRODUCT', { size: 96 }));
    paperGrain(0.04);
  } },
];
