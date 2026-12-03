"""Final assembly: concatenate animated clips (video only) and build the full soundtrack:
narration (per scene) + sound effects (events recorded during rendering) + background music ducked under the voice.

Usage: python3 -I mix_final.py <project_dir> [--music assets/music/quirky_loop.wav] [--out video_final.mp4]
"""
import argparse, json, os, subprocess
import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
SR = 48000
SFX_GAIN = {'pop': 0.35, 'pop2': 0.35, 'pop_soft': 0.22, 'whoosh': 0.35, 'whoosh_rev': 0.4, 'thud': 0.45, 'boom': 0.5, 'ding': 0.3,
            'buzz': 0.25, 'click': 0.5, 'chime': 0.22, 'key': 0.25, 'puff': 0.3, 'fire': 0.25, 'boing': 0.35}


def load(path):
    a, sr = sf.read(path, dtype='float32', always_2d=False)
    if a.ndim > 1: a = a.mean(axis=1)
    if sr != SR:
        idx = np.arange(0, len(a), sr / SR); a = np.interp(idx, np.arange(len(a)), a).astype(np.float32)
    return a


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('project')
    ap.add_argument('--music', default=os.path.join(HERE, 'assets', 'music', 'quirky_loop.wav'))
    ap.add_argument('--music-gain', type=float, default=0.07)
    ap.add_argument('--out', default='video_final.mp4')
    ap.add_argument('--limit', type=int, default=0, help='only the first N scenes (for previews)')
    ap.add_argument('--sfx', default='all', help="'all', 'none' or comma list of effect names to keep")
    a = ap.parse_args()
    out = os.path.join(os.path.abspath(a.project), 'out'); anim = os.path.join(out, 'anim')
    meta = json.loads(subprocess.check_output(['node', '-e', f"console.log(JSON.stringify(require({json.dumps(os.path.join(os.path.abspath(a.project), 'scenes.js'))}).map(s=>({{id:s.id,cut:s.cut||null}}))))"]))
    ids = [m['id'] for m in meta]; cuts = {m['id']: m['cut'] for m in meta}
    if a.limit: ids = ids[:a.limit]
    # exact clip durations (frames) define scene offsets
    durs = [float(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(anim, f'{i}.mp4')])) for i in ids]
    total = sum(durs); n = int(total * SR) + SR
    voice = np.zeros(n, np.float32); fx = np.zeros(n, np.float32)
    cache = {}
    t0 = 0.0
    for i, d in zip(ids, durs):
        w = os.path.join(out, 'audio', f'{i}.wav')
        if os.path.exists(w):
            v = load(w); s = int(t0 * SR); voice[s:s + len(v)] += v[: max(0, n - s)]
        ev = os.path.join(anim, f'{i}.sfx.json')
        events = json.load(open(ev))['events'] if os.path.exists(ev) else []
        if cuts.get(i): events = [{'type': cuts[i], 't': 0}] + events
        if True:
            for e in events:
                if e['t'] > d - 0.05: continue
                k = e['type']
                if a.sfx == 'none' or (a.sfx != 'all' and k not in a.sfx.split(',')): continue
                if k not in cache: cache[k] = load(os.path.join(HERE, 'assets', 'sfx', f'{k}.wav'))
                clip = cache[k] * SFX_GAIN.get(k, 0.3); s = int((t0 + e['t']) * SR)
                fx[s:s + len(clip)] += clip[: max(0, n - s)]
        t0 += d
    # music loop, ducked by the voice envelope
    m = load(a.music); reps = int(np.ceil(n / len(m))); mus = np.tile(m, reps)[:n]
    def movavg(x, w):
        c = np.cumsum(np.concatenate([[0.0], x.astype(np.float64)])); y = (c[w:] - c[:-w]) / w
        pad = (len(x) - len(y)); return np.concatenate([np.full(pad // 2, y[0]), y, np.full(pad - pad // 2, y[-1])]).astype(np.float32)
    win = int(0.05 * SR); env = np.sqrt(np.maximum(0, movavg(voice ** 2, win)))
    env = env / (env.max() or 1); duck = 1 - 0.7 * np.clip(env * 4, 0, 1)
    sm = int(0.25 * SR); duck = movavg(duck, sm)
    fade = np.ones(n); fl = int(2 * SR); fade[-fl:] = np.linspace(1, 0, fl); fade[:int(0.5 * SR)] = np.linspace(0, 1, int(0.5 * SR))
    mix = voice * 1.0 + fx + mus * a.music_gain * duck * fade
    mix = mix / max(1.0, np.abs(mix).max() / 0.95)
    wav = os.path.join(out, 'soundtrack.wav'); sf.write(wav, mix.astype(np.float32), SR)
    lst = os.path.join(out, 'anim_list.txt'); open(lst, 'w').write('\n'.join(f"file 'anim/{i}.mp4'" for i in ids))
    video = os.path.join(out, a.out)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-i', wav, '-map', '0:v', '-map', '1:a',
                    '-vf', 'eq=contrast=1.06:saturation=1.08:gamma=0.98,colorbalance=rs=0.02:bs=-0.03', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', video], check=True)
    print('video:', video, f'{total:.1f}s', 'sfx events mixed:', sum(len(json.load(open(os.path.join(anim, f'{i}.sfx.json')))['events']) for i in ids if os.path.exists(os.path.join(anim, f'{i}.sfx.json'))))


if __name__ == '__main__':
    main()
