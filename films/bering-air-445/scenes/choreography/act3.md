# Choreography: Act III · The Boardroom (sentences 42–114)

PLAYBOOK §10.6. Frames are the film's 60 fps, measured word starts (`vo/timing.json`); every cue in
`remotion/scenes/act3.tsx` is a literal `wf(sentence, 'word')` named in its `F` table, and every cue drives at least
one visible change (listed by shot and kind, read from the code). Regenerate after any edit:
`python3 films/bering-air-445/scenes/choreography/act3_table.py > films/bering-air-445/scenes/choreography/act3.md`.
Gate: `scripts/sync_audit.py`, Act III 73/73 sentences pass (no uncued stretch over 1.5 s, no uncued number).

| s | Spoken trigger | Frame (offset) | Drives on screen |
| :--- | :--- | :--- | :--- |
| 42 | `report` | `F12764` (+0.47 s) | ShotReport: rostrum camera move on the page |
| 42 | `four` | `F12820` (+1.40 s) | ShotReport: card arrives |
| 42 | `produced` | `F12889` (+2.55 s) | ShotReport: rostrum camera move on the page |
| 42 | `company's` | `F12931` (+3.25 s) | ShotReport: highlight draws on the line; sound: highlighter |
| 42 | `software` | `F12982` (+4.10 s) | ShotReport: highlight draws on the line |
| 42 | `figures` | `F13043` (+5.12 s) | ShotReport: rostrum camera move on the page |
| 42 | `entered` | `F13100` (+6.07 s) | ShotReport: rostrum camera move on the page |
| 43 | `fuel` | `F13153` (+0.12 s) | ShotReport: rostrum camera move on the page; ShotReport: highlight draws on the line; ShotReport: card arrives; sound: highlighter |
| 43 | `thousand` | `F13210` (+1.07 s) | ShotReport: ring flashes on the scan |
| 44 | `avionics` | `F13296` (+0.20 s) | ShotReport: number rolls |
| 44 | `one` | `F13363` (+1.32 s) | ShotReport: number rolls |
| 44 | `four` | `F13403` (+1.98 s) | ShotReport: element fades in |
| 44 | `sixty-four` | `F13445` (+2.68 s) | ShotReport: number rolls; sound: relay_click |
| 45 | `maximum` | `F13514` (+0.08 s) | ShotReport: rostrum camera move on the page; ShotReport: highlight draws on the line; ShotReport: number rolls; ShotReport: element fades in; sound: highlighter |
| 45 | `weight` | `F13574` (+1.08 s) | ShotReport: rostrum camera move on the page |
| 45 | `nine` | `F13615` (+1.77 s) | ShotReport: ring flashes on the scan |
| 45 | `sixty-two` | `F13668` (+2.65 s) | ShotReport: ring flashes on the scan |
| 46 | `higher` | `F13762` (+0.53 s) | ShotGauge: pulse on a line, chip or source tag; sound: relay_click |
| 46 | `one` | `F13828` (+1.63 s) | ShotGauge: pulse on a line, chip or source tag |
| 46 | `company` | `F13842` (+1.87 s) | ShotGauge: pulse on a line, chip or source tag |
| 46 | `icing` | `F13901` (+2.85 s) | ShotGauge: camera move (3D); ShotGauge: pulse on a line, chip or source tag; sound: relay_click |
| 46 | `day` | `F13975` (+4.08 s) | ShotGauge: pulse on a line, chip or source tag |
| 46 | `forecast` | `F14025` (+4.92 s) | ShotGauge: pulse on a line, chip or source tag; ShotGauge: card arrives |
| 47 | `total` | `F14092` (+0.07 s) | ShotGauge: number rolls; ShotGauge: pulse on a line, chip or source tag; ShotGauge: element fades in; ShotGauge: card arrives; sound: quartz_tick |
| 47 | `nine` | `F14138` (+0.83 s) | ShotGauge: pulse on a line, chip or source tag |
| 47 | `forty-four` | `F14191` (+1.72 s) | ShotGauge: number rolls |
| 48 | `n` | `F14294` (+0.32 s) | ShotGauge: camera move (3D); ShotGauge: element fades in |
| 48 | `estimate` | `F14340` (+1.08 s) | ShotGauge: camera move (3D) |
| 48 | `about` | `F14388` (+1.88 s) | ShotGauge: number rolls |
| 48 | `seven` | `F14455` (+3.00 s) | ShotGauge: pulse |
| 48 | `ninety-eight` | `F14500` (+3.75 s) | ShotGauge: number rolls; ShotGauge: pulse; sound: stamp |
| 49 | `not` | `F14583` (+0.37 s) | ShotFirstLeg: Mount · at; sound: paper_slide |
| 49 | `one` | `F14606` (+0.75 s) | ShotFirstLeg: card arrives; ShotFirstLeg: label part arrives: FLIGHT 830  · 06 FEB 2025  · PAOM → PAMK |
| 49 | `flight` | `F14620` (+0.98 s) | ShotFirstLeg: label part arrives: FLIGHT 830  · 06 FEB 2025  · PAOM → PAMK |
| 50 | `first` | `F14714` (+0.82 s) | ShotFirstLeg: camera move (3D) |
| 50 | `day` | `F14761` (+1.60 s) | ShotFirstLeg: camera move (3D) |
| 50 | `nome` | `F14806` (+2.35 s) | ShotFirstLeg: camera move (3D); ShotFirstLeg: label part arrives: FLIGHT 830  · 06 FEB 2025  · PAOM → PAMK |
| 50 | `paper` | `F14853` (+3.13 s) | ShotFirstLeg: highlight draws on the line; sound: highlighter |
| 50 | `one` | `F14900` (+3.92 s) | ShotFirstLeg: highlight draws on the line |
| 50 | `two` | `F14940` (+4.58 s) | ShotFirstLeg: highlight draws on the line |
| 50 | `fuel` | `F14998` (+5.55 s) | ShotFirstLeg: element fades in |
| 51 | `avionics` | `F15049` (+0.20 s) | ShotFirstLeg: camera move (3D); ShotFirstLeg: element fades in; ShotFirstLeg: number rolls |
| 51 | `one` | `F15126` (+1.48 s) | ShotFirstLeg: number rolls |
| 51 | `forty-two` | `F15207` (+2.83 s) | ShotFirstLeg: number rolls; sound: relay_click |
| 52 | `every` | `F15277` (+0.10 s) | ShotEmpty: Mount · at; sound: paper_slide |
| 52 | `manifest` | `F15296` (+0.42 s) | ShotEmpty: Mount · at |
| 52 | `n` | `F15349` (+1.30 s) | ShotEmpty: card arrives |
| 52 | `reviewed` | `F15389` (+1.97 s) | ShotEmpty: camera move (3D) |
| 52 | `airplane` | `F15438` (+2.78 s) | ShotEmpty: camera move (3D); ShotEmpty: element fades in |
| 52 | `empty` | `F15527` (+4.27 s) | ShotEmpty: highlight draws on the line |
| 52 | `five` | `F15583` (+5.20 s) | ShotEmpty: highlight draws on the line; sound: highlighter |
| 52 | `hundred` | `F15651` (+6.33 s) | ShotEmpty: highlight draws on the line |
| 53 | `formula` | `F15788` (+1.13 s) | ShotEmpty: number rolls |
| 53 | `about` | `F15873` (+2.55 s) | ShotEmpty: number rolls |
| 53 | `eighteen` | `F15926` (+3.43 s) | ShotEmpty: number rolls; sound: stamp |
| 53 | `more` | `F15980` (+4.33 s) | ShotEmpty: card arrives |
| 54 | `built` | `F16088` (+1.08 s) | ShotEmpty: camera move (3D); ShotEmpty: number rolls; ShotEmpty: card arrives |
| 54 | `estimate` | `F16117` (+1.57 s) | ShotEmpty: card arrives; ShotEmpty: label part arrives: NTSB ESTIMATE ·  MANIFEST  · FAA DATA  · G1000 |
| 54 | `manifest` | `F16191` (+2.80 s) | ShotEmpty: pulse; ShotEmpty: label part arrives: NTSB ESTIMATE ·  MANIFEST  · FAA DATA  · G1000; sound: relay_click |
| 54 | `f` | `F16253` (+3.83 s) | ShotEmpty: label part arrives: NTSB ESTIMATE ·  MANIFEST  · FAA DATA  · G1000 |
| 54 | `data` | `F16283` (+4.33 s) | ShotEmpty: element fades in |
| 54 | `avionics` | `F16331` (+5.13 s) | ShotEmpty: camera move (3D); ShotEmpty: element fades in; ShotEmpty: label part arrives: NTSB ESTIMATE ·  MANIFEST  · FAA DATA  · G1000 |
| 55 | `names` | `F16410` (+0.22 s) | ShotSheet: pulse on a line, chip or source tag |
| 55 | `two` | `F16434` (+0.62 s) | ShotSheet: card arrives; ShotSheet: label part arrives: GAPS ·  FUEL  · EMPTY WEIGHT |
| 55 | `gaps` | `F16451` (+0.90 s) | ShotSheet: ring flashes on the scan |
| 55 | `fuel` | `F16505` (+1.80 s) | ShotSheet: rostrum camera move on the page; ShotSheet: label part arrives: GAPS ·  FUEL  · EMPTY WEIGHT; sound: highlighter |
| 55 | `empty` | `F16555` (+2.63 s) | ShotSheet: label part arrives: GAPS ·  FUEL  · EMPTY WEIGHT |
| 56 | `sheet` | `F16647` (+0.53 s) | ShotSheet: rostrum camera move on the page; ShotSheet: card arrives |
| 56 | `docket` | `F16711` (+1.60 s) | ShotSheet: pulse on a line, chip or source tag |
| 56 | `rest` | `F16767` (+2.53 s) | ShotSheet: pulse on a line, chip or source tag |
| 56 | `fly` | `F16823` (+3.47 s) | ShotSheet: rostrum camera move on the page; sound: highlighter |
| 56 | `eighty` | `F16886` (+4.52 s) | ShotSheet: highlight draws on the line |
| 56 | `ninety-two` | `F16963` (+5.80 s) | ShotSheet: state change; sound: highlighter |
| 56 | `de-icing` | `F17028` (+6.88 s) | ShotSheet: highlight draws on the line |
| 56 | `fluid` | `F17060` (+7.42 s) | ShotSheet: pulse on a line, chip or source tag |
| 56 | `estimated` | `F17119` (+8.40 s) | ShotSheet: rostrum camera move on the page; ShotSheet: highlight draws on the line |
| 57 | `went` | `F17257` (+1.35 s) | ShotLedger: label part arrives: N321BA  · 35 LEGS  · 28 JAN – 06 FEB 2025  · NTSB  · 7 > 9,062 LB |
| 57 | `records` | `F17337` (+2.68 s) | ShotLedger: Ledger · on |
| 57 | `thirty-five` | `F17390` (+3.57 s) | ShotLedger: Ledger · tiles; sound: quartz_tick |
| 57 | `legs` | `F17430` (+4.23 s) | ShotLedger: label part arrives: N321BA  · 35 LEGS  · 28 JAN – 06 FEB 2025  · NTSB  · 7 > 9,062 LB |
| 57 | `ten` | `F17483` (+5.12 s) | ShotLedger: label part arrives: N321BA  · 35 LEGS  · 28 JAN – 06 FEB 2025  · NTSB  · 7 > 9,062 LB |
| 58 | `seven` | `F17563` (+0.22 s) | ShotLedger: Ledger · red; ShotLedger: label part arrives: N321BA  · 35 LEGS  · 28 JAN – 06 FEB 2025  · NTSB  · 7 > 9,062 LB; sound: relay_click |
| 58 | `overweight` | `F17623` (+1.22 s) | ShotLedger: label part arrives: N321BA  · 35 LEGS  · 28 JAN – 06 FEB 2025  · NTSB  · 7 > 9,062 LB |
| 58 | `both` | `F17693` (+2.38 s) | ShotLedger: Ledger · both |
| 59 | `every` | `F17784` (+0.33 s) | ShotLedger: Ledger · bars; sound: pen_scratch |
| 59 | `one` | `F17808` (+0.73 s) | ShotLedger: Ledger · legendAt |
| 59 | `seven` | `F17831` (+1.12 s) | ShotLedger: Ledger · legendCount |
| 59 | `fuel` | `F17876` (+1.87 s) | ShotLedger: Ledger · legendPaper |
| 59 | `paper` | `F17909` (+2.42 s) | ShotLedger: Ledger · paperBars |
| 59 | `less` | `F17951` (+3.12 s) | ShotLedger: Ledger · gaps; ShotLedger: element fades in |
| 59 | `avionics` | `F18014` (+4.17 s) | ShotLedger: Ledger · legendCyan |
| 60 | `worst` | `F18116` (+0.23 s) | ShotLedger: Ledger · worst; ShotLedger: element fades in; sound: stamp |
| 60 | `four` | `F18174` (+1.20 s) | ShotLedger: pulse |
| 61 | `flight` | `F18268` (+0.38 s) | ShotTable: highlight draws on the line; sound: highlighter |
| 61 | `four` | `F18291` (+0.77 s) | ShotTable: rostrum camera move on the page |
| 61 | `zero` | `F18350` (+1.75 s) | ShotTable: ring flashes on the scan |
| 61 | `third` | `F18402` (+2.62 s) | ShotTable: card arrives |
| 62 | `paper` | `F18500` (+0.30 s) | ShotTable: rostrum camera move on the page; ShotTable: ring flashes on the scan |
| 62 | `seven` | `F18548` (+1.10 s) | ShotTable: element fades in; ShotTable: number rolls |
| 62 | `thirty-nine` | `F18593` (+1.85 s) | ShotTable: number rolls; sound: quartz_tick |
| 62 | `less` | `F18666` (+3.07 s) | ShotTable: rostrum camera move on the page |
| 62 | `avionics` | `F18726` (+4.07 s) | ShotTable: ring flashes on the scan |
| 63 | `flew` | `F18824` (+0.27 s) | ShotTable: rostrum camera move on the page |
| 63 | `one` | `F18848` (+0.67 s) | ShotTable: ring flashes on the scan |
| 63 | `sixty` | `F18936` (+2.13 s) | ShotTable: rostrum camera move on the page |
| 63 | `higher` | `F19014` (+3.43 s) | ShotTable: card arrives; sound: stamp |
| 64 | `other` | `F19097` (+0.37 s) | ShotLegs28: label part arrives: TABLE 3 ·  7 OF 35 LEGS  · NTSB AIR-26-05 |
| 64 | `twenty-eight` | `F19110` (+0.58 s) | ShotLegs28: Ledger · grey28; ShotLegs28: label part arrives: TABLE 3 ·  7 OF 35 LEGS  · NTSB AIR-26-05; sound: quartz_tick |
| 64 | `report` | `F19183` (+1.80 s) | ShotLegs28: label part arrives: TABLE 3 ·  7 OF 35 LEGS  · NTSB AIR-26-05 |
| 64 | `figures` | `F19267` (+3.20 s) | ShotLegs28: Ledger · dimAll |
| 65 | `words` | `F19378` (+1.10 s) | ShotWords: pulse on a line, chip or source tag |
| 65 | `pattern` | `F19439` (+2.12 s) | ShotWords: rostrum camera move on the page; ShotWords: highlight draws on the line; sound: highlighter |
| 65 | `manifests` | `F19512` (+3.33 s) | ShotWords: rostrum camera move on the page |
| 65 | `weights` | `F19577` (+4.42 s) | ShotWords: rostrum camera move on the page |
| 65 | `underreported` | `F19607` (+4.92 s) | ShotWords: highlight draws on the line |
| 65 | `pilots` | `F19667` (+5.92 s) | ShotWords: ring flashes on the scan |
| 66 | `report` | `F19728` (+0.17 s) | ShotWords: rostrum camera move on the page |
| 66 | `not` | `F19767` (+0.82 s) | ShotWords: pulse on a line, chip or source tag |
| 66 | `deliberate` | `F19827` (+1.82 s) | ShotWords: rostrum camera move on the page |
| 67 | `finding` | `F19897` (+0.28 s) | ShotNormal: ring flashes on the scan |
| 67 | `normalization` | `F19956` (+1.27 s) | ShotNormal: rostrum camera move on the page; sound: highlighter |
| 67 | `deviance` | `F20022` (+2.37 s) | ShotNormal: ring flashes on the scan |
| 68 | `company's` | `F20117` (+0.65 s) | ShotHangar: camera move on the photo or desk |
| 68 | `catch` | `F20193` (+1.92 s) | ShotHangar: camera move on the photo or desk |
| 69 | `part` | `F20252` (+0.07 s) | ShotHangar: card arrives; ShotHangar: label part arrives: 14 CFR PART 1 35  · SMS RULE |
| 69 | `thirty-five` | `F20286` (+0.63 s) | ShotHangar: label part arrives: 14 CFR PART 1 35  · SMS RULE |
| 69 | `u` | `F20368` (+2.00 s) | ShotHangar: camera move on the photo or desk |
| 69 | `rules` | `F20391` (+2.38 s) | ShotHangar: camera move on the photo or desk |
| 69 | `commuter` | `F20421` (+2.88 s) | ShotHangar: element fades in |
| 69 | `flights` | `F20484` (+3.93 s) | ShotHangar: camera move on the photo or desk |
| 69 | `require` | `F20528` (+4.67 s) | ShotHangar: camera move on the photo or desk |
| 69 | `safety` | `F20568` (+5.33 s) | ShotHangar: label part arrives: 14 CFR PART 1 35  · SMS RULE |
| 69 | `system` | `F20623` (+6.25 s) | ShotHangar: pulse |
| 69 | `may` | `F20667` (+6.98 s) | ShotHangar: state change |
| 69 | `twenty-seven` | `F20703` (+7.58 s) | ShotHangar: pulse; sound: stamp |
| 70 | `director` | `F20801` (+0.62 s) | ShotSms: pulse on a line, chip or source tag |
| 70 | `described` | `F20866` (+1.70 s) | ShotSms: rostrum camera move on the page |
| 70 | `management` | `F20925` (+2.68 s) | ShotSms: highlight draws on the line |
| 70 | `company` | `F20969` (+3.42 s) | ShotSms: rostrum camera move on the page |
| 70 | `infantile` | `F21055` (+4.85 s) | ShotSms: rostrum camera move on the page; ShotSms: highlight draws on the line; ShotSms: ring flashes on the scan; sound: highlighter |
| 71 | `avionics` | `F21164` (+0.23 s) | ShotG1000: element fades in |
| 71 | `recorded` | `F21251` (+1.68 s) | ShotG1000: element fades in; ShotG1000: number rolls |
| 71 | `fuel` | `F21286` (+2.27 s) | ShotG1000: camera move (3D); ShotG1000: element fades in |
| 71 | `existed` | `F21315` (+2.75 s) | ShotG1000: number rolls |
| 71 | `company` | `F21380` (+3.83 s) | ShotG1000: camera move (3D); ShotG1000: element fades in |
| 71 | `switched` | `F21420` (+4.50 s) | ShotG1000: element fades in; sound: relay_click |
| 72 | `procedures` | `F21540` (+0.35 s) | ShotLatent: rostrum camera move on the page |
| 72 | `tools` | `F21589` (+1.17 s) | ShotLatent: rostrum camera move on the page |
| 72 | `wrote` | `F21679` (+2.67 s) | ShotLatent: pulse on a line, chip or source tag |
| 72 | `could` | `F21709` (+3.17 s) | ShotLatent: rostrum camera move on the page; ShotLatent: highlight draws on the line; sound: highlighter |
| 72 | `pattern` | `F21796` (+4.62 s) | ShotLatent: highlight draws on the line |
| 73 | `flight` | `F21855` (+0.20 s) | ShotFdm: element fades in |
| 73 | `monitoring` | `F21891` (+0.80 s) | ShotFdm: element fades in |
| 73 | `routine` | `F21975` (+2.20 s) | ShotFdm: element fades in |
| 73 | `review` | `F22003` (+2.67 s) | ShotFdm: state change; sound: pen_scratch |
| 73 | `recorded` | `F22069` (+3.77 s) | ShotFdm: pulse |
| 73 | `shown` | `F22149` (+5.10 s) | ShotFdm: element fades in; sound: relay_click |
| 74 | `rule` | `F22218` (+0.43 s) | ShotFdm: element fades in |
| 74 | `one` | `F22271` (+1.32 s) | ShotFdm: element fades in |
| 75 | `regulator?` | `F22321` (+0.30 s) | ShotFaa: camera move (3D) |
| 76 | `certificate` | `F22410` (+0.60 s) | ShotFaa: camera move (3D) |
| 76 | `overseen` | `F22463` (+1.48 s) | ShotFaa: camera move (3D) |
| 76 | `team` | `F22514` (+2.33 s) | ShotFaa: element fades in; ShotFaa: label part arrives: FAA ·  3 INSPECTORS  · FAIRBANKS FSDO |
| 76 | `three` | `F22546` (+2.87 s) | ShotFaa: label part arrives: FAA ·  3 INSPECTORS  · FAIRBANKS FSDO; ShotFaa: element fades in; ShotFaa: pulse; sound: relay_click |
| 76 | `inspectors` | `F22608` (+3.90 s) | ShotFaa: pulse |
| 76 | `fairbanks` | `F22659` (+4.75 s) | ShotFaa: camera move (3D); ShotFaa: label part arrives: FAA ·  3 INSPECTORS  · FAIRBANKS FSDO |
| 76 | `about` | `F22709` (+5.58 s) | ShotFaa: element fades in; ShotFaa: number rolls |
| 76 | `twenty` | `F22763` (+6.48 s) | ShotFaa: number rolls; sound: quartz_tick |
| 76 | `nome` | `F22821` (+7.45 s) | ShotFaa: element fades in |
| 77 | `grown` | `F22905` (+0.75 s) | ShotGrowth: label part arrives: NTSB AIR-26-05  · PP. 28, 56  · GROWTH FROM 2020 |
| 77 | `rapidly` | `F22924` (+1.07 s) | ShotGrowth: label part arrives: NTSB AIR-26-05  · PP. 28, 56  · GROWTH FROM 2020 |
| 77 | `found` | `F23013` (+2.55 s) | ShotGrowth: label part arrives: NTSB AIR-26-05  · PP. 28, 56  · GROWTH FROM 2020 |
| 77 | `competitor` | `F23089` (+3.82 s) | ShotGrowth: element fades in |
| 77 | `ravn` | `F23137` (+4.62 s) | ShotGrowth: card arrives; ShotGrowth: label part arrives: RAVN ALASKA  · BANKRUPT  2020 |
| 77 | `bankrupt` | `F23215` (+5.92 s) | ShotGrowth: label part arrives: RAVN ALASKA  · BANKRUPT  2020 |
| 77 | `twenty` | `F23252` (+6.53 s) | ShotGrowth: label part arrives: RAVN ALASKA  · BANKRUPT  2020 |
| 77 | `accident` | `F23332` (+7.87 s) | ShotGrowth: element fades in; ShotGrowth: number rolls |
| 77 | `fifty-four` | `F23382` (+8.70 s) | ShotGrowth: number rolls; sound: quartz_tick |
| 77 | `pilots` | `F23419` (+9.32 s) | ShotGrowth: element fades in |
| 77 | `thirty` | `F23470` (+10.17 s) | ShotGrowth: element fades in; ShotGrowth: number rolls; sound: quartz_tick |
| 77 | `airplanes` | `F23493` (+10.55 s) | ShotGrowth: element fades in |
| 78 | `president` | `F23564` (+0.23 s) | ShotObligation: pulse on a line, chip or source tag |
| 78 | `company` | `F23627` (+1.28 s) | ShotObligation: rostrum camera move on the page |
| 78 | `accepting` | `F23664` (+1.90 s) | ShotObligation: highlight draws on the line; sound: highlighter |
| 78 | `obligation` | `F23708` (+2.63 s) | ShotObligation: rostrum camera move on the page |
| 78 | `communities` | `F23780` (+3.83 s) | ShotObligation: rostrum camera move on the page; ShotObligation: highlight draws on the line |
| 78 | `lost` | `F23841` (+4.85 s) | ShotObligation: pulse on a line, chip or source tag |
| 78 | `carrier` | `F23892` (+5.70 s) | ShotObligation: ring flashes on the scan |
| 79 | `assessed` | `F23988` (+0.78 s) | ShotChat: pulse on a line, chip or source tag |
| 79 | `risk` | `F24057` (+1.93 s) | ShotChat: rostrum camera move on the page |
| 79 | `twenty-two` | `F24109` (+2.80 s) | ShotChat: element fades in; ShotChat: number rolls |
| 79 | `twenty-five` | `F24175` (+3.90 s) | ShotChat: number rolls |
| 80 | `none` | `F24245` (+0.13 s) | ShotChat: element fades in |
| 80 | `assessments` | `F24277` (+0.67 s) | ShotChat: rostrum camera move on the page |
| 80 | `growth` | `F24342` (+1.75 s) | ShotChat: rostrum camera move on the page; ShotChat: highlight draws on the line; sound: highlighter |
| 80 | `risk` | `F24387` (+2.50 s) | ShotChat: highlight draws on the line |
| 81 | `every` | `F24434` (+0.08 s) | ShotChat: highlight draws on the line |
| 81 | `one` | `F24455` (+0.43 s) | ShotChat: ring flashes on the scan |
| 81 | `action` | `F24507` (+1.30 s) | ShotChat: rostrum camera move on the page; ShotChat: highlight draws on the line; sound: highlighter |
| 81 | `required` | `F24540` (+1.85 s) | ShotChat: element fades in |
| 82 | `twenty-four` | `F24611` (+0.27 s) | ShotMonths: element fades in; sound: pen_scratch |
| 82 | `months` | `F24645` (+0.83 s) | ShotMonths: element fades in |
| 82 | `crash` | `F24693` (+1.63 s) | ShotMonths: element fades in |
| 82 | `took` | `F24777` (+3.03 s) | ShotMonths: element fades in |
| 82 | `enforcement` | `F24810` (+3.58 s) | ShotMonths: pulse; sound: stamp |
| 82 | `against` | `F24869` (+4.57 s) | ShotMonths: element fades in |
| 82 | `bering` | `F24896` (+5.02 s) | ShotMonths: element fades in |
| 83 | `inspector` | `F24964` (+0.17 s) | ShotPaperwork: element fades in; sound: paper_slide |
| 83 | `assigned` | `F24996` (+0.70 s) | ShotPaperwork: element fades in |
| 83 | `bering` | `F25030` (+1.27 s) | ShotPaperwork: element fades in |
| 83 | `flight` | `F25064` (+1.83 s) | ShotPaperwork: element fades in; ShotPaperwork: label part arrives: FAA POI  · PRINCIPAL OPERATIONS INSPECTOR |
| 83 | `told` | `F25126` (+2.87 s) | ShotPaperwork: label part arrives: FAA POI  · PRINCIPAL OPERATIONS INSPECTOR |
| 83 | `investigators` | `F25142` (+3.13 s) | ShotPaperwork: element fades in |
| 83 | `checked` | `F25212` (+4.30 s) | ShotPaperwork: state change |
| 84 | `reviewed` | `F25299` (+0.18 s) | ShotSmell: pulse on a line, chip or source tag |
| 84 | `archived` | `F25330` (+0.70 s) | ShotSmell: rostrum camera move on the page |
| 84 | `reports` | `F25379` (+1.52 s) | ShotSmell: pulse on a line, chip or source tag |
| 84 | `if` | `F25456` (+2.80 s) | ShotSmell: rostrum camera move on the page |
| 84 | `passed` | `F25472` (+3.07 s) | ShotSmell: pulse on a line, chip or source tag |
| 84 | `smell` | `F25498` (+3.50 s) | ShotSmell: highlight draws on the line; sound: highlighter |
| 84 | `typically` | `F25570` (+4.70 s) | ShotSmell: rostrum camera move on the page; ShotSmell: highlight draws on the line |
| 84 | `dig` | `F25649` (+6.02 s) | ShotSmell: ring flashes on the scan |
| 85 | `weight` | `F25711` (+0.10 s) | ShotSmell: rostrum camera move on the page |
| 85 | `said` | `F25774` (+1.15 s) | ShotSmell: pulse on a line, chip or source tag |
| 85 | `special` | `F25844` (+2.32 s) | ShotSmell: rostrum camera move on the page; ShotSmell: highlight draws on the line; sound: highlighter |
| 85 | `item` | `F25903` (+3.30 s) | ShotSmell: highlight draws on the line |
| 85 | `accident` | `F25949` (+4.07 s) | ShotSmell: ring flashes on the scan |
| 86 | `observed` | `F26013` (+0.28 s) | ShotSmell: pulse on a line, chip or source tag |
| 86 | `indications` | `F26055` (+0.98 s) | ShotSmell: rostrum camera move on the page; ShotSmell: highlight draws on the line; sound: highlighter |
| 86 | `operations` | `F26135` (+2.32 s) | ShotSmell: pulse on a line, chip or source tag |
| 86 | `especially` | `F26192` (+3.27 s) | ShotSmell: rostrum camera move on the page |
| 86 | `chronic` | `F26226` (+3.83 s) | ShotSmell: rostrum camera move on the page; ShotSmell: highlight draws on the line |
| 86 | `overweight` | `F26258` (+4.37 s) | ShotSmell: pulse on a line, chip or source tag |
| 87 | `crash` | `F26375` (+0.50 s) | ShotFirst: element fades in |
| 87 | `told` | `F26421` (+1.27 s) | ShotFirst: element fades in; ShotFirst: label part arrives: FAA POI  · AFTER THE ACCIDENT  · NTSB AIR-26-05 P. 57 |
| 87 | `believe` | `F26480` (+2.25 s) | ShotFirst: label part arrives: FAA POI  · AFTER THE ACCIDENT  · NTSB AIR-26-05 P. 57 |
| 87 | `four` | `F26527` (+3.03 s) | ShotFirst: Ledger · mark445; sound: stamp |
| 87 | `first` | `F26600` (+4.25 s) | ShotFirst: Ledger · firstSweep; sound: relay_click |
| 87 | `flight` | `F26657` (+5.20 s) | ShotFirst: pulse |
| 87 | `certificate` | `F26686` (+5.68 s) | ShotFirst: label part arrives: FAA POI  · AFTER THE ACCIDENT  · NTSB AIR-26-05 P. 57 |
| 88 | `covered` | `F26753` (+0.15 s) | ShotSix: pulse on a line, chip or source tag |
| 88 | `six` | `F26794` (+0.83 s) | ShotSix: rostrum camera move on the page; sound: highlighter |
| 88 | `called` | `F26869` (+2.08 s) | ShotSix: card arrives |
| 88 | `workload` | `F26894` (+2.50 s) | ShotSix: rostrum camera move on the page |
| 88 | `manageable` | `F26930` (+3.10 s) | ShotSix: ring flashes on the scan |
| 89 | `now` | `F26993` (+0.10 s) | ShotRule: pulse on a line, chip or source tag |
| 89 | `rule` | `F27019` (+0.53 s) | ShotRule: rostrum camera move on the page |
| 90 | `regulation` | `F27089` (+0.43 s) | ShotRule: highlight draws on the line; sound: highlighter |
| 90 | `thirty-five` | `F27147` (+1.40 s) | ShotRule: ring flashes on the scan |
| 90 | `six` | `F27204` (+2.35 s) | ShotRule: pulse on a line, chip or source tag |
| 90 | `paragraph` | `F27248` (+3.08 s) | ShotRule: rostrum camera move on the page |
| 90 | `requires` | `F27316` (+4.22 s) | ShotRule: pulse on a line, chip or source tag |
| 90 | `manifest` | `F27378` (+5.25 s) | ShotRule: rostrum camera move on the page; ShotRule: highlight draws on the line |
| 90 | `written` | `F27435` (+6.20 s) | ShotRule: pulse on a line, chip or source tag |
| 90 | `record` | `F27507` (+7.40 s) | ShotRule: pulse on a line, chip or source tag |
| 91 | `applies` | `F27557` (+0.18 s) | ShotRule: highlight draws on the line |
| 91 | `multiengine` | `F27617` (+1.18 s) | ShotRule: rostrum camera move on the page; ShotRule: ring flashes on the scan; sound: relay_click |
| 92 | `flight` | `F27719` (+0.05 s) | ShotEngine: element fades in |
| 92 | `four` | `F27737` (+0.35 s) | ShotEngine: camera move (3D) |
| 92 | `one` | `F27814` (+1.63 s) | ShotEngine: camera move (3D); ShotEngine: element fades in; sound: relay_click |
| 92 | `engine` | `F27825` (+1.82 s) | ShotEngine: pulse |
| 93 | `december` | `F27877` (+0.17 s) | ShotEngine: label part arrives: FAA REPLY · 05 APR 1990; sound: paper_slide |
| 93 | `eighty-nine` | `F27934` (+1.12 s) | ShotDesk89: element fades in |
| 93 | `n` | `F27986` (+1.98 s) | ShotDesk89: letter comes forward on the desk |
| 93 | `asked` | `F28067` (+3.33 s) | ShotDesk89: letter comes forward on the desk |
| 93 | `extend` | `F28153` (+4.77 s) | ShotDesk89: element fades in; ShotDesk89: label part arrives: 135.63(c): MULTIENGINE  → + SINGLE-ENGINE |
| 93 | `single-engine` | `F28225` (+5.97 s) | ShotDesk89: letter comes forward on the desk; ShotDesk89: label part arrives: 135.63(c): MULTIENGINE  → + SINGLE-ENGINE |
| 94 | `replied` | `F28371` (+0.80 s) | ShotEngine: label part arrives: FAA REPLY · 05 APR 1990; ShotReply90: element fades in; ShotReply90: label part arrives: FAA REPLY  · 05 APR 1990  · NTSB CAROL A-89-135; sound: relay_click |
| 94 | `operators` | `F28414` (+1.52 s) | ShotReply90: label part arrives: FAA REPLY  · 05 APR 1990  · NTSB CAROL A-89-135 |
| 94 | `required` | `F28492` (+2.82 s) | ShotReply90: label part arrives: FAA REPLY  · 05 APR 1990  · NTSB CAROL A-89-135 |
| 94 | `check` | `F28531` (+3.47 s) | ShotReply90: camera move (3D); ShotReply90: pulse on a line, chip or source tag |
| 94 | `every` | `F28582` (+4.32 s) | ShotReply90: card arrives |
| 94 | `takeoff` | `F28600` (+4.62 s) | ShotReply90: camera move (3D) |
| 94 | `aircraft` | `F28663` (+5.67 s) | ShotReply90: camera move (3D) |
| 94 | `within` | `F28702` (+6.32 s) | ShotReply90: pulse on a line, chip or source tag |
| 94 | `maximum` | `F28732` (+6.82 s) | ShotReply90: pulse on a line, chip or source tag |
| 94 | `weight` | `F28765` (+7.37 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `manifest` | `F28815` (+0.18 s) | ShotReply90: camera move (3D); ShotReply90: card arrives; ShotReply90: Mount · at; sound: paper_slide |
| 95 | `said` | `F28870` (+1.10 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `not` | `F28916` (+1.87 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `enhance` | `F28930` (+2.10 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `effectiveness` | `F28964` (+2.67 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `efficiency` | `F29035` (+3.85 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `weight` | `F29092` (+4.80 s) | ShotReply90: pulse on a line, chip or source tag |
| 95 | `programs` | `F29138` (+5.57 s) | ShotReply90: pulse; ShotReply90: pulse on a line, chip or source tag; sound: relay_click |
| 96 | `nineteen` | `F29211` (+0.17 s) | ShotEngine: label part arrives: FINAL RULE · 21 FEB 2014; ShotColorado: highlight draws on the line |
| 96 | `ninety-nine` | `F29236` (+0.58 s) | ShotColorado: rostrum camera move on the page |
| 96 | `after` | `F29295` (+1.57 s) | ShotColorado: rostrum camera move on the page |
| 96 | `caravan` | `F29334` (+2.22 s) | ShotColorado: rostrum camera move on the page; ShotColorado: highlight draws on the line |
| 96 | `crash` | `F29367` (+2.77 s) | ShotColorado: pulse on a line, chip or source tag |
| 96 | `colorado` | `F29405` (+3.40 s) | ShotColorado: highlight draws on the line |
| 96 | `killed` | `F29457` (+4.27 s) | ShotColorado: rostrum camera move on the page; ShotColorado: highlight draws on the line; sound: highlighter |
| 96 | `eight` | `F29522` (+5.35 s) | ShotColorado: ring flashes on the scan |
| 96 | `passengers` | `F29533` (+5.53 s) | ShotColorado: pulse on a line, chip or source tag |
| 96 | `n` | `F29606` (+6.75 s) | ShotColorado: pulse on a line, chip or source tag |
| 96 | `asked` | `F29656` (+7.58 s) | ShotColorado: pulse on a line, chip or source tag |
| 97 | `time` | `F29748` (+0.30 s) | ShotColorado: card arrives; ShotColorado: label part arrives: A-99-61  · FAA: AGREES WITH INTENT  · CAROL |
| 97 | `agreed` | `F29823` (+1.55 s) | ShotColorado: rostrum camera move on the page; ShotColorado: label part arrives: A-99-61  · FAA: AGREES WITH INTENT  · CAROL |
| 97 | `intent` | `F29866` (+2.27 s) | ShotColorado: label part arrives: A-99-61  · FAA: AGREES WITH INTENT  · CAROL |
| 98 | `ten` | `F29954` (+0.58 s) | ShotNprm: element fades in; ShotNprm: line · x2 |
| 98 | `proposed` | `F29989` (+1.17 s) | ShotNprm: element fades in; ShotNprm: pulse; sound: relay_click |
| 98 | `every` | `F30057` (+2.30 s) | ShotNprm: element fades in |
| 98 | `commuter` | `F30075` (+2.60 s) | ShotNprm: pulse on a line, chip or source tag |
| 98 | `aircraft` | `F30138` (+3.65 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `fourteen` | `F30222` (+0.50 s) | ShotEngine: label part arrives: FINAL RULE · 21 FEB 2014; ShotNprm: line · x2 |
| 99 | `final` | `F30282` (+1.50 s) | ShotNprm: camera move (3D); ShotNprm: element fades in; ShotNprm: pulse; sound: relay_click |
| 99 | `left` | `F30322` (+2.17 s) | ShotNprm: state change; sound: stamp |
| 99 | `citing` | `F30376` (+3.07 s) | ShotNprm: element fades in |
| 99 | `f` | `F30412` (+3.67 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `review` | `F30469` (+4.62 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `industry` | `F30513` (+5.35 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `cost` | `F30587` (+6.58 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `justification` | `F30628` (+7.27 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `operational` | `F30701` (+8.48 s) | ShotNprm: pulse on a line, chip or source tag |
| 99 | `impact` | `F30740` (+9.13 s) | ShotNprm: pulse on a line, chip or source tag |
| 100 | `own` | `F30852` (+0.93 s) | ShotNprm: element fades in; ShotNprm: camera move (3D) |
| 100 | `requirement` | `F30903` (+1.78 s) | ShotNprm: pulse |
| 100 | `cost` | `F30976` (+3.00 s) | ShotNprm: element fades in; ShotNprm: pulse; ShotNprm: number rolls |
| 100 | `eighty-two` | `F31016` (+3.67 s) | ShotNprm: pulse; ShotNprm: number rolls; sound: quartz_tick |
| 100 | `dollars` | `F31076` (+4.67 s) | ShotNprm: pulse |
| 100 | `present` | `F31111` (+5.25 s) | ShotNprm: element fades in |
| 100 | `against` | `F31171` (+6.25 s) | ShotNprm: element fades in; ShotNprm: number rolls |
| 100 | `twenty` | `F31207` (+6.85 s) | ShotNprm: number rolls; sound: quartz_tick |
| 100 | `benefits` | `F31257` (+7.68 s) | ShotNprm: element fades in |
| 101 | `fifteen` | `F31359` (+0.53 s) | ShotEngine: label part arrives: FAA REPLY · 30 OCT 2015; ShotThird: highlight draws on the line |
| 101 | `n` | `F31420` (+1.55 s) | ShotThird: rostrum camera move on the page |
| 101 | `asked` | `F31472` (+2.42 s) | ShotThird: rostrum camera move on the page; ShotThird: highlight draws on the line; sound: highlighter |
| 101 | `third` | `F31506` (+2.98 s) | ShotThird: ring flashes on the scan |
| 102 | `answered` | `F31620` (+0.88 s) | ShotEngine: label part arrives: FAA REPLY · 30 OCT 2015; ShotDesk15: letter comes forward on the desk; sound: relay_click |
| 102 | `existing` | `F31654` (+1.45 s) | ShotDesk15: element fades in; ShotDesk15: label part arrives: FAA ·  TRAINING & CHECKING SUFFICE  · CAROL A-15-29 |
| 102 | `training` | `F31720` (+2.55 s) | ShotDesk15: camera move on the photo or desk |
| 102 | `crews` | `F31785` (+3.63 s) | ShotDesk15: label part arrives: FAA ·  TRAINING & CHECKING SUFFICE  · CAROL A-15-29 |
| 102 | `sufficient` | `F31869` (+5.03 s) | ShotDesk15: label part arrives: FAA ·  TRAINING & CHECKING SUFFICE  · CAROL A-15-29 |
| 102 | `that` | `F31931` (+6.07 s) | ShotDesk15: camera move on the photo or desk |
| 102 | `past` | `F31970` (+6.72 s) | ShotDesk15: letter comes forward on the desk; ShotDesk15: camera move on the photo or desk |
| 102 | `experience` | `F31989` (+7.03 s) | ShotDesk15: element fades in |
| 102 | `not` | `F32066` (+8.32 s) | ShotDesk15: camera move on the photo or desk |
| 102 | `believe` | `F32079` (+8.53 s) | ShotDesk15: letter comes forward on the desk |
| 102 | `successful` | `F32127` (+9.33 s) | ShotDesk15: camera move on the photo or desk |
| 103 | `review` | `F32250` (+0.38 s) | ShotDesk15: element fades in; ShotDesk15: label part arrives: INSTEAD: A REVIEW OF  SAS INSPECTION TOOLS  · NTSB AIR-26-05 P. 60 |
| 103 | `oversight` | `F32286` (+0.98 s) | ShotDesk15: camera move on the photo or desk; ShotDesk15: label part arrives: INSTEAD: A REVIEW OF  SAS INSPECTION TOOLS  · NTSB AIR-26-05 P. 60 |
| 103 | `instead` | `F32321` (+1.57 s) | ShotDesk15: label part arrives: INSTEAD: A REVIEW OF  SAS INSPECTION TOOLS  · NTSB AIR-26-05 P. 60 |
| 104 | `twenty` | `F32410` (+0.52 s) | ShotReview20: pulse on a line, chip or source tag |
| 104 | `review` | `F32463` (+1.40 s) | ShotReview20: pulse on a line, chip or source tag |
| 104 | `systemic` | `F32522` (+2.38 s) | ShotReview20: rostrum camera move on the page; ShotReview20: highlight draws on the line; sound: highlighter |
| 104 | `issues` | `F32555` (+2.93 s) | ShotReview20: ring flashes on the scan |
| 104 | `f` | `F32617` (+3.97 s) | ShotReview20: rostrum camera move on the page |
| 104 | `said` | `F32648` (+4.48 s) | ShotReview20: pulse on a line, chip or source tag |
| 104 | `assessments` | `F32707` (+5.47 s) | ShotReview20: rostrum camera move on the page |
| 104 | `equal` | `F32767` (+6.47 s) | ShotReview20: rostrum camera move on the page; ShotReview20: highlight draws on the line; sound: highlighter |
| 104 | `immediate` | `F32817` (+7.30 s) | ShotReview20: pulse on a line, chip or source tag |
| 104 | `safety` | `F32893` (+8.57 s) | ShotReview20: pulse on a line, chip or source tag |
| 104 | `manifest` | `F32944` (+9.42 s) | ShotReview20: ring flashes on the scan |
| 104 | `single-engine` | `F33027` (+10.80 s) | ShotReview20: pulse on a line, chip or source tag |
| 105 | `july` | `F33155` (+0.28 s) | ShotEngine: label part arrives: FAA REPLY · 04 NOV 2024; sound: paper_slide |
| 105 | `twenty-four` | `F33203` (+1.08 s) | ShotDesk24: element fades in |
| 105 | `n` | `F33269` (+2.18 s) | ShotDesk24: camera move on the photo or desk |
| 105 | `asked` | `F33327` (+3.15 s) | ShotDesk24: letter comes forward on the desk; ShotDesk24: number rolls |
| 105 | `fourth` | `F33364` (+3.77 s) | ShotDesk24: camera move on the photo or desk; ShotDesk24: pulse; ShotDesk24: number rolls |
| 106 | `november` | `F33481` (+0.73 s) | ShotEngine: label part arrives: FAA REPLY · 04 NOV 2024; ShotDesk24: number rolls; sound: paper_slide |
| 106 | `twenty-four` | `F33538` (+1.68 s) | ShotDesk24: camera move on the photo or desk |
| 106 | `f` | `F33614` (+2.95 s) | ShotDesk24: element fades in |
| 106 | `administrator` | `F33646` (+3.48 s) | ShotDesk24: camera move on the photo or desk; ShotDesk24: pulse |
| 106 | `wrote` | `F33695` (+4.30 s) | ShotDesk24: element fades in |
| 107 | `ten` | `F33794` (+0.55 s) | ShotFaaLetter: highlight draws on the line; sound: highlighter |
| 107 | `letter` | `F33861` (+1.67 s) | ShotFaaLetter: pulse on a line, chip or source tag |
| 107 | `driven` | `F33938` (+2.95 s) | ShotFaaLetter: state change |
| 107 | `seven` | `F33977` (+3.60 s) | ShotFaaLetter: highlight draws on the line |
| 107 | `eleven` | `F34051` (+4.83 s) | ShotFaaLetter: highlight draws on the line |
| 107 | `deaths` | `F34081` (+5.33 s) | ShotFaaLetter: pulse on a line, chip or source tag |
| 108 | `latest` | `F34195` (+1.03 s) | ShotFaaLetter: highlight draws on the line |
| 108 | `analysis` | `F34219` (+1.43 s) | ShotFaaLetter: pulse on a line, chip or source tag |
| 108 | `four` | `F34283` (+2.50 s) | ShotFaaLetter: highlight draws on the line; sound: highlighter |
| 108 | `one` | `F34360` (+3.78 s) | ShotFaaLetter: highlight draws on the line |
| 108 | `costs` | `F34423` (+4.83 s) | ShotFaaLetter: highlight draws on the line; sound: highlighter |
| 108 | `risen` | `F34466` (+5.55 s) | ShotFaaLetter: pulse on a line, chip or source tag |
| 109 | `pointed` | `F34524` (+0.20 s) | ShotGuidance: element fades in |
| 109 | `agency's` | `F34598` (+1.43 s) | ShotGuidance: card arrives |
| 109 | `guidance` | `F34652` (+2.33 s) | ShotGuidance: pulse on a line, chip or source tag |
| 109 | `balance` | `F34718` (+3.43 s) | ShotGuidance: pulse on a line, chip or source tag |
| 109 | `eighteen` | `F34792` (+4.67 s) | ShotGuidance: card arrives; sound: relay_click |
| 109 | `nineteen` | `F34849` (+5.62 s) | ShotGuidance: card arrives; sound: relay_click |
| 109 | `said` | `F34918` (+6.77 s) | ShotGuidance: camera move (3D) |
| 109 | `continue` | `F34942` (+7.17 s) | ShotGuidance: camera move (3D) |
| 109 | `surveillance` | `F35006` (+8.23 s) | ShotGuidance: card arrives; ShotGuidance: label part arrives: ROUTINE SURVEILLANCE  · OPERATORS  · W&B PROGRAMS |
| 109 | `operators'` | `F35051` (+8.98 s) | ShotGuidance: label part arrives: ROUTINE SURVEILLANCE  · OPERATORS  · W&B PROGRAMS |
| 109 | `programs` | `F35138` (+10.43 s) | ShotGuidance: label part arrives: ROUTINE SURVEILLANCE  · OPERATORS  · W&B PROGRAMS |
| 110 | `remains` | `F35210` (+0.20 s) | ShotUnlikely: highlight draws on the line; sound: highlighter |
| 110 | `letter` | `F35296` (+1.63 s) | ShotUnlikely: pulse on a line, chip or source tag |
| 110 | `cost-benefit` | `F35368` (+2.83 s) | ShotUnlikely: highlight draws on the line |
| 110 | `improved` | `F35456` (+4.30 s) | ShotUnlikely: highlight draws on the line |
| 110 | `enough` | `F35530` (+5.53 s) | ShotUnlikely: pulse on a line, chip or source tag |
| 110 | `rulemaking` | `F35614` (+6.93 s) | ShotUnlikely: highlight draws on the line |
| 111 | `considered` | `F35728` (+0.82 s) | ShotUnlikely: highlight draws on the line; sound: highlighter |
| 111 | `complete` | `F35803` (+2.07 s) | ShotUnlikely: highlight draws on the line; sound: relay_click |
| 112 | `already` | `F35956` (+0.80 s) | ShotVoluntary: element fades in; ShotVoluntary: label part arrives: PILOT FLIGHT REPORT · 445  · KEPT BY BERING AIR  · SINGLE-ENGINE |
| 112 | `kept` | `F35983` (+1.25 s) | ShotVoluntary: Mount · at; sound: paper_slide |
| 112 | `manifests` | `F36001` (+1.55 s) | ShotVoluntary: label part arrives: PILOT FLIGHT REPORT · 445  · KEPT BY BERING AIR  · SINGLE-ENGINE |
| 112 | `single-engine` | `F36060` (+2.53 s) | ShotVoluntary: label part arrives: PILOT FLIGHT REPORT · 445  · KEPT BY BERING AIR  · SINGLE-ENGINE |
| 112 | `flights` | `F36099` (+3.18 s) | ShotVoluntary: element fades in |
| 112 | `voluntarily` | `F36139` (+3.85 s) | ShotVoluntary: pulse |
| 113 | `rule` | `F36234` (+0.40 s) | ShotAudit: pulse on a line, chip or source tag |
| 113 | `add` | `F36265` (+0.92 s) | ShotAudit: pulse on a line, chip or source tag |
| 113 | `wrote` | `F36345` (+2.25 s) | ShotAudit: pulse on a line, chip or source tag |
| 113 | `required` | `F36400` (+3.17 s) | ShotAudit: rostrum camera move on the page; ShotAudit: highlight draws on the line; sound: highlighter |
| 113 | `inspectors` | `F36481` (+4.52 s) | ShotAudit: pulse on a line, chip or source tag |
| 113 | `audit` | `F36532` (+5.37 s) | ShotAudit: ring flashes on the scan |
| 114 | `ninety-four` | `F36625` (+0.10 s) | ShotDays: element fades in; ShotDays: pulse; ShotDays: number rolls; sound: pen_scratch; sound: stamp |
| 114 | `later` | `F36684` (+1.08 s) | ShotDays: element fades in |
| 114 | `four` | `F36747` (+2.13 s) | ShotDays: element fades in; ShotDays: label part arrives: FLIGHT 445  · UNALAKLEET (PAUN) |
| 114 | `took` | `F36806` (+3.12 s) | ShotDays: state change |
| 114 | `unalakleet` | `F36852` (+3.88 s) | ShotDays: label part arrives: FLIGHT 445  · UNALAKLEET (PAUN) |
