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
const only = [];
while (args.length) {
  const a = args.shift();
  if (a === '--fps') fps = +args.shift();
  else if (a === '--audio-from') audioDir = path.join(path.resolve(args.shift()), 'out', 'audio');
  else only.push(a);
}
const PAUSE = 0.25;
const scenes = require(path.join(proj, 'scenes.js'));
const outDir = path.join(proj, 'out', 'anim'); fs.mkdirSync(outDir, { recursive: true });
const lib = ['draw.js', 'ink.js', 'kit_a.js', 'kit_anim.js'].map((f) => fs.readFileSync(path.join(ROOT, 'lib', f), 'utf8')).join('\n');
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
    const dur = (hasAudio ? wavDur(wav) : (sc.dur || 3)) + PAUSE;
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
      window.frame = (t) => { const s = document.getElementById('s'); s.innerHTML = ''; init(s); _gid = 0; seedRandom(12345); __draw(t); };
      Promise.all([document.fonts.load('40px HAND'), document.fonts.load('40px MARK')]).then(() => { window.__ready = 1; });
      </script></body></html>`);
    await page.waitForFunction('window.__ready === 1');
    const clip = path.join(outDir, `${sc.id}.mp4`);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
      ...(hasAudio ? ['-i', wav, '-af', `apad=pad_dur=${PAUSE}`] : ['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono']),
      '-t', dur.toFixed(3), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(fps),
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', clip], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n = Math.ceil(dur * fps);
    for (let i = 0; i < n; i++) {
      await page.evaluate((t) => window.frame(t), i / fps);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r));
    await page.close();
    console.log('clip', sc.id, dur.toFixed(2) + 's', n, 'frames');
  }
  await browser.close();
})();
