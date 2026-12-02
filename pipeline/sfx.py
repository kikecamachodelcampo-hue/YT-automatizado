"""Procedural sound effects + background music (royalty-free, generated from scratch).

Usage: python3 -I sfx.py   -> writes pipeline/assets/sfx/*.wav and pipeline/assets/music/quirky_loop.wav
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
OUT_SFX = os.path.join(HERE, 'assets', 'sfx')
OUT_MUS = os.path.join(HERE, 'assets', 'music')
rng = np.random.default_rng(7)


def t_(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=0.2, curve=4.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curve * t / max(r, 1e-4))
    return e


def lowpass(x, cutoff):
    # one-pole low-pass
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x); acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc; y[i] = acc
    return y


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1
    return (x / m * peak).astype(np.float32)


def pop(freq=520, d=0.12):
    t = t_(d); f = freq * (1 + 1.5 * np.exp(-t * 60))
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.05, 6))


def whoosh(d=0.45, rev=False):
    t = t_(d); n = rng.standard_normal(len(t))
    sweep = np.sin(np.pi * t / d) ** 2
    x = lowpass(n, 2500) * sweep
    x = x - lowpass(x, 300)
    return norm(x[::-1] if rev else x, 0.7)


def thud(d=0.35):
    t = t_(d); f = 110 * np.exp(-t * 8) + 45
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 0.25, 5)
    x += lowpass(rng.standard_normal(len(t)), 800) * env(len(t), 0.001, 0.04, 8) * 0.6
    return norm(x)


def boom(d=1.2):
    t = t_(d); f = 70 * np.exp(-t * 3) + 30
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 0.9, 3.5)
    x += lowpass(rng.standard_normal(len(t)), 600) * env(len(t), 0.002, 0.5, 4) * 0.9
    return norm(x)


def ding(freq=1320, d=0.9):
    t = t_(d)
    x = sum(np.sin(2 * np.pi * freq * k * t) * (0.6 / k) for k in (1, 2.76, 5.4)) * env(len(t), 0.002, 0.6, 3)
    return norm(x, 0.7)


def buzz(d=0.35):
    t = t_(d); x = np.sign(np.sin(2 * np.pi * 110 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * 116 * t)) * 0.5
    return norm(lowpass(x, 1800) * env(len(t), 0.005, 0.3, 2), 0.6)


def click(d=0.05):
    t = t_(d); x = rng.standard_normal(len(t)) * env(len(t), 0.0005, 0.01, 10)
    return norm(x - lowpass(x, 2000), 0.8)


def chime(d=1.0):
    t = t_(d); x = np.zeros(len(t))
    for i, f in enumerate((1568, 2093, 2637)):
        s = int(i * 0.07 * SR); tt = t[: len(t) - s]
        x[s:] += np.sin(2 * np.pi * f * tt) * env(len(tt), 0.002, 0.5, 4)
    return norm(x, 0.6)


def key(d=0.06):
    t = t_(d); x = rng.standard_normal(len(t)) * env(len(t), 0.0005, 0.02, 9)
    x = lowpass(x, 4000) + np.sin(2 * np.pi * 1800 * t) * env(len(t), 0.0005, 0.01, 10) * 0.3
    return norm(x, 0.6)


def puff(d=0.5):
    t = t_(d); x = lowpass(rng.standard_normal(len(t)), 1200) * env(len(t), 0.02, 0.35, 3)
    return norm(x, 0.6)


def fire(d=2.0):
    t = t_(d); base = lowpass(rng.standard_normal(len(t)), 900) * 0.5 * np.minimum(1, t / 0.3)
    cr = np.zeros(len(t))
    for _ in range(40):
        p = rng.integers(0, len(t) - 500); cr[p:p + 300] += rng.standard_normal(300) * np.exp(-np.arange(300) / 40)
    return norm(base + cr * 0.6, 0.7)


def boing(d=0.6):
    t = t_(d); f = 220 + 140 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 0.5, 4), 0.7)


# ---------------- music: quirky pizzicato loop (Karplus-Strong plucks) ----------------
def pluck(freq, d=0.6, bright=0.5):
    n = int(SR * d); p = int(SR / freq)
    buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = bright * buf[i % p] + (1 - bright) * 0.996 * (buf[i % p] + buf[(i + 1) % p]) / 2 * 1.0
    return out * env(n, 0.001, d, 2.5)


def music(bars=16, bpm=112):
    beat = 60 / bpm; total = int(SR * beat * 4 * bars); x = np.zeros(total + SR)
    A = lambda midi: 440 * 2 ** ((midi - 69) / 12)
    prog = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [48, 52, 55]), (52, [52, 56, 59])]   # Am F C E
    melody = [72, 71, 69, 71, 72, None, 76, 74, 72, 71, 69, 68, 69, None, 64, None]
    for b in range(bars):
        root, chord = prog[b % 4]
        t0 = int(b * 4 * beat * SR)
        # bass on 1 and 3
        for q in (0, 2):
            s = t0 + int(q * beat * SR); n = pluck(A(root - 12), 0.9, 0.3) * 0.55; x[s:s + len(n)] += n
        # off-beat chord stabs
        for q in (1, 3):
            s = t0 + int(q * beat * SR)
            for m in chord: n = pluck(A(m), 0.35, 0.6) * 0.18; x[s:s + len(n)] += n
        # melody in eighths, every other 2 bars
        if b % 4 in (1, 3):
            for k in range(8):
                m = melody[(k + (b % 8) * 2) % len(melody)]
                if m is None: continue
                s = t0 + int(k * beat / 2 * SR); n = pluck(A(m - (0 if b % 8 < 4 else 2)), 0.3, 0.7) * 0.22; x[s:s + len(n)] += n
        # soft shaker
        for k in range(8):
            s = t0 + int(k * beat / 2 * SR); n = len(t_(0.05)); x[s:s + n] += rng.standard_normal(n) * env(n, 0.001, 0.03, 8) * (0.04 if k % 2 else 0.025)
    x = x[:total]
    return norm(x, 0.8)


def main():
    os.makedirs(OUT_SFX, exist_ok=True); os.makedirs(OUT_MUS, exist_ok=True)
    fx = {'pop': pop(), 'pop2': pop(760, 0.1), 'pop_soft': pop(420, 0.08) * 0.6, 'whoosh': whoosh(), 'whoosh_rev': whoosh(rev=True),
          'thud': thud(), 'boom': boom(), 'ding': ding(), 'buzz': buzz(), 'click': click(), 'chime': chime(), 'key': key(),
          'puff': puff(), 'fire': fire(), 'boing': boing()}
    for k, v in fx.items():
        sf.write(os.path.join(OUT_SFX, f'{k}.wav'), v, SR)
    sf.write(os.path.join(OUT_MUS, 'quirky_loop.wav'), music(), SR)
    print('sfx:', len(fx), '+ music loop')


if __name__ == '__main__':
    main()
