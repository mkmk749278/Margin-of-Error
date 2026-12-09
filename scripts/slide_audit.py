#!/usr/bin/env python3
"""Slide audit (PLAYBOOK §6.8, §14.2): how much of a cut is a dark card, and where.

A "card frame" is one where most of the picture is the desk (void or card colours: dark, unsaturated) and what is
left is thin lines and type: a chart on a card, a text panel, a diagram on the void. Footage, photographs, document
scans and lit 3D objects fill the frame with light, colour or texture and are not card frames.

  python3 scripts/slide_audit.py CUT.mp4 [--fps 1] [--out review/slide_audit_rN.md]

Measures (one frame a second by default, at 320x180):
  - card share of the whole film                      gate: <= 30%
  - longest run of consecutive card frames            gate: <= 12 s
  - first non-card frame                              gate: by 0:02
  - card share of the first 60 s                      gate: <= 25%
A "page frame" is one where more than a quarter of the picture is near-white (luma > 200): a report page, transcript
or document scan filling the frame. Pages are real exhibits, but a wall of them reads as a slide deck too (Potomac r2:
54% pages, a 59 s run, minute 4 at 80%, where the owner stopped watching; review/gemini_cut-audit_r2_check.md):
  - page share of the whole film                      gate: <= 45%
  - longest run of consecutive page frames            gate: <= 20 s
  - page share of the busiest minute                  gate: <= 60%
Prints the runs over 8 s with their times so the fixes can be planned. Exit 1 if any gate fails.
Calibrated 18 NOV 2026 on Titan cut v7 (hand count: about half the film text-on-dark; first real image at 0:56).
"""
import argparse, subprocess, sys
import numpy as np

W, H = 320, 180
DARK_LUMA = 48          # 0..255: the void #0a0d12 and the card #121824 sit far below this
DARK_SAT = 60           # max-min channel spread: the desk colours are near-grey
CARD_SHARE = 0.80       # a frame this dark (by pixel share) is a card frame
PAGE_LUMA = 200         # near-white paper
PAGE_SHARE = 0.25       # a frame this bright (by pixel share) is a page frame


def frames(path, fps):
    cmd = ["ffmpeg", "-loglevel", "error", "-i", path, "-vf", f"fps={fps},scale={W}:{H}",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    n = W * H * 3
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.int16)
    p.wait()


def dark_share(f):
    luma = 0.2126 * f[..., 0] + 0.7152 * f[..., 1] + 0.0722 * f[..., 2]
    sat = f.max(axis=2) - f.min(axis=2)
    return float(((luma < DARK_LUMA) & (sat < DARK_SAT)).mean())


def bright_share(f):
    luma = 0.2126 * f[..., 0] + 0.7152 * f[..., 1] + 0.0722 * f[..., 2]
    return float((luma > PAGE_LUMA).mean())


def runs_of(flags, step):
    out, start = [], None
    for i, c in enumerate(list(flags) + [False]):
        if c and start is None:
            start = i
        if not c and start is not None:
            out.append((start * step, i * step))
            start = None
    return out


def mmss(s):
    return f"{int(s // 60)}:{int(s % 60):02d}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cut")
    ap.add_argument("--fps", type=float, default=1.0)
    ap.add_argument("--out")
    a = ap.parse_args()
    step = 1.0 / a.fps
    card, page = [], []
    for f in frames(a.cut, a.fps):
        card.append(dark_share(f) >= CARD_SHARE)
        page.append(bright_share(f) > PAGE_SHARE)
    if not card:
        sys.exit("no frames decoded")
    n = len(card)
    runs, start = [], None
    for i, c in enumerate(card + [False]):
        if c and start is None:
            start = i
        if not c and start is not None:
            runs.append((start * step, i * step))
            start = None
    longest = max((e - s for s, e in runs), default=0.0)
    first_real = next((i * step for i, c in enumerate(card) if not c), n * step)
    head = card[: int(60 / step)]
    share, head_share = sum(card) / n, sum(head) / max(1, len(head))
    pruns = runs_of(page, step)
    plongest = max((e - s for s, e in pruns), default=0.0)
    per = int(60 / step)
    minutes = [sum(page[i:i + per]) / len(page[i:i + per]) for i in range(0, n, per) if len(page[i:i + per]) >= per // 2]
    pshare = sum(page) / n
    busiest = max(range(len(minutes)), key=lambda i: minutes[i]) if minutes else 0
    gates = [
        ("card share, whole film", f"{share:.0%}", share <= 0.30, "<= 30%"),
        ("longest card run", f"{longest:.0f} s", longest <= 12, "<= 12 s"),
        ("first non-card frame", mmss(first_real), first_real <= 2, "by 0:02"),
        ("card share, first 60 s", f"{head_share:.0%}", head_share <= 0.25, "<= 25%"),
        ("page share, whole film", f"{pshare:.0%}", pshare <= 0.45, "<= 45%"),
        ("longest page run", f"{plongest:.0f} s", plongest <= 20, "<= 20 s"),
        ("page share, busiest minute", f"{minutes[busiest]:.0%} (minute {busiest})" if minutes else "-", (max(minutes) if minutes else 0) <= 0.60, "<= 60%"),
    ]
    lines = [f"# Slide audit: `{a.cut}`", "", f"{n} frames at {a.fps:g} fps.", "",
             "| Measure | Value | Gate | |", "|---|---|---|---|"]
    lines += [f"| {k} | {v} | {g} | {'pass' if ok else '**FAIL**'} |" for k, v, ok, g in gates]
    long_runs = [(s, e) for s, e in runs if e - s > 8]
    lines += ["", f"## Card runs over 8 s ({len(long_runs)})", ""]
    lines += [f"- {mmss(s)}–{mmss(e)} ({e - s:.0f} s)" for s, e in long_runs] or ["- none"]
    lines += ["", "## Page share by minute", "", "| " + " | ".join(str(i) for i in range(len(minutes))) + " |",
              "|" + "---|" * len(minutes), "| " + " | ".join(f"{m:.0%}" for m in minutes) + " |"]
    long_pruns = [(s, e) for s, e in pruns if e - s > 15]
    lines += ["", f"## Page runs over 15 s ({len(long_pruns)})", ""]
    lines += [f"- {mmss(s)}–{mmss(e)} ({e - s:.0f} s)" for s, e in long_pruns] or ["- none"]
    text = "\n".join(lines) + "\n"
    print(text)
    if a.out:
        open(a.out, "w").write(text)
    sys.exit(0 if all(ok for _, _, ok, _ in gates) else 1)


if __name__ == "__main__":
    main()
