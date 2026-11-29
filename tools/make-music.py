"""Composes the original background music for the Ke Vi video ads.

    python3 tools/make-music.py          (needs numpy + scipy)

Everything here is synthesised from scratch (no samples, no third-party loops),
so the tracks are 100% owned by Ke Vi Collection and safe to use in paid ads.

Writes tools/music/<track>.m4a  — tools/add-music.py puts them on the videos.
"""
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
OUT = Path(__file__).resolve().parent / "music"
OUT.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)

NOTE = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}
NOTE.update({"Db": 1, "Eb": 3, "Gb": 6, "Ab": 8, "Bb": 10, "Cb": 11})


def hz(name):
    """'A3' -> frequency. Supports sharps/flats, e.g. 'F#2', 'Eb4'."""
    p, o = name[:-1], int(name[-1])
    return 440.0 * 2 ** ((NOTE[p] + 12 * (o + 1) - 69) / 12)


def filt(x, kind, f, order=2):
    if isinstance(f, (list, tuple)):
        f = [min(v, SR / 2 * 0.95) for v in f]
    else:
        f = min(f, SR / 2 * 0.95)
    return sosfilt(butter(order, f, btype=kind, fs=SR, output="sos"), x)


def t_of(sec):
    return np.arange(int(sec * SR)) / SR


def place(buf, sig, start_sec, gain=1.0):
    i = int(start_sec * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain


# ---------------------------------------------------------------- instruments
def kick(punch=1.0):
    t = t_of(0.5)
    f = 46 + 120 * np.exp(-t * 32)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t * 7.5)
    click = filt(rng.standard_normal(len(t)), "highpass", 2500) * np.exp(-t * 400) * 0.25
    return np.tanh((body + click) * 1.6 * punch) * 0.9


def log_drum(freq, length=0.55):
    """Amapiano-style pitched 'log drum' bass."""
    t = t_of(length)
    f = freq * (1 + 0.9 * np.exp(-t * 55))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    env = (1 - np.exp(-t * 600)) * np.exp(-t * 4.2)
    s = np.tanh(s * env * 2.6)
    return filt(s, "lowpass", 1100) * 0.85


def bass808(freq, length=1.1, glide_from=None):
    t = t_of(length)
    f = np.full_like(t, freq)
    if glide_from:
        f = freq + (glide_from - freq) * np.exp(-t * 18)
    ph = 2 * np.pi * np.cumsum(f) / SR
    env = (1 - np.exp(-t * 300)) * np.exp(-t * 2.2)
    return np.tanh(np.sin(ph) * env * 2.2) * 0.8


def noise_hit(length, band, decay, gain=1.0):
    t = t_of(length)
    n = filt(rng.standard_normal(len(t)), "bandpass", band)
    return n * np.exp(-t * decay) * gain


def clap():
    t = t_of(0.35)
    n = filt(rng.standard_normal(len(t)), "bandpass", [900, 3200])
    env = np.zeros_like(t)
    for k, off in enumerate([0, 0.011, 0.022]):
        env += (t >= off) * np.exp(-np.clip(t - off, 0, None) * (140 if k < 2 else 18))
    return n * env * 0.55


def shaker():
    return noise_hit(0.07, [5500, 11000], 70, 0.35)


def hat(open_=False):
    return noise_hit(0.25 if open_ else 0.05, [7500, 16000], 14 if open_ else 90, 0.28 if open_ else 0.22)


def conga(freq):
    t = t_of(0.3)
    f = freq * (1 + 0.25 * np.exp(-t * 60))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 16)
    return (s + noise_hit(0.3, [1500, 4000], 120, 0.15)) * 0.5


def ep_note(freq, length, bright=1.0):
    """Electric-piano style note (Rhodes-ish bell + body)."""
    t = t_of(length)
    s = (np.sin(2 * np.pi * freq * t) + 0.28 * bright * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 6)
         + 0.08 * bright * np.sin(2 * np.pi * 7.1 * freq * t) * np.exp(-t * 18))
    trem = 1 + 0.08 * np.sin(2 * np.pi * 5.2 * t)
    env = (1 - np.exp(-t * 400)) * np.exp(-t * 2.4)
    rel = np.clip((length - t) / 0.08, 0, 1)
    return s * env * trem * rel * 0.22


def pad_note(freq, length):
    t = t_of(length)
    s = np.zeros_like(t)
    for det in (-0.12, 0.0, 0.12):
        f = freq * 2 ** (det / 12)
        for k in range(1, 9):
            s += np.sin(2 * np.pi * f * k * t + k * det) / k
    env = np.clip(t / 0.35, 0, 1) * np.clip((length - t) / 0.4, 0, 1)
    return filt(s * env, "lowpass", 1400) * 0.035


