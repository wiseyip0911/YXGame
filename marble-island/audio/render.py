"""Render the original harbor score and effects from the cached CC0 recordings."""
from fractions import Fraction
from functools import lru_cache
from pathlib import Path
import json
import re
import subprocess

import numpy as np
from scipy import signal

from fetch_samples import CACHE

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist" / "audio"
RATE = 44100
NOTES = ("C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B")


def frames(seconds):
    return round(RATE * seconds)


def pitch(note):
    match = re.fullmatch(r"([A-G]#?)([0-7])", note)
    return (int(match[2]) + 1) * 12 + NOTES.index(match[1])


def filter_audio(wave, upper, lower=58):
    sos = signal.butter(2, (lower, upper), btype="bandpass", fs=RATE, output="sos")
    return signal.sosfilt(sos, wave, axis=0).astype(np.float32)


def shift(wave, semitones):
    if semitones == 0:
        return wave
    ratio = Fraction(2 ** (-semitones / 12)).limit_denominator(180)
    return signal.resample_poly(wave, ratio.numerator, ratio.denominator, axis=0)


def cut(wave, seconds, attack=.004, release=.055):
    y = wave[:frames(seconds)].copy()
    up = min(len(y) // 2, frames(attack))
    down = min(len(y) // 2, frames(release))
    if up:
        y[:up] *= np.sin(np.linspace(0, np.pi / 2, up))[:, None] ** 2
    if down:
        y[-down:] *= np.cos(np.linspace(0, np.pi / 2, down))[:, None] ** 2
    return y


def norm(wave, peak):
    measured = np.max(np.abs(wave))
    return wave * (peak / max(.0001, measured))


@lru_cache(maxsize=80)
def source(name, trim=True):
    paths = list(CACHE.glob(name + ".*"))
    if len(paths) != 1:
        raise FileNotFoundError(f"Missing {name}: run audio/fetch_samples.py")
    cmd = [
        "ffmpeg", "-v", "error", "-i", str(paths[0]), "-ac", "2", "-ar", str(RATE),
        "-f", "f32le", "pipe:1",
    ]
    wave = np.frombuffer(subprocess.check_output(cmd), "<f4").reshape((-1, 2))
    if trim:
        active = np.max(np.abs(wave), axis=1)
        start = np.flatnonzero(active > np.max(active) * .019)
        if len(start):
            wave = wave[max(0, start[0] - frames(.006)):]
    return wave


@lru_cache(maxsize=32)
def roots(instrument):
    values = []
    for path in sorted(CACHE.glob(instrument + "-*")):
        note = path.stem.split("-")[1]
        values.append((pitch(note), path.stem))
    return values


@lru_cache(maxsize=170)
def note_wave(instrument, midi, take):
    notes = roots(instrument)
    distance = min(abs(midi - p) for p, _ in notes)
    nearby = [(p, name) for p, name in notes if abs(midi - p) == distance]
    p, name = nearby[take % len(nearby)]
    y = shift(source(name)[:frames(4.8)], midi - p)
    upper = {"guitar": 10200, "piano": 10400, "bass": 4800, "vibes": 9200, "marimba": 7700}
    # Preserve each sample's body and dynamics while bringing different libraries
    # to comparable levels before the performance velocities.
    return norm(filter_audio(y, upper[instrument], 35 if instrument == "bass" else 65), .76)


class Mix:
    def __init__(self, length, wrap=False):
        self.data = np.zeros((frames(length), 2), dtype=np.float32)
        self.wrap = wrap

    def add(self, wave, at, level, pan=0):
        wave = wave * np.array([np.sqrt(1 - pan), np.sqrt(1 + pan)], dtype=np.float32) * level
        start = frames(at)
        if self.wrap:
            start %= len(self.data)
        available = max(0, len(self.data) - start)
        n = min(len(wave), available)
        self.data[start:start+n] += wave[:n]
        if self.wrap and n < len(wave):
            tail = wave[n:]
            self.data[:len(tail)] += tail

    def instrument(self, name, midi, at, length, level, pan=0, take=0):
        attack = .003 if name in ("marimba", "bass", "guitar") else .006
        release = min(.30, length * .24)
        self.add(cut(note_wave(name, midi, take), length, attack, release), at, level, pan)

    def room(self, seed, amount, tail=.51):
        """A short stereo room with discrete early reflections and a diffuse tail."""
        rng = np.random.default_rng(seed)
        t = np.arange(frames(tail)) / RATE
        dry = self.data
        wet = np.empty_like(dry)
        for channel in (0, 1):
            diffuse = filter_audio(rng.normal(size=(len(t), 1)), 5300, 230)[:, 0]
            diffuse *= np.exp(-t / .115) * (1 - np.exp(-t / .033))
            ir = diffuse / max(.001, np.linalg.norm(diffuse)) * .54
            for delay, gain in [(0.016, .30), (.031, .23), (.052, -.12), (.079, .13), (.104, .08)]:
                ir[frames(delay + channel * .004)] += gain
            folded = signal.fftconvolve(dry[:, channel] * .78 + dry[:, 1-channel] * .22, ir)
            wet[:, channel] = folded[:len(dry)]
            if self.wrap:
                wet[:len(folded)-len(dry), channel] += folded[len(dry):]
        return dry + wet * amount


# Bass plus compact upper voicings. The guitar's notes are sounded separately.
CHORDS = {
    "G6": (43, 55, 59, 62, 64), "D/FS": (42, 57, 62, 64, 66),
    "Em7": (40, 55, 59, 62, 64), "Em9": (40, 55, 59, 62, 66),
    "C9": (36, 55, 60, 62, 64), "Cmaj7": (36, 55, 59, 60, 64),
    "Am7": (45, 55, 57, 60, 64), "D7": (38, 54, 57, 60, 64),
    "Bm7": (47, 54, 57, 59, 62), "A7": (45, 55, 57, 61, 64),
    "D6": (38, 54, 57, 62, 64), "Fsm": (42, 54, 57, 61, 64),
    "Gmaj7": (43, 55, 59, 62, 66), "E/Gs": (44, 56, 59, 62, 66),
    "Am9": (45, 55, 59, 60, 64), "Dsus": (38, 55, 57, 62, 64),
}

# Each melody is an eight-bar phrase in quarter-note units. A second phrase
# answers it, and a quieter passage gives the accompaniment time to breathe.
HARBOR_THEME = [
    [(0, 71, .74), (1.42, 69, .38), (2, 67, .92), (3.48, 74, .45)],
    [(0, 76, .56), (1.35, 74, .72), (2.72, 69, .78)],
    [(0.52, 71, .62), (1.48, 74, .42), (2.06, 76, 1.42)],
    [(0.5, 72, .73), (1.73, 67, .55), (3.16, 64, .5)],
    [(0, 69, .8), (1.52, 72, .56), (2.48, 71, .57), (3.5, 67, .39)],
    [(0, 66, 1.28), (2.04, 69, .58), (3.43, 74, .50)],
    [(0, 79, .91), (1.55, 76, .68), (2.56, 74, .92)],
    [(0, 69, 1.35), (2.4, 67, .7)],
]
CURRENT_THEME = [
    [(.45, 69, .45), (1.04, 74, .43), (1.66, 76, .4), (2.4, 78, .68)],
    [(.25, 76, .5), (1.15, 73, .58), (2.7, 69, .67)],
    [(0, 74, .56), (.81, 71, .49), (1.7, 69, .61), (3.11, 66, .59)],
    [(.46, 67, .52), (1.4, 71, .67), (2.69, 74, .5), (3.46, 76, .36)],
    [(.03, 78, .6), (1, 76, .5), (2.33, 74, .48), (3.21, 71, .48)],
    [(0, 67, .84), (1.46, 71, .6), (2.51, 74, .64)],
    [(.32, 76, .62), (1.5, 73, .73), (3.33, 71, .42)],
    [(0, 69, 1.28), (2.16, 66, .57), (3.33, 69, .4)],
]
QUIET_THEME = [
    [(.12, 69, 1.2), (1.78, 71, .79), (2.95, 74, .89)],
    [(.5, 78, 1.53), (2.46, 76, .96)],
    [(.20, 74, .96), (1.65, 71, 1.40)],
    [(0, 69, 1.10), (2.05, 66, 1.13)],
    [(.44, 67, .78), (1.61, 71, .91), (3.02, 74, .72)],
    [(0, 76, 1.58), (2.49, 74, 1.17)],
    [(.8, 71, .89), (2.24, 73, 1.02)],
    [(.2, 69, 1.93)],
]
SCORES = {
    "harbor": (
        96, HARBOR_THEME, "vibes",
        ("G6 D/FS Em7 C9 Am7 D7 G6 Dsus "
         "Em9 Cmaj7 G6 Bm7 Am9 E/Gs Am7 D7 "
         "Gmaj7 D/FS Em7 C9 Am7 D7 G6 Dsus"),
    ),
    "current": (
        108, CURRENT_THEME, "marimba",
        ("D6 Fsm Bm7 G6 Em7 Gmaj7 A7 D6 "
         "Bm7 G6 D6 A7 Em9 Bm7 G6 A7 "
         "D6 Fsm Bm7 G6 Em7 Gmaj7 A7 D6"),
    ),
    "quiet": (
        82, QUIET_THEME, "piano",
        ("D6 Fsm Bm7 D/FS Gmaj7 Em9 A7 D6 "
         "Gmaj7 Cmaj7 Bm7 Em9 C9 G6 Gmaj7 A7 "
         "D6 Fsm Bm7 D/FS Gmaj7 Em9 A7 D6"),
    ),
}


def shore_bed(mix, level):
    sea = source("shore", trim=False)
    sea = filter_audio(sea, 1800, 125)
    sample = norm(sea, .54)
    length = len(mix.data) / RATE
    portion = min(len(sample) / RATE, 16)
    spacing = portion - 1.9
    for i, start in enumerate(np.arange(0, length, spacing)):
        available = max(0, len(sample) - frames(portion))
        offset = round(available * ((i * .3819) % 1))
        mix.add(cut(sample[offset:], portion, 1.85, 1.85), float(start) - .4, level, (-1)**i * .14)


def render_song(key):
    bpm, phrase, lead, changes = SCORES[key]
    progression = changes.split()
    tempo = 60 / bpm
    mix = Mix(len(progression) * 4 * tempo, wrap=True)
    rng = np.random.default_rng({"harbor": 513, "current": 438, "quiet": 124}[key])
    fast, calm = key == "current", key == "quiet"
    for bar, chord in enumerate(progression):
        root, low, first, second, third = CHORDS[chord]
        offset = bar * 4 * tempo
        middle = 8 <= bar < 16

        def place(name, midi, beat, length, power, pan=0):
            t = offset + (beat + rng.uniform(-.018, .023)) * tempo
            velocity = power * rng.uniform(.89, 1.08)
            mix.instrument(name, midi, t, length * tempo, velocity, pan, bar % 2)

        place("bass", root, .0, 2.24 if calm else 1.81, .20 if calm else .28, -.05)
        if fast or not calm and bar % 2 == 0:
            bass = low - 12 if abs(low - 12 - root) <= 8 else root + 7
            place("bass", bass, 2.47 if fast else 2.04, 1.20, .19, -.06)
        if fast and bar % 4 == 3:
            place("bass", CHORDS[progression[(bar + 1) % len(progression)]][0] - 2,
                  3.52, .54, .14, -.05)

        if calm:
            place("piano", low, 0.02, 3.45, .20, -.16)
            for i, n in enumerate((first, second, third)):
                place("piano", n, .32 + i * .41, 2.5, .135, -.16 + .07 * i)
            place("guitar", second + 12, 3.28, .85, .106, .35)
        elif fast and not middle:
            for beat, velocity in [(.54, .123), (1.32, .090), (2.18, .127), (3.56, .097)]:
                for i, n in enumerate((low, first, second, third) if beat != 1.32 else (third, second, first, low)):
                    place("guitar", n, beat + .023 * i, .56 if beat != 2.18 else .8, velocity, -.33 + .04*i)
        else:
            arrangement = [(0.04, low), (.55, first), (1.35, second), (2.04, third), (2.69, first), (3.34, second)]
            for i, (beat, n) in enumerate(arrangement):
                place("guitar", n, beat, 1.50 if not fast else 1.1, .25 if i in (0, 3) else .18, -.28)

        if middle:
            if bar % 2 == 0:
                place("vibes" if calm else "piano", second + 12, 1.48, 2.18, .19, .28)
                place("guitar", third + (0 if fast else 12), 3.20, .86, .29, .19)
            else:
                place("piano" if calm else "vibes", first + 12, .7, 1.34, .26, .19)
                place("guitar", low + 12, 2.87, .89, .24, .35)
        else:
            for i, (beat, n, length) in enumerate(phrase[bar % 8]):
                instrument = "vibes" if calm and bar >= 16 else lead
                power = (.44 if calm else .43) * (1 if i % 2 == 0 else .79)
                place(instrument, n, beat, length + (.46 if calm else .20), power, .19)
                if i == 0 and bar in (2, 6, 18, 22):
                    place("piano" if instrument != "piano" else "vibes", n - 12, beat + .035,
                          length + .51, .147, -.09)

        if fast or not calm and bar >= 4 and not middle:
            slots = (.54, 1.49, 2.54, 3.46) if fast else (1.53, 3.55)
            for i, beat in enumerate(slots):
                take = "abc"[(bar + i) % 3]
                wave = norm(filter_audio(source("shaker-" + take), 9800, 260), .62)
                mix.add(cut(wave, .20, .007, .045), offset + beat * tempo, .09 if fast else .049, .25)
            if fast and not middle:
                wave = norm(filter_audio(source("wood-low-b"), 2500, 120), .65)
                mix.add(cut(wave, .15), offset + 2.10 * tempo, .102, -.18)

    shore_bed(mix, .039 if calm else .025)
    room = mix.room(87, .36 if calm else .27)
    pad = frames(.45)
    y = filter_audio(np.concatenate((room[-pad:], room)), 15500, 40)[pad:]
    window_rms = [np.sqrt(np.mean(chunk ** 2)) for chunk in np.array_split(y, len(progression) * 3)]
    average = np.mean([v for v in window_rms if v > np.max(window_rms) * .30])
    gain = min((10 ** (-20.0 / 20)) / average, .66 / np.max(np.abs(y)))
    return np.float32(y * gain)


def texture(mix, name, at, length, level, upper=6500, pan=0, semitones=0, reverse=False):
    wave = filter_audio(shift(source(name), semitones), upper, 92)
    if reverse:
        wave = wave[:frames(length)][::-1]
    wave = norm(cut(wave, length, .012 if reverse else .003, min(.09, length / 4)), .72)
    mix.add(wave, at, level, pan)


def render_effect(name):
    motion = "-move-" in name
    lengths = {
        "cast": .59, "catch-1": .42, "catch-2": .40, "catch-3": .45, "fish-miss": .56,
        "retry": .49, "hint": .45, "preview": .32, "streak": 1.24, "finish": 1.78,
        "buoy-win": .98, "dock-win": 1.02, "reef-win": .99, "radio-win": .94,
    }
    length = .24 if motion else lengths[name]
    mix = Mix(length)
    if motion:
        mode, _, take = name.split("-")
        a = take == "1"
        timbres = {
            "buoy": ("wood-a", "wood-b", 3500, -3, .58),
            "dock": ("wood-low-a", "wood-low-b", 4700, -5, .78),
            "reef": ("wood-b", "wood-a", 5300, 2, .48),
            "radio": ("wood-a", "wood-b", 2900, 4, .44),
        }
        first, second, top, tuning, strength = timbres[mode]
        texture(mix, first if a else second, .0, .145, strength, top, -.12 if a else .15, tuning)
        if mode == "dock":
            texture(mix, "scrape-a" if a else "scrape-b", .017, .155, .21, 2800, .16, -4)
        if mode == "reef":
            mix.instrument("marimba", 69 if a else 71, .012, .19, .22, .22)
        if mode == "radio":
            texture(mix, second if a else first, .037, .108, .17, 2400, .13, 1)
    elif name == "cast":
        texture(mix, "shaker-b", .008, .23, .44, 4400, -.32, -5, True)
        texture(mix, "splash", .084, .42, .70, 6900, .17, 2)
    elif name.startswith("catch-"):
        take = int(name[-1])
        texture(mix, "plop", .005, .22, .75, 6600, (-.28, .05, .28)[take-1], (0, -2, 2)[take-1])
        texture(mix, "splash", .046, .32, .29, 7000, (.20, -.22, .08)[take-1], (-2, 1, 0)[take-1])
        mix.instrument("marimba", (74, 76, 71)[take-1], .075, .24, .29, .11)
    elif name == "fish-miss":
        texture(mix, "splash", .007, .47, .62, 3800, -.10, -3)
        texture(mix, "plop", .075, .25, .32, 2900, .24, -5)
    elif name in ("retry", "hint", "preview"):
        texture(mix, "wood-b" if name == "retry" else "wood-a", .003, .14, .36, 3000, -.10, -4)
        mix.instrument("marimba", 62 if name == "retry" else 69, .035, .29, .43, .12)
        if name == "retry":
            texture(mix, "scrape-b", .081, .26, .22, 2600, .23, -4)
        elif name == "hint":
            mix.instrument("vibes", 74, .10, .32, .31, .20)
    elif name == "streak":
        texture(mix, "splash", .003, .43, .69, 7200, .09)
        texture(mix, "plop", .025, .24, .57, 6500, -.24)
        for i, (onset, n) in enumerate(((.05, 74), (.13, 78), (.27, 81), (.34, 83))):
            mix.instrument("vibes", n, onset, .88, .41 - i * .043, (-.30, -.12, .21, .34)[i])
        mix.instrument("piano", 62, .23, .80, .24, .08)
    elif name == "finish":
        texture(mix, "shaker-c", .013, .34, .35, 6500, -.18, -2, True)
        mix.instrument("bass", 43, .11, 1.46, .34, -.04)
        for i, n in enumerate((55, 62, 67, 71, 76)):
            mix.instrument("guitar", n, .092 + i * .038, 1.43, .28 if i < 2 else .37, -.28 + i * .11)
        mix.instrument("piano", 74, .44, 1.2, .38, .1)
        mix.instrument("vibes", 79, .59, 1.15, .36, .26)
    else:
        mode = name.split("-")[0]
        roots = {"buoy": (67, 71, 74), "reef": (66, 69, 74), "dock": (66, 69, 76), "radio": (69, 73, 76)}
        if mode == "buoy":
            texture(mix, "plop", .025, .29, .61, 4900, -.18, -2)
            texture(mix, "splash", .058, .40, .42, 5600, .26)
        if mode == "dock":
            texture(mix, "wood-low-a", .006, .24, .78, 4000, -.14, -5)
            texture(mix, "scrape-a", .029, .20, .28, 3550, .24, -2)
        if mode == "reef":
            texture(mix, "wood-b", .005, .18, .54, 4400, -.20, 1)
            mix.instrument("marimba", 74, .061, .29, .31, .25)
        if mode == "radio":
            texture(mix, "wood-a", .004, .13, .47, 3800, -.19)
            texture(mix, "shaker-a", .045, .27, .28, 4870, .27, -3, True)
        for i, n in enumerate(roots[mode]):
            mix.instrument("vibes", n, .102 + i * .106, .64, .42 - i * .048, -.22 + i * .20)
        mix.instrument("piano", roots[mode][0] - 12, .203, .63, .25, .03)
    y = filter_audio(mix.room(61, .18 if motion else .30, .29), 13400, 70)
    ceiling = .43 if motion else .62
    if name in ("preview", "retry", "hint", "fish-miss"):
        ceiling = .39
    if name == "finish":
        ceiling = .68
    return norm(cut(y, length, .002, .10 if length > .7 else .053), ceiling)


def mp3(wave, filename, bitrate):
    subprocess.run([
        "ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "2",
        "-i", "pipe:0", "-codec:a", "libmp3lame", "-b:a", bitrate,
        str(OUTPUT / filename),
    ], input=np.asarray(wave, dtype="<f4").tobytes(), check=True)


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    data = {"bank": "harbor-effects-v2.mp3", "cues": {}, "music": {}}
    for key in SCORES:
        wave = render_song(key)
        name = f"harbor-{key}-v2.mp3"
        mp3(wave, name, "112k")
        data["music"][key] = {"file": name, "seconds": round(len(wave) / RATE, 6)}
        print(f"{key}: {len(wave) / RATE:.2f} s, peak {np.max(np.abs(wave)):.3f}", flush=True)
    names = [
        "cast", "catch-1", "catch-2", "catch-3", "fish-miss", "streak", "retry", "hint", "preview",
        "buoy-move-1", "buoy-move-2", "reef-move-1", "reef-move-2", "dock-move-1", "dock-move-2",
        "radio-move-1", "radio-move-2", "buoy-win", "reef-win", "dock-win", "radio-win", "finish",
    ]
    spacing = np.zeros((frames(.086), 2), dtype=np.float32)
    pieces = [spacing]
    position = len(spacing)
    for name in names:
        wave = render_effect(name)
        data["cues"][name] = [round(position / RATE, 6), round(len(wave) / RATE, 6)]
        pieces.extend([wave, spacing])
        position += len(wave) + len(spacing)
    mp3(np.concatenate(pieces), data["bank"], "160k")
    # The browser selects cues by seconds within the one decoded clip.
    target = ROOT / "dist" / "harbor-audio-data.js"
    target.write_text("window.HarborSoundData = " + json.dumps(data, indent=2) + ";\n", encoding="utf-8")
    print(f"{len(names)} effect clips, {position / RATE:.2f} s total")


if __name__ == "__main__":
    main()
