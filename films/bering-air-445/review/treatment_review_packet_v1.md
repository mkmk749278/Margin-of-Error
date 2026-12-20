You are an independent reviewer of a documentary treatment for a faceless YouTube channel that makes clinical, NTSB-style forensic investigations of engineering and regulatory failures for US and UK viewers. You have no access to the channel's files or rules: judge as an outsider. Play four real viewers in turn: an aerospace engineer, a working commercial pilot, a policy analyst, and a curious adult who watches aviation videos on a TV.

The existing films on this case are below (with what their viewers ask in the comments). Compare our plan against them honestly.

Answer, in plain Markdown, under these headings:
1. Would you click? (the three title/thumbnail pairs; which wins and why; anything that reads as bait or blame)
2. Would you stay? (the first 45 seconds, then where attention would drop, by beat time)
3. What the existing films already do better, and what we do that they don't
4. Viewer questions still unanswered
5. Padding (beats to cut or shorten, by time)
6. Fairness risks (pilot, company, regulator, inspector, families) as a US/UK viewer would see them
7. The one change that would make this the definitive film on the case
8. Verdict: GO / GO WITH FIXES / RETHINK, and the top 5 fixes ranked
Every fact in the treatment comes from the NTSB final report; do not add facts from memory; flag anything that sounds unsupported. Keep it under 1,200 words. Reply in this chat only.

--- THE STRONGEST EXISTING FILMS AND THEIR VIEWERS ---
## 1. What everyone says
**The films** (YouTube Data API, 20 DEC 2026; titles containing "Bering" or "445", 8 min+):

| Film | Published | Views | Length | Angle |
|---|---|---|---|---|
| Mentour Pilot, "Why Did He LIE On The Paperwork? \| The Shocking Story Of Bering Air 445" | 07 NOV 2026 | 758,670 | 35 min | the pilot: paperwork, airspeed, the stall; deep on SLD icing and the TKS system |
| Pilot Debrief, "The Disturbing Mistakes That Doomed Bering Air 445!!" | 02 AUG 2026 | 473,871 | 53 min | the pilot's chain of mistakes; operator culture |
| blancolirio, "Bering Air C-208EX Missing Nome AK 6 Feb 2025" | 07 FEB 2025 | 275,020 | 10 min | breaking news, ADS-B |
| blancolirio, "…NTSB Prelim Report" | 24 MAR 2025 | 139,451 | 13 min | the preliminary report |
| Captain Steeeve, "…NTSB Preliminary Report Breakdown" | 08 APR 2025 | 92,941 | 17 min | the preliminary report |

**The common line:** a pilot under-reported the weight, flew slow in ice and pulled back in a stall. The two big films
are pilot-commentary films told from the cockpit; both titles put the blame word on one man ("LIE", "Mistakes").
Whether either tells the 1989–2024 recommendation chain is the open check (Gemini handoff, item 3).

**What viewers ask** (top comments by likes, the two big films and the first news film):
1. *The autopilot hides the problem, then hands over with no warning* (766 likes, Mentour): "the autopilot is
   essentially designed to mask problems until they become so severe that the exceed its authority". Several ask why
   the low-speed alert sits at 99 kt.
2. *Do they weigh passengers?* (Mentour). The NTSB's answer is in the manifests (C15, C16): the gap was fuel and
   empty weight, not the passengers.
3. *The culture: "if you make waves you get fired"* (1,440 likes, Pilot Debrief), "Safety costs money and there is no
   way around this" (230), bush pilots and loaders saying number-fudging is common (Mentour). Viewers already sense a
   system; no one shows them the record of it.
4. *The lifeline:* people from Nome and Kotzebue who flew this airplane; former employees defending the company's
   safety record ("no full hull losses in about fifty years", a comment, unverified). Respect is owed here.
5. *Why the pilot pulled back* (many). The NTSB answers it (C13, findings 9–11), and it is not the film's question.


--- OUR TREATMENT ---
# Bering Air 445: treatment (v1, 20 DEC 2026)

Status: for the independent treatment review, then the owner. Facts: `claims.csv` C01–C30 (all from NTSB AIR-26-05,
page in `note`); anything marked **(to confirm)** waits on the Gemini research handoff or a record we have not opened.

