#!/usr/bin/env python3
"""English SRT from the film's measured word times (PLAYBOOK §13.7: "English SRT from our script timing").

  python3 films/bering-air-445/youtube/make_srt.py

Reads vo/timing.json (words with measured start/end, sentences), writes youtube/bering-air-445.en.srt.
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
    ("one thousand, four hundred and sixty-four", "1,464"), ("one thousand, four hundred and sixty", "1,460"),
    ("one thousand, eight hundred and forty-two", "1,842"), ("one thousand, eight hundred and forty", "1,840"),
    ("one thousand, one hundred and sixty", "1,160"), ("one thousand, two hundred", "1,200"),
    ("nine thousand, seven hundred and ninety-eight", "9,798"), ("nine thousand and sixty-two", "9,062"),
    ("nine thousand and forty-four", "9,044"), ("nine thousand and sixty", "9,060"),
    ("eight thousand, eight hundred and seven", "8,807"), ("six thousand, two hundred and fifty", "6,250"),
    ("five thousand, five hundred", "5,500"), ("seven hundred and thirty-nine", "739"),
    ("seven hundred and thirty-six", "736"), ("two hundred and thirty-seven", "237"),
    ("five hundred and twenty", "520"), ("one hundred and twenty-six", "126"), ("one hundred and sixty", "160"),
    ("a hundred and eighteen", "118"), ("one hundred and fourteen", "114"), ("eighty pounds", "80 pounds"), ("thirty airplanes", "30 airplanes"), ("eighty-two million dollars", "$82 million"), ("twenty million", "$20 million"),
    ("eight thousand", "8,000"), ("five thousand", "5,000"), ("four thousand", "4,000"), ("one thousand", "1,000"),
    ("one thirty-five point six three", "135.63"), ("one thirty-five", "135"),
    ("nineteen eighty-nine", "1989"), ("nineteen ninety-nine", "1999"),
    ("twenty twenty-seven", "2027"), ("twenty twenty-six", "2026"), ("twenty twenty-five", "2025"),
    ("twenty twenty-four", "2024"), ("twenty twenty-two", "2022"), ("twenty twenty", "2020"),
    ("twenty nineteen", "2019"), ("twenty eighteen", "2018"), ("twenty fifteen", "2015"), ("twenty fourteen", "2014"),
    ("twenty ten", "2010"), ("four four four zero", "4440"), ("four four five", "445"), ("two-oh-eight B", "208B"),
    ("ninety-seven and a half", "97.5"), ("ninety-four", "94"), ("ninety-nine", "99"), ("ninety-two", "92"),
    ("eighty-nine", "89"), ("seventy-eight", "78"), ("fifty-four", "54"), ("thirty-five", "35"),
    ("twenty-eight", "28"), ("twenty-four", "24"), ("seventy", "70"),
    # the word aligner keeps the letters but drops the hyphens: match the letters as spoken
    ("N T S B's", "NTSB's"), ("F A A's", "FAA's"), ("N T S B", "NTSB"), ("F A A", "FAA"), ("U S", "US"),
    ("N - T - S - B's", "NTSB's"), ("F - A - A's", "FAA's"), ("N - T - S - B", "NTSB"), ("F - A - A", "FAA"), ("U - S", "US"),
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
    p = FILM / "youtube/bering-air-445.en.srt"
    p.write_text("\n".join(out), encoding="utf-8")
    left = sorted({m for m in re.findall(r"\b(?:N -? ?T -? ?S|F -? ?A -? ?A|U -? ?S)\b", p.read_text())})
    print(p, len(cues), "cues", "· leftover spaced acronyms:", left or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
