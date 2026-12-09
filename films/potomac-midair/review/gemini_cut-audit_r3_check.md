# Gemini cut-audit r3: check (PLAYBOOK §14.3)

Source: `review/gemini_cut-audit_r3.md` (verdict FIX). **Its header names `potomac_r2_720p.mp4` (701 MB)**, and several
notes describe things r3 had already fixed, so Gemini most likely watched the r2 file. Each lead was therefore checked
against the **r3** cut (`potomac-midair_review_r3_720p.mp4`): frames, measured words and the code.

| # | Gemini lead | Check on r3 | Status | Fix (r4) |
|---|---|---|---|---|
| P0 | 10:58: the "Yes, ma'am." caption is drawn over the Chair's question | Frame 659.2 s: both captions on screen. Measured words: the question ends 658.12 s and "Yes" starts 659.02 s, so the timing was right; the cross-fade overlapped them by about 20 frames | CONFIRMED | `gates.tsx` `Hearing`: each caption except the last fades out 14–8 frames before its end, so it is gone before the next one fades in (all three hearing clips). Still at 658.9 s: the question has faded; at 659.5 s only the answer is on screen |
| P0 | 8:12: the charting manager's clip opens on a stray "three," | faster-whisper on the r3 mix: "Three," at 492.68–492.94 s, then "We implemented" at 493.38 s. The clip's in point (13768.97 s) was set before "We" on a wrong measurement (the `why` in `holds.json` said 13769.12) | CONFIRMED | Mix only, no frame moves: the clip's own contribution was rebuilt as `mix_film.py` lays it in (−15.5 LUFS, the same limiter and fades) and taken out of the r3 master over the clip's first 0.60 s, with a 40 ms fade back in inside the silence before "We" (gain fitted on the clip span, 1.035; what is left there is the music bed and room tone, −28 dB). Re-transcribed: the clip now opens on "We implemented". The words the caption shows were always "We implemented…", so the picture is unchanged |
| P1 | 0:49: "TRUE: ABOUT 300 FT" lasts about 1 s before the Fig. 70 page | Frames 49.5 / 49.8 / 50.1 s: the tag lands at 49.4 s, LESS THAN ZERO at 49.8 s, and the page cuts in at 50.3 s | CONFIRMED | `act1.tsx`: the 3D payoff holds into S8's first words (to `sf(8) + 34`), and the Fig. 70 page arrives at `sf(8) + 20` (about 50.9 s), well before its first cued word ("routes"). The payoff now holds about 1.5 s |
| P1 | 13:21: chips cover the TWR-A row | Fixed in r3 (chips at top 870 / 940) | NOT CONFIRMED (r2 issue) | none |
| P1 | 11:40 / 16:15: the gate board's red strike line stops before gate 6, and the dashed glidepath crosses gate labels 3–6 | Frames 700 / 975 s: the thin red line is the 3D section's Route 4 ceiling behind the board (it ends in 3D space between gates 5 and 6), and the cyan dashes are the 3D PAPI path. Neither belongs to the board | PARTLY (a background line, not a board strike line) | `gates.tsx` `GateBoard`: the section's ceiling and path are off under the board (`ceiling: 0, path: 0`). Stills at 700 / 975 s: the gates and labels stand clean |
| — | The 7:03 "348" readout sits in the bottom-right player zone | Frame 426.3 s: the readout sits bottom right over footnote 149, where the progress bar and player controls sit on a paused phone or TV | CONFIRMED | `act3.tsx`: the readout moves to the top right, over the right end of the PDARS table, which the narration doesn't point to; the highlighted 4,067 / 348 sentence stays clear |
| P1 | 12:39: the ATC call is quiet and has no caption | r3 shows the waveform card with RELEASED DCA TOWER RECORDING. The clip is laid in at −15.5 LUFS like every real recording, unaltered | NOT CONFIRMED (a judgement call; the record is played as released) | none |
| P2 | Dark-mode cards for 9:38–10:43 and 14:36–15:34 | r3's 24 cutaways already break those runs (page share 41%, longest page run 20 s) | NOT CONFIRMED on r3 | none |

## Gates after the fixes
- `tsc` clean; `sync_audit.py` 0 sentences fail (956 word cues); `claims_check.py` passed; `text_floor.py` 0.
- Sound cues re-exported (459 → 460): the Fig. 70 page's paper slide moved with it. `patch_mix_sfx.py`: −14.0 LUFS,
  −1.4 dBTP before and after.
- Re-rendered only the blocks these changes touch (0, 14400, 18000–39600, 57600); every other shard is reused from the r3 runs.

## Lesson
A clip's in point is checked with a transcription of the cut file, not only a level reading: a −45 dB reading
"before the first word" missed a whole spoken word that came before it. Logged in PLAYBOOK §12.
