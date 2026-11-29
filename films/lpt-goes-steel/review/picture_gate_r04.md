# Picture gate, r04 720p (29 NOV 2026)

Cut: Drive `lpt-goes-steel/renders/lpt-goes-steel_cut_r04_720p.mp4` (867.6 s, 1280×720, 60 fps). Renders: run
46214398497 (whole film, `d4afa45`), then run 46218255091 (blocks 10800-12600, 14400-16200, 32400-34200, 50400-50400 at
`fa2af52`, the rest reused).

## Measured
| Check | First render | Final cut |
|---|---|---|
| stillness_audit (≥ 3 s) | 1 run: 14:21.5–14:27.3 (end card) | **0 runs** |
| slide_audit longest card run | 13 s (3:49–4:02), 12 s (9:08–9:20) | **8 s** (`slide_audit_r04.md`) |
| card share, whole film | 8% | 5% |
| first non-card frame | 0:00 | 0:00 |
| length vs timing.json | 867.6 s = 52057 frames | same |

Before render: tsc clean; ping-pong grep 0; `cam_monotone.py` 0; sync audit 0 fails; text floor 0; claims gate passes.

## Fixes between the two renders
- End card: the title pushes in and opens its tracking, the credits rise (one way).
- 3:49–4:02 domain HUD: lighter scrim, the furnace's own glow under it (as at 2:27).
- 9:08–9:20 Howard: the one-line window over a lit substation backdrop; lighter loupe vignette on a windowed page.

## Looked at
0:00–0:33 every 3 s (unchanged cold open: BPA 500 kV, title, Section VII excerpt, Fort Randall, Rodrigues by 0:30);
2:27 grain HUD; each cutaway (5:57, 6:32, 7:15, 9:41, 11:21, 11:43) with its credit strip; a page per camera
(focus 0:58, 8:49; punch 1:14, 5:42, 9:35, 11:50; loupe 5:55, 7:45, 9:14, 11:05; lamp 12:28); 3:58, 9:12, 14:24 in
the final cut. Fairness crops hold: Cliffs 02 NOV 2020 ends at "Pennsylvania and Zanesville, Ohio." in both shots;
Howard shows only "Cleveland Cliffs does not produce enough GOES for the market".

## Open
- No SFX cues on the six cutaways (mix unchanged).
- Next: owner's full-motion review; Gemini `cut-audit`. No 4K until the owner approves.
