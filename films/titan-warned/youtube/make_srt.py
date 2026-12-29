#!/usr/bin/env python3
"""English SRT from the film's measured word times (PLAYBOOK §13.7: "English SRT from our script timing").

  python3 films/titan-warned/youtube/make_srt.py

Reads vo/timing.json (words with measured start/end, sentences), writes youtube/titan-warned.en.srt.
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
    ('three hundred and eighty', '380'),
    ('twenty thirteen', '2013'),
    ('sixty-one', '61'),
    ('seventy-seven', '77'),
    ('fifty-eight', '58'),
    ('forty-eight', '48'),
    ('And Suleman Dawood, nineteen', 'And Suleman Dawood, 19'),
    ('about a hundred and five thousand dollars', 'about $105,000'),
    ('about eleven thousand feet', 'about 11,000 feet'),
    ('a hundred and fifty feet', '150 feet'),
    ('February twenty-sixth, twenty eighteen', 'February 26, 2018'),
    ('June eighteenth, twenty twenty-three', 'June 18, 2023'),
    ('twenty eighteen', '2018'),
    ('one hundred and five thousand one hundred and twenty-nine dollars', '$105,129'),
    ('three thousand nine hundred and thirty-nine metres', '3,939 metres'),
    ('more than three thousand three hundred metres', 'more than 3,300 metres'),
    ('nearly thirteen thousand feet', 'nearly 13,000 feet'),
    ('twelve thousand three hundred feet', '12,300 feet'),
    ('eleven thousand feet', '11,000 feet'),
    ('twelve thousand feet', '12,000 feet'),
    ('one hundred and fifty feet', '150 feet'),
    ('five million dollars', '$5 million'),
    ('On the eighteenth of June twenty twenty-three', 'On June 18, 2023'),
    ('On the twenty-sixth of February twenty eighteen', 'On February 26, 2018'),
    ('on the sixth of February', 'on February 6'),
    ('at one forty-four in', 'at 1:44 in'),
    ('twenty-six parts', '26 parts'),
    ('fifty-four places', '54 places'),
    ('thirteen times', '13 times'),
    ('Twenty days', '20 days'),
    ('dive eighty', 'dive 80'),
    ('Eleven months', '11 months'),
    ('twenty twelve', '2012'),
    ('twenty seventeen', '2017'),
    ('twenty nineteen', '2019'),
    ('twenty twenty-one', '2021'),
    ('twenty twenty-two', '2022'),
    ('twenty twenty-three', '2023'),
    ('twenty twenty-four', '2024'),
    ('twenty twenty-six', '2026'),
    ('twenty twenty', '2020'),
    ('Mr. Rush', 'Mr.\u00a0Rush'),  # never split across two captions or two lines
    ('Osha', 'OSHA'),
    ('N T S B', 'NTSB'),
    ('N - T - S - B', 'NTSB'),
    ('Cyclops One', 'Cyclops 1'),
]
# the hearing clips: (clip, frames after its start, words as said); the same words the film shows on screen
HEARD = [
    ("L0", 6, "LOCHRIDGE: The US Coast Guard has also been notified of your complaint."),
    ("M1", 2, "FORMER RESERVIST: That if the Coast Guard became a problem…"), ("M1", 108, "…that he would buy himself a congressman and make it go away."),
    ("L2", 10, "LOCHRIDGE: I will investigate your complaint as quickly as I can."), ("L2", 270, "Please note that at this time, I have 11 cases that are older than yours."),
    ("L4", 4, "LOCHRIDGE: …that we will deal with that on your behalf."), ("L4", 213, "They will pass all the information on to the Coast Guard."),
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
    clip = {c["clip"]: c for c in t["clips"]}
    for k, (name, off, text) in enumerate(HEARD):
        a = (clip[name]["startFrame"] + off) / t["fps"]
        b = (clip[name]["startFrame"] + HEARD[k + 1][1]) / t["fps"] - 0.35 if k + 1 < len(HEARD) and HEARD[k + 1][0] == name else clip[name]["endFrame"] / t["fps"]
        cues.append([(text, a, b)])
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
        out.append(f"{n}\n{ts(a)} --> {ts(b)}\n{text}\n")
    p = FILM / "youtube/titan-warned.en.srt"
    p.write_text("\n".join(out), encoding="utf-8")
    left = sorted({m for m in re.findall(r"\b(?:N -? ?T -? ?S|F -? ?A -? ?A|U -? ?S)\b", p.read_text())})
    print(p, len(cues), "cues", "· leftover spaced acronyms:", left or "none")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
