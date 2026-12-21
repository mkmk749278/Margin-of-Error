# Bering Air 445: brief (package first)

Status 20 DEC 2026: **step 1 drafted. The owner chose the case** (20 DEC 2026, from the demand scan in
`docs/research/2026-12-20_demand_scan.md`). Record opened: NTSB **AIR-26-05** (95 pp; ntsb.gov/investigations/AccidentReports/Reports/AIR-26-05.pdf,
local copy `assets/bering-air-445/records/`). Next: the Gemini `thumbnail` handoff (needs the Drive token re-minted),
then research (step 2). Every line below is a lead until it has a `claims.csv` row with its verbatim quote and page.

## Case sheet (PLAYBOOK §4.3; from AIR-26-05)
| | |
|---|---|
| The accident | 06 FEB 2025, about 1520 Alaska standard time. Bering Air flight 445, a Textron Aviation 208B (Cessna Grand Caravan), N321BA, a scheduled commuter flight from Unalakleet to Nome. It "impacted pack ice about 12 miles offshore of Norton Sound and about 32 miles east of PAOM". "The pilot and nine passengers died." Last ADS-B point 1520:09 at 1,325 ft. |
| The margin (the physics) | **Stall margin.** Two weight limits on one airplane: STC SA01213SE raised maximum takeoff weight to 9,062 lb, but the ice-protection supplement kept 8,807 lb "for flight into known or forecast icing". The NTSB estimates takeoff at about 9,798 lb: **736 lb over the standard limit, 991 lb over the icing limit**. "The airplane's overweight condition reduced its stall margin" (finding 6). Icing "more severe than forecast" (SLD, outside certification envelopes, finding 2). Airspeed decayed to about 70 kt, autopilot disengaged on the low-airspeed system (finding 3), stall. |
| The exhibit (the contradiction) | The pilot flight report vs the airplane's own Garmin G1000: fuel entered 1,000 lb vs 1,464 lb recorded; gross takeoff weight on paper 9,044 lb vs about 9,798 lb estimated. First leg that day: 1,200 vs 1,842 lb. Operating empty weight on every manifest 5,500 lb vs about 5,618 lb by the GOM's own formula. **Table 3**: of 35 legs, 28 JAN to 06 FEB 2025, 7 were overweight. |
| The decisions (Act III) | **The rule asked for four times.** Single-engine aircraft are excluded from the Part 135 load-manifest rule, 14 CFR 135.63(c). NTSB A-89-135 (DEC 1989): FAA declined, Closed—Unacceptable Action JUL 1990; reissued as A-99-61 and A-15-29, declined both times "despite agreeing with the intent". FAA's 2020 review: "no systemic issues … planned no regulatory action". A-24-18 (JUL 2024): the FAA's NOV 2024 initial response "stated that it does not believe the accident data and costs associated with implementing this recommendation would support a new rulemaking" (p. 61; NTSB classed it Open—Unacceptable Response, AUG 2025). The crash: 06 FEB 2025. Also: the operator flew icing flights at the STC weight (interviews, POI); the FAA's risk profile and surveillance "did not change" as Bering Air grew after the Ravn Alaska bankruptcy (finding 18); the POI's "smell test". |
| Probable cause (quote whole, every time it is summarised) | The pilot's inadequate airspeed management due to workload and degraded situation awareness and his improper inputs; **also causal**, operation above maximum gross weight; **contributing**, the operator's inadequate safety management, "which allowed the routine operation of flights that exceeded weight limitations", and the FAA's inadequate oversight, "which failed to identify and address the routine operation of overweight flights". |
| The human through-line | The FAA principal operations inspector (public role only), whose postaccident interview gives the film its spine: a week a month at the operator by his own choice (p. 37), manifests reviewed by hand, "no indications of overweight operations", and his belief, as the NTSB paraphrased it, that 445 was not the first overweight flight. The pilot by role only, held to exactly what the NTSB found and no more. |
| Target length | 15–17 min (until 1,000 subscribers the target is 14–18; CLAUDE.md), argued beat by beat in the treatment. |

## Demand sheet (measured 20 DEC 2026, YouTube Data API; `docs/research/2026-12-20_demand_scan.md`)
- **The phrase people type:** "Bering Air crash", "Bering Air 445", "Nome plane crash", "Alaska plane crash".
- **Big and fresh:** 10 long films in the last six months, 1.39M views together. Mentour Pilot 758,510 (07 NOV 2026,
  34 min, "Why Did He LIE On The Paperwork?"); Pilot Debrief 473,577 (02 AUG 2026, 52 min); Taking Off 60,718
  (05 OCT 2026). The demand gate (≥ 0.5M, under 18 months) passes.