def pluck(freq, length=0.5):
    t = t_of(length)
    s = sum(np.sin(2 * np.pi * freq * k * t) / k * np.exp(-t * (6 + 5 * k)) for k in range(1, 7))
    return s * (1 - np.exp(-t * 800)) * 0.22


def marimba(freq, length=0.45):
    t = t_of(length)
    s = np.sin(2 * np.pi * freq * t) * np.exp(-t * 9) + 0.25 * np.sin(2 * np.pi * 4 * freq * t) * np.exp(-t * 30)
    return s * (1 - np.exp(-t * 900)) * 0.3


def bell(freq, length=1.2):
    t = t_of(length)
    s = (np.sin(2 * np.pi * freq * t) * np.exp(-t * 3)
         + 0.5 * np.sin(2 * np.pi * 2.76 * freq * t) * np.exp(-t * 6)
         + 0.25 * np.sin(2 * np.pi * 5.4 * freq * t) * np.exp(-t * 10))
    return s * (1 - np.exp(-t * 900)) * 0.16


def sleigh():
    t = t_of(0.18)
    s = sum(np.sin(2 * np.pi * f * t) for f in (5200, 6300, 7400, 8900)) * 0.15
    s += filt(rng.standard_normal(len(t)), "highpass", 6000) * 0.5
    return s * np.exp(-t * 28) * 0.22


def riser(length):
    t = t_of(length)
    n = rng.standard_normal(len(t))
    out = np.zeros_like(n)
    steps = 12
    seg = len(n) // steps
    for i in range(steps):
        lo = 800 + i * 900
        out[i * seg:(i + 1) * seg] = filt(n[i * seg:(i + 1) * seg], "bandpass", [lo, lo * 2])
    return out * np.linspace(0, 1, len(t)) ** 2 * 0.18


# ---------------------------------------------------------------- mixing helpers
def reverb(x, secs=1.4, wet=0.18):
    t = t_of(secs)
    ir = rng.standard_normal(len(t)) * np.exp(-t * 4.5)
    ir = filt(ir, "lowpass", 6000)
    ir /= np.sqrt(np.sum(ir ** 2))
    return x + wet * fftconvolve(x, ir)[: len(x)]


def delay(x, secs, fb=0.35, mix=0.25):
    d = int(secs * SR)
    y = x.copy()
    for k in range(1, 5):
        y[d * k:] += x[: len(x) - d * k] * (fb ** k) * mix / fb
    return y


def sidechain(x, kick_times, depth=0.55, rel=7.0):
    g = np.ones(len(x))
    t = np.arange(len(x)) / SR
    for kt in kick_times:
        i = int(kt * SR)
        seg = t[i:i + int(0.6 * SR)] - kt
        g[i:i + len(seg)] = np.minimum(g[i:i + len(seg)], 1 - depth * np.exp(-seg * rel))
    return x * g


# stem order everywhere: drums, bass, keys, pads, lead, perc
GAINS = [0.95, 0.85, 2.2, 0.9, 3.0, 3.0]


def master(stems, pans, gains=GAINS):
    n = max(len(s) for s in stems)
    L = np.zeros(n)
    R = np.zeros(n)
    for s, p, g in zip(stems, pans, gains):
        s = s * g
        s = np.pad(s, (0, n - len(s)))
        L += s * np.cos((p + 1) * np.pi / 4)
        R += s * np.sin((p + 1) * np.pi / 4)
    st = np.stack([L, R], 1)
    st = filt(st.T, "highpass", 32).T
    # gentle low-shelf cut + presence lift so it translates to phone speakers
    st = st - 0.45 * filt(st.T, "lowpass", 90).T + 0.35 * filt(st.T, "bandpass", [1800, 6000]).T
    st /= np.max(np.abs(st)) + 1e-9
    st = np.tanh(st * 1.5) / np.tanh(1.5)
    return st * 0.92


def write(name, st):
    """Writes <name>.m4a (AAC 256k) — small enough to keep in the repo."""
    import subprocess
    wav = OUT / f"{name}.wav"
    m4a = OUT / f"{name}.m4a"
    wavfile.write(wav, SR, (st * 32767).astype(np.int16))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-c:a", "aac", "-b:a", "256k", str(m4a)], check=True)
    wav.unlink()
    print(f"wrote {m4a.relative_to(OUT.parent.parent)}  {len(st) / SR:.1f}s")


