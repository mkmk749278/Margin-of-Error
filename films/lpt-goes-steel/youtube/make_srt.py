#!/usr/bin/env python3
"""English SRT from the film's measured word times (PLAYBOOK §13.7: "English SRT from our script timing").

  python3 films/lpt-goes-steel/youtube/make_srt.py

Reads vo/timing.json (words with measured start/end, sentences), writes youtube/lpt-goes-steel.en.srt.
Captions read as text, not as the narrator's script: acronyms written plainly (N - T - S - B -> NTSB) and the common
figures as digits. A replaced phrase is never split across two captions. At most 2 lines of 42 characters.
"""
import json
import re
from pathlib import Path

FILM = Path(__file__).resolve().parents[1]
MAXC, MAXDUR = 78, 6.5

# (spoken words, caption text): longest first
PHRASES = [
    ("U S", "US"), ("H D", "HD"),
    ("four thousand nine hundred and six thousand seven hundred and ninety-nine", "4,900 and 6,799"),
    ("nine hundred and fourteen and nine hundred and twenty millimeters", "914 and 920 millimeters"),
    ("nine hundred and twenty millimeters", "920 millimeters"), ("Nine hundred and twenty", "920"),
    ("nine hundred and thirty-two", "932"),
    ("one hundred and fifty and four hundred tons", "150 and 400 tons"),
    ("one thousand four hundred tons", "1,400 tons"),
    ("four hundred and fifty-seven million dollars", "$457 million"), ("one hundred and fifty million", "$150 million"),
    ("two hundred million", "$200 million"), ("two-hundred-million-dollar", "$200 million"),
    ("seventy-five million dollars", "$75 million"),
    ("One hundred and twenty-six million dollars", "$126 million"), ("Five hundred and twenty-four million", "$524 million"),
    ("twenty-two million dollars", "$22 million"), ("one hundred and sixty-seven million", "$167 million"),
    ("one to two billion dollars", "$1 to $2 billion"), ("two billion dollars", "$2 billion"),
    ("four hundred and seven", "407"), ("six hundred and seventeen", "617"), ("One hundred and thirty-seven", "137"),
    ("six hundred and fifty percent", "650 percent"), ("six hundred degrees", "600 degrees"),
    ("fourteen point five percent", "14.5 percent"), ("one point zero one", "1.01"),
    ("fifty-two percent", "52 percent"), ("forty-five", "45"), ("seventy-five percent", "75 percent"),
    ("twenty-five percent", "25 percent"), ("fifty percent", "50 percent"), ("ninety percent", "90 percent"),
    ("thirty-eight to forty years", "38 to 40 years"), ("forty years", "40 years"),
    ("two thirty-two", "232"), ("sixty cycles", "60 cycles"),
    ("twenty twenty-two and twenty twenty-four", "2022 and 2024"),
    ("twenty twenty-eight", "2028"), ("twenty twenty-six", "2026"), ("twenty twenty-five", "2025"),
    ("twenty twenty-four", "2024"), ("twenty twenty-three", "2023"), ("twenty twenty", "2020"),
    ("twenty thirty", "2030"), ("twenty nineteen", "2019"), ("twenty eighteen", "2018"), ("twenty fifteen", "2015"),
    ("twenty fourteen", "2014"), ("twenty eleven", "2011"),
]


def norm(w: str) -> str:
    return re.sub(r"[^\w'-]", "", w).lower()


def fits(text: str) -> bool:
    """True when the text fits two lines of at most 42 characters, split at a space."""
    if len(text) <= 42:
        return True
    return any(max(k, len(text) - k - 1) <= 42 for k, ch in enumerate(text) if ch == " ")


