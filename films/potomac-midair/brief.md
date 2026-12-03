# Potomac Midair Collision: brief (package first)

Status 2026-12-02: **step 3 done: treatment v2, title and thumbnails approved by the owner 02 DEC 2026** (40 claims; media-scout ready, waits for Gemini; see STATUS.md). Step 1 done: Owner approved the case (reach slate, PLAYBOOK §17.4). Record opened:
NTSB AIR-26-02 (adopted 27 JAN 2026, 419-page PDF). Next: the Gemini `thumbnail` handoff, then research (step 2).

## Case sheet (PLAYBOOK §4.3; every line from AIR-26-02, to become claims.csv rows with page numbers)
| | |
|---|---|
| The accident | 29 JAN 2025, night. PSA Airlines flight 5342 (CRJ700, American Airlines) circling to land on runway 33 at Ronald Reagan Washington National (DCA) and US Army PAT25 (UH-60L) on Helicopter Route 4 collided over the Potomac at about 278 ft msl. "The 2 pilots, 2 flight attendants, and 60 passengers on board the airplane and all 3 crewmembers on board the helicopter died." |
| The margin (the physics) | Route 4 sits under the runway 33 approach. NTSB cross-section (Figure 72): at 200 ft over the eastern shoreline a helicopter "would have about 75 ft of vertical separation" from an airplane on a PAPI-guided approach. The Army's barometric altimeter error tolerances were not taught to crews (causal). |
| The decisions (Act III) | Probable cause: "the FAA's placement of a helicopter route in close proximity to a runway approach path; their failure to regularly review and evaluate helicopter routes and available data, and their failure to act on recommendations". Dated record points: the 2013 near midair collision on the same spot and the tower's helicopter working group; the 2023 chart request whose hotspots were refused ("not within the VFR aeronautical chart specification", hearing testimony); the request to reduce arrival rates, called "too political" by district management ("stand down on the memo"); the FAA's reply that "current ADS-B requirements continue to adequately address the needs of aviation safety" (FAA, 2024). Each to be dated from the report before use. |
| Smoking-gun data | PDARS, January 2018 to February 2025: "4,067 encounters (65.6 encounters per month) in which separation was less than or equal to 1,000 ft and 348 encounters … less than or equal to 500 ft." |
| The human through-line | The DCA tower controller working combined helicopter and local positions (public role, from the record only) and the 0.8-second push-to-talk that blocked "pass behind that". Never victims' faces; the crews by role. |
| Target length | 14–18 min (owner, 02 DEC 2026), argued beat by beat in the treatment. |

## Demand sheet (measured 02 DEC 2026, YouTube Data API; PLAYBOOK §3a step 1)
- **The phrase people type:** "Potomac midair collision", "DCA crash", "Flight 5342", "DC plane crash".
- **The case is big and fresh:** 9 of the top 15 long films over 100k; biggest 10.0M; since JUN 2025: Mentour Pilot
  1,191,336 (02 MAY 2026, 1:04:32), Captain Steeeve's final-report film 1,012,252 (23 FEB 2026), Taking Off 167,871
  (17 FEB 2026), Mini Air Crash Investigation 57,764 (22 FEB 2026).
- **The gap:** the big films are pilot commentary or an hour long. No 14–18 minute film walks the NTSB's own exhibits
  (the cross-section, the PDARS heat map, the CVR timeline, the FAA's written replies) from the margin to the decisions.
- **News hook:** the final report (FEB 2026) and the FAA's response to its recommendations; check for anything newer
  at the fresh-facts gate.

## The promise (locked with the treatment)
**The NTSB's own record shows the FAA routed helicopters about 75 feet under a runway approach, logged 4,067
encounters over seven years, and turned down the fixes.** Every package below keeps it; the opening's sentence 1
confirms it on the record (the cross-section, on screen by 0:07).

| | Title | Thumbnail words | Composition (to Gemini) |
|---|---|---|---|
| Main | Potomac Midair Collision: A Margin of 75 Feet | 75 FT (amber) | Night river: a generic regional jet descending on approach, landing lights on; far below its path a generic military utility helicopter low over the dark water; a thin amber bracket between them marked 75 FT. No impact, no fire. |
| Challenger 1 | Potomac Midair Collision: 4,067 Encounters Before the Crash | 4,067 (amber) | The same night approach seen from the shoreline, many faint aircraft lights above the river, one helicopter lit low; the number big top-left. |
| Challenger 2 | Potomac Midair Collision: Inside the NTSB Final Report | TOO POLITICAL (red) | A control-tower window at night over a river, two blips of light converging outside; the words as a quotation. |

Titles: 32 variants in `youtube/title_variants.txt`, ranked with `title_lint.py` (24 pass; the three above all
pass). "Too political" is a quotation from the record and is attributed in the film.

## Fairness flags (fairness pass at max before the narration goes out)
- Mass-fatality accident, politically charged in the US: the record only; FAA, Army, tower and airline held to the
  same scrutiny; no side, no names of officials beyond public roles; no victims' faces; no recovered-recording
  re-voicing (ATC audio only as released, credited).
- "Failed" is the NTSB's word, said as theirs. "Blame" is not: the NTSB "does not assign fault or blame" (p. 419), so no title, thumbnail or description uses it (fairness v1, F29).
- Pending: any litigation said as pending, with its status and date.

## Records to collect (step 2)
1. AIR-26-02 in full (findings 3.1, probable cause 3.3, recommendations 4), the abstract and board-meeting video.
2. Docket DCA25MA108: ATC transcripts and audio as released, CVR transcript, PDARS/ARIA data, the cross-section and
   heat-map figures, hearing transcripts (AUG 2025 investigative hearing).
3. The Chair's Senate testimony (12 FEB 2026) and the FAA's written responses to A-21-17 and the new recommendations.
4. FAA actions since: Route 4 closure and the arrival-rate change (the report: 21 FEB 2025 readjustment).
