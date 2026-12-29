#!/usr/bin/env python3
"""Put the enhanced voice into a film whose picture is already timed on the raw takes (PLAYBOOK §7.7a).

  python3 scripts/enhanced_vo.py films/<slug> --raw DIR --enh DIR

assets/vo/film_vo.wav is stretches of the raw takes with digital silence between them (the edit holds and the hearing clips).
Each stretch is found again in its raw take by correlation and replaced with the same samples of `<take>_enh.wav`, itself first
aligned to the raw take, so every word stays on its measured frame and vo/timing.json does not change.
Writes assets/vo/film_vo_enh.wav, then checks it: a stretch that does not match its take (r < 0.98) or an enhanced stretch that
sits more than 2 ms off the raw one stops the script. To use it, keep film_vo.wav as film_vo_raw.wav and copy the new file over it.
"""
import argparse
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000


def decode(p: Path) -> np.ndarray:
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                        check=True, capture_output=True).stdout, np.float32)


def find(hay: np.ndarray, needle: np.ndarray) -> tuple[int, float]:
    """Best offset of needle in hay and the correlation there."""
    n = 1 << (len(hay) + len(needle)).bit_length()  # a power of two: odd lengths take minutes
    c = np.fft.irfft(np.fft.rfft(hay, n) * np.conj(np.fft.rfft(needle, n)), n)
    c = c[: max(1, len(hay) - len(needle) + 1)]
    e = np.concatenate([[0.0], np.cumsum(hay.astype(np.float64) ** 2)])
    norm = np.sqrt(np.maximum(e[len(needle):] - e[:-len(needle)], 1e-9) * float((needle.astype(np.float64) ** 2).sum()))
    r = c[: len(norm)] / norm[: len(c)]
    i = int(np.argmax(r))
    return i, float(r[i])


def lag(a: np.ndarray, b: np.ndarray, reach: int) -> int:
    """How many samples b runs late against a (within +-reach)."""
    n = 1 << (len(a) + len(b)).bit_length()
    c = np.fft.irfft(np.fft.rfft(b, n) * np.conj(np.fft.rfft(a, n)), n)
    k = np.concatenate([c[-reach:], c[: reach + 1]])
    return int(np.argmax(k)) - reach


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("film", type=Path)
    ap.add_argument("--raw", type=Path, required=True)
    ap.add_argument("--enh", type=Path, required=True)
    o = ap.parse_args()
    takes = []
    for p in sorted(q for q in o.raw.iterdir() if q.suffix.lower() in (".mp3", ".wav")):
        takes.append((p.stem, decode(p), decode(o.enh / f"{p.stem.removesuffix('_raw')}_enh.wav")))
    vo = decode(o.film / "assets/vo/film_vo.wav")
    # stretches: split at runs of digital silence of 0.1 s or more
    on = np.flatnonzero(vo != 0)
    cut = np.flatnonzero(np.diff(on) > SR // 10)
    spans = list(zip(np.concatenate([[on[0]], on[cut + 1]]), np.concatenate([on[cut], [on[-1]]]) + 1))
    out = np.zeros_like(vo)
    bad = 0
    take, pos = 0, 0  # the stretches run through the takes in order: look on from the last one, then in the next take
    for a, b in spans:
        seg = vo[a:b]
        r = -1.0
        for i, lo in ((take, max(0, pos - SR)), (take + 1, 0)):
            if i < len(takes) and r < 0.98 and len(takes[i][1]) - lo >= len(seg):
                win = takes[i][1][lo: lo + len(seg) + 60 * SR]
                d, q = find(win, seg)
                if q > r:
                    (name, raw, enh), at, r, best = takes[i], lo + d, q, i
        if r < 0:
            sys.exit(f"no take is long enough for the stretch at {a / SR:.2f} s")
        take, pos = best, at + len(seg)
        ref = raw[at: at + len(seg)]
        pad = SR // 250  # 4 ms: a wider search can lock on a whole pitch period (10 ms at 96 Hz) and move the voice
        l0 = max(0, at - pad)
        shift = lag(np.concatenate([np.zeros(at - l0, np.float32), ref]), enh[l0: at + len(seg) + pad], pad)
        got = enh[max(0, at + shift): at + shift + len(seg)]
        got = np.pad(got, (0, len(seg) - len(got)))
        rest = lag(ref, got, pad) / SR * 1000
        if abs(rest) > 2:
            # the enhancer changed the phase of a short stretch, so its waveform has no clear best lag: lay it where the take has it
            # and prove the place on the loudness envelope instead (5 ms steps)
            shift, got = 0, enh[at: at + len(seg)]
            got = np.pad(got, (0, len(seg) - len(got)))
            step = SR // 200
            ea, eb = (np.sqrt((x[: len(seg) // step * step].reshape(-1, step) ** 2).mean(1)) for x in (ref, got))
            rest = lag((ea - ea.mean()).astype(np.float32), (eb - eb.mean()).astype(np.float32), 8) * 5.0
        ramp = np.ones(len(seg), np.float32)
        k = min(240, len(seg) // 4)
        ramp[:k], ramp[-k:] = np.linspace(0, 1, k), np.linspace(1, 0, k)
        out[a:b] = got * ramp
        ok = r >= 0.98 and abs(rest) <= 2
        bad += not ok
        print(f"{a / SR:8.2f}-{b / SR:8.2f} s  {name}  at {at / SR:7.2f} s  r {r:.3f}  enhanced shifted {shift / SR * 1000:+.1f} ms, left {rest:+.2f} ms{'' if ok else '  FAIL'}")
    if bad:
        sys.exit(f"{bad} of {len(spans)} stretches do not match")
    dst = o.film / "assets/vo/film_vo_enh.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-c:a", "pcm_s16le", str(dst)], input=out.tobytes(), check=True)
    print(f"{len(spans)} stretches, all matched: {dst}")


if __name__ == "__main__":
    main()
