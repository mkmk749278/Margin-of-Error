#!/usr/bin/env python3
"""English SRT for the Potomac midair film from its measured word times (PLAYBOOK §13.7).

  python3 films/potomac-midair/youtube/make_srt.py

Reads vo/timing.json (words with measured start/end, sentences, the six real recordings) and writes
youtube/potomac-midair.en.srt. Captions read as text, not as the narrator's script: acronyms written plainly
(N - T - S - B -> NTSB), measurements, years and counts that are evidence as digits; small counts stay words.
A replaced phrase is never split across two captions. At most 2 lines of 42 characters.
The six real recordings are captioned with the record's words: the three released DCA tower calls from the NTSB's
combined transcript (docket DCA25MA108, Exhibit 23-A, the DCA-LC tower-recording column, pp. 30 and 33), the three
hearing lines from the official hearing transcripts (the caption text in vo/timing.json), speaker marked by role.
"""
import json
import re
from pathlib import Path

FILM = Path(__file__).resolve().parents[1]
MAXC, MAXDUR = 74, 6.5

# (spoken words, caption text): longest first within a family; matched on lower-cased, punctuation-free tokens
PHRASES = [
    ("N T S B's", "NTSB's"), ("N T S B", "NTSB"), ("F A A's", "FAA's"), ("F A A", "FAA"), ("P S A", "PSA"),
    ("A D S B", "ADS-B"), ("U S", "U.S."), ("Tee-cas", "TCAS"),
    ("Pat two five", "PAT25"), ("two five, pass behind that", "two five, pass behind that"),
    ("fifty-three forty-two", "5342"), ("runway three three", "runway 33"), ("runway one", "runway 1"),
    ("Route one", "Route 1"), ("Route four", "Route 4"),
    ("twenty-ninth of January, twenty twenty-five", "29th of January, 2025"),
    ("twenty-seventh of January, twenty twenty-six", "27th of January, 2026"),
    ("seventeenth of November", "17th of November"),
    ("twenty twenty-two", "2022"), ("twenty twenty-three", "2023"), ("twenty twenty-four", "2024"),
    ("twenty twenty-five", "2025"), ("twenty twenty-six", "2026"), ("twenty twenty", "2020"),
    ("twenty thirteen", "2013"), ("twenty eighteen", "2018"), ("twenty twelve", "2012"),
    ("two thousand and seven", "2007"), ("two thousand and eight", "2008"),
    ("four thousand and sixty-seven", "4,067"), ("eight hundred and seventy-four", "874"),
    ("five hundred and twenty-three", "523"), ("three hundred and forty-eight", "348"),
    ("two hundred and seventy-eight", "278"), ("two hundred and sixty", "260"),
    ("nine hundred feet", "900 feet"), ("five hundred feet", "500 feet"), ("two hundred feet", "200 feet"),
    ("a thousand feet", "1,000 feet"), ("a hundred feet", "100 feet"), ("hundred-foot", "100-foot"),
    ("seventy-five feet", "75 feet"), ("seventy-five", "75"), ("forty-five feet", "45 feet"),
    ("fifty feet", "50 feet"), ("under two hundred", "under 200"), ("near three hundred", "near 300"),
    ("twenty to forty-five feet", "20 to 45 feet"),
    ("thirty-six an hour to thirty-two", "36 an hour to 32"), ("thirty an hour", "30 an hour"),
    ("the rate was thirty-six", "the rate was 36"), ("the thirty-two", "the 32"),
    ("Sixty-seven", "67"), ("thirteen months", "13 months"), ("seven years", "seven years"),
    ("fifty-nine seconds", "59 seconds"), ("Fifty-nine seconds", "59 seconds"),
    ("forty-eight seconds", "48 seconds"), ("Nineteen seconds", "19 seconds"), ("Twenty seconds", "20 seconds"),
    ("twenty-six seconds", "26 seconds"), ("ninety seconds", "90 seconds"),
    ("eight tenths of a second", "eight-tenths of a second"), ("six and a half nautical miles", "6.5 nautical miles"),
    ("eight forty-six", "8:46"), ("Eight forty-seven and fifty-nine seconds", "8:47 and 59 seconds"),
    ("twenty to four", "twenty to four"), ("eighteen of the", "18 of the"),
    ("Seventy-four findings", "74 findings"), ("Fifty recommendations", "50 recommendations"),
    ("Twenty-three days", "23 days"), ("Thirty-three of", "33 of"), ("eleven of", "11 of"),
    ("ten cities", "10 cities"), ("Forty-four days", "44 days"),
    ("about two hundred and seventy-eight", "about 278"),
]


def norm(w: str) -> str:
    return re.sub(r"[^\w'-]", "", w).lower()


def fits(text: str) -> bool:
    if len(text) <= 42:
        return True
    return any(max(k, len(text) - k - 1) <= 42 for k, ch in enumerate(text) if ch == " ")


