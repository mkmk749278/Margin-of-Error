# West Reading: picture gate, 720p round 1 (reviewed 23 DEC 2026)

Cut: Drive `west-reading/renders/west-reading_r1_720p.mp4` (run 51279863107). Read: one strip of three frames per
sentence, all 161 sentences, beside the words; six frames at full size. Not a two-frames-a-second read, and the sound
was measured, not heard.

## Measured
| Check | Result | |
|---|---|---|
| Length, picture / audio | 885.42 s / 885.42 s, 53,125 frames | pass |
| Loudness | -14.0 LUFS, -1.3 dBTP | pass |
| Flash frames, black frames | 0, 0 (every frame's mean luma) | pass |
| Card share | 2%, longest run 12 s (12:18-12:30) | pass |
| Page share | 42% (was 46%), longest run 20 s | pass |
| Busiest minute, pages | 70% in minute 4; minute 5 65%, minutes 11 and 13 62% (gate 60%) | **FAIL** |
| Stillness | 3:51.75-3:55.25 (3.5 s); 14:42-14:45 is the end card | **FAIL (1)** |
| Freeze over 1.5 s | 0:28, 1:43, 2:00, 2:39, 2:49, 3:24, 3:38, 3:51 (3.6 s), 8:41, 9:36, 10:06, 14:24 | look at each |

## Picture, against the words
| # | Time | Grade | Issue | Fix | State |
|---|---|---|---|---|---|
| 1 | every 3D shot (about a third of the film) | WRONG | The ground reads as **wooden boards**: sine bands and a stretched tile. A stranger does not see "under the street" | earth with broken stones, unstretched, with relief (`tee3d.tsx` `useSoil`) | FIXED in code, stills checked |
| 2 | 2:33 | WRONG | `CHOCOLATE PIPE CONDUITS` covers the end of `PLASTIC MAIN INSIDE` | label moved below the conduits | FIXED in code |
| 3 | 7:14-7:41, 9:00, 10:03, 14:23 | WEAK | `100°F (38°C) SPEC` runs past its panel | two lines inside the panel | FIXED in code |
| 4 | 3:24, 3:33, 3:54 | WEAK | `MAX GROUND TEMP · SPEC` runs past its panel | shorter label | FIXED in code |
| 5 | 4:02-4:51 | WEAK | minute 4 is 70% pages | real footage or the hero on two sentences (49, 54) | OPEN |
| 6 | 3:48-3:55 | WEAK | still hold | a visible move on "every hour of every day" | OPEN |
| 7 | 12:12 | WRONG (tone) | the company's words about the colleagues it lost play over the broken pipes | a quiet real picture, no hardware | OPEN |
| 8 | 0:15, 1:40 | WEAK | "chocolate factory" and "Building Two exploded" show an excavation and a page; no viewer ever sees the street or the factory | licence-clean street or aftermath footage (report Figs. 1, 2, 8, 18 are third-party, not ours) | OPEN |
| 9 | 14:10-14:23 | WEAK | counter captions sit on top of the fittings | move the counters clear of the main | OPEN |
| 10 | 1:53, 4:29, 6:18, 8:41, 10:21-10:40, 10:56, 12:12, 13:29, 13:53, 14:36 | WEAK | the same wide shot of four pipes returns about ten times | vary the angle or use footage | OPEN |

Title check against the broader-packaging rule (PLAYBOOK §16): "A 100°F Gas Fitting Under a Steam Pipe" asks a stranger
to know what a gas fitting is. Offer the owner a plainer main title before 4K; the promise stays the same.

**Verdict: not ready for the owner.** Close 5-10, then round 2 at 720p.
