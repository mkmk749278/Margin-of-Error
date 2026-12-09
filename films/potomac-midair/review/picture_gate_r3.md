# Picture gate, round 3: `potomac-midair_review_r3_720p.mp4` (09 DEC 2026)

Why there is an r3: the r2 cut was 54% full-frame report pages, with runs up to 59 s and minute 4 at 80%. The owner
stopped watching at minute 4, and Gemini named the same spot (`review/gemini_cut-audit_r2_check.md`). The owner chose
"break the page wall". The narration and the voice are unchanged.

## How it was rendered
| Run | What it rendered |
|---|---|
| 48211218599 | All 18 blocks (batch 1) |
| 48213919879 | Blocks 14400 and 36000 (batch 2) |
| 48217432275 | Blocks 18000, 50400 and 54000 (batch 3) |

The later runs reused the earlier runs' shards for every block they did not render. Output: 1280×720 60 fps,
1022.15 s. Drive `potomac-midair/renders/`.

## Measured
| Check | r2 | r3 | |
|---|---|---|---|
| Length (picture) | 1022.15 s | 1022.15 s | pass |
| Loudness | −14.0 LUFS, −1.4 dBTP | −14.0 LUFS, −1.4 dBTP | pass |
| `stillness_audit.py` | 0 | 0 (a 3 s hold on the TCAS mount, fixed in batch 3) | pass |
| Card share, whole film | 21% | 22% | pass |
| Longest card run | 12 s | 12 s | pass |
| **Page share, whole film** (new gate) | 54% | **41%** | pass (≤ 45%) |
| **Longest page run** (new gate) | 59 s | **20 s** | pass (≤ 20 s) |
| **Busiest minute** (new gate) | 82% | **57%** (minute 4) | pass (≤ 60%) |
| Card share, first 60 s | 35% | 35% | known deviation, as in r2 |
| `sync_audit.py` | 0 fails | 0 fails, 956 cues | pass |
| `claims_check.py`, `text_floor.py` | pass | 96/96, 0 | pass |

Page share by minute, r3: 15 22 8 40 57 33 50 55 53 57 50 42 30 48 47 52 33 (%), from `review/slide_audit_r3.md`.

## What changed
- **24 cutaways** (`remotion/scenes/relief.tsx`), all NTSB public-domain footage:
  - the overview animation;
  - the board meeting's staff, framed above the placards (role only);
  - its presentation graphics, cropped onto a mount, never retyped.
- **Placement:**
  - Each cutaway sits on a sentence whose page beat is not the exhibit line.
  - A cutaway that covers an attribution chip or a number carries it.
  - No cutaway covers a highlight landing on its word.
- **Gemini r2 polish:** the metres readout keeps its minus sign; the 13:21 chips are off the TWR-A row; a dark band
  sits behind the 874 / 0 and 260 counters.
- **Mix:** 21 soft cut cues added in place (`scripts/patch_mix_sfx.py`). Drive `mix/mix.wav`; r2's mix is kept beside
  it as `mix_r2.wav`.
- **Stills:** looked at for every cutaway, at its chip moment. Crops, rail collisions and mount overlaps were fixed in
  three rounds.

## Next
1. Gemini `cut-audit` on r3.
2. Independent viewer and forensic reviews (§14.3).
3. The owner's cut gate. No 4K before it.