def main() -> int:
    t = json.load(open(FILM / "vo/timing.json"))
    words = t["words"]
    by_s: dict[int, list[dict]] = {}
    for w in words:
        by_s.setdefault(w["s"], []).append(w)
    cues = []
    for s in t["sentences"]:
        ws = by_s.get(s["id"], [])
        if not ws:
            continue
        toks = [w["w"] for w in ws]
        # protected spans: [i, j) of a phrase, with its caption text
        spans: dict[int, tuple[int, str]] = {}
        i = 0
        while i < len(toks):
            hit = None
            for spoken, text in PHRASES:
                sp = spoken.split()
                if [norm(x) for x in toks[i:i + len(sp)]] == [norm(x) for x in sp]:
                    trail = re.match(r".*?([^\w]*)$", toks[i + len(sp) - 1]).group(1)
                    hit = (i + len(sp), text.replace(" ", "\u00a0") + trail)  # never split a figure across lines
                    break
            if hit:
                spans[i] = hit
                i = hit[0]
            else:
                i += 1
        units = []  # (text, start, end)
        i = 0
        while i < len(toks):
            if i in spans:
                j, text = spans[i]
                units.append((text, ws[i]["start"], ws[j - 1]["end"]))
                i = j
            else:
                units.append((toks[i], ws[i]["start"], ws[i]["end"]))
                i += 1
        cur: list[tuple[str, float, float]] = []
        for u in units:
            text = " ".join(x[0] for x in cur + [u])
            if cur and (len(text) > MAXC or u[2] - cur[0][1] > MAXDUR):
                cues.append(cur)
                cur = []
            cur.append(u)
            if re.search(r"[.?:;—]$", u[0]) and len(" ".join(x[0] for x in cur)) > 30:
                cues.append(cur)
                cur = []
        if cur:
            cues.append(cur)
        # no one-word tail on screen for a second: merge it back if two lines still fit, else move a word down
        while len(cues) > 1 and cues[-1] and cues[-2] and cues[-1][0][1] > cues[-2][0][1] and \
                len(" ".join(x[0] for x in cues[-1])) < 14 and cues[-2][-1][0][-1] not in ".?:;—":
            both = " ".join(x[0] for x in cues[-2] + cues[-1])
            if len(both) <= 84 and fits(both) and cues[-1][-1][2] - cues[-2][0][1] <= 7.5:
                tail = cues.pop()
                cues[-1] = cues[-1] + tail
            elif len(cues[-2]) > 2:
                cues[-1].insert(0, cues[-2].pop())
            else:
                break
    # the House hearing clips (13 SEP 2023): the words as heard, as shown on screen, across each clip's play time,
    # the witness named on the first line of each clip
    for c in t["clips"]:
        name = c.get("lower_third", {}).get("name", "").title()
        text = " ".join(c["caption"]).replace("\u2019", "'")
        if name:
            text = f"[{name}] " + text
        toks = text.split()
        n = max(1, -(-len(text) // MAXC))
        per = -(-len(toks) // n)
        dur = c["end"] - c["start"]
        for k in range(n):
            part = toks[k * per:(k + 1) * per]
            if part:
                t0 = c["start"] + dur * k / n
                cues.append([(" ".join(part), t0, c["start"] + dur * (k + 1) / n - 0.3)])
    cues.sort(key=lambda c: c[0][1])
    out = []
    for n, c in enumerate(cues, 1):
        a, b = c[0][1], c[-1][2]
        nxt = cues[n][0][1] if n < len(cues) else b + 1.0
        b = min(max(b + 0.3, a + 1.0), nxt - 0.04)
        text = " ".join(x[0] for x in c)
        if len(text) > 42:
            # the space nearest the middle, so both lines are as even as they can be
            sp = [k for k, ch in enumerate(text) if ch == " "]
            cut = min(sp, key=lambda k: max(k, len(text) - k - 1))
            text = text[:cut] + "\n" + text[cut + 1:]
        ts = lambda x: f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}"
        out.append(f"{n}\n{ts(a)} --> {ts(b)}\n{text.replace(chr(160), ' ')}\n")
    p = FILM / "youtube/lpt-goes-steel.en.srt"
    p.write_text("\n".join(out), encoding="utf-8")
    left = sorted({m for m in re.findall(r"\b(?:U -? ?S|H -? ?D)\b", p.read_text())})
    print(p, len(cues), "cues", "· leftover spaced acronyms:", left or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
