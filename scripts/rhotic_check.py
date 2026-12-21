#!/usr/bin/env python3
"""Measure whether a take keeps the American "r" (PLAYBOOK §7.7a; Bering Air 445, 21 DEC 2026).

  python3 scripts/rhotic_check.py TAKE.mp3 WORDS.json [--ref REF.mp3 REF_WORDS.json] [--from S] [--to S]

WORDS.json is vo_review.py's words.json for the take (word start/end times). For every word with an "r" after a
vowel and before a consonant or the word's end ("aircraft", "December", "dollars"), it finds the lowest third formant
(F3, Praat Burg, 5 formants up to 5 kHz, 25 ms smoothing) inside the word. An American (rhotic) speaker pulls F3 down
to about 1,500-1,900 Hz on that "r"; a British RP (non-rhotic) reading leaves it near 2,200 Hz or above. Reports the
median F3 low and the share of words under 2,000 Hz, for the take and the reference.

Why: our voice checks (pitch, MFCC timbre) cannot hear an accent. ElevenLabs kept the Marcus timbre (distance 0.001)
while switching a short block to British RP; the audit by ear caught it twice. Measured on Bering Air 445: American
spans 1,710-1,790 Hz with 74-88% of words under 2,000 Hz; the British takes 2,190-2,210 Hz with 22-35%.
Gate: a take passes when its median is within 150 Hz of the reference and its share is at least 70%.
Pin: praat-parselmouth 0.4.5.
"""
import argparse
import json
import re
import sys

import numpy as np
import parselmouth

POSTVOCALIC_R = re.compile(r"[aeiou]r+(?![aeiouy])")


def words(path: str) -> list[dict]:
    w = json.load(open(path))
    return w if isinstance(w, list) else w["words"]


def f3_low(snd: parselmouth.Sound, s: float, e: float) -> float | None:
    if e - s < 0.12:
        return None
    fm = snd.extract_part(s, e, preserve_times=True).to_formant_burg(
        time_step=0.005, max_number_of_formants=5, maximum_formant=5000)
    v = np.array([fm.get_value_at_time(3, t) for t in np.arange(s + 0.02, e - 0.02, 0.005)])
    v = v[~np.isnan(v)]
    if len(v) < 5:
        return None
    return float(np.convolve(v, np.ones(5) / 5, "valid").min())


def measure(audio: str, wpath: str, lo: float, hi: float) -> list[tuple[str, float, float]]:
    snd = parselmouth.Sound(audio)
    out = []
    for x in words(wpath):
        s, e = x.get("s", x.get("start")), x.get("e", x.get("end"))
        if s is None or e is None or not lo <= s < hi:
            continue
        w = re.sub(r"[^a-z]", "", x["w"].lower())
        if POSTVOCALIC_R.search(w):
            m = f3_low(snd, s, e)
            if m:
                out.append((w, s, m))
    return out


def summary(label: str, v: list[tuple[str, float, float]]) -> tuple[float, float]:
    a = np.array([x[2] for x in v])
    if len(a) == 0:
        sys.exit(f"{label}: no words with a post-vowel r in range")
    med, share = float(np.median(a)), float(np.mean(a < 2000))
    print(f"{label}: {len(a)} words, median F3 low {med:.0f} Hz, {share:.0%} under 2,000 Hz")
    return med, share


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("take")
    ap.add_argument("words")
    ap.add_argument("--ref", nargs=2, metavar=("AUDIO", "WORDS"))
    ap.add_argument("--from", dest="lo", type=float, default=0.0)
    ap.add_argument("--to", dest="hi", type=float, default=1e9)
    ap.add_argument("--list", action="store_true", help="print every measured word")
    a = ap.parse_args()
    v = measure(a.take, a.words, a.lo, a.hi)
    med, share = summary("take", v)
    if a.list:
        for w, s, m in v:
            print(f"  {s:7.1f}s {w:<16} {m:5.0f} Hz{'  <- non-rhotic?' if m >= 2100 else ''}")
    ok = share >= 0.70
    if a.ref:
        rmed, _ = summary("reference", measure(a.ref[0], a.ref[1], 0.0, 1e9))
        ok = ok and med - rmed <= 150
    print("PASS: American r kept" if ok else "FAIL: the r is dropped (British RP); re-take")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