# ---------------------------------------------------------------- tracks
def groove_track(name, bpm, chords, bassline, melody, bars=24, flavour="amapiano"):
    """Four-bar chord loop. chords: list of 4 lists of note names. bassline: per bar list of (16th step, note)."""
    beat = 60 / bpm
    s16 = beat / 4
    bar = beat * 4
    total = bar * bars + 2.0
    n = int(total * SR)
    drums, bass, keys, pads, lead, perc = (np.zeros(n) for _ in range(6))
    kicks = []
    K = kick()
    for b in range(bars):
        t0 = b * bar
        intro = b == 0
        fill = b % 8 == 7
        # drums
        if flavour == "festive":
            kick_steps = [0, 4, 8, 12]
        elif flavour == "bongo":
            kick_steps = [0, 6, 8, 14]
        else:
            kick_steps = [0, 4, 8, 12]
        if not intro:
            for st in kick_steps:
                place(drums, K, t0 + st * s16)
                kicks.append(t0 + st * s16)
            for st in (4, 12):
                place(drums, clap(), t0 + st * s16, 0.9)
            for st in range(16):
                sw = s16 * 0.12 if st % 2 else 0
                acc = [0.9, 0.35, 0.6, 0.35][st % 4]
                place(perc, shaker(), t0 + st * s16 + sw, acc)
            for st in (2, 6, 10, 14):
                place(perc, hat(True), t0 + st * s16, 0.8)
            if fill:
                for k in range(8):
                    place(drums, clap(), t0 + (8 + k) * s16, 0.25 + k * 0.08)
            if flavour == "bongo":
                for st, f in [(3, 330), (7, 250), (11, 330), (13, 250), (15, 200)]:
                    place(perc, conga(f), t0 + st * s16, 0.9)
            if flavour == "festive":
                for st in range(0, 16, 2):
                    place(perc, sleigh(), t0 + st * s16 + (s16 * 0.1 if st % 4 else 0), 0.9 if st % 4 == 0 else 0.6)
        # bass
        for st, nn in bassline[b % len(bassline)]:
            if intro:
                continue
            place(bass, log_drum(hz(nn)) if flavour != "festive" else log_drum(hz(nn), 0.4), t0 + st * s16)
        # chords
        ch = chords[b % len(chords)]
        place(pads, sum(pad_note(hz(x), bar) for x in ch), t0)
        stabs = [2, 6, 10, 13] if flavour != "festive" else [0, 3, 6, 8, 11, 14]
        for st in stabs:
            place(keys, sum(ep_note(hz(x) * 2, s16 * 2.2) for x in ch), t0 + st * s16, 0.9)
        # lead
        if not intro and b >= 2:
            for st, nn in melody[b % len(melody)]:
                inst = marimba if flavour == "bongo" else (bell if flavour == "festive" else pluck)
                place(lead, inst(hz(nn)), t0 + st * s16, 0.9)
    place(perc, riser(bar), 0, 1.0)
    bass = sidechain(bass, kicks, 0.35)
    pads = sidechain(pads, kicks, 0.6)
    keys = sidechain(reverb(keys, 1.2, 0.25), kicks, 0.4)
    lead = reverb(delay(lead, beat * 0.75, 0.35, 0.3), 1.6, 0.25)
    drums = reverb(drums, 0.8, 0.08)
    st = master([drums, bass, keys, pads, lead, perc], [0, 0, -0.25, 0.25, 0.3, -0.35])
    fade = int(1.5 * SR)
    st[-fade:] *= np.linspace(1, 0, fade)[:, None]
    write(name, st)


def luxe_track(name="luxe-night", bpm=84, bars=12):
    beat = 60 / bpm
    s16 = beat / 4
    bar = beat * 4
    n = int((bar * bars + 2.5) * SR)
    drums, bass, keys, pads, lead, perc = (np.zeros(n) for _ in range(6))
    chords = [["Eb3", "Gb3", "Bb3", "Db4"], ["Cb3", "Eb3", "Gb3", "Bb3"], ["Gb3", "Bb3", "Db4", "F4"], ["Bb2", "Db3", "F3", "Ab3"]]
    roots = ["Eb1", "Cb1", "Gb1", "Bb1"]
    mel = [[(0, "Bb4"), (3, "Db5"), (6, "Eb5"), (10, "Db5")], [(0, "Bb4"), (6, "Gb4")],
           [(0, "F4"), (3, "Gb4"), (6, "Bb4"), (10, "Db5")], [(0, "Db5"), (8, "Bb4")]]
    kicks = []
    K = kick(1.1)
    for b in range(bars):
        t0 = b * bar
        ch = chords[b % 4]
        place(pads, sum(pad_note(hz(x), bar) for x in ch), t0, 0.8)
        for st in (0, 10):
            place(keys, sum(ep_note(hz(x) * 2, s16 * 6, 0.6) for x in ch), t0 + st * s16, 1.1)
        if b == 0:
            continue
        for st in (0, 7, 10):
            place(drums, K, t0 + st * s16)
            kicks.append(t0 + st * s16)
        place(drums, clap(), t0 + 8 * s16, 1.0)
        for st in range(0, 16, 2):
            place(perc, hat(), t0 + st * s16, 0.9 if st % 4 == 0 else 0.6)
        if b % 2 == 1:
            for k in range(6):
                place(perc, hat(), t0 + 14 * s16 + k * s16 / 3, 0.5)
        r = hz(roots[b % 4])
        place(bass, bass808(r, bar * 0.6, glide_from=r * 1.5 if b % 4 == 0 else None), t0)
        place(bass, bass808(r, bar * 0.3), t0 + 10 * s16, 0.8)
        if b >= 2:
            for st, nn in mel[b % 4]:
                place(lead, bell(hz(nn), 1.6), t0 + st * s16, 0.9)
    place(perc, riser(bar), 0, 0.8)
    bass = sidechain(bass, kicks, 0.2)
    pads = sidechain(pads, kicks, 0.45)
    keys = reverb(keys, 1.8, 0.3)
    lead = reverb(delay(lead, beat * 0.75, 0.4, 0.35), 2.2, 0.35)
    st = master([drums, bass, keys, pads, lead, perc], [0, 0, -0.2, 0.2, 0.25, 0.3])
    fade = int(2.0 * SR)
    st[-fade:] *= np.linspace(1, 0, fade)[:, None]
    write(name, st)


