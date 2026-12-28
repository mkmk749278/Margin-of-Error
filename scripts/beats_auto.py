#!/usr/bin/env python3
"""Write a film's word beats: the stressed words that no shot event lands on (PLAYBOOK §10.6; the word-beat camera).

  python3 scripts/beats_auto.py films/<slug> [--max-gap 1.4]

Reads the literal wf()/wef() cues of remotion/ (as sync_audit.py does), and in every stretch longer than --max-gap seconds adds the
content word nearest its middle, until none is left; every spoken number with no cue gets one too. Writes
remotion/beats.ts with literal wf() calls, so the audit reads them. The camera accents are small: a beat never replaces a real
event on a critical word, so read the audit WITHOUT beats first (delete beats.ts) and build what the picture is missing.
"""
import argparse
import json
from pathlib import Path

from sync_audit import CUE, clean, is_metric

LIGHT = set("a an the of to in on at by for and or but that this it its is was were be been had has have he his they them their with from as so if "
            "not no what who which would could did does do then than into".split())


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("film", type=Path)
    ap.add_argument("--max-gap", type=float, default=1.4)
    a = ap.parse_args()
    t = json.loads((a.film / "vo/timing.json").read_text())
    words: dict[int, list[dict]] = {}
    for w in t["words"]:
        words.setdefault(w["s"], []).append(w)
    cued: dict[int, set[int]] = {}
    for src in sorted((a.film / "remotion").rglob("*.ts*")):
        if src.name == "beats.ts":
            continue
        for m in CUE.finditer(src.read_text()):
            sid, word, nth = int(m.group(1)), clean(m.group(2) or m.group(3)), int(m.group(4) or 0)
            hits = [k for k, w in enumerate(words.get(sid, [])) if clean(w["w"]) == word]
            if len(hits) > nth:
                cued.setdefault(sid, set()).add(hits[nth])
    beats: list[tuple[int, int]] = []
    for s in t["sentences"]:
        ws = words.get(s["id"], [])
        have = set(cued.get(s["id"], set()))

        def add(k: int) -> None:
            have.add(k)
            beats.append((s["id"], k))

        # one spoken number is one group (sync_audit.py): "one hundred and eight" needs a cue on any of its words
        groups: list[list[int]] = []
        for k in [k for k, w in enumerate(ws) if is_metric(w["w"])]:
            if groups and k - groups[-1][-1] <= 2:
                groups[-1].append(k)
            else:
                groups.append([k])
        for g in groups:
            if not have & set(range(g[0], g[-1] + 1)):
                add(g[-1])
        while True:
            marks = [(s["start"], -1)] + sorted((ws[k]["start"], k) for k in have) + [(s["end"], len(ws))]
            open_ = [(b[0] - x[0], x, b) for x, b in zip(marks, marks[1:]) if b[0] - x[0] > a.max_gap and b[1] - x[1] > 1]
            if not open_:
                break
            _, x, b = max(open_)
            mid = (x[0] + b[0]) / 2
            inside = range(x[1] + 1, b[1])
            add(min(inside, key=lambda k: abs(ws[k]["start"] - mid) + (0.6 if clean(ws[k]["w"]) in LIGHT else 0)))
    out = ["// Word beats (PLAYBOOK §10.6): the stressed words that no shot event lands on, on the measured words. On each one the whole",
           "// picture pushes in a little and settles (film.tsx, beatCamera). Written by scripts/beats_auto.py: re-run it after a scene edit.",
           "import {wf} from './timing';", "", "export const BEATS: number[] = ["]
    for sid, k in sorted(beats):
        w = clean(words[sid][k]["w"])
        nth = sum(1 for j in range(k) if clean(words[sid][j]["w"]) == w)
        out.append(f'\twf({sid}, "{w}"{f", {nth}" if nth else ""}),')
    out.append("];")
    (a.film / "remotion/beats.ts").write_text("\n".join(out) + "\n")
    print(f"{len(beats)} beats in {a.film}/remotion/beats.ts")


if __name__ == "__main__":
    main()
