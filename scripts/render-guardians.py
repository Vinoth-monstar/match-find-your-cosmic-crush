"""Bake the 12 guardian entrances for both stage marks. No render dependencies in the app.

Run with Python, OpenCV, NumPy and ffmpeg. Optional arguments are zodiac IDs.
The resting box matches .guardian-actor in styles.css and the printable Story card.
"""
from contextlib import ExitStack
from pathlib import Path
from tempfile import TemporaryDirectory
import math
import subprocess
import sys

import cv2
import numpy as np
from key_performance import performance_frames, ram_frame_extender

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'public/media/guardians'
WIDTH, HEIGHT, FPS = 800, 500, 24
LENGTH = 4
TAU = 2 * math.pi
cv2.setNumThreads(2)
SKY = cv2.resize(cv2.imread(str(MEDIA / 'observatory.webp')), (WIDTH, HEIGHT))
BOUNDING = {'mesham', 'rishabam', 'simmam', 'dhanusu'}
FLOATING = {'magaram', 'meenam', 'thulam'}


def prepare(path):
    image = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if image is None or image.shape[2] != 4:
        raise ValueError(f'Expected transparent guardian art at {path}')
    h, w = image.shape[:2]
    scale = min(.46 * WIDTH / w, .67 * HEIGHT / h)
    actor = cv2.resize(image, (round(w * scale), round(h * scale)), interpolation=cv2.INTER_AREA)
    # Premultiply alpha before warping, especially around gold outlines and hair.
    actor[:, :, :3] = actor[:, :, :3] * (actor[:, :, 3:4] / 255)
    return actor


def composite(frame, actor, center, baseline, scale):
    h, w = actor.shape[:2]
    size = (max(1, round(w * scale)), max(1, round(h * scale)))
    actor = cv2.resize(actor, size, interpolation=cv2.INTER_LINEAR)
    left, top = round(center - size[0] * .5), round(baseline - size[1])
    x0, y0 = max(0, left), max(0, top)
    x1, y1 = min(WIDTH, left + size[0]), min(HEIGHT, top + size[1])
    if x0 >= x1 or y0 >= y1:
        return
    patch = actor[y0-top:y1-top, x0-left:x1-left]
    area = frame[y0:y1, x0:x1]
    area[:] = np.minimum(255, patch[:, :, :3] + area * (1 - patch[:, :, 3:4] / 255)).astype(np.uint8)


def glints(frame, position, t, strength, reverse):
    if strength <= 0:
        return
    # A short trail of light follows the arrival and disappears before the held pose.
    for n in range(14):
        age = (t * .96 + n / 14) % 1
        dx = (10 + 120 * age) * (-1 if not reverse else 1)
        px = round(position + dx)
        py = round(HEIGHT * .82 - age * (18 + (n * 13) % 47))
        length = round((1-age) * strength * (2 + n % 4))
        if length <= 0:
            continue
        color = (169, 218, 250)
        cv2.line(frame, (px-length, py), (px+length, py), color, 1, cv2.LINE_AA)
        cv2.line(frame, (px, py-length), (px, py+length), color, 1, cv2.LINE_AA)


def encoder(path, cue):
    return subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24',
        '-s',f'{WIDTH}x{HEIGHT}','-r',str(FPS),'-i','pipe:0','-i',str(cue),
        '-map','0:v:0','-map','1:a:0','-c:a','copy','-t',str(LENGTH),'-c:v','libx264',
        '-threads','2','-preset','veryfast','-crf','24','-pix_fmt','yuv420p','-movflags','+faststart',str(path)],
        stdin=subprocess.PIPE)


def render(sign):
    resting = prepare(MEDIA / f'{sign}.webp')
    source = ROOT / 'art/guardians' / f'{sign}-performance.mp4'
    cue = MEDIA / 'cues' / f'{sign}.m4a'
    if not source.is_file() or not cue.is_file():
        raise FileNotFoundError(f'Missing performance or entrance sound for {sign}')
    names = [f'{sign}.mp4', f'{sign}-partner.mp4']
    # Publish the encoded pair only after both audio/video files have finished successfully.
    with TemporaryDirectory(dir=MEDIA) as tmp:
        with ExitStack() as stack:
            writers = [stack.enter_context(encoder(Path(tmp) / name, cue)) for name in names]
            extend = ram_frame_extender(MEDIA / 'mesham.webp') if sign == 'mesham' else None
            performance = performance_frames(source, FPS * LENGTH, resting, extend)
            write_frames(sign, resting, performance, writers)
        if any(writer.returncode != 0 for writer in writers):
            raise RuntimeError(f'Encoding failed for {sign}')
        for name in names:
            (Path(tmp) / name).replace(MEDIA / name)
    print(sign, flush=True)


def write_frames(sign, resting, performance, writers):
    for i in range(FPS * LENGTH):
        t = i / FPS
        progress = min(t / 2.55, 1)
        eased = math.sin(progress * math.pi / 2)
        center = WIDTH * (-.16 + .41 * eased)
        scale = .60 + .40 * eased
        strength = max(0, min(1, (2.85 - t) / .8))
        phase = t * TAU * (1.55 if sign in BOUNDING else 1)
        bob = abs(math.sin(phase)) * (15 if sign in BOUNDING else 5) * strength
        if sign in FLOATING:
            bob = (12 + 8 * math.sin(phase)) * strength
        animated = next(performance)
        baseline = HEIGHT * (.79 + .07 * eased) - bob
        for reverse, writer in enumerate(writers):
            frame = SKY.copy()
            mark = WIDTH - center if reverse else center
            glints(frame, mark, t, strength, reverse)
            composite(frame, cv2.flip(animated, 1) if reverse else animated, mark, baseline, scale)
            if t >= 3.6:
                # Hand off to the identical sprite used in the partner picker.
                still_frame = SKY.copy()
                composite(still_frame, cv2.flip(resting, 1) if reverse else resting, mark, HEIGHT * .86, 1)
                mix = min(1, (t - 3.6) / .22)
                frame = cv2.addWeighted(frame, 1 - mix, still_frame, mix, 0)
            writer.stdin.write(frame.tobytes())



if __name__ == '__main__':
    for zodiac in (sys.argv[1:] or [p.stem for p in sorted(MEDIA.glob('*.webp')) if p.stem != 'observatory']):
        render(zodiac)
