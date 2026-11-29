"""Puts the original Ke Vi music (tools/music/*.m4a, made by make-music.py) on the video ads.

    python3 tools/add-music.py              all videos in ads/videos/
    python3 tools/add-music.py price-list   one video

The picture is copied untouched; only the audio track is replaced. Music is trimmed to the
video, faded out at the end and loudness-normalised to -14 LUFS (TikTok / Instagram target).
"""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VIDEOS = ROOT / "ads" / "videos"
MUSIC = ROOT / "tools" / "music"

# bar lengths (seconds) of each track, so offsets land on a downbeat
BAR = {"ke-vi-groove": 4 * 60 / 113, "festive-shine": 4 * 60 / 118, "bongo-bounce": 4 * 60 / 104, "luxe-night": 4 * 60 / 84}

# video id -> (track, start bar). Bar 0 starts with a 1-bar build-up that drops as the products appear.
PLAN = {
    "price-reveal": ("ke-vi-groove", 0),
    "collection-showcase": ("ke-vi-groove", 0),
    "clover-colours": ("ke-vi-groove", 4),
    "huggies-every-mood": ("ke-vi-groove", 8),
    "stack-challenge": ("ke-vi-groove", 12),
    "comrade-budget": ("ke-vi-groove", 16),
    "this-or-that": ("bongo-bounce", 8),
    "price-reveal-swahili": ("bongo-bounce", 0),
    "sheng-200-bob": ("bongo-bounce", 0),
    "christmas-gifts": ("festive-shine", 0),
    "full-look-700": ("luxe-night", 0),
    "black-friday-everyday": ("luxe-night", 0),
    "price-list": ("luxe-night", 0),
    "how-to-order": ("luxe-night", 4),
}


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(path)],
                         capture_output=True, text=True, check=True).stdout
    return float(json.loads(out)["format"]["duration"])


def add(vid):
    track, bar = PLAN.get(vid, ("ke-vi-groove", 0))
    video = VIDEOS / f"{vid}.mp4"
    music = MUSIC / f"{track}.m4a"
    if not video.exists() or not music.exists():
        print(f"skip {vid}: missing {video.name if not video.exists() else music.name}")
        return
    d = duration(video)
    start = bar * BAR[track]
    fade_in = 0.05 if bar == 0 else 0.35
    tmp = video.with_suffix(".tmp.mp4")
    af = (f"atrim=0:{d:.3f},asetpts=PTS-STARTPTS,afade=t=in:d={fade_in},"
          f"afade=t=out:st={max(0, d - 1.3):.3f}:d=1.3,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(video), "-ss", f"{start:.3f}", "-i", str(music),
                    "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k",
                    "-t", f"{d:.3f}", "-movflags", "+faststart", str(tmp)], check=True)
    tmp.replace(video)
    print(f"{vid}: {track} from {start:.1f}s ({d:.1f}s)")


if __name__ == "__main__":
    ids = sys.argv[1:] or sorted(p.stem for p in VIDEOS.glob("*.mp4") if not p.stem.endswith(".tmp"))
    for v in ids:
        add(v)
