# Forensic review: West Reading, 720p round 5

Independent review, 23 DEC 2026. Cut: `west-reading_r5_720p.mp4` (1280×720, 60 fps, 53,125 frames, 14:45.4).
Own findings only: STATUS, treatment, scene code and earlier reviews were not read.
Records opened: NTSB PIR-25-01 (full body, findings, probable cause), PA PUC complaint C-2026-3061133, the mediation order
(24 AUG 2026) and notice (09 DEC 2026), PHMSA ADB-2026-01, and NTSB CAROL entries P-25-1 and P-25-17. The OSHA dollar figure,
the company statements and the OSHA settlement itself were not opened at source; the settlement is checked only as the NTSB reports it.

## Verdict
The narration holds up: every number, date and quote checked matches its record, and no sentence needs a re-take for a factual or legal error.
The picture does not yet: five shots point at the wrong building, the wrong person or a number the record does not give, or flash. All are cheap fixes.
**Readiness: 7.5/10. NOT READY for 4K until section 1 is fixed; about 9/10 after it.**

Audio is locked, so every wording point below is marked as an error or a preference. "Label" fixes need no new audio.

## 1. Critical red flags (MUST FIX before the next render)

**1.1 [1:42.0–1:44.4, "Building Two exploded"]: the frame is centred on Building 1.** The label reads
`BUILDING 2 EXPLODED · SHOWN HERE BEFORE`, with no pointer. In NTSB Fig. 6 (p. 15), Building 2 is the northern building,
next to Penn Avenue; Building 1 is south of Cherry Street, just north of Franklin Street. In this frame the large dark building in
the middle is Building 1. Building 2 is the smaller roof at the top edge, partly cut off (about x 720–830, y 0–120 of 1280×720).
→ A local viewer sees the wrong building named at the film's central moment. → Re-aim the end of the push on Building 2 and draw an
outline on it. Name both buildings and Cherry Street from Fig. 6. The same framing recurs at 0:17–0:19 and 8:00–8:04
(`CHERRY STREET CROSSES BETWEEN THE FACTORY'S BUILDINGS`, with nothing marked): add the same outline there.

**1.2 [6:33.77–6:34.53]: a Board Member is captioned `NTSB STAFF`.** For 0.77 s the shot is Member J. Todd Inman, with his nameplate
readable, before the source video cuts to the staff table. → A named official is misidentified, and it plays as a stray shot.
→ Start the clip at the staff table (at least 46 frames later in the source).

**1.3 [11:42.5–11:47.5, "Palmer's chief executive told investigators…"]: the label `PALMER'S CEO · TO NTSB INVESTIGATORS` sits over
a table of NTSB staff.** The small corner tag says NTSB STAFF, but the large label invites the viewer to pick one of these real people
as Palmer's CEO. → Misidentification of real people. → Show PIR p. 62 on its first line ("Palmer's CEO told the NTSB…") from
11:42.5; it already follows at 11:47.5.

**1.4 [0:14.87–0:14.90]: a two-frame flash.** Two frames of the Fig. 11 excavation photo appear between the 3D street and the aerial.
Confirmed frame by frame. → It reads as a glitch 15 seconds in. → Trim the photo's start to its real slot at 0:19.2, or end the 3D shot
two frames later.

**1.5 [7:38–7:41]: the thermometer draws a temperature the record does not give.** The amber bracket runs from 40°F to 67°F beside the
°F scale (measured: 7.1° above the 60°F tick). PIR p. 36 gives a rise of "27°F to 40°F above the ground temperature" across both modelled
cases, never an absolute range. `claims.csv` W21 also says no sum is said or drawn. → An engineer reads "the tee was at 40–67°F",
which is wrong and understates the model. → Remove the bracket. Keep `+27–40°F ABOVE GROUND · NTSB MODEL, INTACT PIPE` as a label off the scale.

## 2. Record and mechanism corrections

**2.1 [11:47.7–11:52, attendance] SHOULD FIX (label; missing context, not a false sentence).** The narration says "some employees… stayed
because leaving would count against their attendance". The record limits this to the other building: "they did not evacuate **Building 1**
even after smelling gas because they were concerned it would count against their workplace attendance" (PIR p. 62). All seven who died were in
Building 2 (p. 12). As heard, it can suggest the dead stayed for that reason. → Change `EMPLOYEES · TO THE NTSB` to
`BUILDING 1 EMPLOYEES · TO THE NTSB`, then `BUILDING 2 SURVIVOR · TO THE NTSB` on "a survivor".

