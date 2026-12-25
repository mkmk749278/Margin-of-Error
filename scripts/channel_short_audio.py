#!/usr/bin/env python3
"""Channel Shorts audio (PLAYBOOK §13.5b): tighten a voice take's pauses, lay it over the Shorts bed, master it.

  python3 scripts/channel_short_audio.py ID TAKE.mp3 WORDS.json [--gap 0.34] [--tail 1.5]

WORDS.json = [[word, start, end, probability], …] measured on the take. Pauses longer than GAP are cut to GAP inside
the silence (never a word). Writes public/channel-shorts/<ID>.wav (-14 LUFS, true peak under -1.5 dBTP) and
films/channel-shorts/vo/<ID>.json (every word's new time, and the length).
"""
import argparse, json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIX = {"Workers": "workers'", "error.": "Error."}
ap = argparse.ArgumentParser()
ap.add_argument("id"); ap.add_argument("take"); ap.add_argument("words")
ap.add_argument("--gap", type=float, default=0.34); ap.add_argument("--tail", type=float, default=1.5)
a = ap.parse_args()
W = json.load(open(a.words))
PAD = 0.09
keep, out, shift = [], [], max(0.0, W[0][1] - 0.08)
seg = shift
for i, (w, s, e, _) in enumerate(W):
    out.append({"w": FIX.get(w, w), "start": round(s - shift, 3), "end": round(e - shift, 3)})
    if i + 1 < len(W):
        g = W[i + 1][1] - e
        if g > a.gap + 0.05:
            cut = g - a.gap
            keep.append((seg, e + a.gap - PAD)); seg = e + a.gap - PAD + cut
            shift += cut
last = W[-1][2]
keep.append((seg, last + 0.25))
dur = round(out[-1]["end"] + a.tail, 3)
f = "".join(f"[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st={e - s - 0.006:.3f}:d=0.006[k{i}];" for i, (s, e) in enumerate(keep))
f += "".join(f"[k{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1,aresample=48000,highpass=f=70,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000,apad=whole_dur={dur}[v];"
f += f"[1:a]atrim=0:{dur},volume=-15dB,afade=t=out:st={dur - 0.5}:d=0.5[b];[v]aformat=channel_layouts=stereo[v2];[v2][b]amix=inputs=2:normalize=0[m]"
tmp = Path("/tmp") / f"cs_{a.id}.wav"
bed = ROOT / "films/channel-shorts/assets/music/fx11_shorts.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.take, "-i", str(bed), "-filter_complex", f, "-map", "[m]", "-t", str(dur), str(tmp)], check=True)
def meas(p):
    t = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    t = t[t.rindex("Summary"):]
    return float(re.search(r"I:\s+(-[\d.]+)", t)[1]), float(re.search(r"Peak:\s+(-?[\d.]+)", t)[1])
I, _ = meas(tmp)
dst = ROOT / f"public/channel-shorts/{a.id}.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(tmp), "-af", f"volume={-14 - I:.2f}dB,alimiter=limit=0.82:level=false:attack=2:release=60", "-ar", "48000", "-c:a", "pcm_s16le", str(dst)], check=True)
json.dump({"id": a.id, "duration": dur, "words": out}, open(ROOT / f"films/channel-shorts/vo/{a.id}.json", "w"), indent=0)
print(a.id, dur, "s", "LUFS/TP", meas(dst))
