// Renders every scene of a project to PNG.
// Usage: node render.js <project_dir> [sceneId ...]
// <project_dir>/scenes.js exports [{ id, text, draw: function () { ...uses lib/draw.js globals... } }]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const proj = path.resolve(process.argv[2]);
const only = process.argv.slice(3);
const scenes = require(path.join(proj, 'scenes.js'));
const out = path.join(proj, 'out', 'frames');
fs.mkdirSync(out, { recursive: true });

const rough = fs.readFileSync(require.resolve('roughjs/bundled/rough.js', { paths: [ROOT] }), 'utf8');
const lib = ['draw.js', 'ink.js', 'kit_a.js'].map((f) => fs.readFileSync(path.join(ROOT, 'lib', f), 'utf8')).join('\n');
const font = (pkg, file) => fs.readFileSync(path.join(ROOT, 'node_modules', '@fontsource', pkg, 'files', file)).toString('base64');
const HAND = font('architects-daughter', 'architects-daughter-latin-400-normal.woff2');
const MARK = font('permanent-marker', 'permanent-marker-latin-400-normal.woff2');

(async () => {
  const browser = await chromium.launch();
  for (const sc of scenes) {
    if (only.length && !only.includes(sc.id)) continue;
    const src = sc.draw.toString();
    const fn = /^(function|\(|async)/.test(src) ? src : 'function ' + src;
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
    page.on('pageerror', (e) => console.error(`[${sc.id}] ERROR`, e.message));
    await page.setContent(`<html><head><style>
      @font-face{font-family:HAND;src:url(data:font/woff2;base64,${HAND})}
      @font-face{font-family:MARK;src:url(data:font/woff2;base64,${MARK})}
      body{margin:0;background:#fff}</style></head><body>
      <svg id="s" width="1920" height="1080" xmlns="http://www.w3.org/2000/svg"></svg>
      <script>${rough}</script><script>${lib}
      Promise.all([document.fonts.load('40px HAND'),document.fonts.load('40px MARK')]).then(()=>{
        init(document.getElementById('s'));
        try { (${fn})(); window.__done = 'ok'; } catch (e) { window.__done = 'ERR ' + e.message; }
      });</script></body></html>`);
    const res = await page.waitForFunction('window.__done', null, { timeout: 15000 }).then((h) => h.jsonValue());
    if (res !== 'ok') console.error(`[${sc.id}]`, res);
    await page.screenshot({ path: path.join(out, `${sc.id}.png`) });
    await page.close();
    console.log('rendered', sc.id);
  }
  await browser.close();
  fs.writeFileSync(path.join(proj, 'out', 'scenes.json'), JSON.stringify(scenes.map(({ id, text, voice }) => ({ id, text, voice })), null, 2));
})();