**2.2 [11:28.5–11:33.5] SHOULD FIX (label).** `UGI UNAWARE OF THE STEAM PIPE` states as flat fact the point the film calls disputed: the
complaint alleges UGI "was aware of the Palmer lines" in 1968 and 1982 (¶25, ¶29), and a crewmember recalled being told in 2021 (PIR p. 67).
→ `"LACK OF AWARENESS OF THE NEARBY STEAM PIPE" · NTSB`, the report's own words (p. 84).

**2.3 [4:18–4:25, 2002 bulletin] SHOULD FIX (label).** The page on screen says "manufactured by DuPont Company **before 1973**—the same
material as the retired Building 2 service tee", while the film has told the viewer the tee is from 1982. The complaint says the 1982 main was
made in February 1981 (¶32). "Same material" is the NTSB's statement (p. 64), but the narration gives it in our own voice.
→ Add `NTSB: "THE SAME MATERIAL AS THE RETIRED… TEE"`, and be ready for the comment. Not an error; no re-take.

**2.4 [5:59–6:07, design manual] SHOULD FIX (label or description).** The sentence is faithful to ¶176. But the same complaint alleges more:
a 2005 manual "incorporated special design considerations" for vintage plastic near "buried steam lines" (¶155), and editions from 2010 and
2017 "removed" them (¶156). Leaving it out makes the allegation look as if UGI never addressed heat, and it misses the strongest dated decision
in the case. → On the ¶176 page add `ALLEGED: A 2005 EDITION COVERED BURIED STEAM LINES; LATER EDITIONS REMOVED IT · ¶155–156`, under the
existing ALLEGATIONS · PENDING label. Add a `claims.csv` row with status `claim`.

**2.5 [3:06–3:10, leak test] SHOULD FIX (label).** `SOAP TEST · PASSED · 2021` is firmer than the report. "None could recall the exact process
of the 2021 service line and tee replacement" (p. 18); the soap test is the typical process (p. 19) and an inference in fn 96. The
complaint does aver the tee was "leak tested at the same pressure as the main" (¶42), so the spoken line stands.
→ `CAPPED AND LEAK TESTED · 2021`. Add ¶42 to W25.

**2.6 [7:19.0–7:21.4] SHOULD FIX.** The readout says `STEAM PRESSURE · PER PALMER · 0 PSIG` for about 2.4 s, then the next panel counts up
from `1°F (-17°C)`. Palmer never said 0 psig. → Bring each panel in on its number, or show `—` until the word.

**2.7 [0:19.5–0:21.9] SHOULD FIX.** A date counter rolls to `24 MAR 2023` on the Fig. 11 photo, passing `09 MAR` and `22 MAR`. The excavation was on
April 26 (PIR p. 27). → The date reads as the photo's date. → Put the date on the aerial, or tag the photo `EXCAVATED 26 APR 2023`; land the
date without rolling through false ones.

**2.8 OPTIONAL.**
- [3:24] "one number above the others" is our emphasis, not the record's. Preference; leave it.
- [6:09] "admitting or denying each one": the order says "admitted or denied the **various** allegations". Slightly stronger than the source; leave it.
- [2:49] "about a foot away" has no `claims.csv` row. The source is complaint ¶41 ("approximately 1-foot east"). Add the row.
- [8:52] The Building 1 tee stood "25 to 30 feet" from the steam pipe (p. 59, fn 94). Adding that to the label turns a comparison into a proof.
- [1:53] "Most accounts of West Reading end with that afternoon" is unsourced and about other people's work. Preference.

**Checked and correct** (a sample of the weak or sensitive ones): 100°F (p. 17); 15 in and 2 ft (p. 59); 13 minutes (p. 62); 237°F at 9 psig (fn 25);
under 20% of wall (p. 59); probable cause (p. 84); more than nine months for the reports (p. 54); 86,891 of 617,069, or 1 in 7.1 (p. 47);
$2,576,627 as the federal maximum (complaint ¶8, ¶200); in mediation (order and notice); bulletin "not themselves rules" (91 FR 2995);
P-25-1 closed, acceptable action; 34, 14, 5 and 4 of 5 (CAROL P-25-17). Printed page numbers matched the PDF on every page tag seen.

## 3. Audio, pronunciation and captions
- **Loudness passes:** −14.0 LUFS integrated, −1.3 dBTP. Loudness range is 2.3 LU, which is tight but clear.
- A full machine transcript against `timing.json` found no wrong number, no repeated or dropped phrase and no acronym read as a word. "U-G-I's"
  at 4:34 and "lie near heat" at 13:58 were misheard by the transcriber; worth one human listen. No re-take is recommended.
- Captions: 243 cues, the last ending at 14:42.09, in step with the last word. `OSHA` and `R.M. Palmer` are spelled correctly. Every cue was not read.

