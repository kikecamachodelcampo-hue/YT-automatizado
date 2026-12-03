// Renders one still frame of a scene with the full HQ + art kit (no camera moves).
// Usage: node render_still.js <scenes.js> <sceneId> <out.png> [--scale 1.3333] [--t 0]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const [file, id, out, ...rest] = process.argv.slice(2);
let scale = 1, t = 0;
for (let i = 0; i < rest.length; i++) { if (rest[i] === '--scale') scale = +rest[++i]; if (rest[i] === '--t') t = +rest[++i]; }
const sc = require(path.resolve(file)).find((s) => s.id === id);
const lib = ['draw.js', 'ink.js', 'kit_a.js', 'kit_hq.js', 'kit_anim.js', 'kit_live.js', 'kit_art.js'].map((f) => fs.readFileSync(path.join(ROOT, 'lib', f), 'utf8')).join('\n');
const rough = fs.readFileSync(require.resolve('roughjs/bundled/rough.js', { paths: [ROOT] }), 'utf8');
const font = (pkg, f) => fs.readFileSync(path.join(ROOT, 'node_modules', '@fontsource', pkg, 'files', f)).toString('base64');
const HAND = font('architects-daughter', 'architects-daughter-latin-400-normal.woff2');
const MARK = font('permanent-marker', 'permanent-marker-latin-400-normal.woff2');
const src = sc.draw.toString();
const fn = /^(function|\(|async)/.test(src) ? src : 'function ' + src;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: scale });
  page.on('pageerror', (e) => console.error('ERROR', e.message));
  await page.setContent(`<html><head><style>
    @font-face{font-family:HAND;src:url(data:font/woff2;base64,${HAND})}
    @font-face{font-family:MARK;src:url(data:font/woff2;base64,${MARK})}
    body{margin:0;background:#fff;overflow:hidden}</style></head><body>
    <svg id="s" width="1920" height="1080" xmlns="http://www.w3.org/2000/svg"></svg>
    <script>${rough}</script><script>${lib}
    const __draw = (${fn});
    window.frame = (t) => { const s = document.getElementById('s'); s.innerHTML = ''; init(s); _gid = 0; seedRandom(12345); window.T = t; window.ART = true; window.HQ = true; artDefs(); __draw(t); };
    Promise.all([document.fonts.load('40px HAND'), document.fonts.load('40px MARK')]).then(() => { window.__ready = 1; });
    </script></body></html>`);
  await page.waitForFunction('window.__ready === 1');
  await page.evaluate((tt) => window.frame(tt), t);
  await page.screenshot({ path: out });
  await browser.close();
})();
