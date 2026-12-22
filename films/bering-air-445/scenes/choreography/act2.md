# Choreography: Act II · The Mechanism (sentences 19–41)

PLAYBOOK §10.6. Frames are the film's 60 fps, measured word starts (`vo/timing.json`); every cue in
`remotion/scenes/act2.tsx` is a literal `wf(sentence, 'word')` named in its `F` table. Regenerate after any timing
change: `python3 films/bering-air-445/scenes/choreography/act2_table.py > films/bering-air-445/scenes/choreography/act2.md`.
Gate: `scripts/sync_audit.py`, Act II 23/23 sentences pass (no uncued stretch over 1.5 s, no uncued number).

| s | Spoken trigger | Frame (offset) | On-screen state mutation | Eye target |
| :--- | :--- | :--- | :--- | :--- |
| 19 | `start` | `F5650` (+0.08 s) | the sister 208B photo (N215BA, Nome) on screen from the act turn; paper slide | the airplane |
| 19 | `built` | `F5739` (+1.57 s) | the photo's top and bottom shade lifts | the airplane |
| 20 | `textron` | `F5790` (+0.13 s) | maker chip: TEXTRON | top left |
| 20 | `two-oh-eight` | `F5831` (+0.82 s) | chip adds 208B | top left |
| 20 | `caravan` | `F5914` (+2.20 s) | chip adds · CARAVAN | top left |
| 20 | `engine` | `F5992` (+3.50 s) | ONE ENGINE callout draws to the nose cover | the nose |
| 20 | `nine` | `F6036` (+4.23 s) | bracket over the cabin windows draws | the windows |
| 20 | `seats` | `F6085` (+5.05 s) | 9 PASSENGER SEATS lands; the bracket flashes | the windows |
| 21 | `leading` | `F6168` (+0.50 s) | 3D: the camera starts its move to the right wing's leading edge | the wing |
| 21 | `wings` | `F6226` (+1.47 s) | the leading-edge panels pulse | the leading edge |
| 21 | `tail` | `F6255` (+1.95 s) | the tail's panels pulse | the tail |
| 21 | `porous` | `F6297` (+2.65 s) | the TKS panels light cyan; the camera rises over the wing | the leading edge |
| 21 | `titanium` | `F6326` (+3.13 s) | POROUS TITANIUM PANELS callout | the leading edge |
| 22 | `pump` | `F6434` (+0.17 s) | callout swaps to PUMP · TANK IN THE CARGO POD, drawn to the pod | the cargo pod |
| 22 | `pushes` | `F6458` (+0.57 s) | the panels pulse (fluid pushed) | the leading edge |
| 22 | `fluid` | `F6482` (+0.97 s) | the panels reach full glow; the camera drops toward the pod | the leading edge |
| 22 | `prevent` | `F6543` (+1.98 s) | snow begins | the wing |
| 22 | `ice` | `F6615` (+3.18 s) | the panels pulse | the leading edge |
| 23 | `n` | `F6681` (+0.25 s) | NTSB AIR-26-05 chip | top right |
| 23 | `worked` | `F6769` (+1.72 s) | chip adds · TKS ON; panels pulse | top right |
| 23 | `protected` | `F6855` (+3.15 s) | PROTECTED SURFACES callout; light ice on the unprotected surfaces | the leading edge |
| 23 | `free` | `F6925` (+4.32 s) | the panels pulse | the leading edge |
| 24 | `not` | `F7061` (+0.40 s) | cut to NASA Glenn's animation: SMALL DROPLETS chip | the droplets |
| 24 | `supercooled` | `F7119` (+1.37 s) | chip adds · INSIDE ICING CERTIFICATION | the droplets |
| 24 | `large` | `F7164` (+2.12 s) | the small-droplet chip leaves | the droplets |
| 24 | `droplets` | `F7186` (+2.48 s) | cut to the large-droplet trajectories: SLD chip | the trajectories |
| 24 | `drizzle` | `F7273` (+3.93 s) | chip adds · FREEZING DRIZZLE | the trajectories |
| 24 | `rain` | `F7336` (+4.98 s) | chip adds · FREEZING RAIN | the trajectories |
| 24 | `beyond` | `F7370` (+5.55 s) | second chip: OUTSIDE | under the first |
| 24 | `certification` | `F7428` (+6.52 s) | chip adds ICING CERTIFICATION · NTSB AIR-26-05 | under the first |
| 25 | `met` | `F7570` (+0.65 s) | cut to the FAA training film: ice and icicles on a real wing | the ice |
| 25 | `worse` | `F7617` (+1.43 s) | stamp on the ice shot | the ice |
| 26 | `two` | `F7791` (+1.05 s) | 3D ramp: the weight gauge and both limit lines draw | the gauge |
| 26 | `maximum` | `F7810` (+1.37 s) | both limit lines pulse | the gauge |
| 27 | `approved` | `F7938` (+0.82 s) | the red line pulses | the red line |
| 27 | `raised` | `F8027` (+2.30 s) | the red line starts rising from 8,807; the MAXIMUM ... STC SA01213SE plate arrives, rolling | the red line |
| 27 | `nine` | `F8066` (+2.95 s) | the plate's number rolls through 9,000 | the plate |
| 27 | `sixty-two` | `F8119` (+3.83 s) | the red line and plate land on 9,062 | the plate |
| 28 | `ice` | `F8251` (+0.63 s) | snow begins on the ramp | the airplane |
| 28 | `forecast` | `F8302` (+1.48 s) | the amber icing line pulses | the amber line |
| 28 | `airplane's` | `F8366` (+2.55 s) | the amber line pulses | the amber line |
| 28 | `handbook` | `F8394` (+3.02 s) | IN ICING plate arrives | the amber line |
| 28 | `original` | `F8445` (+3.87 s) | the amber line pulses | the amber line |
| 28 | `eight` | `F8493` (+4.67 s) | the plate's number rolls from 8,000 | the plate |
| 28 | `hundred` | `F8575` (+6.03 s) | the number reaches 8,800 | the plate |
| 28 | `seven` | `F8605` (+6.53 s) | the number lands on 8,807; · POH | the plate |
| 29 | `company` | `F8686` (+0.02 s) | source chip: COMPANY | under the amber plate |
| 29 | `staff` | `F8713` (+0.47 s) | chip adds STAFF | under the amber plate |
| 29 | `inspector` | `F8787` (+1.70 s) | chip adds · FAA INSPECTOR | under the amber plate |
| 29 | `investigators` | `F8843` (+2.63 s) | chip adds · NTSB INTERVIEWS | under the amber plate |
| 29 | `bering` | `F8903` (+3.63 s) | the amber fill appears in the gauge | the gauge |
| 29 | `flew` | `F8942` (+4.28 s) | the fill rises; the cabin load grows | the gauge |
| 29 | `higher` | `F9019` (+5.57 s) | the fill reaches 9,062; the red line pulses | the red line |
| 29 | `one` | `F9045` (+6.00 s) | the red line pulses | the red line |
| 30 | `afternoon` | `F9100` (+0.22 s) | chip: 06 FEB 2025 | top left |
| 30 | `icing` | `F9161` (+1.23 s) | chip adds ICING | top left |
| 30 | `forecast` | `F9191` (+1.73 s) | chip adds FORECAST | top left |
| 31 | `lower` | `F9299` (+0.62 s) | the amber line pulses | the amber line |
| 31 | `paperwork's` | `F9373` (+1.85 s) | the fill drops to the paper's figure; paper marker and PAPERWORK chip | the marker |
| 31 | `figure` | `F9430` (+2.80 s) | chip adds 9,044 LB | the marker |
| 31 | `two` | `F9468` (+3.43 s) | the bracket from 8,807 starts to grow; the counter starts | the bracket |
| 31 | `thirty-seven` | `F9513` (+4.18 s) | the bracket and counter land on 237 LB | the bracket |
| 31 | `over` | `F9583` (+5.35 s) | OVER lands | the counter |
| 32 | `weight` | `F9644` (+0.08 s) | cut to the flight: the airspeed tape draws down | the tape |
| 32 | `price` | `F9680` (+0.68 s) | (the tape still drawing) | the tape |
| 32 | `price` | `F9745` (+1.77 s) | the tape glows | the tape |
| 32 | `paid` | `F9788` (+2.48 s) | the tape glows | the tape |
| 32 | `airspeed` | `F9817` (+2.97 s) | the tape completes | the tape |
| 33 | `handbook` | `F9870` (+0.17 s) | label: POH · | right of the tape |
| 33 | `airplane's` | `F9933` (+1.22 s) | the tape glows | the tape |
| 33 | `stall` | `F9966` (+1.77 s) | the red stall band rises; label adds STALL | the band |
| 33 | `seventy-eight` | `F10022` (+2.70 s) | the band and label land on 78 KTS | the band |
| 33 | `level` | `F10093` (+3.88 s) | label adds · LEVEL FLIGHT | the label |
| 33 | `maximum` | `F10157` (+4.95 s) | label adds · MAX WEIGHT | the label |
| 34 | `performance` | `F10293` (+1.03 s) | chip: NTSB PERFORMANCE | below the band |
| 34 | `study` | `F10332` (+1.68 s) | chip adds STUDY | below the band |
| 34 | `almost` | `F10409` (+2.97 s) | second chip: 991 | below |
| 34 | `thousand` | `F10439` (+3.47 s) | chip adds LB | below |
| 34 | `icing` | `F10515` (+4.73 s) | chip adds OVER THE ICING LIMIT | below |
| 34 | `extra` | `F10576` (+5.75 s) | the red band glows | the band |
| 34 | `raised` | `F10621` (+6.50 s) | the band rises from 78; the bracket opens; the 78 label leaves | the band |
| 34 | `six` | `F10686` (+7.58 s) | the band and the +6 counter land (about 84) | the bracket |
| 34 | `knots` | `F10703` (+7.87 s) | KTS · ABOUT 84 lands | the bracket |
| 35 | `watches` | `F10808` (+0.78 s) | cut: new angle; the tape glows | the tape |
| 35 | `airspeed` | `F10842` (+1.35 s) | the tape glows | the tape |
| 36 | `certified` | `F10964` (+1.05 s) | chip: NTSB AIR-26-05 | right of the tape |
| 36 | `stall` | `F10999` (+1.63 s) | the red band glows | the band |
| 36 | `low` | `F11066` (+2.75 s) | the amber LAA band draws on the tape; LOW AIRSPEED AWARENESS label | the amber band |
| 36 | `awareness` | `F11117` (+3.60 s) | the band pulses; chip adds · 1.3 | the amber band |
| 37 | `ninety-seven` | `F11218` (+0.37 s) | label adds · 97 | the label |
| 37 | `half` | `F11270` (+1.23 s) | label adds .5 | the label |
| 37 | `give` | `F11324` (+2.13 s) | label adds ± | the label |
| 37 | `two` | `F11359` (+2.72 s) | label adds 2.2 KTS | the label |
| 37 | `sounds` | `F11409` (+3.55 s) | the horn glyph arrives | the panel glyphs |
| 37 | `horn` | `F11473` (+4.62 s) | the horn glyph beeps intermittently | the horn glyph |
| 37 | `light` | `F11544` (+5.80 s) | the annunciator arrives and flashes amber and white | the annunciator |
| 37 | `panel` | `F11570` (+6.23 s) | PANEL LIGHT label | the annunciator |
| 37 | `disconnects` | `F11618` (+7.03 s) | the AP glyph arrives | the AP glyph |
| 37 | `autopilot` | `F11664` (+7.80 s) | AP struck through; AUTOPILOT OFF | the AP glyph |
| 38 | `fixed` | `F11792` (+1.10 s) | cut: the LAA band bracket-locks; FIXED label | the amber band |
| 39 | `stall` | `F11881` (+0.20 s) | the red band glows | the band |
| 39 | `moves` | `F11960` (+1.52 s) | the band falls to 78 (weight off); 78 → ABOUT 84 KTS chip | the band |
| 39 | `weight` | `F12001` (+2.20 s) | the band climbs back to about 84; chip adds · NTSB | the band |
| 40 | `six` | `F12054` (+0.12 s) | the six-knot bracket and 6 KTS OF MARGIN | the bracket |
| 40 | `margin` | `F12093` (+0.77 s) | the bracket glows | the bracket |
| 40 | `gone` | `F12137` (+1.50 s) | the bracket turns red; · TO WEIGHT | the bracket |
| 40 | `warning` | `F12209` (+2.70 s) | the amber band pulses | the amber band |
| 40 | `hands` | `F12243` (+3.27 s) | chip: AUTOPILOT OFF | above the amber band |
| 40 | `airplane` | `F12269` (+3.70 s) | the 99 line draws across the tape | the 99 line |
| 40 | `pilot` | `F12330` (+4.72 s) | chip adds → PILOT | the chip |
| 40 | `ninety-nine` | `F12369` (+5.37 s) | chip adds · 99 KTS · FLIGHT 445 · NTSB; the line flashes | the 99 line |
| 41 | `now` | `F12444` (+0.05 s) | the picture starts to dim | the tape |
| 41 | `paper` | `F12480` (+0.65 s) | the dim completes into the act turn | the tape |
