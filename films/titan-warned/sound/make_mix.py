#!/usr/bin/env python3
"""Rebuild the timed parts of sound/mix.json (clips, music, silences) from vo/timing.json, so a re-take only needs a re-run.

  python3 films/titan-warned/sound/make_mix.py
"""
import json
from pathlib import Path

FILM = Path(__file__).resolve().parents[1]
MIX = FILM / "sound/mix.json"
m = json.loads(MIX.read_text())
t = json.loads((FILM / "vo/timing.json").read_text())
S = {s["id"]: s for s in t["sentences"]}
D = t["duration"]

# (track, first sentence, level, fade in, why); each track runs until the next one starts
SECTIONS = [
    ("fx07_evidence", 0, -26, 3, "open and Act I: the man, the warning, the email"),
    ("fx02_mechanism", 10, -25, 4, "the seat, the depth, the layers, the first hull"),
    ("fx09_aftermath", 26, -26, 3, "what he warned of; he is fired"),
    ("fx03_boardroom", 32, -25, 4, "the complaint and the email, up to the empty slot"),
    ("fx09_aftermath", 52, -26, 3, "the letter he was sent"),
    ("fx02_mechanism", 55, -26, 4, "the rule, the label, the reservist"),
    ("fx03_boardroom", 76, -25, 4, "the lawsuit, the pile, the settlement"),
    ("fx04_cascade", 91, -26, 4, "the crack, the second hull, the loud bang"),
    ("fx08_countdown", 118, -27, 3, "the last dive; stops at 'failed'"),
    ("fx09_aftermath", 125, -27, 5, "the investigator, what the reports say"),
    ("fx05_verdict", 138, -25, 3, "each side, the mailbox today"),
    ("fx10_signoff", 146, -25, 4, "the bridge and the end screen"),
]

# the reservist's microphone is thinner than the others, so the same loudness reads quieter (forensic A2, Gemini 28 DEC 2026)
LUFS = {"M1": -12.3}
# act turns: the music leaves for a breath, only the room stays (last sentence of the act)
TURNS = [31, 54, 75, 90, 117, 127]


def main() -> None:
    m["_doc"] = (f"Mix plan for scripts/mix_film.py (PLAYBOOK §12); clips, music and silences are written by make_mix.py from vo/timing.json (film {D:.2f} s). "
                 "Music is silent under every hearing clip (real testimony), after 'This one was not', from 'failed' to the last of the five names, and after "
                 "'May have'; the room tone stays, so there is never digital silence. No effect sits on the implosion.")
    m["clips"] = [{"file": c["file"], "frame": c["startFrame"], "lufs": LUFS.get(c["clip"], -14.3)} for c in t["clips"]]
    failed = next(w for w in t["words"] if w["s"] == 118 and w["w"].startswith("failed"))
    quiet = [(c["start"] - 0.3, c["end"] + 0.3, f"real testimony, clip {c['clip']}") for c in t["clips"]]
    quiet += [(S[51]["end"], S[52]["start"] - 0.1, "signature: after 'This one was not'"),
              (failed["start"], S[125]["start"] - 0.5, "the hull fails; the five names"),
              (S[137]["end"], S[138]["start"] - 0.1, "after 'May have'")]
    quiet += [(S[i]["end"] + 0.1, S[i + 1]["start"] - 0.1, "act turn") for i in TURNS]
    m["room"]["rms_db"] = -42  # -31 read as music under the witnesses (forensic A1); -42 is a room, never digital silence
    m["music_duck_db"] = 10
    m["silences"] = [{"start": round(a, 2), "end": round(b, 2), "why": w} for a, b, w in sorted(quiet)]
    starts = [1.0] + [S[s[1]]["start"] - 1.0 for s in SECTIONS[1:]]
    m["music"] = []
    for i, (track, first, rms, fade, why) in enumerate(SECTIONS):
        end = starts[i + 1] + 3.0 if i + 1 < len(SECTIONS) else D - 0.01
        if first == 118:
            end = failed["end"]
        m["music"].append({"file": f"assets/music/{track}.wav", "start": round(starts[i], 2), "end": round(end, 2), "rms_db": rms,
                           "fade_in": fade, "fade_out": 4, "why": why})
    MIX.write_text(json.dumps(m, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(m['clips'])} clips, {len(m['music'])} music cues, {len(m['silences'])} silences, film {D:.2f} s")


if __name__ == "__main__":
    main()
