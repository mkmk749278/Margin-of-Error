# Gemini `cut-audit`, r2: our check (09 DEC 2026)

Two sources from Gemini, both read as leads (CLAUDE.md, §14.3):

- **A.** The formal `from_gemini` cut-audit, verdict **APPROVED**, with three optional polish notes.
- **B.** A follow-up answer to the owner in the Gemini app on whether US/UK viewers will hold. The owner asked because
  they watched only the first 4–5 minutes. Gemini named four retention risks.

Each point was checked against `potomac-midair_review_r2_720p.mp4` (Drive `potomac-midair/renders/`), its frames
and the code.

## A. Formal audit
| # | Gemini's point | Check | Verdict |
|---|---|---|---|
| A1 | Loudness −14.1 LUFS, −1.4 dBTP, LRA 2.8, no silences | Matches `picture_gate_r2.md` (−14.0 LUFS, −1.4 dBTP) | CONFIRMED |
| A2 | 5:46: the −25 FT readout shows "(8 m)", not "(−8 m)" | `hero.tsx:123` wraps the metres in `Math.abs`, so the minus sign is dropped. Gemini's time is wrong: 5:46 is the visibility study. The bug is real wherever the Act II column is negative. **Fixed** (minus sign kept, tsc clean). | PARTLY (bug confirmed, timestamp wrong) |
| A3 | 5:46: "OUR SUM · NTSB FIGURES" sits across the red bar | Same Act II column. Re-check in the next stills. | NOT CONFIRMED yet (to check in stills) |
| A4 | 13:21: TRAFFIC ADVISORY and TA ONLY chips cover the TWR-A transcript row | Frame 13:21: the amber chip sits on the "PAT two five you got the C-R-J in sight" row and hides half of it | CONFIRMED (fix in the next round) |
| A5 | Six recordings clean, fairness 10/10, signature moments land, ending lands | Agrees with our gate and sync audit | CONFIRMED |
| A6 | Trim the limiter by 0.2 dB at the 4K mix | Below our ceiling already. Harmless, so it goes in the master mix. | CONFIRMED (adopt) |

## B. The owner's retention question
**B1. Report-page fatigue (Gemini: 3:30–5:30, 8:30–10:30, 14:35–16:15). CONFIRMED, and worse than Gemini stated.**

Our `slide_audit.py` counts only dark cards, so it passed a cut in which **54% of all frames are a full-frame white
report page**. Measurement: frames at 1 fps, a frame counted as a page when more than 25% of its pixels have luma
above 200. The contact sheet confirms they are report pages.

| Minute | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Page share | 15% | 22% | 8% | 47% | **80%** | 60% | 57% | 72% | 60% | 67% | 73% | 72% | 48% | 62% | 60% | **82%** | 33% |

Page runs of 30 s or more:

| Run | Length |
|---|---|
| 4:37–5:13 | 36 s |
| 7:03–7:37 | 34 s |
| 8:30–9:14 | 44 s |
| 9:56–10:44 | 48 s |
| 11:01–11:31 | 30 s |
| 14:36–15:35 | 59 s |

The film goes from 8% pages in minute 2 to 80% in minute 4. That is where the owner stopped watching. It is the
"slides" failure of PLAYBOOK §6.8, in white instead of dark.

**B2. Flat narrator dynamics. PARTLY.** The voice is the channel voice, approved by our measurements and Gemini's
`audio-audit`. Re-voicing is not proportionate. Mostly the flatness shows in the page runs, where nothing else moves
either. The fix is the picture's rhythm, not the voice.

**B3. Schematic 3D models look simpler than the NTSB footage. PARTLY.** True, and they are labelled
RECONSTRUCTION. They carry the mechanism, as the rule intends (owner, 15 NOV 2026). No change.

**B4. 7:15–7:30: the 874 / 0 counters cover the report text. CONFIRMED.** Frame 7:25: both counter cards sit on
the p. 306 paragraph they quote, and so does the 227 card at 4:20. Move them off the text.

## The lesson (now in PLAYBOOK §6.8 rule 9)
The slide gate measured the wrong thing. A white report page is a real exhibit, but a wall of pages reads as a slide
deck. `slide_audit.py` now measures page frames, with three gates:

| Gate | Limit |
|---|---|
| Page share of the film | ≤ 45% |
| Longest page run | ≤ 20 s |
| Busiest minute | ≤ 60% pages |

## The owner's call (09 DEC 2026)
The owner chose "break the page wall (r3)". The narration and the audio stay locked.

| r3 change | What it does |
|---|---|
| 17 cutaways (`scenes/relief.tsx`) | NTSB footage only: the overview animation, the board meeting's staff and its presentation graphics |
| A2 | The metres readout keeps its minus sign |
| A4 | The 13:21 chips move off the TWR-A row |
| B4 | A dark band behind the 874 / 0 and 260 counters |
| Mix | 15 cut cues patched in (−14.0 LUFS, −1.4 dBTP) |
