# Choreography: Act I · after the cold open (sentences 11–18)

PLAYBOOK §10.6. Frames are the film's 60 fps, measured word starts (`vo/timing.json`); every cue in
`remotion/scenes/act1.tsx` is a literal `wf(sentence, 'word')` named in its `F` table, and every cue drives at least
one visible change (listed by shot and kind, read from the code). Regenerate after any edit:
`python3 films/bering-air-445/scenes/choreography/act1_table.py > films/bering-air-445/scenes/choreography/act1.md`.
Gate: `scripts/sync_audit.py`, Act I 8/8 sentences pass (no uncued stretch over 1.5 s, no uncued number).

| s | Spoken trigger | Frame (offset) | Drives on screen |
| :--- | :--- | :--- | :--- |
| 11 | `sixth` | `F3131` (+0.15 s) | ShotFlight: pulse; ShotFlight: label part arrives: 06  FEB  20 25; sound: quartz_tick |
| 11 | `february` | `F3157` (+0.58 s) | ShotFlight: camera move (3D); ShotFlight: label part arrives: 06  FEB  20 25 |
| 11 | `twenty` | `F3202` (+1.33 s) | ShotFlight: label part arrives: 06  FEB  20 25 |
| 11 | `twenty-five` | `F3220` (+1.63 s) | ShotFlight: pulse; ShotFlight: label part arrives: 06  FEB  20 25 |
| 12 | `scheduled` | `F3298` (+0.12 s) | ShotFlight: element fades in; ShotFlight: label part arrives: 14 CFR PART 135 |
| 12 | `commuter` | `F3327` (+0.60 s) | ShotFlight: label part arrives:  · BERING AIR |
| 12 | `flight` | `F3353` (+1.03 s) | ShotFlight: label part arrives:  · FLIGHT 445 |
| 12 | `unalakleet` | `F3390` (+1.65 s) | ShotFlight: camera move (3D); ShotFlight: element fades in; ShotFlight: label part arrives: PAUN  → PAOM  · NORTON SOUND; sound: relay_click |
| 12 | `nome` | `F3438` (+2.45 s) | ShotFlight: label part arrives: PAUN  → PAOM  · NORTON SOUND |
| 12 | `across` | `F3470` (+2.98 s) | ShotFlight: camera move (3D) |
| 12 | `norton` | `F3496` (+3.42 s) | ShotFlight: camera move (3D); ShotFlight: label part arrives: PAUN  → PAOM  · NORTON SOUND |
| 12 | `one` | `F3575` (+4.73 s) | : element fades in |
| 12 | `pilot` | `F3586` (+4.92 s) | : element fades in; ShotFlight: camera move (3D); sound: relay_click |
| 12 | `nine` | `F3632` (+5.68 s) | : element fades in; : number rolls; sound: quartz_tick |
| 12 | `passengers` | `F3649` (+5.97 s) | : number rolls; ShotFlight: camera move (3D) |
| 12 | `one` | `F3712` (+7.02 s) | : element fades in |
| 12 | `engine` | `F3723` (+7.20 s) | ShotFlight: camera move (3D); ShotFlight: element fades in; ShotFlight: pulse; sound: relay_click |
| 13 | `then` | `F3796` (+0.17 s) | ShotOperator: camera move on the photo or desk |
| 13 | `n` | `F3843` (+0.95 s) | ShotOperator: card arrives; ShotOperator: label part arrives: NTSB AIR-26-05  · FINDING 18  · P. 68 |
| 13 | `found` | `F3884` (+1.63 s) | ShotOperator: camera move on the photo or desk; ShotOperator: label part arrives: NTSB AIR-26-05  · FINDING 18  · P. 68 |
| 13 | `bering` | `F3928` (+2.37 s) | ShotOperator: camera move on the photo or desk |
| 13 | `only` | `F3993` (+3.45 s) | ShotOperator: camera move on the photo or desk; ShotOperator: pulse; ShotOperator: label part arrives: PASSENGER OPERATORS IN THE REGION:  1 |
| 13 | `passenger-carrying` | `F4013` (+3.78 s) | ShotOperator: label part arrives: PASSENGER OPERATORS IN THE REGION:  1; sound: stamp |
| 13 | `operator` | `F4074` (+4.80 s) | ShotOperator: label part arrives: NTSB AIR-26-05  · FINDING 18  · P. 68 |
| 13 | `region` | `F4117` (+5.52 s) | ShotOperator: camera move on the photo or desk; ShotOperator: pulse |
| 14 | `n` | `F4192` (+0.23 s) | ShotCover: pulse on a line, chip or source tag |
| 14 | `america's` | `F4259` (+1.35 s) | ShotCover: rostrum camera move on the page |
| 14 | `accident` | `F4294` (+1.93 s) | ShotCover: pulse on a line, chip or source tag |
| 14 | `investigator` | `F4320` (+2.37 s) | ShotCover: pulse on a line, chip or source tag |
| 14 | `released` | `F4384` (+3.43 s) | ShotCover: pulse on a line, chip or source tag; ShotCover: card arrives; ShotCover: label part arrives: RELEASED  30 JUL  20 26  · DATED 03 JUL |
| 14 | `final` | `F4421` (+4.05 s) | ShotCover: rostrum camera move on the page; ShotCover: highlight draws on the line; sound: highlighter |
| 14 | `report` | `F4440` (+4.37 s) | ShotCover: highlight draws on the line |
| 14 | `july` | `F4477` (+4.98 s) | ShotCover: rostrum camera move on the page; ShotCover: highlight draws on the line; ShotCover: label part arrives: RELEASED  30 JUL  20 26  · DATED 03 JUL; sound: highlighter |
| 14 | `twenty` | `F4503` (+5.42 s) | ShotCover: label part arrives: RELEASED  30 JUL  20 26  · DATED 03 JUL |
| 14 | `twenty-six` | `F4523` (+5.75 s) | ShotCover: ring flashes on the scan; ShotCover: label part arrives: RELEASED  30 JUL  20 26  · DATED 03 JUL |
| 15 | `findings` | `F4607` (+0.18 s) | ShotLetter: ring flashes on the scan |
| 15 | `reach` | `F4639` (+0.72 s) | ShotLetter: pulse on a line, chip or source tag |
| 15 | `f` | `F4671` (+1.25 s) | ShotLetter: rostrum camera move on the page; ShotLetter: highlight draws on the line |
| 15 | `u` | `F4728` (+2.20 s) | ShotLetter: pulse on a line, chip or source tag |
| 15 | `aviation` | `F4750` (+2.57 s) | ShotLetter: ring flashes on the scan |
| 15 | `regulator` | `F4783` (+3.12 s) | ShotLetter: rostrum camera move on the page; ShotLetter: highlight draws on the line; sound: highlighter |
| 15 | `too` | `F4824` (+3.80 s) | ShotLetter: highlight draws on the line |
| 16 | `airplane` | `F4883` (+0.13 s) | ShotNumbers: number rolls |
| 16 | `recorded` | `F4911` (+0.60 s) | ShotNumbers: camera move (3D); ShotNumbers: element fades in; ShotNumbers: number rolls |
| 16 | `one` | `F4950` (+1.25 s) | ShotNumbers: camera move (3D) |
| 16 | `number` | `F4960` (+1.42 s) | ShotNumbers: element fades in; ShotNumbers: number rolls; sound: quartz_tick |
| 17 | `paper` | `F5014` (+0.12 s) | ShotNumbers: camera move (3D); ShotNumbers: highlight draws on the line |
| 17 | `said` | `F5043` (+0.60 s) | ShotNumbers: highlight draws on the line; sound: highlighter |
| 17 | `another` | `F5055` (+0.80 s) | ShotNumbers: highlight draws on the line |
| 18 | `where` | `F5123` (+0.23 s) | ShotThree: pulse on a line, chip or source tag |
| 18 | `margin` | `F5150` (+0.68 s) | ShotThree: camera move (3D); ShotThree: pulse on a line, chip or source tag |
| 18 | `out` | `F5187` (+1.30 s) | ShotThree: pulse on a line, chip or source tag |
| 18 | `wing` | `F5244` (+2.25 s) | ShotThree: camera move (3D); ShotThree: element fades in; ShotThree: pulse; sound: relay_click |
| 18 | `paper` | `F5303` (+3.23 s) | ShotThree: Mount · at; ShotThree: element fades in; ShotThree: pulse; sound: paper_slide |
| 18 | `rulebook` | `F5373` (+4.40 s) | ShotThree: camera move (3D); ShotThree: Mount · at; ShotThree: element fades in; ShotThree: pulse; sound: stamp |
