"""Download and pre-process a reference YouTube video for analysis.

Usage: python3 -I analyze_ref.py <youtube_url> <out_dir>
Produces in out_dir: meta.txt (title/channel/duration/words/wpm), transcript.txt (timestamped),
plain.txt, thumb.jpg, sheet_XX.png (storyboard grids at 1600x900).
Needs www.youtube.com and i.ytimg.com reachable, and yt-dlp installed.
"""
import json
import os
import re
import subprocess
import sys
import urllib.request

from PIL import Image


def run(cmd):
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=200)


def clean_vtt(path):
    cues, t = [], None
    for line in open(path, encoding='utf8').read().splitlines():
        m = re.match(r'(\d+):(\d+):([\d.]+) -->', line)
        if m:
            t = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]); continue
        if t is not None and line.strip() and not line.startswith(('WEBVTT', 'Kind', 'Language')):
            x = re.sub(r'<[^>]+>', '', line).strip()
            if x and (not cues or cues[-1][1] != x):
                cues.append((t, x))
    out, prev = [], ''
    for t, x in cues:
        if prev and x.startswith(prev): out[-1] = (out[-1][0], x)
        elif prev.endswith(x): continue
        else: out.append((t, x))
        prev = x
    return out, (cues[-1][0] if cues else 0)


def split_storyboard(path, out_dir):
    data = open(path, 'rb').read()
    b = re.search(rb'boundary="([^"]+)"', data).group(1)
    n = 0
    for p in data.split(b'--' + b)[2:]:
        hdr, _, body = p.partition(b'\r\n\r\n')
        if b'image' not in hdr: continue
        m = re.search(rb'Content-Length: (\d+)', hdr)
        if m: body = body[:int(m.group(1))]
        raw = os.path.join(out_dir, f'_g{n}.jpg'); open(raw, 'wb').write(body)
        Image.open(raw).resize((1600, 900), Image.LANCZOS).save(os.path.join(out_dir, f'sheet_{n:02d}.png'))
        os.remove(raw); n += 1
    return n


def main():
    url, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    vid = re.search(r'(?:v=|youtu\.be/)([\w-]{11})', url).group(1)
    meta = json.load(urllib.request.urlopen(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={vid}&format=json'))
    for q in ('maxresdefault', 'sddefault', 'hqdefault'):
        try:
            urllib.request.urlretrieve(f'https://i.ytimg.com/vi/{vid}/{q}.jpg', os.path.join(out, 'thumb.jpg')); break
        except Exception:
            continue
    base = os.path.join(out, 'v')
    for _ in range(2):
        run(['yt-dlp', '-q', '--skip-download', '--write-auto-subs', '--sub-langs', 'en-orig,en', '--sub-format', 'vtt', '-o', base, url])
        if any(f.endswith('.vtt') for f in os.listdir(out)): break
    for _ in range(2):
        run(['yt-dlp', '-q', '-f', 'sb0', '-o', os.path.join(out, 'sb.%(ext)s'), url])
        if os.path.exists(os.path.join(out, 'sb.mhtml')): break
    vtts = sorted(f for f in os.listdir(out) if f.endswith('.vtt'))
    words = dur = 0
    if vtts:
        cues, dur = clean_vtt(os.path.join(out, 'en-orig' in ''.join(vtts) and [v for v in vtts if 'orig' in v][0] or vtts[0]))
        open(os.path.join(out, 'transcript.txt'), 'w').write('\n'.join(f'[{int(t // 60):02d}:{int(t % 60):02d}] {x}' for t, x in cues))
        plain = ' '.join(x for _, x in cues); open(os.path.join(out, 'plain.txt'), 'w').write(plain)
        words = len(plain.split())
    sheets = split_storyboard(os.path.join(out, 'sb.mhtml'), out) if os.path.exists(os.path.join(out, 'sb.mhtml')) else 0
    info = (f"title: {meta['title']}\nchannel: {meta['author_name']}\nduration_s: {round(dur)}\nwords: {words}\n"
            f"wpm: {round(words / (dur / 60)) if dur else 0}\nstoryboard_sheets: {sheets} (each covers duration/sheets seconds)\n")
    open(os.path.join(out, 'meta.txt'), 'w').write(info)
    print(info)


if __name__ == '__main__':
    main()