# Ke Vi Groove — feel-good amapiano, A major (F#m – D – A – E)
groove_track(
    "ke-vi-groove", 113,
    chords=[["F#3", "A3", "C#4", "E4"], ["D3", "F#3", "A3", "C#4"], ["A3", "C#4", "E4", "G#4"], ["E3", "G#3", "B3", "D#4"]],
    bassline=[[(0, "F#1"), (3, "F#1"), (6, "C#2"), (10, "F#1"), (11, "A1"), (14, "E1")],
              [(0, "D1"), (3, "D1"), (6, "A1"), (10, "D2"), (12, "C#2"), (14, "A1")],
              [(0, "A1"), (3, "A1"), (6, "E2"), (10, "A1"), (11, "C#2"), (14, "B1")],
              [(0, "E1"), (3, "E1"), (6, "B1"), (8, "E2"), (10, "D2"), (13, "B1")]],
    melody=[[(0, "C#5"), (3, "E5"), (6, "F#5"), (10, "E5"), (12, "C#5")], [(2, "A4"), (6, "B4"), (10, "C#5")],
            [(0, "E5"), (3, "C#5"), (6, "A4"), (10, "B4"), (14, "C#5")], [(0, "B4"), (4, "G#4"), (8, "B4")]],
)

# Festive Shine — Christmas afro-pop with sleigh bells, C major (C – G – Am – F)
groove_track(
    "festive-shine", 118,
    chords=[["C4", "E4", "G4"], ["G3", "B3", "D4"], ["A3", "C4", "E4"], ["F3", "A3", "C4"]],
    bassline=[[(0, "C2"), (6, "G1"), (10, "C2")], [(0, "G1"), (6, "D2"), (10, "G1")],
              [(0, "A1"), (6, "E2"), (10, "A1")], [(0, "F1"), (6, "C2"), (10, "F1"), (14, "G1")]],
    melody=[[(0, "E5"), (2, "E5"), (4, "E5"), (8, "E5"), (10, "E5"), (12, "E5")], [(0, "G5"), (4, "C5"), (8, "D5"), (12, "E5")],
            [(0, "F5"), (2, "F5"), (4, "F5"), (8, "E5"), (10, "E5")], [(0, "D5"), (4, "D5"), (6, "E5"), (8, "D5"), (12, "G5")]],
    flavour="festive",
)

# Bongo Bounce — East African bounce with marimba & congas, D major (D – A – Bm – G)
groove_track(
    "bongo-bounce", 104,
    chords=[["D4", "F#4", "A4"], ["A3", "C#4", "E4"], ["B3", "D4", "F#4"], ["G3", "B3", "D4"]],
    bassline=[[(0, "D2"), (7, "A1"), (10, "D2")], [(0, "A1"), (7, "E2"), (10, "A1")],
              [(0, "B1"), (7, "F#2"), (10, "B1")], [(0, "G1"), (7, "D2"), (10, "G1"), (14, "A1")]],
    melody=[[(0, "F#5"), (2, "A5"), (4, "F#5"), (7, "E5"), (10, "D5"), (12, "E5")], [(0, "C#5"), (3, "E5"), (6, "A5"), (10, "E5")],
            [(0, "D5"), (2, "F#5"), (4, "B5"), (7, "A5"), (10, "F#5")], [(0, "G5"), (3, "F#5"), (6, "D5"), (10, "B4"), (12, "A4")]],
    flavour="bongo",
)

# Luxe Night — slow, sleek trap-soul for the premium / price videos
luxe_track()
