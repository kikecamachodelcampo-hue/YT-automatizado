// Renders animated scenes (draw(t)) to MP4 clips, frame by frame, synced to each scene's narration.
// Usage: node render_anim.js <project_dir> [--fps 24] [--audio-from <project_dir_with_out/audio>] [sceneId ...]
// Each scene: { id, text, draw(t) } ; duration = narration wav length + PAUSE (or scene.dur if no audio).
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const args = process.argv.slice(2);
const proj = path.resolve(args.shift());
let fps = 24, audioDir = path.join(proj, 'out', 'audio');
const only = []; let noArt = false;
while (args.length) {
  const a = args.shift();
  if (a === '--fps') fps = +args.shift();
  else if (a === '--no-art') noArt = true;
  else if (a === '--audio-from') audioDir = path.join(path.resolve(args.shift()), 'out', 'audio');
  else only.push(a);
}
const PAUSE = 0.25;
const scenes = require(path.join(proj, 'scenes.js'));
const outDir = path.join(proj, 'out', process.env.ANIM_DIR || 'anim'); fs.mkdirSync(outDir, { recursive: true });
const lib = ['draw.js', 'ink.js', 'kit_a.js', 'kit_hq.js', 'kit_anim.js', 'kit_live.js', 'kit_art.js'].map((f) => fs.readFileSync(path.join(ROOT, 'lib', f), 'utf8')).join('\n');
const rough = fs.readFileSync(require.resolve('roughjs/bundled/rough.js', { paths: [ROOT] }), 'utf8');
const font = (pkg, file) => fs.readFileSync(path.join(ROOT, 'node_modules', '@fontsource', pkg, 'files', file)).toString('base64');
const HAND = font('architects-daughter', 'architects-daughter-latin-400-normal.woff2');
const MARK = font('permanent-marker', 'permanent-marker-latin-400-normal.woff2');

function wavDur(f) { return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim(); }

(async () => {
  const browser = await chromium.launch();
  for (const sc of scenes) {
    if (only.length && !only.includes(sc.id)) continue;
    const wav = path.join(audioDir, `${sc.id}.wav`);
    const hasAudio = fs.existsSync(wav);
    const dur = (hasAudio ? wavDur(wav) : (sc.dur || 3)) + PAUSE + (sc.hold || 0);
    const src = sc.draw.toString();
    const fn = /^(function|\(|async)/.test(src) ? src : 'function ' + src;
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => console.error(`[${sc.id}] ERROR`, e.message));
    await page.setContent(`<html><head><style>
      @font-face{font-family:HAND;src:url(data:font/woff2;base64,${HAND})}
      @font-face{font-family:MARK;src:url(data:font/woff2;base64,${MARK})}
      body{margin:0;background:#fff;overflow:hidden}</style></head><body>
      <svg id="s" width="1920" height="1080" xmlns="http://www.w3.org/2000/svg"></svg>
      <script>${rough}</script><script>${lib}
      const __draw = (${fn});
      window.frame = (t) => { const s = document.getElementById('s'); s.innerHTML = ''; init(s); _gid = 0; seedRandom(12345); window.T = t; const z = window.__cam || 1; const seg = (window.__dur > 4 && !window.__static) ? Math.floor(t / 2.4) : 0; const punch = seg % 2 === 1; const [fx, fy] = window.__focus || [960, 600]; const st = () => window.__static ? __draw(t) : scaled(960, 540, 1.05 + 0.01 * t * z, () => moved(Math.max(-40, Math.min(40, window.__pan * t * 3)), 0, () => __draw(t))); window.ART = !window.__noArt; window.HQ = window.ART; if (window.ART) { artDefs(); const root = el('g', {}); const prev = target; target = root; try { if (punch) scaled(fx, fy, 1.22, st); else st(); } finally { target = prev; } artOverlay(); } else { if (punch) scaled(fx, fy, 1.22, st); else st(); } };
      Promise.all([document.fonts.load('40px HAND'), document.fonts.load('40px MARK')]).then(() => { window.__ready = 1; });
      </script></body></html>`);
    await page.waitForFunction('window.__ready === 1');
    const idx = scenes.indexOf(sc);
    await page.evaluate(([i, d, f, na, st]) => { window.__pan = (i % 3) - 1; window.__cam = i % 2 ? 1 : -0.5; window.__dur = d; window.__focus = f; window.__noArt = na; window.__static = st; }, [idx, dur, sc.focus || null, noArt, !!sc.static]);
    const clip = path.join(outDir, `${sc.id}.mp4`);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      ...(hasAudio ? ['-i', wav, '-af', 'apad'] : ['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono']),
      '-t', dur.toFixed(3), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(fps),
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', clip], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.ceil(dur * fps);
    for (let i = 0; i < n; i++) {
      await page.evaluate((t) => window.frame(t), i / fps);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    const ev = await page.evaluate(() => window.__sfx || []);
    fs.writeFileSync(path.join(outDir, `${sc.id}.sfx.json`), JSON.stringify({ dur, events: ev }));
    await page.close();
    console.log('clip', sc.id, dur.toFixed(2) + 's', n, 'frames');
  }
  await browser.close();
})();
