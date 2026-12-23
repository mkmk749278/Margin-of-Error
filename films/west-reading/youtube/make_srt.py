#!/usr/bin/env python3
"""English SRT from the film's measured word times (PLAYBOOK §13.7: "English SRT from our script timing").

  python3 films/west-reading/youtube/make_srt.py

Reads vo/timing.json (words with measured start/end, sentences), writes youtube/west-reading.en.srt.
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
    ("six hundred and seventeen thousand", "617,000"), ("eighty-six thousand", "86,000"), ("six thousand", "6,000"),
    ("forty-four thousand dollars", "$44,000"), ("two point six million dollars", "$2.6 million"),
    ("two hundred and thirty-seven degrees Fahrenheit", "237°F"), ("one hundred degrees Fahrenheit", "100°F"), ("a hundred degrees", "100 degrees"),
    ("twenty-seven to forty degrees", "27 to 40 degrees"), ("at forty and at sixty degrees", "at 40 and at 60 degrees"),
    ("nine pounds per square inch", "9 pounds per square inch"), ("Fifteen inches", "15 inches"), ("fifteen inches", "15 inches"), ("fifteen inches", "15 inches"),
    ("four forty-two", "4:42"), ("four forty-seven", "4:47"), ("four fifty-three", "4:53"), ("four fifty-four", "4:54"), ("four fifty-five", "4:55"),
    ("five nineteen", "5:19"), ("five thirty", "5:30"), ("six fifteen", "6:15"), ("thirteen minutes", "13 minutes"), ("forty feet", "40 feet"),
    ("March twenty-fourth twenty twenty-three", "March 24, 2023"),
    ("twenty twenty-six", "2026"), ("twenty twenty-five", "2025"), ("twenty twenty-three", "2023"), ("twenty twenty-one", "2021"),
    ("nineteen eighty-two", "1982"), ("nineteen eleven", "1911"), ("nineteen sixty-eight", "1968"), ("nineteen ninety-eight", "1998"),
    ("nineteen sixties", "1960s"), ("nineteen eighties", "1980s"), ("two thousand two", "2002"), ("two thousand seven", "2007"),
    ("thirty-four", "34"), ("Osha", "OSHA"),
    ("N T S B's", "NTSB's"), ("N T S B", "NTSB"), ("U G I's", "UGI's"), ("U G I", "UGI"), ("R M Palmer", "R.M. Palmer"),
    ("N - T - S - B's", "NTSB's"), ("U - G - I's", "UGI's"), ("N - T - S - B", "NTSB"), ("U - G - I", "UGI"), ("R - M Palmer", "R.M. Palmer"),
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
                    hit = (i + len(sp), text + trail)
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
        out.append(f"{n}\n{ts(a)} --> {ts(b)}\n{text}\n")
    p = FILM / "youtube/west-reading.en.srt"
    p.write_text("\n".join(out), encoding="utf-8")
    left = sorted({m for m in re.findall(r"\b(?:N -? ?T -? ?S|F -? ?A -? ?A|U -? ?S)\b", p.read_text())})
    print(p, len(cues), "cues", "· leftover spaced acronyms:", left or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