def ts(x: float) -> str:
    ms = int(round(x * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


# the real recordings: (clip, [(speaker or None, text, start s, end s)]). Times measured on the master's audio
# (faster-whisper word times, 09 DEC 2026); hearing sentences between them are spread by length.
REAL = {
    "atc_advisory": [("[DCA tower]", "PAT two five, traffic just south of the Wilson Bridge is a CRJ at one thousand two hundred feet, circling runway three three.", 23.53, 28.9)],
    "atc_passbehind": [("[DCA tower]", "PAT two five, do you have that CRJ in sight?", 759.75, 761.6),
                       (None, "PAT two five, pass behind that CRJ.", 762.9, 764.85)],
    "atc_reply": [("[Helicopter, PAT25]", "PAT two five has a— aircraft in sight, request visual separation.", 783.46, 786.5),
                  ("[DCA tower]", "Vis separation.", 786.8, 787.7)],
    "hearing_mcintosh": [("[FAA acting COO, NTSB hearing]", None, 457.24, 464.19)],
    "hearing_murphy": [("[FAA visual charting manager, NTSB hearing]", None, 493.38, 506.77)],
    "hearing_adsb": [("[NTSB Chair]", "Does FAA, right now, support requiring that any newly manufactured aircraft registered in the U.S. be equipped with ADS-B In?", 644.78, 658.12),
                     ("[FAA acting COO]", "Yes, ma'am.", 659.02, 659.9)],
}


def narration_cues(t: dict) -> list:
    by_s: dict[int, list[dict]] = {}
    for w in t["words"]:
        by_s.setdefault(w["s"], []).append(w)
    phr = sorted(PHRASES, key=lambda p: -len(p[0].split()))
    cues = []
    for s in t["sentences"]:
        ws = by_s.get(s["id"], [])
        if not ws:
            continue
        toks = [w["w"] for w in ws]
        units, i = [], 0
        while i < len(toks):
            hit = None
            for spoken, text in phr:
                sp = spoken.split()
                if [norm(x) for x in toks[i:i + len(sp)]] == [norm(x) for x in sp]:
                    last = toks[i + len(sp) - 1]
                    trail = re.match(r".*?([^\w']*)$", last).group(1)
                    lead = "" if text[:1].isupper() or not toks[i][:1].isupper() else ""
                    cap = text if not toks[i][:1].isupper() else text[:1].upper() + text[1:]
                    hit = (i + len(sp), (lead + cap).replace(" ", " ") + trail)
                    break
            if hit:
                units.append((hit[1], ws[i]["start"], ws[hit[0] - 1]["end"]))
                i = hit[0]
            else:
                units.append((toks[i], ws[i]["start"], ws[i]["end"]))
                i += 1
        cur: list = []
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
        while len(cues) > 1 and len(" ".join(x[0] for x in cues[-1])) < 14 and cues[-2][-1][0][-1] not in ".?:;—" \
                and cues[-1][0][1] > cues[-2][0][1]:
            both = " ".join(x[0] for x in cues[-2] + cues[-1])
            if len(both) <= 84 and fits(both) and cues[-1][-1][2] - cues[-2][0][1] <= 7.5:
                tail = cues.pop()
                cues[-1] = cues[-1] + tail
            elif len(cues[-2]) > 2:
                cues[-1].insert(0, cues[-2].pop())
            else:
                break
    return cues


def split_text(text: str) -> list[str]:
    """Break a long recording line into caption-sized pieces at word boundaries."""
    out, cur = [], ""
    for w in text.split():
        if cur and len(cur) + 1 + len(w) > MAXC:
            out.append(cur)
            cur = w
        else:
            cur = f"{cur} {w}".strip()
    if cur:
        out.append(cur)
    return out


def recording_cues(t: dict) -> list:
    caps = {c["clip"]: c.get("caption") for c in t["clips"]}
    cues = []
    for clip, parts in REAL.items():
        for spk, text, a, b in parts:
            if text is None:  # a hearing line: the official transcript's words from timing.json
                text = caps[clip]
            pieces = split_text((spk + " " if spk else "") + text)
            total = sum(len(p) for p in pieces)
            acc = 0
            for p in pieces:
                pa = a + (b - a) * acc / total
                acc += len(p)
                cues.append([(p, pa, a + (b - a) * acc / total)])
    return cues


def main() -> int:
    t = json.load(open(FILM / "vo/timing.json"))
    cues = narration_cues(t) + recording_cues(t)
    cues.sort(key=lambda c: c[0][1])
    out = []
    for n, c in enumerate(cues, 1):
        a, b = c[0][1], c[-1][2]
        nxt = cues[n][0][1] if n < len(cues) else b + 1.0
        b = min(max(b + 0.3, a + 1.0), nxt - 0.04)
        text = " ".join(x[0] for x in c)
        if len(text) > 42:
            sp = [k for k, ch in enumerate(text) if ch == " "]
            cut = min(sp, key=lambda k: max(k, len(text) - k - 1))
            text = text[:cut] + "\n" + text[cut + 1:]
        out.append(f"{n}\n{ts(a)} --> {ts(b)}\n{text.replace(chr(160), ' ')}\n")
    p = FILM / "youtube/potomac-midair.en.srt"
    p.write_text("\n".join(out), encoding="utf-8")
    body = p.read_text()
    left = sorted(set(re.findall(r"\b(?:N T S|F A A|A D S|P S A)\b", body)))
    long_lines = [ln for ln in body.splitlines() if len(ln) > 42 and "-->" not in ln]
    print(p, len(cues), "cues · leftover spaced acronyms:", left or "none", "· lines over 42:", len(long_lines))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