## The locked promise (to lock with the owner's approval)
**The NTSB found Bering Air 445 took off about 736 lb over its weight limit on paperwork that said it was legal, and
the rule that would have made that paperwork checkable had been asked for four times since 1989.**

| | Title | Thumbnail (Gemini, finished by us) |
|---|---|---|
| Main | Bering Air 445: The Paperwork Said 9,044 lb. The NTSB Found 9,798. | `736 LB OVER`: the turboprop on an Arctic ramp at dusk, rime on the wing, a load sheet with one weight circled |
| Challenger 1 | Bering Air 445: The Weight Rule the NTSB Has Asked For Since 1989 | `ASKED 4 TIMES`: four plain letters with year tabs 1989 / 1999 / 2015 / 2024 |
| Challenger 2 | Bering Air 445: The Fuel Gauge That Contradicted the Paperwork | `1,000 vs 1,464`: a glowing fuel readout beside a pen-written lower number |

All three keep one promise (the case, the paper against the airplane, the rule), and the opening confirms each:
sentence 1 says the 736 lb and the paper's figure; the fuel readout is on screen by 0:12; the four requests are named
by 0:35.

## Logline
On the day it crashed, the airplane's own avionics knew how much fuel it carried. The paperwork said less, as it had on
other flights that week. This film runs the check that no rule required anyone to run.

## The margin, in one line
Six knots: the excess weight raised the stall speed about 6 kt above the book's 78 kt (C10; "about 84" is our sum, said as ours), on an airplane whose crew paperwork
said it was under a limit it was in fact 736 lb over, and 991 lb over the icing limit it should have used (C02, C14).

## Our edge (landscape §3)
The big films ask why one pilot wrote the wrong numbers. The NTSB's report shows why nobody was required to check them:
single-engine commuter aircraft are outside the federal load-manifest rule, a gap the NTSB asked the FAA to close in
1989, 1999, 2015 and 2024, the last refusal on data and cost three months before the crash (C05–C07, C29), while the
G1000 recorded the true fuel on every leg (C04, C16, C24). We keep the pilot exactly where the NTSB put him, first in
the probable cause, and show the system the probable cause also names.

## Angles (3 considered)
1. **The audit nobody ran** (chosen). The film's spine is the comparison the NTSB says a flight data monitoring
   programme "would have shown" (C24): the paper against the avionics, leg by leg, 35 legs, 7 overweight (C08). The
   viewer does the audit with us; each act adds the reason no one else did. New for the channel: the film is a
   check performed on screen, not a stack or a graph.
2. **The four letters.** 1989 → 2024 as the spine. Strong and documented, but it starts the film in an archive and
   loses the airplane; kept as Act III's turn and as challenger 1.
3. **Two limits on one airplane.** 9,062 lb by STC, 8,807 lb in icing (C14). The cleanest physics; kept as Act II's
   turn and Short 1.

## Run time: about 16:00, argued (14–18 until 1,000 subscribers)
Act I 2:00 (the flight, the number, the question) · Act II 3:00 (the airplane as designed: two limits, the ice
protection, the stall margin, the autopilot's handover) · Act III 5:00 (the audit: the paper, the ledger, the
regulator, the rule asked for four times) · Act IV 3:00 (the last ten minutes, to the six knots) · Act V 3:00 (the
probable cause whole, what changed, what is still open). Every beat names a new fact or exhibit. Mentour runs 35 min
and Pilot Debrief 53 min on the flight; we leave the cockpit commentary to them and spend the minutes on the record
they do not show. Mid-roll pauses after Act II's and Act III's findings.

