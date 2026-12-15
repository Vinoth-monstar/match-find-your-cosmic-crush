"""Add a six-second excerpt from a local audio file to a downloaded Rasi Match short."""
import argparse
from pathlib import Path
import json
import math
import subprocess

CUE_SECONDS = 6


def inspect(path):
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    )
    return json.loads(result.stdout)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("story", type=Path, help="The downloaded six-second MP4.")
    parser.add_argument("recording", type=Path, help="A local copy of the soundtrack recording.")
    parser.add_argument("start", type=float, help="Start of the excerpt in seconds, on this recording.")
    parser.add_argument("output", type=Path, help="A new MP4 path.")
    args = parser.parse_args()
    if not math.isfinite(args.start) or args.start < 0:
        parser.error("Start must be a finite, nonnegative time.")
    if args.output.suffix.lower() != ".mp4" or args.output.exists():
        parser.error("Choose a new path ending in .mp4.")
    if not args.story.is_file() or not args.recording.is_file():
        parser.error("The short and the soundtrack recording must be local files.")

    picture = inspect(args.story)
    score = inspect(args.recording)
    video = next((stream for stream in picture["streams"] if stream["codec_type"] == "video"), None)
    audio = next((stream for stream in score["streams"] if stream["codec_type"] == "audio"), None)
    if not video or abs(float(video.get("duration", 0)) - CUE_SECONDS) > .05:
        parser.error("The short must have a six-second video track.")
    if not audio:
        parser.error("The soundtrack file must contain an audio track.")
    duration = float(audio.get("duration") or score["format"].get("duration", 0))
    if duration + .001 < args.start + CUE_SECONDS:
        parser.error("Choose a start time with at least six seconds of audio remaining.")

    subprocess.run([
        "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-n",
        "-i", str(args.story), "-ss", str(args.start), "-i", str(args.recording),
        "-map", "0:v:0", "-map", "1:a:0", "-t", str(CUE_SECONDS),
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-af", "afade=t=in:d=0.04,afade=t=out:st=5.84:d=0.16",
        "-movflags", "+faststart", str(args.output),
    ], check=True)
    print(args.output)


if __name__ == "__main__":
    main()