- **Why us, next to them:** the big films are pilot commentary on the flight and the pilot's paperwork. **Our edge in
  one sentence: the NTSB's own report shows a rule that would have made this paperwork auditable was asked for four
  times since 1989 and turned down, the last time on cost three months before the crash.** That moves the story from
  one pilot's manifest to the regulator and the operator, as the probable cause does. (Check the three biggest films'
  transcripts at research: if any already tells the 1989 chain, the edge sharpens to the documents themselves.)
- **News hook:** the final report (released 30 JUL 2026) and the FAA's reply to A-26-64/65 and A-24-18; check for
  anything newer at the fresh-facts gate.
- **Aviation**, as the reach slate asks (two of every three films).

## The promise (to be locked with the treatment)
**The NTSB found Bering Air 445 took off about 736 lb over its weight limit on paperwork that showed it within limits,
and the rule that would have made that paperwork a required record inspectors could audit had been asked for four
times since 1989.** (wording corrected 20 DEC 2026 after the fact-check, item 2, and approved by the owner the same day; titles and thumbnails unchanged) Every package keeps
it; sentence 1 confirms it on the record (the pilot flight report beside the G1000 numbers, on screen by 0:07).

| | Title | Thumbnail words | Composition (to Gemini) |
|---|---|---|---|
| Main | Bering Air 445: The Paperwork Said 9,044 lb. The NTSB Estimated 9,798. | 736 LB OVER (red) | A generic white single-engine turboprop commuter (no livery, no registration) parked on a snowy Arctic ramp at dusk, ice on the wing's leading edge; in the foreground a clipboard load sheet, a printed weight field (typed, not handwritten) circled in amber (owner, 20 DEC 2026, fairness P01; image to be remade). No crash, no people's faces. |
| Challenger 1 | Bering Air 445: The Manifest Rule the NTSB Has Asked For Since 1989 | ASKED 4 TIMES (amber) | Four stacked official-looking letters on a desk (no real letterhead, no seals), dates 1989 / 1999 / 2015 / 2024 legible on the tabs, the top one stamped in red; the turboprop's silhouette faint behind through a frosted window. |
| Challenger 2 | Bering Air 445: The Fuel Gauge That Contradicted the Paperwork | 1,000 vs 1,464 (amber, red) | A close crop of a generic glass-cockpit fuel readout glowing at night beside a paper form with a lower number written in pen; frost on the windscreen. |

Titles: 32 variants in `youtube/title_variants.txt`, ranked with `title_lint.py` (30 pass; the three above pass). The
main title's numbers are the NTSB's (9,044 lb on the pilot flight report; about 9,798 lb estimated); "about" goes in
the narration and description. *Why this shape:* Titan, our only long film the home feed pushed (1,876 of 2,117
views from Browse, 51% average viewed), names one exhibit and one hard fact with a gap in it; Potomac's abstract
"A Margin of 75 Feet" drew no Browse at all (20 DEC 2026 Analytics).

## Fairness flags (fairness pass at max before the narration goes out)
- **The pilot died.** The probable cause names his airspeed management and inputs; the NTSB found his qualifications
  and medical condition were not factors (finding 1). Say both. The underreporting is the NTSB's "pattern" across
  pilots and a "normalization of deviance" in the company: never "he lied", never a motive. The other side: Bering
  Air's response to the report and to the probable cause, quoted, and its president's account of the growth (p. 28).
- The FAA's position in its own words (the 2020 review; the NOV 2024 reply; its reply to the new recommendations).
- **Litigation (pending; leads from news, 20 DEC 2026, to confirm on the court docket):** wrongful-death suits by
  several families against Bering Air, filed from early FEB 2026 in Alaska Superior Court (Nome), alleging negligence,
  overloading and seeking punitive damages ([Alaska Public](https://alaskapublic.org/news/alaska-desk/2026-02-11/3-more-families-sue-bering-air-a-year-after-deadly-crash-near-nome),
  [Alaska Beacon](https://alaskabeacon.com/2026/02/11/families-of-bering-air-crash-victims-file-wrongful-death-lawsuits-against-airline/)).
  Bering Air's president said commenting would be inappropriate while the cases proceed. Said only as allegations,
  pending, with that response; never the plaintiffs' "profit over safety" framing as ours. One widower publicly
  declined to sue: no family is named or shown.
- No victims' names or faces; Alaska Native communities served by the airline described with respect and only as the
  record does.

## Records to collect (step 2)
1. AIR-26-05 in full (pages for Table 3, figures, the cross-checks of fuel), the board/abstract materials, the press
   release of 30 JUL 2026.
2. Docket ANC25MA018: interview transcripts (POI, director of safety, president), weight-and-balance study, G1000 data,
   photographs (wreckage on pack ice: NTSB/USCG, public domain), the CVR absence note.
3. NTSB recommendation letters and FAA replies: A-89-135, A-99-61, A-15-29, A-24-18 (CAROL), with dates.
4. NTSB 2024 special investigation report on Part 135 safety (the source of A-24-17/18).
5. US Coast Guard search-and-recovery footage and releases (public domain) for real footage in Act I.
