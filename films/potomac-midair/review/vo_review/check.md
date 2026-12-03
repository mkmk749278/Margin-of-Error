# Recorded takes: check (03 DEC 2026)

Owner's takes of narration v2, recorded from `vo/vo_blocks.md` in the ElevenLabs app (Marcus), uploaded 03 DEC.
Drive: `potomac-midair/vo/raw/`. Reviewed with `scripts/vo_review.py --model medium.en` (reports in this folder).

| Block | Length | Words as written | Pace | Pitch | Loudness | Voice vs batch |
|---|---|---|---|---|---|---|
| 1 | 568.5 s | 98.9% (1,512 of 1,522 heard) | 160 wpm | 93 Hz, no flat window | −25.6 LUFS, −5.2 dBTP | +0.1 st, no far stretch |
| 2 | 393.3 s | 99.8% | 152 wpm | 93 Hz, no flat window | −25.6 LUFS, −5.2 dBTP | +0.0 st, three windows at the 0.05 line (24, 54, 84 s) |

Voice total 16:02. With the real ATC audio and the holds, the film runs about 16:40 (target 14–18).

## Every flag checked
The number flags were re-transcribed with digit tokens suppressed, so the model has to write the words it hears
(`scratchpad spot.py`, medium.en):

| Where | Flag | Heard with digits suppressed | Verdict |
|---|---|---|---|
| b01 56 s | "two" → "twenty" | "call sign Pat two five" | **as written** |
| b01 73 s | "fifty" → "five thousand…" | "flight fifty three forty two" | **as written** |
| b01 80, 95, 100, 361, 461 s; b02 100, 108 s | "three" → "thirty" | "runway three three" every time | **as written** |
| b02 97, 239 s | "hundred" inserted | "eight forty six", "eight forty seven and fifty nine seconds" | **as written** (digit formatting) |
| b02 346 s | "the" doubled | "Reuters reported that the NTSB" | **as written** |
| b01 40, 48, 212, 261, 407 s | "a" → "one" | normal speech-to-text formatting | **as written** |
| b01 239, 283, 291 s | "route(s)" → "root(s)" | an American pronunciation, said consistently | **as written** |
| b01 452 s | "warn" → "one" / "won" | heard twice as "won" | **ear check** (Gemini audio-audit, then the owner): if "warn" doesn't land, regenerate that one sentence and cut it in at its pauses (§10.4) |

**Verdict:** both takes are usable. One word goes to the ear check. The next step is the Resemble Enhance A/B (§7.7a).
