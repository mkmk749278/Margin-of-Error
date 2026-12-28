# Choreography index: Act 1, Act 2, Act 3, Act 4, Act 5

Word-level choreography (PLAYBOOK §10.6), **generated from the scene code** (`python3 scripts/choreo_index.py` from the film folder; re-run after
any edit) so it cannot drift from it. One row per word-locked event: the spoken trigger, its measured frame (60 fps) and offset
from the sentence start, the scene component, and what changes (the on-screen text that arrives, or the driving line of
code). Kit: `lib/remotion/Kinetic.tsx` and `remotion/beats.tsx` (`KeyLine` parts land on their words, `ChunkQuote` reveals a
record quote chunk by chunk, `WordLine` builds a title word by word). Kit for this film: `remotion/parts*.tsx`.
Sync audit: `review/sync_audit.md`.

**0** · In February twenty eighteen, America's workplace safety agency emailed the United States Coast Guard about the company building the Titan submersible.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `February` | `F17` (+0.28 s) | (scene list) | sound effect cue |
| `eighteen` | `F88` (+1.47 s) | ShotEmail | const eighteen = wf(0, 'eighteen'); |
| `workplace` | `F159` (+2.65 s) | ShotEmail | text: U.S. COAST GUARD REPORT · FIG. 117 |
| `emailed` | `F257` (+4.28 s) | ShotEmail | tween · const a = tween(f, eighteen + 20, wf(0, 'emailed'), 0, 1, ease.camera) |
| `Coast` | `F338` (+5.63 s) | ShotEmail | <Mark f={f} at={wf(0, 'coast')} x={40} y={39} w={440} h={26} /> |
| `company` | `F405` (+6.75 s) | (scene list) | sound effect cue |
| `building` | `F431` (+7.18 s) | ShotEmail | tween · const b = tween(f, wf(0, 'building') - 30, titan + 10, 0, 1, ease.came |
| `Titan` | `F461` (+7.68 s) | ShotEmail | const titan = wf(0, 'titan'); |

**1** · The Coast Guard's own investigation found that the email was never received.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `never` | `F750` (+3.20 s) | ShotEmail | const never = wf(1, 'never'); |
| `received` | `F769` (+3.52 s) | (scene list) | sound effect cue |

**3** · Five years later, on its way down to the Titanic, Titan imploded.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Titan` | `F1596` (+3.27 s) | ? | fall: wf(3, 'titan') - 34, |
| `imploded` | `F1625` (+3.75 s) | ShotFall | const out = wf(3, 'imploded'); |

**4** · All five people on board were killed.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `five` | `F1711` (+0.27 s) | ShotSearch | <Pop f={f} at={wf(4, 'five')} style={{left: 96, bottom: 150}} until={CUT.line -  |

**5** · And that email was not the only message.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `email` | `F1903` (+0.37 s) | ShotSearch | {y: 0, at: wf(5, 'email'), lit: null, date: '26 FEB 2018', what: 'THE EMAIL'}, |

**6** · The next year, OceanGate's name did reach the Coast Guard, on a list of cases.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `next` | `F2052` (+0.10 s) | ShotLine | const y = interpolate(f, [CUT.line, wf(6, 'next'), wf(6, 'list'), CUT.canada, CU |
| `list` | `F2270` (+3.73 s) | (scene list) | sound effect cue |

**7** · In Canada, a government observer went to sea with the company, and reported that no regulator had certified Titan.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `reported` | `F2573` (+3.68 s) | ShotSearch | {y: 1500, at: wf(7, 'reported'), lit: wf(7, 'no'), date: 'JUL 2021', what: 'AN O |
| `no` | `F2616` (+4.40 s) | (scene list) | sound effect cue |
| `certified` | `F2681` (+5.48 s) | ShotLine | const y = interpolate(f, [CUT.line, wf(6, 'next'), wf(6, 'list'), CUT.canada, CU |

**8** · The ministry responsible for safety was not told.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `ministry` | `F2776` (+0.10 s) | ShotLine | const y = interpolate(f, [CUT.line, wf(6, 'next'), wf(6, 'list'), CUT.canada, CU |
| `not` | `F2909` (+2.32 s) | (scene list) | sound effect cue |

**9** · This is not the story of the hull.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `hull` | `F3064` (+1.38 s) | ShotLeave | lead · <AbsoluteFill style={{background: colors.void, opacity: 0.75 * lead(f, |

**10** · It is the story of who was told, and where each message stopped.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `story` | `F3139` (+0.40 s) | ShotLeave | {src: 'pages/roi_p001.jpg', at: wf(10, 'story'), x: 130, rz: -3, h: 2420, w: 187 |
| `who` | `F3178` (+1.05 s) | ShotLeave | {src: 'pages/mir_p001.jpg', at: wf(10, 'who'), x: 700, rz: 1.5, h: 2420, w: 1870 |
| `told` | `F3208` (+1.55 s) | ShotCovers | lead · <div style={{position: 'absolute', left: 1280, top: 300, opacity: lead |
| `message` | `F3302` (+3.12 s) | ShotCovers | const line = prog(f, wf(10, 'told') - 6, wf(10, 'message')); |
| `stopped` | `F3331` (+3.60 s) | ShotCovers | lead · const stop = lead(f, wf(10, 'stopped'), 10); |

**11** · It begins with David Lochridge.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Lochridge` | `F3488` (+1.23 s) | ShotMan | <Pop f={f} at={wf(11, 'lochridge')} style={{left: 96, bottom: 200}}> |

**12** · He was OceanGate's director of marine operations, responsible for the safety of its crews and its clients.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `director` | `F3606` (+0.90 s) | ShotMan | <Pop f={f} at={wf(12, 'director')} style={{left: 96, bottom: 132}}> |
| `safety` | `F3783` (+3.85 s) | ? | window: wf(12, 'safety') - 24, |
| `crews` | `F3823` (+4.52 s) | ShotWindow | lead · <FallingSub width={W} height={H} cam={mixCam({pos: [11, 1.2, 8], look: |
| `clients` | `F3874` (+5.37 s) | ShotWindow | lead · <FallingSub width={W} height={H} cam={mixCam({pos: [11, 1.2, 8], look: |

**13** · In January twenty eighteen, he inspected the first Titan submersible, and listed twenty-six parts that needed correcting, or a closer look.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `first` | `F4098` (+2.70 s) | ShotHull1 | <Pop f={f} at={wf(13, 'first')} style={{left: 96, bottom: 150}}> |
| `listed` | `F4204` (+4.47 s) | ? | list: wf(13, 'listed') - 16, |
| `twenty-six` | `F4227` (+4.85 s) | (scene list) | sound effect cue |
| `correcting` | `F4321` (+6.42 s) | ShotTable | hl= · return <Doc src="pages/roi_p148.jpg" from={CUT.table} to={CUT.fired} p |
| `closer` | `F4382` (+7.43 s) | ShotTable | const c = wf(13, 'closer'); |

**14** · Five days later, the company fired him.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `fired` | `F4560` (+1.73 s) | ShotFired | const fired = wf(14, 'fired'); |

**15** · Its letter said that he and the chief executive were at an impasse over the hull.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `impasse` | `F4801` (+2.95 s) | (scene list) | sound effect cue |
| `hull` | `F4859` (+3.92 s) | ShotFired | hl= · return <Doc src="pages/roi_p149.jpg" from={CUT.fired} to={CUT.sign} pu |

**16** · Two weeks after that, Lochridge filed a complaint with the federal government.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `filed` | `F5045` (+1.88 s) | ShotSign | <Pop f={f} at={wf(16, 'filed')} style={{right: 110, bottom: 150}}> |

**18** · In America, the agency that hears a worker's complaint, and the agency that can stop a vessel, are not the same.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `hears` | `F5602` (+1.80 s) | ShotSplit | const ShotSplit: React.FC = () => <TwoPlaces from={CUT.split} to={CUT.osha} litL |
| `stop` | `F5764` (+4.50 s) | ShotSplit | const ShotSplit: React.FC = () => <TwoPlaces from={CUT.split} to={CUT.osha} litL |
| `not` | `F5840` (+5.77 s) | ShotSplit | const ShotSplit: React.FC = () => <TwoPlaces from={CUT.split} to={CUT.osha} litL |

**19** · The workplace safety agency is called Osha.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Osha` | `F6045` (+2.18 s) | ShotOsha | <Pop f={f} at={wf(19, 'osha')} style={{right: 110, bottom: 150}}> |

**23** · So when Osha opens a seafarer's case, it writes to the Coast Guard.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Osha` | `F6743` (+0.35 s) | ShotWire | lead · <circle cx={x0} cy={y(x0)} r={18} fill={colors.amber} opacity={lead(f, |
| `writes` | `F6878` (+2.60 s) | (scene list) | sound effect cue |
| `Coast` | `F6912` (+3.17 s) | ShotWire | <TwoPlaces from={CUT.wire} to={CUT.filed} litL={wf(23, 'osha')} litR={wf(23, 'co |

**24** · One message connects the people who heard the danger to the people who can act.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `One` | `F6981` (+0.08 s) | ShotWire | lead · const on = lead(f, wf(24, 'one'), 12); |
| `heard` | `F7084` (+1.80 s) | ShotWire | tween · const go = tween(f, wf(24, 'heard'), wf(24, 'act') + 4, 0, 1, ease.cam |
| `act` | `F7209` (+3.88 s) | (scene list) | sound effect cue |

**25** · Lochridge filed on the sixth of February.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `filed` | `F7323` (+0.47 s) | ShotFiled | hl= · const ShotFiled: React.FC = () => <Doc src="pages/roi_p149.jpg" from={ |
| `sixth` | `F7365` (+1.17 s) | ShotFiled | hl= · const ShotFiled: React.FC = () => <Doc src="pages/roi_p149.jpg" from={ |
| `February` | `F7392` (+1.62 s) | ShotFiled | hl= · const ShotFiled: React.FC = () => <Doc src="pages/roi_p149.jpg" from={ |

**26** · He told an Osha investigator that sections cut off the hull were like Swiss cheese.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Swiss` | `F7668` (+3.58 s) | ShotHull | <Pop f={f} at={wf(26, 'swiss')} style={{left: 96, top: 90}}> |

**27** · The chief executive had already told him they were scrap, cut off for that reason.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `scrap` | `F7894` (+2.37 s) | ShotHull | const scrap = wf(27, 'scrap'); |

**28** · Twenty days after he filed, the email went out.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `after` | `F8079` (+0.62 s) | ShotDays | <Num f={f} keys={[{frame: CUT.days + 4, value: 0}, {frame: wf(28, 'after'), valu |
| `went` | `F8182` (+2.33 s) | (scene list) | sound effect cue |

**29** · It is three sentences long.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `three` | `F8279` (+0.32 s) | (scene list) | sound effect cue |

**30** · None of them mentions a hull, or the Titanic.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `None` | `F8387` (+0.08 s) | ShotThree | lead · const none = lead(f, wf(30, 'none'), 30); |

**31** · It says that a complaint of retaliation is enclosed, and that an investigation is currently being conducted.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `retaliation` | `F8650` (+1.25 s) | ShotThree | {mark({x: 688, y: 300, w: 270, at: wf(31, 'retaliation')}, 1, 'ret')} |
| `enclosed` | `F8706` (+2.18 s) | ShotThree | const enc = wf(31, 'enclosed'); |
| `investigation` | `F8783` (+3.47 s) | ShotThree | tween · const b = tween(f, wf(31, 'investigation') - 30, cur + 10, 0, 1, ease. |
| `currently` | `F8849` (+4.57 s) | (scene list) | sound effect cue |
| `conducted` | `F8896` (+5.35 s) | ShotThree | {mark({x: 38, y: 420, w: 255, at: wf(31, 'conducted'), dur: 14}, 1, 'con')} |

**32** · An agency worksheet on the case gave his allegation in one line: that he was discharged in retaliation for raising safety concerns about the development and testing of a submersible.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `discharged` | `F9231` (+4.55 s) | ShotSheet | <Pop f={f} at={wf(32, 'discharged')} style={{left: 96, bottom: 190}}> |
| `safety` | `F9371` (+6.88 s) | ShotSheet | <Pop f={f} at={wf(32, 'safety')} style={{left: 96, bottom: 116}}> |

**33** · The email was addressed to someone at the Coast Guard who used to have the job of watching for these cases.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `used` | `F9796` (+2.87 s) | ShotRack | lead · <RowTag cam={c2} row="top" text="THE PERSON WHO USED TO HAVE THE JOB"  |

**34** · Someone else had since taken over.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Someone` | `F9970` (+0.05 s) | ShotRack | lead · <RowTag cam={c2} row="bottom" text="THE PERSON WHO HAD THE JOB" o={lea |
| `taken` | `F10033` (+1.10 s) | ShotRack | const over = wf(34, 'taken'); |

**35** · After the implosion, Coast Guard investigators went back through the digital records.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Guard` | `F10239` (+1.63 s) | ? | page: wf(35, 'guard') - 12, |

**36** · The email, they determined, was not received by the person it was sent to.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `email` | `F10445` (+0.18 s) | ShotPage | hl= · <Doc src="pages/roi_p150.jpg" from={CUT.page} to={CUT.log} pushTo={wf( |
| `not` | `F10551` (+1.95 s) | (scene list) | sound effect cue |
| `person` | `F10611` (+2.95 s) | ShotPage | {x: 335, y: 828, w: 885, h: 46, start: wf(36, 'not') - 12, draw: wf(36, 'person' |

**37** · So it was never forwarded to the person now doing the job.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `never` | `F10747` (+0.72 s) | ShotPage | {x: 335, y: 873, w: 460, h: 46, start: wf(37, 'never') + 4, draw: wf(37, 'job')  |
| `job` | `F10875` (+2.85 s) | ShotPage | {x: 335, y: 873, w: 460, h: 46, start: wf(37, 'never') + 4, draw: wf(37, 'job')  |

**39** · Osha had written to that same person about other cases, before that day, and after it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `written` | `F11087` (+0.43 s) | ShotLog | lead · <RowTag cam={cam} row="top" text="USED TO HAVE THE JOB" o={lead(f, wf( |
| `person` | `F11150` (+1.48 s) | ShotLog | const t0 = [wf(39, 'written'), wf(39, 'person'), wf(39, 'cases'), wf(39, 'after' |
| `cases` | `F11210` (+2.48 s) | ShotLog | const t0 = [wf(39, 'written'), wf(39, 'person'), wf(39, 'cases'), wf(39, 'after' |
| `after` | `F11346` (+4.75 s) | ShotLog | const t0 = [wf(39, 'written'), wf(39, 'person'), wf(39, 'cases'), wf(39, 'after' |

**40** · Those arrived.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `arrived` | `F11420` (+0.27 s) | (scene list) | sound effect cue |

**41** · Those were forwarded.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `forwarded` | `F11513` (+0.58 s) | (scene list) | sound effect cue |

**42** · This one was not.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `one` | `F11622` (+0.27 s) | ShotLog | const one = wf(42, 'one'); |
| `not` | `F11655` (+0.82 s) | ShotLog | const not = wf(42, 'not'); |

**44** · Nine days later, Osha wrote to Lochridge.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Nine` | `F11918` (+0.05 s) | ShotLetter | <Pop f={f} at={wf(44, 'nine')} style={{right: 110, top: 80}}> |
| `wrote` | `F12005` (+1.50 s) | ShotLetter | {x: 1030, y: 12, w: 545, h: 52, start: wf(44, 'wrote') - 20, draw: 34}, |

**45** · It would be investigating his complaint, it said, and the Coast Guard had been notified.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `investigating` | `F12112` (+0.38 s) | ShotLetter | {x: 150, y: 164, w: 1125, h: 52, start: wf(45, 'investigating') - 20, draw: 44}, |
| `Coast` | `F12273` (+3.07 s) | ShotLetter | {x: 150, y: 240, w: 1200, h: 52, start: wf(45, 'coast') - 8, draw: wf(45, 'notif |
| `notified` | `F12326` (+3.95 s) | (scene list) | sound effect cue |

**46** · That is the message he read out, six years later, at the Coast Guard's own hearing.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `six` | `F12496` (+1.82 s) | ShotRead | <Pop f={f} at={wf(46, 'six')} style={{left: 96, bottom: 130}}> |

**49** · And not yet the hull that would implode: the one Lochridge had inspected was the first of two, and that February it was still being tested in shallow water.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `implode` | `F13065` (+1.43 s) | (scene list) | sound effect cue |
| `the` | `F13125` (+2.43 s) | ShotHulls | tween · const b = tween(f, wf(49, 'the', 1) - 10, wf(49, 'first'), 0, 1, ease. |
| `inspected` | `F13178` (+3.32 s) | (scene list) | sound effect cue |
| `first` | `F13232` (+4.22 s) | ShotHulls | tween · const b = tween(f, wf(49, 'the', 1) - 10, wf(49, 'first'), 0, 1, ease. |
| `that` | `F13314` (+5.58 s) | ? | shallow: wf(49, 'that', 1) - 14, |
| `shallow` | `F13457` (+7.97 s) | ShotShallow | <Pop f={f} at={wf(49, 'shallow')} style={{left: 96, bottom: 130}}> |

**51** · Under American law, a submersible that carries even one paying passenger must be inspected by the Coast Guard.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `submersible` | `F13779` (+1.38 s) | ShotLaw | hl= · <Doc src="pages/mir_p067.jpg" from={CUT.law} to={CUT.never} pushTo={wf |
| `paying` | `F13894` (+3.30 s) | ShotLaw | {x: 236, y: 1645, w: 310, h: 46, start: wf(51, 'paying') - 16, draw: 26}, |
| `must` | `F13959` (+4.38 s) | ShotLaw | {x: 550, y: 1645, w: 927, h: 46, start: wf(51, 'must') - 8, draw: wf(51, 'guard' |
| `Guard` | `F14054` (+5.97 s) | ShotLaw | {x: 550, y: 1645, w: 927, h: 46, start: wf(51, 'must') - 8, draw: wf(51, 'guard' |

**52** · OceanGate never applied for an inspection of either Titan hull.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `never` | `F14137` (+0.63 s) | (scene list) | sound effect cue |
| `applied` | `F14156` (+0.95 s) | ShotNever | {x: 266, y: 279, w: 776, h: 46, start: wf(52, 'applied') - 6, draw: wf(52, 'insp |
| `inspection` | `F14194` (+1.58 s) | ShotNever | {x: 266, y: 279, w: 776, h: 46, start: wf(52, 'applied') - 6, draw: wf(52, 'insp |

**53** · It never registered them, with any state, or any country.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `never` | `F14342` (+0.13 s) | (scene list) | sound effect cue |
| `state` | `F14446` (+1.87 s) | ShotNever | {x: 266, y: 370, w: 473, h: 46, start: wf(53, 'state'), draw: wf(53, 'country')  |
| `country` | `F14509` (+2.92 s) | ShotNever | {x: 266, y: 370, w: 473, h: 46, start: wf(53, 'state'), draw: wf(53, 'country')  |

**55** · In twenty twelve, two Coast Guard offices, in Miami and in San Francisco, told the company that people it wanted to carry on an earlier submersible counted as passengers for hire.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `twelve` | `F14715` (+0.47 s) | ShotOld | <Pop f={f} at={wf(55, 'twelve')} style={{left: 96, bottom: 130}}> |
| `Miami` | `F14848` (+2.68 s) | ShotMiami | hl= · const ShotMiami: React.FC = () => <Doc src="pages/roi_p089.jpg" from={ |
| `San` | `F14906` (+3.65 s) | ShotFrisco | {x: 453, y: 145, w: 530, h: 46, start: wf(55, 'san') - 6, draw: 30}, |
| `told` | `F14974` (+4.78 s) | ShotFrisco | hl= · <Doc src="pages/roi_p091.jpg" from={CUT.frisco} to={CUT.badge} pushTo= |
| `counted` | `F15203` (+8.60 s) | (scene list) | sound effect cue |
| `passengers` | `F15238` (+9.18 s) | ShotFrisco | {x: 335, y: 191, w: 711, h: 46, start: wf(55, 'passengers') - 6, draw: wf(55, 'h |
| `hire` | `F15285` (+9.97 s) | ShotFrisco | {x: 335, y: 191, w: 711, h: 46, start: wf(55, 'passengers') - 6, draw: wf(55, 'h |

**56** · By then, the company was already calling its paying customers citizen scientists.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `paying` | `F15477` (+2.32 s) | ShotBadge | const paying = wf(56, 'paying'); |
| `citizen` | `F15545` (+3.45 s) | (scene list) | sound effect cue |

**57** · Later, borrowing a term from the space industry, it called them mission specialists.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `borrowing` | `F15686` (+0.62 s) | ShotBadge | tween · const space = tween(f, wf(57, 'borrowing') - 10, wf(57, 'industry') +  |
| `industry` | `F15772` (+2.05 s) | ShotBadge | tween · const space = tween(f, wf(57, 'borrowing') - 10, wf(57, 'industry') +  |
| `mission` | `F15869` (+3.67 s) | (scene list) | sound effect cue |

**59** · The payment did not.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `payment` | `F16058` (+0.12 s) | ShotBadge | flash · const glow = flash(f, wf(59, 'not'), 0.5) * (f > wf(59, 'payment') - 6 |
| `not` | `F16103` (+0.87 s) | ShotBadge | flash · const glow = flash(f, wf(59, 'not'), 0.5) * (f > wf(59, 'payment') - 6 |

**60** · The board of investigation found the company used it to conceal illegal passenger operations.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `used` | `F16323` (+2.23 s) | ShotConceal | hl= · const ShotConceal: React.FC = () => <Doc src="pages/roi_p300.jpg" from |
| `conceal` | `F16351` (+2.70 s) | ShotConceal | hl= · const ShotConceal: React.FC = () => <Doc src="pages/roi_p300.jpg" from |
| `operations` | `F16457` (+4.47 s) | ShotConceal | hl= · const ShotConceal: React.FC = () => <Doc src="pages/roi_p300.jpg" from |

**64** · At the time, Coast Guard policy limited certified passenger submersibles to one hundred and fifty feet.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `policy` | `F17279` (+1.37 s) | ShotDepth | tween · const ft = interpolate(f, [CUT.depth, wf(64, 'policy'), fifty, wf(65,  |
| `fifty` | `F17504` (+5.12 s) | (scene list) | sound effect cue |

**65** · The Titanic is more than twelve thousand feet down.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `The` | `F17568` (+-0.02 s) | (scene list) | sound effect cue |
| `Titanic` | `F17575` (+0.10 s) | ShotDepth | lead · <div style={{position: 'absolute', left: 96, bottom: 120, background:  |
| `thousand` | `F17685` (+1.93 s) | ShotDepth | const down = wf(65, 'thousand') + 10; |
| `feet` | `F17715` (+2.43 s) | ShotDepth | <div style={T(32, {color: colors.ink})}>{f > wef(65, 'feet') ? 'TITANIC · 3,658+ |

**67** · In early twenty seventeen, OceanGate announced trips to the Titanic at one hundred and five thousand, one hundred and twenty-nine dollars each.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Titanic` | `F18240` (+3.05 s) | ShotPrice | hl= · <Doc src="pages/roi_p068.jpg" from={CUT.price} to={CUT.seats} pushTo={ |
| `hundred` | `F18309` (+4.20 s) | ShotPrice | const hundred = wf(67, 'hundred'); |
| `thousand` | `F18355` (+4.97 s) | ShotPrice | <Num f={f} keys={[{frame: hundred - 20, value: 0}, {frame: wf(67, 'thousand'), v |
| `dollars` | `F18465` (+6.80 s) | (scene list) | sound effect cue |

**68** · It was the cost of a first-class suite on the Titanic's only voyage, adjusted for inflation.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `suite` | `F18663` (+1.62 s) | ShotPrice | {x: 335, y: 1528, w: 385, h: 46, start: wf(68, 'suite') - 14, draw: 40}, |

**69** · The chief executive, Stockton Rush, said all fifty-four places for the next year were filled.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `fifty-four` | `F19080` (+2.95 s) | ShotSeats | const a = wf(69, 'fiftyfour'); |
| `places` | `F19115` (+3.53 s) | ShotSeats | const n = interpolate(f, [a, wf(69, 'places') + 10, b], [0, 36, 54], clamp); |
| `filled` | `F19210` (+5.12 s) | (scene list) | sound effect cue |

**70** · That was more than five million dollars, for a submersible that was not yet finished.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `more` | `F19270` (+0.45 s) | ShotFive | hl= · const ShotFive: React.FC = () => <Doc src="pages/roi_p068.jpg" from={C |
| `five` | `F19299` (+0.93 s) | ShotFive | hl= · const ShotFive: React.FC = () => <Doc src="pages/roi_p068.jpg" from={C |
| `million` | `F19330` (+1.45 s) | ShotFive | hl= · const ShotFive: React.FC = () => <Doc src="pages/roi_p068.jpg" from={C |
| `submersible` | `F19429` (+3.10 s) | ? | unfinished: wf(70, 'submersible') - 20, |
| `yet` | `F19505` (+4.37 s) | ShotUnfinished | lead · <FallingSub width={W} height={H} cam={mixCam({pos: [-6, 5, 13], look:  |

**72** · He looked up the rules.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `He` | `F19864` (+-0.02 s) | ShotRules | <Pop f={f} at={wf(72, 'he')} style={{left: 96, bottom: 130}}> |

**73** · He testified that his supervisor took him to lunch with Mr. Rush, where he raised the question of carrying paying passengers without an inspection.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `raised` | `F20197` (+4.00 s) | ? | paying: wf(73, 'raised') - 14, |
| `passengers` | `F20307` (+5.83 s) | ShotPaying | lead · <FallingSub width={W} height={H} cam={mixCam({pos: [13, 1.4, 7], look: |

**74** · Mr. Rush, he testified, said that Titan would be registered in the Bahamas, and launched from Canada, to stay outside American jurisdiction.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `registered` | `F20632` (+3.15 s) | (scene list) | sound effect cue |
| `Bahamas` | `F20674` (+3.85 s) | ShotFlag | {x: 780, y: 12, w: 740, h: 54, start: wf(74, 'registered') - 14, draw: wf(74, 'b |
| `launched` | `F20728` (+4.75 s) | ShotFlag | {x: 150, y: 88, w: 445, h: 54, start: wf(74, 'launched') - 10, draw: wf(74, 'can |
| `Canada` | `F20763` (+5.33 s) | ShotFlag | {x: 150, y: 88, w: 445, h: 54, start: wf(74, 'launched') - 10, draw: wf(74, 'can |
| `stay` | `F20813` (+6.17 s) | ShotFlag | {x: 610, y: 88, w: 815, h: 54, start: wf(74, 'stay') - 8, draw: 60}, |
| `jurisdiction` | `F20891` (+7.47 s) | ShotFlag | {x: 150, y: 164, w: 285, h: 54, start: wf(74, 'jurisdiction') - 12, draw: 16}, |

**76** · That is one man's account, given under oath.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `one` | `F21481` (+0.47 s) | ShotAccount | <Pop f={f} at={wf(76, 'one')} style={{left: 96, bottom: 130}}> |

**78** · Mr. Rush died on board Titan, and cannot answer it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `died` | `F21982` (+0.72 s) | ShotEmpty | lead · const off = lead(f, wf(78, 'died') + 6, 16); |
| `cannot` | `F22079` (+2.33 s) | ShotEmpty | lead · <FallingSub width={W} height={H} cam={{pos: [6, 3 + 5 * k * k, 18], lo |

**83** · He testified that he assumed Osha would get involved, and the Coast Guard too, if it was passed on.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `if` | `F23289` (+4.25 s) | ShotGap | lead · <MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL}  |
| `passed` | `F23312` (+4.63 s) | ShotGap | lead · <div style={{position: 'absolute', left: gx, top: gy + 6, transform: ' |

**84** · So now, two people thought it was being handled.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `two` | `F23426` (+0.85 s) | (scene list) | sound effect cue |
| `handled` | `F23507` (+2.20 s) | (scene list) | sound effect cue |

**85** · In June, OceanGate sued Lochridge.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `June` | `F23632` (+0.22 s) | ShotSued | <LateChip at={wf(85, 'june')} text="25 JUN 2018" /> |
| `OceanGate` | `F23676` (+0.95 s) | ShotSued | {x: 996, y: 373, w: 623, h: 46, start: wf(85, 'oceangate') - 8, draw: 44}, |
| `Lochridge` | `F23740` (+2.02 s) | ShotSued | {x: 335, y: 418, w: 232, h: 46, start: wf(85, 'lochridge') - 6, draw: 16}, |

**86** · It accused him, among other things, of breaking a confidentiality agreement by sharing information with Osha.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `sharing` | `F24062` (+4.40 s) | (scene list) | sound effect cue |
| `with` | `F24121` (+5.38 s) | ShotSued | {x: 335, y: 555, w: 127, h: 46, start: wf(86, 'with'), draw: 16}, |

**89** · At the end of August, he asked again.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `August` | `F25101` (+0.60 s) | ShotPile | <Pop f={f} at={wf(89, 'august')} style={{right: 130, top: 170}}> |

**91** · The investigator later told the inquiry that his office had been extremely backlogged.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `inquiry` | `F25989` (+1.53 s) | ShotBacklog | hl= · const ShotBacklog: React.FC = () => <Doc src="pages/cg082_p1093.jpg" f |
| `extremely` | `F26079` (+3.03 s) | ShotBacklog | hl= · const ShotBacklog: React.FC = () => <Doc src="pages/cg082_p1093.jpg" f |
| `backlogged` | `F26126` (+3.82 s) | ShotBacklog | hl= · const ShotBacklog: React.FC = () => <Doc src="pages/cg082_p1093.jpg" f |

**92** · The lawsuit, he said, had been a big red flag.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `lawsuit` | `F26197` (+0.13 s) | ShotFlagRed | hl= · const ShotFlagRed: React.FC = () => <Doc src="pages/cg082_p1093.jpg" f |
| `had` | `F26274` (+1.42 s) | ShotFlagRed | hl= · const ShotFlagRed: React.FC = () => <Doc src="pages/cg082_p1093.jpg" f |
| `been` | `F26283` (+1.57 s) | ShotFlagRed | hl= · const ShotFlagRed: React.FC = () => <Doc src="pages/cg082_p1093.jpg" f |
| `red` | `F26322` (+2.22 s) | (scene list) | sound effect cue |

**94** · In November, they settled.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `November` | `F26608` (+0.15 s) | ShotSettled | <LateChip at={wf(94, 'november')} text="28 NOV 2018" /> |

**95** · There was no ruling, and he testified that no money changed hands.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `ruling` | `F26744` (+0.52 s) | ShotSettled | hl= · <Doc src="pages/tr_settle.jpg" page={{w: 1630, h: 305}} from={CUT.sett |
| `no` | `F26845` (+2.20 s) | ShotSettled | {x: 150, y: 90, w: 392, h: 54, start: wf(95, 'no', 1) - 8, draw: 24}, |
| `money` | `F26857` (+2.40 s) | ShotSettled | {x: 608, y: 167, w: 945, h: 54, start: wf(95, 'money') - 8, draw: 50}, |

**96** · But the settlement required him to withdraw his complaint.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `withdraw` | `F27043` (+1.55 s) | (scene list) | {id: 'pull', from: CUT.pull, to: CUT.dive + 14, C: ShotPull, cues: slide(wf(96,  |
| `complaint` | `F27081` (+2.18 s) | ShotPull | tween · const out = tween(f, wd - 16, wf(96, 'complaint') + 24, 0, 1, ease.cam |

**97** · In December, in the Bahamas, Stockton Rush took that first hull down, alone, to nearly thirteen thousand feet: three thousand nine hundred and thirty-nine metres.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `first` | `F27368` (+3.42 s) | ShotDive | <Pop f={f} at={wf(97, 'first')} style={{left: 96, bottom: 150}}> |
| `down` | `F27408` (+4.08 s) | (scene list) | sound effect cue |
| `feet` | `F27596` (+7.22 s) | (scene list) | sound effect cue |
| `metres` | `F27775` (+10.20 s) | ShotDive | const metres = wf(97, 'metres'); |

**98** · That is deeper than the Titanic.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `deeper` | `F27853` (+0.42 s) | ShotDive | lead · const wreck = lead(f, wf(98, 'deeper') + 6, 16); |

**99** · The same week, the complaint was closed.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `closed` | `F28074` (+1.88 s) | (scene list) | sound effect cue |

**100** · And the investigation that the email said was being conducted?

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `being` | `F28311` (+2.05 s) | (scene list) | sound effect cue |
| `conducted` | `F28324` (+2.27 s) | ShotEmail | lead · const dark = 0.75 * lead(f, wf(100, 'conducted') + 34, 26); |

**101** · The board found that Osha never started it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Osha` | `F28444` (+0.98 s) | ShotNever | hl= · const ShotNever: React.FC = () => <Doc src="pages/roi_never.jpg" page= |
| `never` | `F28469` (+1.40 s) | ShotNever | hl= · const ShotNever: React.FC = () => <Doc src="pages/roi_never.jpg" page= |
| `started` | `F28489` (+1.73 s) | ShotNever | hl= · const ShotNever: React.FC = () => <Doc src="pages/roi_never.jpg" page= |

**102** · Osha has said that it did open one.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `did` | `F28613` (+1.12 s) | ShotOpened | <Pop f={f} at={wf(102, 'did')} style={{right: 110, bottom: 150}}> |

**106** · After the settlement, he testified, he understood that he could not go to the Coast Guard, or to any other agency.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Coast` | `F29891` (+3.88 s) | (scene list) | sound effect cue |
| `other` | `F29974` (+5.27 s) | (scene list) | sound effect cue |

**107** · In April twenty nineteen, Mr. Rush took three more people down in that same hull, to more than twelve thousand three hundred feet.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `down` | `F30349` (+3.95 s) | (scene list) | sound effect cue |
| `same` | `F30389` (+4.62 s) | ShotThree | <Pop f={f} at={wf(107, 'same')} style={{left: 96, bottom: 150}}> |
| `feet` | `F30576` (+7.73 s) | (scene list) | sound effect cue |

**108** · Almost as deep as the Titanic.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `deep` | `F30660` (+0.65 s) | ShotThree | text: 3,760 m |

**109** · The next month, a pilot shone a light behind the hull's lining, and saw a crack.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `month` | `F30786` (+0.40 s) | ShotLight | <Pop f={f} at={wf(109, 'month')} style={{left: 96, top: 80}}> |
| `light` | `F30874` (+1.87 s) | (scene list) | sound effect cue |
| `lining` | `F30940` (+2.97 s) | ShotLight | const y = interpolate(f, [on - 6, wf(109, 'lining'), wf(109, 'crack')], [48, 40, |
| `saw` | `F30991` (+3.82 s) | ShotLight | const saw = wf(109, 'saw'); |
| `crack` | `F31009` (+4.12 s) | (scene list) | sound effect cue |

**110** · A former director of engineering said it ran about four feet.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `said` | `F31166` (+1.68 s) | ShotFour | hl= · const ShotFour: React.FC = () => <Doc src="pages/roi_p161.jpg" from={C |
| `ran` | `F31184` (+1.98 s) | (scene list) | {id: 'four', from: CUT.four, to: CUT.told + 12, C: ShotFour, cues: [...slide(CUT |

**111** · The board found that the company told no government authority about it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `found` | `F31310` (+0.47 s) | ShotTold | hl= · const ShotTold: React.FC = () => <Doc src="pages/roi_p162.jpg" from={C |
| `company` | `F31342` (+1.00 s) | ShotTold | hl= · const ShotTold: React.FC = () => <Doc src="pages/roi_p162.jpg" from={C |
| `no` | `F31395` (+1.88 s) | (scene list) | {id: 'told', from: CUT.told, to: CUT.retired + 12, C: ShotTold, cues: [...slide( |
| `authority` | `F31438` (+2.60 s) | ShotTold | hl= · const ShotTold: React.FC = () => <Doc src="pages/roi_p162.jpg" from={C |

**113** · The hull Lochridge complained about never went to the Titanic.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `never` | `F31767` (+1.82 s) | ShotRetired | lead · <AbsoluteFill style={{background: colors.void, opacity: 0.55 * lead(f, |

**114** · But in twenty eighteen, while his complaint sat in a queue, people were already diving in it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `eighteen` | `F31915` (+0.58 s) | ShotQueue | <Pop f={f} at={wf(114, 'eighteen')} style={{right: 130, bottom: 130}}> |
| `people` | `F32086` (+3.43 s) | ShotDiving | hl= · const ShotDiving: React.FC = () => <Doc src="pages/roi_p157.jpg" from= |
| `diving` | `F32147` (+4.45 s) | ShotDiving | hl= · const ShotDiving: React.FC = () => <Doc src="pages/roi_p157.jpg" from= |

**115** · A second hull was built to replace it, using titanium end pieces from the first.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `second` | `F32230` (+0.17 s) | ShotEnds | lead · <div style={{position: 'absolute', left: bx, top: by + 20, transform:  |
| `hull` | `F32253` (+0.55 s) | ShotEnds | const k = smooth((f - wf(115, 'hull') + 30) / (wf(115, 'titanium') + 40 - wf(115 |
| `built` | `F32277` (+0.95 s) | ShotEnds | lead · <TwoHulls width={W} height={H} cam={cam} second={lead(f, wf(115, 'buil |
| `titanium` | `F32368` (+2.47 s) | ShotEnds | lead · <TwoHulls width={W} height={H} cam={cam} second={lead(f, wf(115, 'buil |
| `first` | `F32464` (+4.07 s) | (scene list) | sound effect cue |

**116** · And something else carried over.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `something` | `F32524` (+0.15 s) | ShotEnds | lead · const away = lead(f, wf(116, 'something'), 40); |

**117** · The board found there was no independent oversight of Titan.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `found` | `F32653` (+0.45 s) | ShotOver | hl= · const ShotOver: React.FC = () => <Doc src="pages/roi_p300.jpg" from={C |
| `no` | `F32694` (+1.13 s) | (scene list) | {id: 'over', from: CUT.over, to: CUT.late + 14, C: ShotOver, cues: mark(wf(117,  |
| `Titan` | `F32788` (+2.70 s) | ShotOver | hl= · const ShotOver: React.FC = () => <Doc src="pages/roi_p300.jpg" from={C |

**119** · This time, it went to the person whose job it was — and this time, it arrived.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `job` | `F33179` (+1.85 s) | ShotLate | lead · <RowTag cam={cam} row="bottom" text="THE PERSON WHOSE JOB IT WAS" o={l |
| `arrived` | `F33315` (+4.12 s) | (scene list) | sound effect cue |

**120** · Attached were two lists of cases.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Attached` | `F33379` (+0.02 s) | ShotLists | {x: 553, y: 1101, w: 683, h: 46, start: wf(120, 'attached') - 6, draw: 30}, |
| `lists` | `F33440` (+1.03 s) | ShotLists | hl= · <Doc src="pages/roi_p150.jpg" from={CUT.lists} to={CUT.noact} pushTo={ |

**121** · On the older list, the case against OceanGate was marked open.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `case` | `F33603` (+1.30 s) | ShotLists | {x: 1118, y: 1283, w: 534, h: 46, start: wf(121, 'case') - 10, draw: wf(121, 'ma |
| `marked` | `F33684` (+2.65 s) | ShotLists | {x: 1118, y: 1283, w: 534, h: 46, start: wf(121, 'case') - 10, draw: wf(121, 'ma |
| `open` | `F33717` (+3.20 s) | (scene list) | {id: 'lists', from: CUT.lists, to: CUT.noact + 10, C: ShotLists, cues: [...slide |

**122** · On the newer one, it was marked settled.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `newer` | `F33778` (+0.23 s) | ShotLists | {x: 615, y: 1329, w: 1035, h: 46, start: wf(122, 'newer') - 10, draw: wf(122, 'm |
| `marked` | `F33846` (+1.37 s) | ShotLists | {x: 615, y: 1329, w: 1035, h: 46, start: wf(122, 'newer') - 10, draw: wf(122, 'm |
| `settled` | `F33878` (+1.90 s) | (scene list) | {id: 'lists', from: CUT.lists, to: CUT.noact + 10, C: ShotLists, cues: [...slide |

**123** · The Coast Guard took no action.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Guard` | `F33994` (+0.43 s) | ShotNoact | hl= · const ShotNoact: React.FC = () => <Doc src="pages/roi_p150.jpg" from={ |
| `took` | `F34012` (+0.73 s) | ShotNoact | hl= · const ShotNoact: React.FC = () => <Doc src="pages/roi_p150.jpg" from={ |
| `no` | `F34031` (+1.05 s) | (scene list) | {id: 'noact', from: CUT.noact, to: CUT.name + 12, C: ShotNoact, cues: mark(wf(12 |

**125** · There was only a name, on a list.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `only` | `F34263` (+0.28 s) | ShotName | lead · <MailRack width={W} height={H} cam={mixCam({pos: [0.8, -1.2, 6.8], loo |

**127** · In July twenty eighteen, while Lochridge was waiting, its office in Washington State gave OceanGate a letter for another of its submersibles, Cyclops One, designating it a research vessel.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `July` | `F34571` (+0.13 s) | ShotLetter | <Pop f={f} at={wf(127, 'july')} style={{left: 96, top: 70}}> |
| `letter` | `F34899` (+5.60 s) | ShotLetter | tween · const t = tween(g, wf(127, 'letter') - 30, cyc, 0, 1, ease.camera); |
| `Cyclops` | `F35034` (+7.85 s) | (scene list) | sound effect cue |
| `research` | `F35170` (+10.12 s) | (scene list) | sound effect cue |

**128** · In February twenty twenty, its engineers refused to certify an OceanGate submersible for passengers.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `engineers` | `F35362` (+1.90 s) | ShotRefuse | hl= · const ShotRefuse: React.FC = () => <Doc src="pages/roi_p091.jpg" from= |
| `refused` | `F35395` (+2.45 s) | (scene list) | {id: 'refuse', from: CUT.refuse, to: CUT.design + 10, C: ShotRefuse, cues: [...s |
| `submersible` | `F35508` (+4.33 s) | ShotRefuse | hl= · const ShotRefuse: React.FC = () => <Doc src="pages/roi_p091.jpg" from= |
| `passengers` | `F35553` (+5.08 s) | ShotRefuse | hl= · const ShotRefuse: React.FC = () => <Doc src="pages/roi_p091.jpg" from= |

**129** · The design, they wrote, did not meet the regulations.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `design` | `F35627` (+0.10 s) | (scene list) | {id: 'design', from: CUT.design, to: CUT.neither + 12, C: ShotDesign, cues: mark |
| `wrote` | `F35673` (+0.87 s) | ShotDesign | hl= · const ShotDesign: React.FC = () => <Doc src="pages/roi_p091.jpg" from= |
| `meet` | `F35734` (+1.88 s) | ShotDesign | hl= · const ShotDesign: React.FC = () => <Doc src="pages/roi_p091.jpg" from= |
| `regulations` | `F35752` (+2.18 s) | ShotDesign | hl= · const ShotDesign: React.FC = () => <Doc src="pages/roi_p091.jpg" from= |

**131** · For Titan, there was neither, because there was no application.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Titan` | `F35986` (+0.17 s) | (scene list) | sound effect cue |
| `neither` | `F36048` (+1.20 s) | (scene list) | sound effect cue |
| `application` | `F36140` (+2.73 s) | NeitherLine | tween · return <div style={{position: 'absolute', left: 386, top: 754, width:  |

**132** · In twenty twenty-one, Titan began diving to the Titanic from Saint John's, Newfoundland.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `twenty-one` | `F36251` (+0.48 s) | ShotJohn | <Pop f={f} at={wf(132, 'twentyone')} style={{left: 96, bottom: 130}}> |

**134** · Canada's Transportation Safety Board found that in twenty nineteen and twenty twenty, one branch of Transport Canada, the transport ministry, had been told who would be on board: paid employees, or paying passengers.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `transport` | `F37097` (+6.70 s) | ShotPolicy | lead · <Offices from={CUT.policy} to={CUT.ship} at={4} lit={[0, lit, 0]} show |
| `told` | `F37196` (+8.35 s) | (scene list) | sound effect cue |
| `employees` | `F37325` (+10.50 s) | ShotPolicy | <Pop f={f} at={wf(134, 'employees')} style={{left: 700, top: 690}} until={CUT.sh |
| `passengers` | `F37403` (+11.80 s) | ShotPolicy | <Pop f={f} at={wf(134, 'passengers')} style={{left: 700, top: 770}} until={CUT.s |

**136** · It is not responsible for safety.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `safety` | `F37676` (+1.33 s) | ShotPolicy | lead · <Offices from={CUT.policy} to={CUT.ship} at={4} lit={[0, lit, 0]} show |

**138** · The ship was Canadian, and it was certified.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Canadian` | `F37971` (+0.47 s) | ShotShip | <Pop f={f} at={wf(138, 'canadian')} style={{left: 96, bottom: 210}}> |
| `certified` | `F38034` (+1.52 s) | (scene list) | sound effect cue |

**140** · The board's next sentence reads: However, this was not the case.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `However` | `F38441` (+2.02 s) | ShotHowever | <Pop f={f} at={wf(140, 'however')} style={{left: 96, bottom: 150}}> |
| `not` | `F38517` (+3.28 s) | (scene list) | sound effect cue |

**141** · In July twenty twenty-one, Canada's fisheries department sent an observer out on a mission.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `July` | `F38667` (+0.13 s) | ShotMission | <Pop f={f} at={wf(141, 'july')} style={{left: 96, bottom: 130}}> |

**144** · Titan had not been approved or certified by any regulatory body.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `approved` | `F39344` (+1.07 s) | (scene list) | sound effect cue |

**145** · It was made of a material not widely used for submersibles that carry people.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `made` | `F39571` (+0.30 s) | ShotFacts | tween · const t1 = tween(f, wf(145, 'made') - 30, wf(145, 'material') + 20, 0, |
| `material` | `F39594` (+0.68 s) | ShotFacts | tween · const t1 = tween(f, wf(145, 'made') - 30, wf(145, 'material') + 20, 0, |
| `not` | `F39637` (+1.40 s) | (scene list) | sound effect cue |

**146** · And OceanGate was not carrying insurance.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `insurance` | `F39948` (+1.88 s) | (scene list) | sound effect cue |

**147** · Those observations were reported back to the department.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `reported` | `F40090` (+1.28 s) | ShotBack | const rep = wf(147, 'reported'); |
| `department` | `F40152` (+2.32 s) | (scene list) | sound effect cue |

**148** · The next year, asked about an OceanGate application, it stated no reservations.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `application` | `F40341` (+2.20 s) | ShotBack | <Pop f={f} at={wf(148, 'application')} style={{left: 760, top: 420}}> |
| `no` | `F40452` (+4.05 s) | ShotBack | const nores = wf(148, 'no'); |

**149** · Transport Canada, the board found, had no process for obtaining information like that from other departments.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Transport` | `F40540` (+0.02 s) | ShotNoproc | lead · <Offices from={CUT.noproc} to={CUT.outside} at={6} lit={[1 - 0.5 * lea |
| `no` | `F40688` (+2.48 s) | (scene list) | sound effect cue |

**150** · Its safety side did not visit, and did not contact OceanGate.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `visit` | `F41008` (+1.43 s) | ShotNoproc | tween · const cx = 1180 - 90 * tween(f, wf(150, 'visit') - 30, wf(150, 'contac |
| `contact` | `F41075` (+2.55 s) | ShotNoproc | tween · const cx = 1180 - 90 * tween(f, wf(150, 'visit') - 30, wf(150, 'contac |

**151** · It had concluded that the operation of the submersible was outside its jurisdiction.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `outside` | `F41349` (+3.10 s) | ShotOutside | <Pop f={f} at={wf(151, 'outside')} style={{left: 96, bottom: 150}}> |

**152** · One more message, in May twenty twenty-one, was wrong.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `May` | `F41542` (+1.35 s) | ShotWrong | <Pop f={f} at={wf(152, 'may')} style={{left: 96, bottom: 130}}> |

**154** · The letter said Titan was registered in the Bahamas.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `said` | `F41996` (+0.50 s) | ShotLetterLaw | hl= · const ShotLetterLaw: React.FC = () => <Doc src="pages/roi_p212.jpg" fr |
| `Titan` | `F42010` (+0.73 s) | ShotLetterLaw | hl= · const ShotLetterLaw: React.FC = () => <Doc src="pages/roi_p212.jpg" fr |
| `registered` | `F42046` (+1.33 s) | (scene list) | {id: 'letterLaw', from: CUT.letterLaw, to: CUT.bahamas + 10, C: ShotLetterLaw, c |
| `Bahamas` | `F42092` (+2.10 s) | ShotLetterLaw | hl= · const ShotLetterLaw: React.FC = () => <Doc src="pages/roi_p212.jpg" fr |

**155** · The authorities there told investigators that the company had asked about it, in twenty nineteen, and never registered it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `told` | `F42208` (+0.92 s) | ShotBahamas | hl= · const ShotBahamas: React.FC = () => <Doc src="pages/roi_p212.jpg" from |
| `asked` | `F42330` (+2.95 s) | ShotBahamas | hl= · const ShotBahamas: React.FC = () => <Doc src="pages/roi_p212.jpg" from |
| `nineteen` | `F42407` (+4.23 s) | ShotBahamas | hl= · const ShotBahamas: React.FC = () => <Doc src="pages/roi_p212.jpg" from |
| `never` | `F42473` (+5.33 s) | (scene list) | {id: 'bahamas', from: CUT.bahamas, to: CUT.falsehood + 12, C: ShotBahamas, cues: |

**156** · The American board called the statement false.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `called` | `F42610` (+0.97 s) | ShotFalse | hl= · const ShotFalse: React.FC = () => <Doc src="pages/roi_p299.jpg" from={ |
| `statement` | `F42633` (+1.35 s) | ShotFalse | hl= · const ShotFalse: React.FC = () => <Doc src="pages/roi_p299.jpg" from={ |
| `false` | `F42666` (+1.90 s) | (scene list) | {id: 'false', from: CUT.falsehood, to: CUT.fair + 12, C: ShotFalse, cues: [...sl |

**158** · By the end of twenty twenty-two, Titan had reached the Titanic thirteen times.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `reached` | `F43044` (+2.37 s) | ShotThirteen | const a = wf(158, 'reached'); |
| `thirteen` | `F43115` (+3.55 s) | (scene list) | sound effect cue |

**159** · No government had inspected it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `No` | `F43210` (+0.08 s) | (scene list) | sound effect cue |

**160** · On the eighteenth of June, twenty twenty-three, about eleven thousand feet down, more than three thousand three hundred metres, Titan's second hull failed.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `eighteenth` | `F43463` (+0.32 s) | ShotFall | <Pop f={f} at={wf(160, 'eighteenth')} style={{left: 96, bottom: 150}} until={CUT |
| `about` | `F43604` (+2.67 s) | ShotFall | const v = interpolate(f, [CUT.fall, wf(160, 'about'), wf(160, 'feet') + 4], [0,  |
| `feet` | `F43680` (+3.93 s) | ShotFall | const v = interpolate(f, [CUT.fall, wf(160, 'about'), wf(160, 'feet') + 4], [0,  |
| `metres` | `F43832` (+6.47 s) | ShotFall | text: 3,363 m |
| `failed` | `F43958` (+8.57 s) | ShotFall | const failed = wf(160, 'failed'); |

**166** · The Osha investigator told the inquiry that a few days later, he was reading an article, and recognized the name.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `inquiry` | `F44676` (+1.68 s) | ShotArticle | hl= · <Doc src="pages/cg082_p1099.jpg" from={CUT.article} to={CUT.waiting} p |
| `few` | `F44719` (+2.40 s) | ShotArticle | {x: 1360, y: 705, w: 395, h: 50, start: wf(166, 'few') - 12, draw: 30}, |
| `reading` | `F44802` (+3.78 s) | ShotArticle | {x: 525, y: 781, w: 535, h: 50, start: wf(166, 'reading') - 8, draw: 26}, |
| `recognized` | `F44877` (+5.03 s) | ShotArticle | {x: 1140, y: 858, w: 490, h: 50, start: wf(166, 'recognized') - 6, draw: 36}, |

**167** · OceanGate.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `OceanGate` | `F44966` (+0.05 s) | (scene list) | {id: 'article', from: CUT.article, to: CUT.waiting + 10, C: ShotArticle, cues: [ |

**168** · The case came back to him.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `came` | `F45058` (+0.55 s) | ShotArticle | {x: 325, y: 1011, w: 560, h: 50, start: wf(168, 'came') - 8, draw: 26}, |

**169** · Looking back, he called it an accident waiting to happen.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `called` | `F45196` (+1.10 s) | ShotWaiting | hl= · <Doc src="pages/cg082_p1099.jpg" from={CUT.waiting} to={CUT.saved} pus |
| `accident` | `F45242` (+1.87 s) | (scene list) | {id: 'waiting', from: CUT.waiting, to: CUT.saved + 14, C: ShotWaiting, cues: mar |
| `happen` | `F45307` (+2.95 s) | ShotWaiting | hl= · <Doc src="pages/cg082_p1099.jpg" from={CUT.waiting} to={CUT.saved} pus |

**171** · None of these reports says so.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `None` | `F45477` (+0.08 s) | ShotCovers | lead · <Img key={src} src={media(src)} style={{position: 'absolute', left: 33 |

**172** · The N - T - S - B, America's accident investigator, put the probable cause inside the company: an inadequate engineering process, that never established how strong the hull really was.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `probable` | `F45836` (+4.08 s) | ShotCause | {x: 665, y: 676, w: 341, h: 46, start: wf(172, 'probable') - 10, draw: 34}, |
| `inadequate` | `F45993` (+6.70 s) | (scene list) | {id: 'cause', from: CUT.cause, to: CUT.contrib + 10, C: ShotCause, cues: [...sli |
| `never` | `F46121` (+8.83 s) | ShotCause | {x: 815, y: 724, w: 825, h: 46, start: wf(172, 'inadequate') - 8, draw: wf(172,  |
| `established` | `F46139` (+9.13 s) | ShotCause | {x: 211, y: 772, w: 727, h: 46, start: wf(172, 'established') - 8, draw: wf(172, |
| `hull` | `F46232` (+10.68 s) | ShotCause | {x: 211, y: 772, w: 727, h: 46, start: wf(172, 'established') - 8, draw: wf(172, |

**173** · It also named, as contributing, American rules and international guidance that were not enough to hold OceanGate to the industry's standards.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `contributing` | `F46384` (+1.18 s) | ShotContrib | {x: 858, y: 964, w: 673, h: 46, start: wf(173, 'contributing') - 6, draw: wf(173 |
| `rules` | `F46472` (+2.65 s) | ShotContrib | {x: 858, y: 964, w: 673, h: 46, start: wf(173, 'contributing') - 6, draw: wf(173 |
| `international` | `F46508` (+3.25 s) | (scene list) | {id: 'contrib', from: CUT.contrib, to: CUT.own + 12, C: ShotContrib, cues: mark( |
| `enough` | `F46612` (+4.98 s) | ShotContrib | {x: 211, y: 1012, w: 1411, h: 46, start: wf(173, 'international') - 8, draw: wf( |
| `hold` | `F46648` (+5.58 s) | ShotContrib | {x: 211, y: 1060, w: 1099, h: 46, start: wf(173, 'hold') - 8, draw: wf(173, 'sta |
| `standards` | `F46747` (+7.23 s) | ShotContrib | {x: 211, y: 1060, w: 1099, h: 46, start: wf(173, 'hold') - 8, draw: wf(173, 'sta |

**175** · The absence of a timely Osha investigation, it wrote, combined with a lack of effective communication between the two agencies, was a missed opportunity to step in, before that first hull was tested.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `absence` | `F46992` (+0.22 s) | ShotMissed | {x: 782, y: 381, w: 833, h: 46, start: wf(175, 'absence') - 8, draw: wf(175, 'in |
| `timely` | `F47031` (+0.87 s) | ShotMissed | hl= · <Doc src="pages/roi_p008.jpg" from={CUT.missed} to={CUT.may} pushTo={w |
| `investigation` | `F47081` (+1.70 s) | ShotMissed | {x: 211, y: 424, w: 439, h: 46, start: wf(175, 'investigation') - 8, draw: 22}, |
| `lack` | `F47222` (+4.05 s) | ShotMissed | tween · {x: 211, y: 467, w: 750, h: 46, start: wf(175, 'lack') - 8, draw: wf(1 |
| `between` | `F47323` (+5.73 s) | ShotMissed | tween · {x: 211, y: 467, w: 750, h: 46, start: wf(175, 'lack') - 8, draw: wf(1 |
| `missed` | `F47432` (+7.55 s) | (scene list) | {id: 'missed', from: CUT.missed, to: CUT.may + 12, C: ShotMissed, cues: [...slid |
| `before` | `F47547` (+9.47 s) | ShotMissed | {x: 1145, y: 552, w: 462, h: 46, start: wf(175, 'before') - 8, draw: 34}, |
| `first` | `F47588` (+10.15 s) | ShotMissed | {x: 211, y: 595, w: 455, h: 46, start: wf(175, 'first') - 8, draw: 40}, |

**176** · Early intervention may have led OceanGate to comply with the rules, or to abandon its plans for the Titanic.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Early` | `F47682` (+0.05 s) | ShotMay | {bar(674, 595, 270, wf(176, 'early') - 14, 30, all)} |
| `may` | `F47744` (+1.08 s) | (scene list) | {id: 'may', from: CUT.may, to: CUT.built + 18, C: ShotMay, cues: mark(wf(176, 'm |
| `OceanGate` | `F47785` (+1.77 s) | ShotMay | {bar(1115, 595, 466, wf(176, 'oceangate') - 14, 40, all)} |
| `comply` | `F47824` (+2.42 s) | ShotMay | {bar(211, 638, 1125, wf(176, 'comply') - 14, wf(176, 'titanic') - wf(176, 'compl |
| `plans` | `F47971` (+4.87 s) | ShotMay | tween · const z = tween(f, wf(176, 'plans'), again + 6, 0, 1, ease.camera); |
| `Titanic` | `F48008` (+5.48 s) | ShotMay | {bar(211, 638, 1125, wf(176, 'comply') - 14, wf(176, 'titanic') - wf(176, 'compl |

**179** · It could have changed whether anyone outside the company was looking.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `anyone` | `F48516` (+1.47 s) | ShotLooking | const ShotLooking: React.FC = () => <TwoPlaces from={CUT.looking} to={CUT.mis} l |
| `outside` | `F48547` (+1.98 s) | (scene list) | sound effect cue |

**180** · The board found no misconduct or negligence by any Coast Guard employee that contributed to the loss.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `found` | `F48686` (+0.50 s) | ShotMis | hl= · <Doc src="pages/roi_p329.jpg" from={CUT.mis} to={CUT.osha} pushTo={wf( |
| `no` | `F48707` (+0.85 s) | (scene list) | {id: 'mis', from: CUT.mis, to: CUT.osha + 12, C: ShotMis, cues: [...slide(CUT.mi |
| `any` | `F48838` (+3.03 s) | ShotMis | {x: 266, y: 1305, w: 1310, h: 46, start: wf(180, 'no') - 8, draw: wf(180, 'any') |
| `employee` | `F48887` (+3.85 s) | ShotMis | {x: 266, y: 1349, w: 1099, h: 46, start: wf(180, 'employee') - 24, draw: wf(180, |
| `loss` | `F48984` (+5.47 s) | ShotMis | {x: 266, y: 1349, w: 1099, h: 46, start: wf(180, 'employee') - 24, draw: wf(180, |

**181** · In twenty twenty-four, before the board reported, Osha said it had promptly referred the allegations to the Coast Guard, and that the Coast Guard had jurisdiction over how vessels are designed and built.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `Osha` | `F49232` (+3.12 s) | ShotOsha | const ShotOsha: React.FC = () => <Statement {...DOL} from={CUT.osha} to={CUT.jur |
| `and` | `F49464` (+6.98 s) | ? | juris: wf(181, 'and') - 14, |

**183** · The report shows that the email was sent.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `sent` | `F50151` (+1.93 s) | (scene list) | sound effect cue |

**184** · It also shows that it was not received.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `not` | `F50294` (+1.52 s) | (scene list) | sound effect cue |
| `received` | `F50311` (+1.80 s) | ShotSent | lead · <div style={{position: 'absolute', left: gx, top: gy + 6, transform: ' |

**185** · OceanGate has been wound down.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `OceanGate` | `F50449` (+0.07 s) | ShotCompany | const ShotCompany: React.FC = () => <Statement src="photos/everett_port.jpg" iw= |

**188** · Osha now sends these cases to a shared Coast Guard mailbox, watched by a full-time duty rotation.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `sends` | `F51143` (+0.67 s) | ShotSince | <MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL} late={(f - |
| `shared` | `F51223` (+2.00 s) | ShotSince | lead · <RowTag cam={cam} row="bottom" text="A SHARED MAILBOX" o={lead(f, wf(1 |
| `mailbox` | `F51280` (+2.95 s) | (scene list) | sound effect cue |
| `watched` | `F51335` (+3.87 s) | (scene list) | {id: 'duty', from: CUT.duty, to: CUT.train + 12, C: ShotDuty, cues: mark(wf(188, |
| `rotation` | `F51427` (+5.40 s) | ShotDuty | hl= · const ShotDuty: React.FC = () => <Doc src="pages/roi_p331.jpg" from={C |

**189** · The two agencies have agreed to train together.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `agencies` | `F51522` (+0.38 s) | ShotTrain | hl= · const ShotTrain: React.FC = () => <Doc src="pages/roi_p332.jpg" from={ |
| `agreed` | `F51563` (+1.07 s) | ShotTrain | hl= · const ShotTrain: React.FC = () => <Doc src="pages/roi_p332.jpg" from={ |
| `train` | `F51592` (+1.55 s) | ShotTrain | hl= · const ShotTrain: React.FC = () => <Doc src="pages/roi_p332.jpg" from={ |

**190** · The board recommended a formal agreement between them.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `recommended` | `F51690` (+0.42 s) | (scene list) | {id: 'formal', from: CUT.formal, to: CUT.response + 12, C: ShotFormal, cues: [.. |
| `agreement` | `F51758` (+1.55 s) | ShotFormal | hl= · const ShotFormal: React.FC = () => <Doc src="pages/roi_p334.jpg" from= |

**191** · As of late October twenty twenty-six, the Coast Guard's final response to that board's recommendations had not been published.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `not` | `F52221` (+6.00 s) | ShotResponse | <Pop f={f} at={wf(191, 'not')} style={{left: 96, bottom: 130}}> |

**192** · In April twenty twenty-six, Transport Canada published its requirements for passenger submersibles.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `published` | `F52484` (+2.82 s) | ShotCanada | <Pop f={f} at={wf(192, 'published')} style={{left: 96, bottom: 130}}> |

**193** · On the twenty-sixth of February, twenty eighteen, at one forty-four in the afternoon, a procedure was followed.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `one` | `F52877` (+3.18 s) | (scene list) | {id: 'date', from: CUT.date, to: CUT.worker + 14, C: ShotDate, cues: mark(wf(193 |
| `afternoon` | `F52940` (+4.23 s) | ShotDate | const ShotDate: React.FC = () => <EmailLine from={CUT.date} to={CUT.worker} at={ |

**195** · An investigator had opened a case, and written to the agency that could act.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `opened` | `F53325` (+1.13 s) | (scene list) | sound effect cue |
| `act` | `F53490` (+3.88 s) | (scene list) | sound effect cue |

**197** · And nothing in the reports or the testimony we read shows anyone checking, at the time, that it had arrived.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `checking` | `F54055` (+3.82 s) | ShotNobody | lead · <MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL}  |

**198** · Now, the board says, there is someone on duty to read it.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `someone` | `F54393` (+2.28 s) | ShotNow | lead · <MailRack width={W} height={H} cam={cam} arrive={FULL} forward={FULL}  |
| `duty` | `F54424` (+2.80 s) | ShotNow | lead · <RowTag cam={cam} row="bottom" text="ON DUTY" o={lead(f, wf(198, 'duty |
| `read` | `F54455` (+3.32 s) | (scene list) | sound effect cue |

**200** · Eleven months before the implosion, on dive eighty, Titan's own sensors recorded a bang, and a change in the strain on the hull.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `dive` | `F55055` (+2.37 s) | ShotBridge | <Pop f={f} at={wf(200, 'dive')} style={{left: 0, top: 0}}><Chip text="DIVE 80 ·  |
| `bang` | `F55248` (+5.58 s) | (scene list) | sound effect cue |
| `strain` | `F55342` (+7.15 s) | ShotBridge | lead · const strain = lead(f, wf(200, 'strain'), 14); |

**201** · That record is next.

| Trigger | Frame (offset) | Scene | Change |
| :--- | :--- | :--- | :--- |
| `next` | `F55481` (+0.90 s) | ShotBridge | lead · const out = lead(f, wf(201, 'next') + 90, 60); |

