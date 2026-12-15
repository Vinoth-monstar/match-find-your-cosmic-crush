"""Render the sound-on previews after baking all guardian films with render-guardians.py."""
import importlib.util
from pathlib import Path
import subprocess

import cv2
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'public/media'
CAST = MEDIA / 'guardians'
OUTPUT = ROOT / 'art/previews'
spec = importlib.util.spec_from_file_location('guardian_stage', ROOT / 'scripts/render-guardians.py')
stage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(stage)
PAIRS = [('mesham', 'rishabam'), ('mithunam', 'kadagam'), ('simmam', 'kanni'),
         ('thulam', 'viruchigam'), ('dhanusu', 'magaram'), ('kumbam', 'meenam')]
NAMES = dict(zip([sign for pair in PAIRS for sign in pair],
                 ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio',
                  'Sagittarius','Capricorn','Aquarius','Pisces']))


def font(size, italic=False, body=False):
    options = (['Arial.ttf', 'DejaVuSans.ttf'] if body else
               ['Georgia Italic.ttf', 'DejaVuSerif-Italic.ttf'] if italic else
               ['Georgia.ttf', 'DejaVuSerif.ttf'])
    for name in options:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def render(filename, pairs, first_hold=0, partner_hold=0):
    scenes = [(first, partner, side, hold) for first, partner in pairs
              for side, hold in [(0, first_hold), (1, partner_hold)]]
    samples = sum(96 + hold for _,_,_,hold in scenes)
    seconds = samples / 24
    command = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
               '-s', '864x700', '-r', '24', '-i', 'pipe:0', '-stream_loop', '-1', '-i',
               str(MEDIA / 'rooftop-radio.mp3')]
    lanes = []
    for n, (first, partner, side, hold) in enumerate(scenes):
        sign = partner if side else first
        command.extend(['-i', str(CAST / 'cues' / (sign+'.m4a'))])
        lanes.append(f'[{n+2}:a]apad,atrim=duration={(96+hold)/24},asetpts=PTS-STARTPTS[c{n}]')
    clips = ''.join(f'[c{i}]' for i in range(len(lanes)))
    lanes.extend([f'{clips}concat=n={len(scenes)}:v=0:a=1[cues]',
                  f'[1:a]volume=0.34,atrim=duration={seconds}[music]',
                  f'[music][cues]amix=inputs=2:normalize=0,afade=t=out:st={seconds-.35}:d=0.35[a]'])
    command.extend(['-filter_complex', ';'.join(lanes), '-map', '0:v:0', '-map', '[a]',
                    '-t', str(seconds), '-c:v', 'libx264', '-preset', 'fast', '-crf', '21',
                    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart',
                    str(OUTPUT / filename)])
    title, caption, label = font(41), font(27, italic=True), font(16, body=True)
    with subprocess.Popen(command, stdin=subprocess.PIPE) as writer:
        for first, partner, side, hold in scenes:
            name = (partner+'-partner' if side else first)+'.mp4'
            video = cv2.VideoCapture(str(CAST / name))
            resident = stage.prepare(CAST / (first+'.webp')) if side else None
            canvas = Image.new('RGB', (864,700), '#fff5ed')
            draw = ImageDraw.Draw(canvas)
            draw.text((32,21),'Rasi Match',font=title,fill='#302630')
            draw.text((831,42),'THE ZODIAC GAME',font=label,fill='#a7335b',anchor='rm')
            draw.line((32,83,832,83),fill='#cdb8b4')
            names = first.capitalize() + (' × '+partner.capitalize() if side else '')
            draw.text((32,632),names,font=caption,fill='#302630')
            tag = (NAMES[partner]+' · PARTNER' if side else NAMES[first]+' · YOUR RASI').upper()
            draw.text((831,646),tag,font=label,fill='#a7335b',anchor='rm')
            for i in range(96+hold):
                if i < 96:
                    ok, frame = video.read()
                    if not ok:
                        raise ValueError(f'Missing frame {i} in {name}')
                    if side:
                        stage.composite(frame,resident,stage.WIDTH*.25,stage.HEIGHT*.86,1)
                    canvas.paste(Image.fromarray(cv2.cvtColor(frame,cv2.COLOR_BGR2RGB)),(32,101))
                writer.stdin.write(canvas.tobytes())
            video.release()
    if writer.returncode:
        raise RuntimeError(f'Encoding failed for {filename}')


if __name__ == '__main__':
    OUTPUT.mkdir(parents=True, exist_ok=True)
    render('rishabam-simmam.mp4', [('rishabam','simmam')], first_hold=12, partner_hold=36)
    render('zodiac-encounters.mp4', PAIRS)
