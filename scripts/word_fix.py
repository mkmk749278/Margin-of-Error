#!/usr/bin/env python3
"""Apply measured hand corrections to word times after word_align.py (PLAYBOOK §10.4; Bering Air 445, 21 DEC 2026).

  python3 scripts/word_fix.py films/<slug>

Reads films/<slug>/vo/word_fix.json: a list of {"sentence": <id>, "word": <text as in timing.json>, "nth": <1-based
occurrence in that sentence, default 1>, "start": <film s>, "end": <film s>, "why": <the measurement>}, and rewrites
those words' start/end (seconds and frames at timing.json's fps) in vo/timing.json, with `fixed: true`. Run it after
every word_align.py run (word_align rewrites timing.json from scratch). A fix must name its measurement (the speech
gap from silencedetect, a Whisper word time, the loudness trace): never a guess.

Why: the forced aligner can squeeze a run of spelled letters ("N - T - S - B") or push a spoken year into the pause
after it (Bering Air 445: "twenty twenty-four" placed 1.4 s late, inside a 0.3 s silence). A number cued there would
roll after it was said.
"""
import json
import sys
from pathlib import Path


def main() -> None:
    film = Path(sys.argv[1])
    tpath, fpath = film / "vo/timing.json", film / "vo/word_fix.json"
    t, fixes = json.loads(tpath.read_text()), json.loads(fpath.read_text())
    fps = t["fps"]
    for f in fixes:
        hits = [w for w in t["words"] if w["s"] == f["sentence"] and w["w"] == f["word"]]
        n = f.get("nth", 1)
        if len(hits) < n:
            sys.exit(f"not found: sentence {f['sentence']} word {f['word']!r} #{n}")
        w = hits[n - 1]
        old = (w["start"], w["end"])
        w["start"], w["end"] = f["start"], f["end"]
        w["startFrame"], w["endFrame"] = round(f["start"] * fps), round(f["end"] * fps)
        w["fixed"] = True
        print(f"s{f['sentence']} {f['word']!r}: {old[0]:.2f}-{old[1]:.2f} -> {f['start']:.2f}-{f['end']:.2f}")
    words = t["words"]
    for a, b in zip(words, words[1:]):
        if a["s"] == b["s"] and b["start"] < a["start"]:
            sys.exit(f"order broken in sentence {a['s']}: {a['w']} {a['start']} > {b['w']} {b['start']}")
    tpath.write_text(json.dumps(t, indent=1) + "\n")
    print(f"{len(fixes)} words fixed in {tpath}")


if __name__ == "__main__":
    main()
