"""Render the original layered opening film. Requires numpy, opencv-python and ffmpeg."""
import math
from pathlib import Path
import subprocess

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/media"
WIDTH, HEIGHT = 1000, 760
FPS, SECONDS = 24, 12
TAU = math.tau
cv2.setNumThreads(2)


def load_cast():
    sheet = cv2.imread(str(ROOT / "art/cast.webp"), cv2.IMREAD_UNCHANGED)
    halves = np.hsplit(sheet, 2)
    figures = []
    for half in halves:
        # Premultiplied alpha avoids a dark fringe where the camera resamples the ink.
        alpha = half[:, :, 3:] / 255.0
        color = half[:, :, :3]
        ink = cv2.cvtColor(color, cv2.COLOR_BGR2GRAY)
        outlines = cv2.adaptiveThreshold(ink, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
                                         cv2.THRESH_BINARY, 15, 5)
        sketch = cv2.cvtColor(outlines, cv2.COLOR_GRAY2BGR) * .70 + (32, 38, 49)
        figures.append((np.dstack((color * alpha, half[:, :, 3])).astype(np.uint8),
                        np.dstack((sketch * alpha, half[:, :, 3])).astype(np.uint8)))
    return figures


figures = load_cast()
city = cv2.imread(str(ROOT / "art/chennai.webp"))
yy, xx = np.indices((HEIGHT, WIDTH), dtype=np.float32)


def render(t, reveal=True):
    phase = TAU * t / SECONDS
    dolly = (1 - math.cos(phase)) * .5
    zoom = 1 + .115 * dolly
    x = (xx - WIDTH * .53) / zoom + WIDTH * .53 + 16 * math.sin(phase)
    y = (yy - HEIGHT * .35) / zoom + HEIGHT * .35
    # The city moves more slowly than the actors as the camera follows their eyeline.
    city_x = (xx - 500) / (1 + .035 * dolly) + 500 + 6 * math.sin(phase)
    city_y = (yy - 300) / (1 + .035 * dolly) + 300
    frame = cv2.remap(city, (city_x + 30) * 1.18, (city_y + 52) * 1.37,
                      cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    for side, (color, ink) in enumerate(figures):
        anchor = -122 if side == 0 else 224
        lean = math.sin(phase + side * 1.6)
        vertical = (y - 86) / 1.05
        horizontal = (x - anchor) / 1.05
        upper = np.clip(1 - vertical / 850, 0, 1)
        horizontal += (9 if side else 13) * lean * upper
        vertical += 3 * np.sin(phase * 3 + side) * upper
        if side:
            hair = np.clip((horizontal - 525) / 185, 0, 1) * np.clip((565 - vertical) / 200, 0, 1)
            vertical += hair * 10 * np.sin(horizontal / 80 - phase * 3)
        else:
            tuft = np.clip((110 - vertical) / 110, 0, 1)
            horizontal += 4 * tuft * np.sin(horizontal / 68 - phase * 3)
        # Hold a short blink on different beats for each actor. Deform the eyelids
        # in source space before applying the camera transform.
        eyes = [(493, 135, 20, 6)] if not side else [(430, 165, 18, 7), (392, 190, 8, 5)]
        blink = max(0, 1 - abs(t - (5.4 if side else 3.2)) / .15)
        if blink:
            for ex, ey, ew, eh in eyes:
                dx, dy = horizontal - ex, vertical - ey
                weight = np.exp(-((dx / ew) ** 4 + (dy / (eh * 1.9)) ** 2))
                vertical += dy * weight * 3 * blink
        cel = color
        if reveal:
            # A soft moving ink-to-colour wipe at the opening and closing of the loop.
            transition = min(t / 1.05, (SECONDS - t) / .65)
            if transition < 1:
                line = np.arange(color.shape[1], dtype=np.float32)[None, :, None]
                amount = np.clip((transition * 1040 - line) / 110, 0, 1)
                cel = (color * amount + ink * (1 - amount)).astype(np.uint8)
        layer = cv2.remap(cel, horizontal, vertical, cv2.INTER_LINEAR,
                          borderMode=cv2.BORDER_CONSTANT)
        frame = (layer[:, :, :3] + frame * (1 - layer[:, :, 3:] / 255)).clip(0, 255).astype(np.uint8)
    return frame


OUT.mkdir(parents=True, exist_ok=True)
cv2.imwrite(str(OUT / "first-glance.webp"), render(0, False), [cv2.IMWRITE_WEBP_QUALITY, 90])
encoder = subprocess.Popen([
    "ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24",
    "-s", f"{WIDTH}x{HEIGHT}", "-r", str(FPS), "-i", "pipe:0", "-an",
    "-c:v", "libx264", "-preset", "fast", "-crf", "24", "-pix_fmt", "yuv420p",
    "-movflags", "+faststart", str(OUT / "first-glance.mp4"),
], stdin=subprocess.PIPE)
with encoder.stdin as pipe:
    for n in range(FPS * SECONDS):
        pipe.write(render(n / FPS).tobytes())
if encoder.wait():
    raise SystemExit("Could not encode opening film")
