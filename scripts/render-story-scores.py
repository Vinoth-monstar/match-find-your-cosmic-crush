"""Render the three original six-second instrumental Story cues with NumPy and FFmpeg."""
from pathlib import Path
import subprocess
import numpy as np

RATE = 48000
DURATION = 6
OUT = Path(__file__).resolve().parents[1] / "public/media/cinema/scores"
OUT.mkdir(parents=True, exist_ok=True)

# Notes are MIDI pitches. Each melody resolves as the printed poster appears.
SCORES = {
    "alaipayuthey": {
        "voice": "flute", "beat": .56, "root": 50, "chords": [(62, 66, 69, 73), (59, 62, 66, 69), (62, 66, 69, 74)],
        "melody": [(0, 74, 1), (1.1, 78, .65), (1.9, 81, 1.25), (3.3, 83, .5), (3.9, 81, 1.2), (5.4, 78, 1), (6.6, 76, .7), (7.5, 74, 2)],
    },
    "kadhal": {
        "voice": "strings", "beat": .48, "root": 45, "chords": [(57, 61, 64, 71), (54, 57, 61, 64), (57, 61, 64, 69)],
        "melody": [(0, 69, .8), (.9, 73, 1.2), (2.5, 71, .6), (3.2, 69, 1), (4.5, 66, .75), (5.5, 69, 1), (7, 73, .7), (8, 76, .85), (9.2, 73, .6), (10, 69, 1.8)],
    },
    "uyire": {
        "voice": "bells", "beat": .68, "root": 47, "chords": [(59, 62, 66, 69), (55, 59, 62, 66), (59, 62, 66, 71)],
        "melody": [(0, 78, 1.4), (1.5, 76, .65), (2.3, 74, 1.3), (4, 71, .75), (5, 74, 1), (6.2, 73, .7), (7, 71, 1.6)],
    },
}


def render(film, score):
    mix = np.zeros((RATE * DURATION, 2))
    beat = score["beat"]
    rng = np.random.default_rng(81)

    def place(start, mono, level, pan):
        offset = round(start * RATE)
        length = min(len(mono), len(mix) - offset)
        if length > 0:
            mix[offset:offset + length] += mono[:length, None] * level * np.sqrt([1 - pan, pan])

    def note(start, pitch, seconds, voice, level, pan):
        t = np.arange(round(seconds * RATE)) / RATE
        hz = 440 * 2 ** ((pitch - 69) / 12)
        phase = 2 * np.pi * hz * t
        release = np.minimum(1, (seconds - t) / min(.16, seconds / 3))
        if voice == "flute":
            wave = np.sin(phase + .30 * np.sin(2 * np.pi * 5 * t)) + .22 * np.sin(2 * phase)
            envelope = (1 - np.exp(-30 * t)) * np.exp(-.75 * t)
        elif voice == "strings":
            wave = sum(np.sin(h * phase) * np.exp(-h * t * 1.2) / h for h in range(1, 7))
            envelope = (1 - np.exp(-150 * t)) * np.exp(-2.2 * t)
        elif voice == "bells":
            wave = np.sin(phase + 1.5 * np.exp(-4 * t) * np.sin(2 * phase))
            envelope = (1 - np.exp(-100 * t)) * np.exp(-2 * t)
        else:
            wave = np.sin(phase) + .19 * np.sin(2 * phase)
            envelope = (1 - np.exp(-12 * t)) * np.exp(-1.4 * t)
        tone = wave * envelope * release
        place(start, tone, level, pan)
        place(start + .19, tone, level * .12, 1 - pan)

    for bar, chord in enumerate(score["chords"]):
        start = (0, 2.05, 4.05)[bar]
        for i, pitch in enumerate(chord):
            note(start + i * .05, pitch, 1.9, "pad", .085, .18 + i * .20)
        note(start, score["root"] + chord[0] - score["chords"][0][0], 1.55, "pad", .22, .5)
    for pulse, pitch, length in score["melody"]:
        note(pulse * beat, pitch, length * beat, score["voice"], .39, .48)
    for pulse in range(int(DURATION / beat)):
        t = np.arange(round(RATE * .18)) / RATE
        if pulse % 2 == 0:
            place(pulse * beat, np.sin(2*np.pi*(56*t+.8*(1-np.exp(-42*t)))) * np.exp(-25*t), .19, .5)
        else:
            place(pulse * beat, np.diff(rng.normal(size=len(t)+1)) * np.exp(-55*t), .055, .64)
    fade = int(RATE * .28)
    mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
    mix *= .78 / np.max(np.abs(mix))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "2",
                    "-i", "pipe:0", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart",
                    str(OUT / f"{film}.m4a")], input=mix.astype("<f4").tobytes(), check=True)


if __name__ == "__main__":
    for film_id, arrangement in SCORES.items():
        render(film_id, arrangement)