## 4. Picture: smoothness, motion, sync, legibility, labels
**Measured:** no timestamp gaps; no hold over 2.5 s (longest 2.45 s at 2:49.0, then 1.95 s at 2:00.0); one flash (1.4); one intended black at 1:44.5–1:45.25.

**4.1 SHOULD FIX [1:01–1:32]: the timeline's first time is cut to `:42`.** The "4" of 4:42 falls outside the dark bar, white on a white page
(x 118–128 px at 720p). The bar also covers two lines of the Fig. 4 legend. → Inset the first label and move the bar clear of the legend.

**4.2 SHOULD FIX [13:35–13:52]: the Table 3 numbers are too small.** The spoken figures measure about 7 px cap height at 720p, roughly 15 px
type at 1080 (estimate from cap height), against a 36 px floor. The bottom third of the frame is empty. → Push in on the two right-hand columns, or set
the three figures as large readouts as spoken.

**4.3 SHOULD FIX [9:12–9:18]: the NTSB callout is clipped to `rack in gas main`.** → Hold the crop so the whole label stays in frame.

**4.4 SHOULD FIX [9:39 to the end]: the "gone" cap keeps floating above the tee.** The label says `CAP · GONE`, and the cap was never recovered
(PIR p. 28), yet it hovers in most later 3D shots, including the last. It also hovers at 0:22 and 2:34. → Fade it out at "gone" and keep it out.

**4.5 SHOULD FIX: long runs of report pages.** 12:30–12:51 (about 20 s, two documents), 11:47–12:07 (about 20 s), 5:59–6:18 (about 19 s),
12:56–13:12 (about 16 s) and 8:25–8:41 (16 s on one page). Between 11:34 and 13:28 the film is mostly pages and the meeting room, which is where
viewers will leave. → Keep each page 4–6 s and give the rest to the object being described: the steam pipe photo at 8:25, the tee at 12:56.

**4.6 SHOULD FIX [12:18–12:30]: `RECONSTRUCTION` is dimmed with the scene** and is hard to read at 720p. → Keep honesty labels at full strength.

**4.7 OPTIONAL.** The source tag covers the tape measure in Fig. 17 (8:13–8:24). Fig. 11 callouts are cropped at both sides (0:19). The 3D marker ball
flattens to a disc, while the NTSB photo shows a cup shape. The steam at 8:05 reads as flat grey ovals.

## 5. Fairness and law
- No sentence states guilt, motive or an allegation as fact. The complaint is said as allegation, with date, status and UGI's answer, and is labelled on screen.
- Both companies' responses, their later fixes and "causes, not fault" are present. The regulator gets the same scrutiny. No partisan wording.
- The film states that the cause of the pipe's failure was not determined (8:21) and does not suggest the 2021 dig cracked it. Good: keep it that way in replies.
- The real exposures are pictures and labels: **1.2, 1.3, 2.1 and 2.2**.
- Re-check the docket on release day; the next mediation session is set for 4 February 2027.

## 6. Packaging and launch
**Titles**
1. `Chocolate Factory Explosion: The Gas Fitting They Retired but Never Shut Off`
2. `Chocolate Factory Explosion: Told About the Steam Pipe, It Went Unrecorded`
3. `West Reading Chocolate Factory Explosion: 15 Inches From a Steam Pipe`

Title 2 rests on a crewmember's recollection, so the description must say so.

**Thumbnail:** the cracked tee large on the right, a glowing steam pipe above it, one red gap line between them, and the words `15 INCHES`. No agency
names, no faces, no fire. It must read at 168 px wide.

**Launch:** upload Unlisted at least 3 hours before going public, confirm captions and copyright checks, then publish in the PLAYBOOK §13.6 window.
**SHOULD FIX:** the closing name card lasts about 3.4 s, but a YouTube end screen needs 5–20 s. Extend it to at least 8 s with room for two elements.

## 7. The strongest ideas
1. **1:42, the explosion:** outline Building 2 on the 2022 aerial, then cut on "exploded" to the same block in NTSB Fig. 1 (credit Western Berks Fire
   Department; confirm the licence first). Before and after says more than a black card.
2. **5:59, the manual:** if one sentence is ever re-recorded, make it this: the complaint alleges that a 2005 manual covered buried steam lines and that later
   editions dropped it. It is the dated decision the third act wants.
3. **8:52, Building 1's tee:** put the two tees side by side with one label each, `2 FT FROM THE STEAM PIPE` and `25–30 FT`. Same year, same plastic, different outcome.
4. **13:35, the table:** let 617,069 lines fill the frame as dots and light one in seven.
5. **14:23, the ending:** hold on the empty thermometer beside the cracked tee, with no cap and no extra labels, and let the last line land alone.
