"""Voice (Kokoro, free/offline) + assembly (FFmpeg) for a rendered project.

Usage: python3 build_video.py <project_dir> [--voice am_michael] [--speed 1.0]
Needs: <project_dir>/out/scenes.json and out/frames/<id>.png (from render.js).
Writes: out/audio/<id>.wav, out/narration.wav, out/video.mp4
"""
import argparse
import json
import os
import subprocess
import sys

import numpy as np
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
MODELS = os.path.join(HERE, 'models')
PAUSE = 0.25      # silence after each scene's line (s)
LEAD_IN = 0.3     # silence before the first line (s)
FPS = 30


def tts(scenes, out_dir, voice, speed):
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(MODELS, 'kokoro.onnx'), os.path.join(MODELS, 'kokoro-voices.bin'))
    lang = 'en-gb' if voice.startswith('b') else 'en-us'
    os.makedirs(os.path.join(out_dir, 'audio'), exist_ok=True)
    clips, sr = [], 24000
    import hashlib
    for sc in scenes:
        key = hashlib.md5(f"{sc['text']}|{sc.get('voice') or voice}|{speed}".encode()).hexdigest()[:12]
        wav, tag = os.path.join(out_dir, 'audio', f"{sc['id']}.wav"), os.path.join(out_dir, 'audio', f"{sc['id']}.key")
        if os.path.exists(wav) and os.path.exists(tag) and open(tag).read() == key:
            a, sr = sf.read(wav, dtype='float32')
        else:
            a, sr = k.create(sc['text'], voice=sc.get('voice') or voice, speed=speed, lang=lang)
            sf.write(wav, a, sr); open(tag, 'w').write(key)
            print(f"voice {sc['id']}: {len(a) / sr:.2f}s", flush=True)
        clips.append(a)
    return clips, sr


def assemble(scenes, clips, sr, out_dir):
    parts, durations = [np.zeros(int(LEAD_IN * sr), dtype=np.float32)], []
    for i, a in enumerate(clips):
        parts += [a.astype(np.float32), np.zeros(int(PAUSE * sr), dtype=np.float32)]
        durations.append(len(a) / sr + PAUSE + (LEAD_IN if i == 0 else 0))
    sf.write(os.path.join(out_dir, 'narration.wav'), np.concatenate(parts), sr)

    clip_dir = os.path.join(out_dir, 'clips')
    os.makedirs(clip_dir, exist_ok=True)
    listing = []
    for i, (sc, d) in enumerate(zip(scenes, durations)):
        n = max(1, round(d * FPS))
        # slow push-in / pull-out alternating, like the reference channel's gentle motion
        z = f"1+0.06*on/{n}" if i % 2 == 0 else f"1.06-0.06*on/{n}"
        clip = os.path.join(clip_dir, f"{sc['id']}.mp4")
        subprocess.run([
            'ffmpeg', '-v', 'error', '-y', '-i', os.path.join(out_dir, 'frames', f"{sc['id']}.png"),
            '-vf', f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps={FPS},format=yuv420p",
            '-frames:v', str(n), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', clip], check=True)
        listing.append(f"file '{clip}'")
    with open(os.path.join(clip_dir, 'list.txt'), 'w') as f:
        f.write('\n'.join(listing))
    out = os.path.join(out_dir, 'video.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(clip_dir, 'list.txt'),
                    '-i', os.path.join(out_dir, 'narration.wav'), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-shortest', '-movflags', '+faststart', out], check=True)
    print('video:', out, f"{sum(durations):.1f}s")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('project')
    ap.add_argument('--voice', default='am_michael')
    ap.add_argument('--speed', type=float, default=1.0)
    ap.add_argument('--tts-only', action='store_true')
    args = ap.parse_args()
    out_dir = os.path.join(os.path.abspath(args.project), 'out')
    sj = os.path.join(out_dir, 'scenes.json')
    if True:  # always refresh texts straight from scenes.js
        os.makedirs(out_dir, exist_ok=True)
        subprocess.run(['node', '-e', f"const s=require({json.dumps(os.path.join(os.path.abspath(args.project), 'scenes.js'))});"
                        f"require('fs').writeFileSync({json.dumps(sj)}, JSON.stringify(s.map(({{id,text,voice}})=>({{id,text,voice}}))))"], check=True)
    scenes = json.load(open(sj))
    clips, sr = tts(scenes, out_dir, args.voice, args.speed)
    if not args.tts_only:
        assemble(scenes, clips, sr, out_dir)


if __name__ == '__main__':
    sys.exit(main())
