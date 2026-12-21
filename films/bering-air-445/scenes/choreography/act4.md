# Choreography: Act IV · The Cascade (sentences 115–135)

PLAYBOOK §10.6. Frames are the film's 60 fps, measured word starts (`vo/timing.json`); every cue in
`remotion/scenes/act4.tsx` is a literal `wf(sentence, 'word')` named in its `F` table. Regenerate after any timing
change: `python3 films/bering-air-445/scenes/choreography/act4_table.py > films/bering-air-445/scenes/choreography/act4.md`.
Gate: `scripts/sync_audit.py`, Act IV 21/21 sentences pass (no uncued stretch over 1.5 s, no uncued number).

| s | Spoken trigger | Frame (offset) | On-screen state mutation | Eye target |
| :--- | :--- | :--- | :--- | :--- |
| 115 | `flight` | `F37130` (+0.15 s) | the ground track (NTSB fig. 1) on its mount; the ring on Unalakleet flashes; the departure card arrives | PAUN, right of the figure |
| 115 | `five` | `F37195` (+1.23 s) | the cyan leg starts west from PAUN | the track |
| 116 | `autopilot` | `F37273` (+0.27 s) | cut to hero 1 in flight (RECONSTRUCTION); AUTOPILOT ON arrives; relay click | top right chip |
| 116 | `engaged` | `F37316` (+0.98 s) | the chip completes: 14:38:58 | chip |
| 116 | `takeoff` | `F37399` (+2.37 s) | · TAKEOFF ABOUT 14:37 joins the chip | chip |
| 116 | `climbed` | `F37481` (+3.73 s) | ALT plate arrives at 1,600 FT (the 1439 radio call) and rolls | ALT readout |
| 116 | `eight` | `F37520` (+4.38 s) | ALT lands 8,000 FT; 2,438 M · LEVEL ABOUT 14:49 | ALT readout |
| 116 | `feet` | `F37557` (+5.00 s) | the climb pitch eases toward cruise | the airplane |
| 117 | `climb` | `F37623` (+0.45 s) | the difference strip arrives, bottom left | strip |
| 117 | `cruise` | `F37650` (+0.90 s) | pitch settles to cruise (0.5°) | the airplane |
| 117 | `performance` | `F37700` (+1.73 s) | the strip line starts drawing from 14:38, flat on 0 | strip line |
| 117 | `model` | `F37791` (+3.25 s) | the dashed model line pulses | strip zero line |
| 117 | `matched` | `F37765` (+2.82 s) | MATCHED arrives (cyan) | chip under the airplane |
| 117 | `clean` | `F37825` (+3.82 s) | · CLEAN WING joins | chip |
| 117 | `ice` | `F37913` (+5.28 s) | · NO ICE joins, then · NTSB 1.6 | chip |
| 118 | `descent` | `F37973` (+0.35 s) | cut to the rear three-quarter; the airplane noses down to -3° | the airplane |
| 118 | `controller` | `F38019` (+1.12 s) | the Nome airport card arrives, its runways faint (by heading, not to scale) | card, top right |
| 118 | `advised` | `F38050` (+1.63 s) | 15:12 lands in the card | card header |
| 118 | `runways` | `F38110` (+2.63 s) | 3/21 and 10/28 draw | card |
| 118 | `nome` | `F38146` (+3.23 s) | NOME · PAOM lights | card header |
| 118 | `close` | `F38175` (+3.72 s) | amber crosses on both runways | card |
| 118 | `arrival` | `F38290` (+5.63 s) | 10/28 turns cyan (the arrival runway) | card |
| 118 | `reopen` | `F38356` (+6.73 s) | the cross on 10/28 halves | card |
| 118 | `fifteen` | `F38443` (+8.18 s) | · 10–15 MIN lands | card |
| 118 | `deicing` | `F38212` (+4.33 s) | BOTH CLOSED · DEICING | card |
| 118 | `ten` | `F38415` (+7.72 s) | 10/28 REOPENS · 10– | card |
| 119 | `controller` | `F38529` (+0.20 s) | ATC tag arrives | tag under the card |
| 119 | `pilot` | `F38597` (+1.33 s) | → 445 · ABOUT 15:14 joins | tag |
| 119 | `slow` | `F38633` (+1.93 s) | AIRSPEED ABOUT 160 KTS; the cloud starts streaming past more slowly | tag; background |
| 119 | `bit` | `F38682` (+2.75 s) | the slowing completes | background |
| 119 | `wanted` | `F38720` (+3.38 s) | · NTSB 1.1 joins the airspeed tag | tag |
| 119 | `arriving` | `F38788` (+4.52 s) | 10/28 pulses | card |
| 119 | `reopened` | `F38853` (+5.60 s) | 10–15 MIN glows | card |
| 120 | `reduced` | `F38952` (+0.68 s) | cut to hero 2, the trace; POWER 688 → 290 HP note; clock 15:14:00 | the trace head |
| 121 | `airspeed` | `F39033` (+0.13 s) | the readout glows | readout |
| 121 | `fell` | `F39064` (+0.65 s) | the head ring pulses as the line falls | head |
| 121 | `sixty` | `F39153` (+2.13 s) | readout glow on 160 | readout |
| 121 | `knots` | `F39173` (+2.47 s) | readout glow | readout |
| 121 | `fourteen` | `F39262` (+3.95 s) | the head lands on 114 at 15:14:55 | head and readout |
| 122 | `descending` | `F39367` (+0.73 s) | ALT box opens with ↓ | ALT box |
| 122 | `six` | `F39415` (+1.53 s) | ALT 6,··· | ALT box |
| 122 | `fifty` | `F39496` (+2.88 s) | ALT lands 6,250 FT | ALT box |
| 122 | `something` | `F39563` (+4.00 s) | SLD ICING (EST.) note | the 15:14:55 point |
| 122 | `changed` | `F39589` (+4.43 s) | head ring pulses; clock 15:15:02 | head |
| 123 | `angle` | `F39661` (+0.27 s) | cut to the difference strip, full frame | strip |
| 123 | `angle` | `F39742` (+1.62 s) | the wing glyph arrives (top right) | glyph |
| 123 | `wing` | `F39786` (+2.35 s) | the wing section fills | glyph |
| 123 | `oncoming` | `F39821` (+2.93 s) | the oncoming-air arrows draw; the angle arc | glyph |
| 123 | `began` | `F39891` (+4.10 s) | amber marker at about 15:15 · 6,250 FT | strip |
| 123 | `half` | `F39955` (+5.17 s) | the line steps to +0.5° (stamp) | strip step |
| 123 | `above` | `F40003` (+5.97 s) | +0.5° glows | step label |
| 123 | `model` | `F40059` (+6.90 s) | the zero (model) line pulses; the line runs to 15:20 | strip |
| 124 | `n` | `F40120` (+0.33 s) | the source line flashes | source |
| 124 | `small` | `F40191` (+1.52 s) | the 15:15 marker pulses | strip |
| 124 | `difference` | `F40212` (+1.87 s) | marker and +0.5° pulse together | strip |
| 124 | `result` | `F40269` (+2.82 s) | cut to the NTSB photograph of the fin (fig. 9), PHOTOGRAPHED AFTER THE ACCIDENT | photo |
| 124 | `ice` | `F40311` (+3.52 s) | ICE | chip, bottom left |
| 124 | `surfaces` | `F40410` (+5.17 s) | amber ring on the iced beacon base | the beacon |
| 124 | `unprotected` | `F40371` (+4.52 s) | · UNPROTECTED SURFACE | chip |
| 125 | `added` | `F40510` (+0.68 s) | back to the trace; POWER UP note | the 15:16 point |
| 125 | `airspeed` | `F40578` (+1.82 s) | readout glow | readout |
| 125 | `recovered` | `F40603` (+2.23 s) | head ring pulses | head |
| 125 | `one` | `F40666` (+3.28 s) | readout glow | readout |
| 125 | `twentysix` | `F40698` (+3.82 s) | the head lands on 126 (the hollow point: the record gives no time) | head |
| 126 | `four` | `F40871` (+1.45 s) | ALT → 4,000 FT (amber, the target) | ALT box |
| 126 | `reduced` | `F40948` (+2.73 s) | POWER CUT AGAIN note; clock 15:18:16 | the 15:18:16 point |
| 126 | `second` | `F41007` (+3.72 s) | relay click (sound) |  |
| 127 | `leveled` | `F41118` (+0.85 s) | LEVEL 4,000 FT note; clock 15:19:24 | the 15:19:24 point |
| 127 | `off` | `F41139` (+1.20 s) | ALT 4,000 FT · LEVEL | ALT box |
| 127 | `found` | `F41223` (+2.60 s) | NTSB FINDING 10 under the marker | marker |
| 127 | `not` | `F41281` (+3.57 s) | dashed amber marker at the level-off: NO POWER INCREASE AT LEVEL-OFF | marker |
| 127 | `time` | `F41365` (+4.97 s) | the marker pulses | marker |
| 127 | `attention` | `F41468` (+6.68 s) | both chips glow amber | chips |
| 127 | `possibly` | `F41411` (+5.73 s) | two task chips arrive dim: TKS DEICING SYSTEM, APPROACH · RWY 28 | chips |
| 127 | `divided` | `F41508` (+7.35 s) | an amber divider splits them | chips |
| 127 | `deicing` | `F41567` (+8.33 s) | TKS DEICING SYSTEM lights | chip 1 |
| 127 | `approach` | `F41641` (+9.57 s) | APPROACH · RWY 28 lights | chip 2 |
| 128 | `falling` | `F41771` (+1.25 s) | chips leave; head ring pulses; clock 15:19:33 | head |
| 129 | `ninetynine` | `F41836` (+0.28 s) | ALERT · AUTOPILOT OFF · 99 KTS note; head lands 99; readout turns red below 95; chime | head |
| 129 | `low` | `F41919` (+1.67 s) | the low-airspeed band arrives (97.5 ±2.2) | band |
| 129 | `warning` | `F41962` (+2.38 s) | the band flashes | band |
| 129 | `autopilot` | `F42047` (+3.80 s) | the NTSB photograph of the accident airplane's autopilot panel (fig. 5) rises in | inset, left |
| 129 | `disengaged` | `F42084` (+4.42 s) | AUTOPILOT OFF 15:19:35 | chip under the inset |
| 129 | `designed` | `F42154` (+5.58 s) | · AS DESIGNED · NTSB FINDING 3 | chip |
| 130 | `eightynine` | `F42227` (+0.33 s) | cut to the side view (ILLUSTRATION); readout 89; NOSE UP note on the trace clock | readout |
| 130 | `elevator` | `F42303` (+1.60 s) | the angle diagram arrives: oncoming air, chord, arc | diagram |
| 130 | `raised` | `F42361` (+2.57 s) | the nose comes up (3.5° → 11°) | the airplane |
| 130 | `nose` | `F42387` (+3.00 s) | the chord line pulses | chord |
| 130 | `ten` | `F42438` (+3.85 s) | PITCH ABOUT 10–12° NOSE UP · NTSB | chip |
| 130 | `degrees` | `F42487` (+4.67 s) | pitch reaches 11° | the airplane |
| 131 | `stalls` | `F42573` (+0.57 s) | the arc pulses | arc |
| 131 | `angle` | `F42620` (+1.35 s) | CRITICAL ANGLE line arrives (red, dashed) | diagram |
| 131 | `not` | `F42669` (+2.17 s) | the critical line pulses | diagram |
| 131 | `speed` | `F42703` (+2.73 s) | the KTS readout dims | readout |
| 132 | `stall` | `F42806` (+0.18 s) | back to the trace; the stall line (78, POH) and band | stall line |
| 132 | `only` | `F42871` (+1.27 s) | stall line pulses | stall line |
| 132 | `level` | `F42944` (+2.48 s) | LEVEL FLIGHT = 1 G | chip |
| 132 | `angle` | `F43027` (+3.87 s) | stall line pulses | stall line |
| 132 | `weight` | `F43074` (+4.65 s) | TAKEOFF WEIGHT ABOUT 9,798 LB · 4,444 KG · NTSB ESTIMATE | chip |
| 132 | `raises` | `F43096` (+5.02 s) | the stall line climbs 78 → about 84; label · +6 FOR THE WEIGHT | stall line |
| 133 | `passed` | `F43188` (+0.52 s) | side view: the arc crosses the critical line and turns red; low thud | arc |
| 133 | `critical` | `F43227` (+1.17 s) | the critical line pulses | diagram |
| 133 | `attack` | `F43279` (+2.03 s) | the arc pulses | arc |
| 133 | `stall` | `F43337` (+3.00 s) | STALL ONSET · NTSB 2.3 | chip |
| 133 | `began` | `F43357` (+3.33 s) | the nose starts down | the airplane |
| 134 | `airspeed` | `F43430` (+0.27 s) | back to the trace; readout glow | readout |
| 134 | `fell` | `F43474` (+1.00 s) | the zoom onto the last 30 seconds begins | the end of the trace |
| 134 | `seventy` | `F43525` (+1.85 s) | the head lands on 70 at 15:19:55 | head |
| 134 | `descent` | `F43604` (+3.17 s) | DESCENT RATE arrives at 1,400 FPM and rolls | readout, left |
| 134 | `five` | `F43669` (+4.25 s) | 5,000+ FPM lands red | readout |
| 134 | `minute` | `F43736` (+5.37 s) | the zoom completes | the end of the trace |
| 135 | `weight` | `F43798` (+0.27 s) | stall line pulses | stall line |
| 135 | `n` | `F43853` (+1.18 s) | NTSB tag | tag, left |
| 135 | `found` | `F43895` (+1.88 s) | · FINDING 6 joins | tag |
| 135 | `stall` | `F44016` (+3.90 s) | stall line pulses | stall line |
| 135 | `reduced` | `F43944` (+2.70 s) | the amber bracket draws from 78 up to 84 | bracket, right edge |
| 135 | `margin` | `F44036` (+4.23 s) | 6 lands; ABOUT 6 KTS · STALL MARGIN TAKEN BY THE WEIGHT (NTSB) (stamp) | bracket |
