# Picture gate, round 2: `potomac-midair_review_r2_720p.mp4` (09 DEC 2026)

Rendered by run 48143126510 from `main` at PR #191 (18 blocks at once), 1280×720 60 fps, 17:02.15.
Drive `potomac-midair/renders/`.

## Measured
| Check | Result | |
|---|---|---|
| Length: picture / audio / timeline | 1022.15 / 1022.15 / 1022.149 s | pass |
| Loudness (ebur128) | −14.0 LUFS; mix −1.4 dBTP (patched for the new cues, `patch_mix_sfx.py`) | pass |
| `stillness_audit.py` | 0 runs of 3 s or more (r1: the 10 s seat-board hold) | pass |
| `slide_audit.py`: card share, whole film | 21% (≤ 30%) | pass |
| `slide_audit.py`: longest card run | 12 s (≤ 12 s; r1: 35 s) | pass |
| `slide_audit.py`: first real frame | 0:02 | pass |
| `slide_audit.py`: card share, first 60 s | 35% (script line 25%) | known deviation, below |
| `sync_audit.py` | 0 fails, 953 cues (`review/sync_audit_r2.md`) | pass |
| `claims_check.py`, `text_floor.py` | pass, 0 | pass |

**The first 60 s, why it stays at 35%:**
- Frame 0 is the 3D hero carrying the thumbnail's exhibit (required by 0:07).
- 0:33 is the owner's black and silence after the shore camera (03 DEC 2026).
- 0:36–0:42 is the 75 ft best case, the promise itself, in 3D.

Everything else in the minute is now record or footage: Fig. 72, the NTSB animation, the shore camera, finding 31 and
Fig. 70. CLAUDE.md's gate has three measures (≤ 30% overall, no run over 12 s, a real image by 0:02), and all three pass.

## r1 fixes, checked in stills and in this cut
| # | Fix | Seen |
|---|---|---|
| 1 | Seat-board playhead to 20:47:59, aircraft closing beneath it (stop short of the meeting point) | 14:16–14:24, stillness 0 |
| 2 | Finding 31 on the desk for S7 | 0:43–0:48 |
| 3 | The NTSB animation's two tracks for S23–S24. The crop keeps the animation's cockpit-text panel out of frame; it cuts to the column on "feet" | 2:07–2:09 |
| 4 | p. 152, "a position error of 50 ft for an ESSS-equipped helicopter", for S44 | 3:28–3:35 |
| 5 | Visibility study from the helicopter's seat for S71 | 5:46–5:52 |
| 6 | The NTSB animation at 20:46:00 under the Act IV chip | 11:40–11:44 |
| 7 | Exhibit 23-A, PAT-25 column: "PAT [transmission interrupted by 0.8 second mic key", red | 12:56–13:00 |
| 9 | p. 331 "To the Federal Aviation Administration"; route map with the Reuters attribution chip | 16:04–16:08, 16:20–16:28 |

## Frame sweep
One frame every 4 s across the whole cut (256 frames), read at 720p. Text sits inside the safe area and nothing is clipped.
Honesty labels are on every reconstruction and illustration, and source strips are on every exhibit and clip. The
hearing shots are framed on the speaker, role only. The channel name appears only in the outro.

## Next
1. The Gemini `cut-audit` (every 720p cut).
2. Frames against the words at two a second, on the parts round 2 did not touch.
3. The independent viewer and forensic reviews (§14.3).
4. The owner's cut gate. No 4K before it.
