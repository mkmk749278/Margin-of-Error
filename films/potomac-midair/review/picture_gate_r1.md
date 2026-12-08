# Picture gate, round 1: `potomac-midair_review_r1_720p.mp4` (08 DEC 2026)

Rendered by run 48132981691 from `main` (18 blocks at once, the owner's 08 DEC cap), 1280×720 60 fps, 17:02.15.
Drive `potomac-midair/renders/`. **Not for the owner:** two gates fail; round 2 fixes them.

## Measured
| Check | Result | |
|---|---|---|
| Length: picture / audio / timeline | 1022.15 / 1022.15 / 1022.149 s | pass |
| Loudness (ebur128) | −14.0 LUFS, LRA 2.8 LU; mix true peak −1.40 dBTP | pass |
| Black frames (blackdetect 0.1 s) | none | pass |
| Freeze (`freezedetect n=0.002 d=1.5`, 480p) | 14:15.65–14:25.5 (9.9 s) | **FAIL** |
| `stillness_audit.py` | 14:15.75–14:25.50, two runs | **FAIL** |
| `slide_audit.py`: card share, whole film | 25% (≤ 30%) | pass |
| `slide_audit.py`: longest card run | 35 s (≤ 12 s) | **FAIL** |
| `slide_audit.py`: first real frame | 0:02 | pass |
| `slide_audit.py`: card share, first 60 s | 45% (≤ 25%) | **FAIL** |

Full table: `review/slide_audit_r1.md`.

## Why the cards
The night-scene 3D hero (the cross-section after Fig. 72), the gate board and the seat rail are lit lines on the void.
The audit counts them as cards, because 80% or more of the frame is dark desk. They are exhibits, not text panels.
But a viewer sees the same thing the audit sees: long stretches of thin lines on black. That is the pattern US and
UK viewers read as an automated video (§6.8). The gate stands.

## Issues → fixes (round 2)
| # | Time | Scene | Issue | Fix |
|---|---|---|---|---|
| 1 | 14:15–14:25 | act4 `together13` (S162–S164) | The expanded rail holds still for 10 s; pulses are too small to read as motion | A playhead sweeps the expanded board from −20 s to 0 and lands on "fifty-nine" (S164). The clock runs out on screen. |
| 2 | 0:33–0:50, first 60 s | act1 S5–S7 | 17 s of 3D on the void; the first minute is 45% card | Lift the 3D hero: city lights, river and sky lit, aircraft larger in frame. Cut S5 to a real image. |
| 3 | 1:59–2:14 | act1 S22–S24 | The ceiling and 278 ft in 3D, then the act turn | Cut the NTSB profile animation (c04_profile, the record) under S23. Lit hero for the rest. |
| 4 | 3:18–3:36 | act2 S40–S44 | The tolerance stack on the column, 18 s | Put PDF p. 152 (the Army's stack) on the desk for S42–S43. |
| 5 | 5:38–5:55 | act2 S70–S71 | The column red at −25 FT, then the act turn | Visibility-study footage (c02_vis) under S71, "the eye, and the radio". |
| 6 | 11:31–11:47 | act3 S131–S132 | Gate 6 board | NTSB animation (c04_approach) under S133's "last two minutes" lead-in. Lit hero. |
| 7 | 12:45–13:01 | act4 `key05` (KeyWave) | The 0.8 s signature on the void | Keep the profile footage live behind the wave under a lighter scrim. The real animation stays visible while the key lands. |
| 8 | 15:35–15:46 | act5 `army03` | FourLayers in red | Board-meeting footage or a report page under the layers. |
| 9 | 16:04–16:39 | act5 `open05` (S185–S188) | 35 s of the gate board with chips | Cut it up with record pages: the Reuters-reported grades stay attributed chips over p. 330's recommendations; the 10-city routes on the route map footage (c04_routes); "not yet law" on the board. |
| — | shorter runs (6–11 s) | 0:05, 2:17, 2:49, 3:02, 3:53, 6:03, 9:14, 9:48 | Under the gate | Improved by the lit hero (#2). |

## Next
Fix 1–9, re-render the changed blocks only (`blocks` + `reuse_from` 48132981691), then run the measured gate again.
After that: frames against the words (two a second), the Gemini `cut-audit`, the independent viewer and forensic
reviews, and the owner's cut gate.
