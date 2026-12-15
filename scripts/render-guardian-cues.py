"""Build the four-second entrance cues. Pass a directory of CC0 recordings from CREDITS.md."""
from pathlib import Path
import subprocess
import sys

import numpy as np

RATE = 44100
TARGET = Path(__file__).resolve().parents[1] / 'public/media/guardians/cues'
TAU = 2 * np.pi


def excerpt(directory, name, start, duration):
    raw = subprocess.check_output([
        'ffmpeg', '-loglevel', 'error', '-ss', str(start), '-i', str(directory / f'{name}.mp3'),
        '-t', str(duration), '-af', 'highpass=f=45,lowpass=f=7600', '-ar', str(RATE),
        '-ac', '1', '-f', 'f32le', '-',
    ])
    signal = np.frombuffer(raw, dtype='<f4').copy()
    if not signal.size:
        raise ValueError(f'Empty excerpt in {name}')
    fade = min(int(RATE * .08), len(signal) // 2)
    signal[:fade] *= np.linspace(0, 1, fade)
    signal[-fade:] *= np.linspace(1, 0, fade)
    return signal


def resonance(frequency, duration, decay, overtones=(1, 2.13, 3.72)):
    time = np.arange(round(RATE * duration)) / RATE
    tone = sum(np.sin(TAU * frequency * partial * time) / (index+1)**2
               for index, partial in enumerate(overtones))
    return tone * (1 - np.exp(-time * 800)) * np.exp(-decay * time)


def bubble(pitch):
    time = np.arange(round(RATE * .24)) / RATE
    return np.sin(TAU * (pitch * time + pitch * 2.5 * time**2)) * (1 - np.exp(-time*220)) * np.exp(-time*27)


def write(sign, events):
    signal = np.zeros(4 * RATE)
    for start, sound, level in events:
        offset = round(start * RATE)
        segment = sound[:len(signal) - offset]
        # Balance brief impulses and sustained calls before a shared peak ceiling.
        rms = np.sqrt(np.mean(segment**2))
        gain = min(.08 / max(rms, 1e-6), .32 / max(np.max(np.abs(segment)), 1e-6))
        signal[offset:offset+len(segment)] += segment * gain * level
    peak = np.max(np.abs(signal))
    signal *= min(1, .34 / peak)
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(RATE), '-ac', '1',
        '-i', 'pipe:0', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart',
        str(TARGET / f'{sign}.m4a'),
    ], input=signal.astype('<f4').tobytes(), check=True)


def render(directory):
    TARGET.mkdir(parents=True, exist_ok=True)
    write('mesham', [(.8, excerpt(directory, 'sheep', .17, 1.55), .90)])
    write('rishabam', [(1.14, excerpt(directory, 'cow', .14, 1.85), 1.0)])
    write('simmam', [(1.28, excerpt(directory, 'lion', 19.92, 1.90), .93)])
    write('dhanusu', [(.58, excerpt(directory, 'hooves', 1.98, 1.50), 1.0)])
    silk = excerpt(directory, 'fabric', 38.88, .58)
    write('mithunam', [(.62, silk, .85), (1.18, silk[::-1], .72),
                       (1.48, resonance(740, .45, 8), .38), (1.78, resonance(988, .56, 7), .34)])
    write('kanni', [(.85, excerpt(directory, 'grain', 4.69, 1.14), 1.0),
                    (2.08, excerpt(directory, 'grain', 7.30, .52), .56)])
    write('kumbam', [(.9, excerpt(directory, 'water', .04, 1.64), 1.05)])
    write('magaram', [(.64, excerpt(directory, 'splash', .05, 1.18), .85),
                      (1.9, bubble(410), .45), (2.09, bubble(480), .4)])
    write('meenam', [(.56, bubble(560), .83), (.76, bubble(675), .72),
                     (1.47, bubble(755), .81), (1.68, bubble(625), .66), (2.29, bubble(840), .55)])
    # Dry wooden snaps and bright metallic rings suggest claws and brass scale pans.
    write('kadagam', [(when, resonance(freq, .10, 65, (1, 1.69, 3.2)), level)
                      for when, freq, level in [(.60, 890, .78), (.74, 1120, .68),
                                                (1.30, 805, .80), (1.46, 1020, .66)]])
    write('thulam', [(.79, resonance(830, .95, 4.4), .78),
                     (1.47, resonance(1110, 1.10, 4.2), .65),
                     (2.27, resonance(622, .78, 4.9), .42)])
    grit = excerpt(directory, 'grain', 5.02, .16)
    write('viruchigam', [(.77, grit, .68), (.96, grit[::-1], .46),
                         (1.12, grit, .56), (1.50, resonance(510, .18, 38), .65),
                         (1.62, resonance(720, .12, 46), .45)])


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: render-guardian-cues.py <directory of source MP3s>')
    render(Path(sys.argv[1]))