**Glosses, once each:** NTSB (US accident investigator; for UK viewers, the AAIB's counterpart) · FAA (US aviation
regulator, the CAA's counterpart) · Part 135 (the US rules for commuter and charter flights) · POI (principal
operations inspector: the FAA official assigned to watch one airline's flying) · STC (an approved modification) ·
SLD (supercooled large droplets: freezing drizzle that ices beyond what the protection is certified for) · G1000 (the
cockpit's glass displays, which also record). **Units:** lb with kg beside (736 lb = 334 kg; 9,798 lb = 4,444 kg;
9,062 lb = 4,110 kg; 8,807 lb = 3,995 kg), kt with km/h (78 kt = 144 km/h; 84 kt = 156 km/h; 99 kt = 183 km/h), ft
with m (4,000 ft = 1,219 m).

## Beat sheet (about 16:00)
| Time | Act | Question | Turn / new fact | Exhibit (record id) | Sound / bed |
|---|---|---|---|---|---|
| 0:00 | I | (cold open) | Real aerial of the sea ice off Nome; the ADS-B track draws to its last point, 1520:09, 1,325 ft | USCG footage **(to confirm)**, else report wreckage photo with a push; track from AIR-26-05 fig. (C01) | wind, rotor wash far off |
| 0:04 | I | What was wrong? | Hard cut to the hero: the Caravan on the Unalakleet ramp, a weight readout rolling past 8,807 (amber line) and 9,062 (red line) to 9,798; "736 LB OVER" locks on its word. S1: the NTSB found it took off about 736 lb over, on paperwork that said 9,044 | hero 3D (RECONSTRUCTION), C02, C03 | the readout ticks; a low hit on "over" |
| 0:12 | I | How do they know? | The pilot flight report's fuel 1,000 lb beside the G1000's 1,464 lb, the airplane's own record | report p. 16 text and docket flight report scan **(to confirm)** (C04) | one paper sound, one tone |
| 0:20 | I | (a real human) | The NTSB board meeting, 30 JUL 2026: an investigator presenting the weight finding | NTSB board video **(to confirm; Termux)** | room tone |
| 0:30 | I | **Open loop** | "It was not the only flight that week. And the rule that would have made anyone check had been asked for four times since 1989." (C08, C05, C06) | the 35-leg ledger flickers in, 7 rows red, gone | bed enters |
| 0:45 | I | Method | What we read: the 95-page final report, the docket, four recommendation letters and the FAA's replies | the report's cover, the letters fanned (real scans) | |
| 1:00 | I | Who was aboard? | 06 FEB 2025, Unalakleet to Nome, one pilot, nine passengers; the Caravan as the lifeline of the region; all ten died (C01). No names, no faces | map of Norton Sound, USCG search footage **(to confirm)** | |
| 1:40 | I | **The question** | "The airplane knew. The paper said otherwise. Where did the margin run out: on the wing, on the paper, or in a rule written in Washington?" | the three, stacked on the desk | act sting, dip |
| 2:00 | II | How was it built to cope? | The 208B for Alaska: nine seats, one engine, ice protection that weeps fluid through the wing (TKS) | hero 3D, wing section; report §1.3.2.1 | |
| 2:40 | II | What protects it from ice? | TKS keeps protected surfaces clear but is not approved for SLD; the forecast showed moderate icing, the airplane met worse (C26) | report weather figures | sleet texture |
| 3:00 | II | **Re-hook: two limits** | One airplane, two maximum weights: 9,062 lb by STC, 8,807 lb whenever ice is known or forecast. The company flew icing flights at the higher one (C14) | hero: two limit lines on the airframe's weight scale; POH supplement text in report p. 16 | |
| 3:40 | II | What does weight cost? | Stall speed: 78 kt at max weight; about 6 kt more at this weight (C10). The band on the airspeed tape climbs | hero 2: the airspeed tape in 3D, the red band rising as weight loads | the band hums up a semitone |
| 4:20 | II | Who watches airspeed? | The autopilot flies; the low airspeed awareness system hands over at 99 kt, as designed (C12). Answers the most-liked viewer question | report §1.3.2.2–.3; autopilot logic as a drawn schematic | |
| 4:50 | II | **Finding** | "Six knots of margin, and a handover at ninety-nine. Now the paper." | the tape holds | mid-roll pause |
| 5:00 | III | (new exhibit) | The pilot flight report, line by line: fuel 1,000 vs 1,464; MGTOW written as 9,062, not 8,807; total 9,044 vs about 9,798 (C03, C04, C14) | docket scan **(to confirm)**, else the report's own table on a lit mount | pen scratch |
| 5:40 | III | Was it one day? | First leg that morning: 1,200 vs 1,842 lb fuel; 8,873 lb reported, about 9,807 estimated (C16). Empty weight 5,500 on every manifest; the company's own formula gives about 5,618 (C15) | report p. 16, 52 | |
| 6:00 | III | **Re-hook: the ledger** | We run the audit: 35 legs, 28 JAN–06 FEB 2025, paper fuel against recorded fuel; 7 overweight (C08). The NTSB's words: "normalization of deviance" (finding 15) | hero 3: the ledger, each leg's two numbers rolling, the gap bar growing, 7 rows turning red | a soft click per row |
| 7:00 | III | Why did no one see it? | The operator: no SMS yet, "infantile stages" (C28); G1000 data on hand, no monitoring; FDM "would have shown the pattern" (C24) | report pp. 50–55 | |
| 7:40 | III | And the regulator? | Three inspectors in Fairbanks, about 520 miles away; 54 pilots, 40 aircraft after Ravn Alaska's 2020 bankruptcy (C20). Every risk reassessment 2022–2025: no action required (C21) | map, Fairbanks to Nome; report p. 57 | |
| 8:15 | III | (the human) | The POI's own words: manifests that passed the "smell test", "no reason to dig deeper" (C17); weekly visits, "no indications of overweight operations" (C18) | the report's lines highlighted on the desk; interview transcript page **(to confirm)** | |
| 8:50 | III | **The turn: the rule** | Single-engine aircraft are outside 14 CFR 135.63(c). A-89-135, DEC 1989: declined, closed JUL 1990 (C29, C05). A-99-61. A-15-29: declined "despite agreeing with the intent" (C06). 2020: "no systemic issues" (C22) | the four letters stack, real scans from CAROL **(to fetch)** | one low note per letter |
| 9:30 | III | **The dated decision** | JUL 2024, A-24-18. NOV 2024: the FAA "does not believe the accident data and costs … would support a new rulemaking" (C07). 06 FEB 2025: 445 | the FAA reply's line highlighted; a date bar NOV 2024 → 06 FEB 2025 | silence under the quote |
| 9:50 | III | **Finding** | What a required manifest changes: a standard to audit, and falsifying it becomes an enforcement matter (C23). The FAA's own reasons stated (SAS assessments, guidance) | report pp. 60–61 | mid-roll pause |
| 10:00 | IV | (the last ten minutes) | Climb to 8,000 ft on autopilot, clean (performance matched a no-ice model) | G1000 track replay from report figures (RECONSTRUCTION) | engine drone |
| 10:30 | IV | What changed? | Descent; runways closed for deicing; the controller suggests "slow down a little bit"; power back, 160 → 114 kt (C11) | ATC quote as text from the report; released audio only if public **(to confirm)** | radio texture, no fake voice |
| 11:05 | IV | Where was the ice? | At 6,250 ft the angle of attack runs 0.5° above the clean model: ice on unprotected surfaces, likely SLD (report p. 44) | hero 2: AOA trace peeling from the model line | sleet |
| 11:35 | IV | The two power cuts | Power up, 126 kt; then level at 4,000 ft and power back a second time; airspeed falls (report p. 45) | airspeed trace against the risen stall band | |
| 12:10 | IV | **Signature: the crossing** | 99 kt: autopilot off (C12). 89 kt: the elevator input, pitch 10–12°, past the critical angle (C13). The band sits at about 84, not 78 (C10). 70 kt; 5,000 fpm | hero 2: trace meets band, the six knots bracketed in amber, then red | engine drone thins; one hit |
| 12:45 | IV | What did the pilot do? | As found: the pitch input was against FAA guidance (finding 4); airspeed not monitored, likely workload (finding 9); his qualifications and medical not factors (C25) | finding text on the desk | |
| 13:00 | V | What did the NTSB decide? | The probable cause, whole (C09), read slowly, three parts lit in turn | AIR-26-05 p. 69 real page | bed low |
| 13:40 | V | What changed? | New: A-26-64 (upset training), A-26-65 (surveillance of fast-growing operators); A-24-18 reiterated, classed Open—Unacceptable Response (C30). The FAA's reply **(to confirm)** | report pp. 70–71 | |
| 14:20 | V | The other side | Bering Air's response **(to confirm)**; wrongful-death suits by families, allegations, pending; the company declined comment while they proceed (brief) | news line attributed on screen | |
| 14:50 | V | Is it still in service? | As of the report, single-engine commuter aircraft are still outside 135.63(c) **(to confirm at fresh facts)** | the CFR text, live | |
| 15:20 | V | (sign-off) | Below | | |
| 15:50 | | Outro | Channel name only | | |

## Signature moments in full
1. **The two fuel numbers (0:12, paid at 5:00).** The paper's "1,000 lb" in the pilot's hand (only if the docket holds
   the scan; else the report's text), and beside it the avionics readout settling on 1,464. The 464 lb gap lifts off
   as a block and lands on the 3D airplane's scale, which ticks over the line. Said: "The airplane recorded one
   thousand, four hundred and sixty-four pounds of fuel. The paper said one thousand."
2. **The six knots (3:40, paid at 12:10).** One airspeed tape in 3D for the whole film. In Act II the red stall band
   climbs from 78 to about 84 as the weight loads; in Act IV the recorded airspeed falls into it: 99, the autopilot
   lets go; 89, the nose comes up; the band is six knots higher than the book's figure. The amber bracket on the six
   knots is the channel's name made literal.
3. **The fourth letter (9:30).** Four real recommendation letters stack on the desk, 1989 to 2024; the FAA's NOV 2024
   line is highlighted; a date bar runs from it to 06 FEB 2025. No comment from us; the dates carry it.

## Hero builds (start at treatment approval)
1. **The Caravan in 3D** (generic 208B form from public drawings, no livery, no registration): on the snowy ramp, its
   weight scale with two limit lines (8,807 amber, 9,062 red); camera from a low front three-quarter to the wing's
   leading edge for TKS. Used at 0:04, 2:00, 3:00, 5:00.
2. **The airspeed tape** (G1000-like, our own design, no brand marks; labelled RECONSTRUCTION, values from AIR-26-05):
   the stall band, the AOA trace against the clean model, the airspeed trace replayed from the report's figures.
3. **The ledger:** 35 rows, each leg's reported and recorded fuel rolling in, a gap bar, 7 rows red. Values only from
   the report's Table 3 (to transcribe) and the text; any row without a published number is left blank, not guessed.

## The viewers' real questions (comments, landscape §1) and where they are answered
1. Why does the autopilot hand over only at 99 kt, with no warning? → 4:20 and 12:10 (the design as the NTSB
   describes it; we do not argue the threshold).
2. Do they weigh passengers? → 5:40 (the gap was fuel and empty weight, per the report).
3. "If you make waves you get fired" / is this the culture? → 6:00–8:50, with the record, not anecdotes: the ledger,
   finding 15, the oversight findings.
4. Why did he pull back? → 12:10–12:45, as found, without speculation.
5. Was the company otherwise safe? → 14:20, its own response; the NTSB found no mechanical factor (C25).

## Cold opens (3)
1. **The ice, then the number** (chosen): real aerial of the pack ice and the track's last point (0:00–0:04), then the
   hero airplane's scale rolling to 9,798 with "736 LB OVER" (0:04–0:10). Real footage first, our build second: new for
   us (Potomac opened on a 3D drawing, Titan on a graph). Confirms thumbnail A on its first sentence.
2. **The two numbers:** frame 0 a pen writing "1,000" beside a readout climbing to 1,464 (thumbnail C's image). Kept for
   0:12 and Short 3; as the open it needs the docket scan we do not yet hold.
3. **The ledger:** 35 rows scrolling, 7 turn red. Rejected for the open: it starts on a table, and the slide audit
   wants a real image first.

## Sign-offs (3)
1. **The 36th row** (chosen): the ledger again, 35 legs, and below them an empty row headed with the next date. "The
   rule the N - T - S - B asked for in nineteen eighty-nine would have made every one of these rows a record someone
   had to check. It still does not apply to single-engine airplanes like this one." (last clause
   only if the fresh-facts check holds; else end on the first sentence). Then the channel name.
2. The airspeed tape, the band back at 78 as the weight comes off. (Cut: it suggests weight alone caused it.)
3. The fourth letter and the date. (Cut: it already closes Act III.)

## Shorts (doors, one a day after release, each linked to the film)
1. **"This airplane had two maximum weights."** 9,062 lb, and 8,807 whenever ice was forecast (C14). Door: which one the
   paperwork used, and what the difference did to the stall speed. Paid at 3:00 and 12:10.
2. **"The NTSB asked for this rule in 1989."** A-89-135, declined, asked again in 1999 and 2015 (C05, C06). Door: what
   the FAA said the fourth time, and when. Paid at 9:30.
3. **"The airplane recorded 1,464 lb of fuel. The paper said 1,000."** (C04). Door: how many other flights that week.
   Paid at 6:00.

