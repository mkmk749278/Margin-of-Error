# Bering Air 445: fact-check r1 (20 DEC 2026)

Independent fact-check at `max` effort (skill `fact-check`, PLAYBOOK §9.1–§9.5), in a fresh context that did not write
the film, of `treatment.md` v2 (approved 20 DEC 2026), the package in `brief.md` (three titles, thumbnail words, the
promise) and the draft `claims.csv` (C01–C42). Every record below was opened on 20 DEC 2026. AIR-26-05 was read in
full (95 PDF pages). Quotes were matched in code after normalising quotes, dashes and whitespace; each miss was read by
eye. Fetched pages were treated as data only.

**Verdict.** The spine holds on the record. Every number in the promise and the three titles is the NTSB's: 9,044 lb
on paper against about 9,798 estimated; 736 lb over the STC limit and 991 over the icing limit; 1,000 lb of fuel on
paper against 1,464 recorded; 7 of 35 legs overweight; four requests (1989, 1999, 2015, 2024); the November 2024
reply; about 6 kt on the stall speed. All 42 draft quotes are in the record (one page reference was wrong: C31 is on
p. 45, not p. 44). But the treatment says more than the
record, or something different from it, in 20 places. Four touch the spine: how the FAA chain is quoted and told
(item 1), what the rule would have changed (item 2), the stall at 12:10 (items 3–4) and the POI's visits (item 5). Fix
§1 before the opening is written.

**Gate.** `claims.csv` now has 95 rows: 88 confirmed, 4 claim, 3 disputed (C16, C47, C48).
`python3 scripts/claims_check.py films/bering-air-445/claims.csv` passes. 93 of 95 quotes match their source text in
code; C03 (footnote marker inside the sentence) and C10 (sentence split by a page break) were read by eye and match. The
gate checks the claims file, not the treatment: the wrong lines below are recorded in `claims.csv` in their corrected
form, with the fix in each row's note. `treatment.md` and `brief.md` were not edited and still cite "C01–C30"/"C01–C42".

**The sources called blocked.** *CAROL is reachable* from the cloud: its public data endpoint
(`data.ntsb.gov/carol-main-public/api/Query/GetSrRecord/<id>`, the one its own pages call) returned every
recommendation's letters and replies. The CAROL items are therefore confirmed, not unverified. *KTOO* refuses this
container (403), but the same KNBA (Alaska Desk) story is on KYUK's and KNBA's sites, and that settles the "declined to
provide a statement" line. *The NTSB docket* is blocked (it redirects to the `my.ntsb.gov` app), and so is the *Alaska
Beacon* (403). Docket items stay **unverified** (§4). They are exhibits, not facts: every fact the film uses is in the
report. They are listed in §4 and kept out of the gated file, because `claims_check.py` fails on any `unverified` row.
None of them may go on screen or into the narration until opened.

## 1. What the treatment and package must change (most important first)

| # | Where | As written | What the record says | Fix | Rows |
|---|---|---|---|---|---|
| 1 | 9:30 dated decision; signature 3; "Our edge"; 8:50 | The FAA "does not believe the accident data and costs … would support a new rulemaking" (as the FAA's words); the FAA "declined three times" | Those words are the **NTSB's summary** (AIR-26-05 p. 61). The FAA's own letter (Administrator, **04 NOV 2024**, CAROL): "it remains unlikely that the cost-benefit factors have improved significantly enough to support a new rulemaking"; "Currently, the FAA does not intend to re-initiate rulemaking"; "I believe the FAA has effectively addressed Safety Recommendation A-24-18 and consider our actions complete". It argued that the NTSB's own latest analysis found 4 accidents, 1 death and 6 serious injuries, against the 7 accidents and 11 deaths behind its 2010 effort, and that costs had risen. **"Declined three times" leaves out the middle of the chain:** the FAA agreed with the intent of A-99-61 (2000, 2003); its rulemaking committee recommended manifests for single-engine turbine aircraft (2005); it **proposed the rule in an NPRM of 12 OCT 2010**; it **left it out of the 21 FEB 2014 final rule** on cost-benefit grounds and industry comments; and in 2015 it wrote "we do not believe we will be successful in rulemaking". | Highlight the FAA's own 04 NOV 2024 lines at 9:30. Tell the chain as the record has it: 1989 refused; 1999 agreed in principle, proposed in 2010, dropped in 2014; 2015 refused; 2020 review; 2024 refused and "actions complete". Give the FAA's reason in its words in the same beat as each refusal (1990, 2014/2015, 2020, 2024). The 2010→2014 reversal is also a stronger dated decision for Act III. The dates carry the 94 days from the letter to the crash; we add no comment. | C07, C37, C50–C56, C84 |
| 2 | Promise; 0:30 open loop; sign-off | "the rule that would have made that paperwork **checkable**"; "the rule that would have made **anyone check**"; "would have made every one of these rows **a record someone had to check**"; paperwork "that said it was **legal**" | Bering Air **already kept load manifests voluntarily** for its single-engine flights (p. 60), and the POI reviewed them by hand (p. 57). The NTSB says the rule would give inspectors "a required standard … to audit against" and would make intentional misrepresentation an enforcement matter (p. 61). 135.63(c) requires preparation, accuracy and retention; it does not make anyone check a manifest against the avionics. The NTSB's frame for the paper is "indicated both flights were within weight limitations" (p. 44). | "…the rule that would have made that paperwork a **required record inspectors could audit**…"; open loop: "…the rule that would have made these manifests a required record, one inspectors could audit, had been asked for four times since 1989"; sign-off: "…would have made every one of these rows a required record, with a standard inspectors could audit against. It still does not apply to single-engine airplanes like this one." Use "within limits", not "legal". The promise's substance does not change; its locked wording is the owner's call. | C23, C57, C69, C77 |
| 3 | 12:10 signature 2 (the crossing); 3:40 | "in Act IV the recorded airspeed falls into [the band]: 99 … 89, the nose comes up"; "trace meets band" | The stall began at **89 kt**, when the pilot's elevator input took the wing past the critical angle of attack of an uncontaminated wing (pp. 45–46). That is above the roughly 84 kt 1g stall speed the NTSB's figures imply (78 + about 6; our arithmetic, and a 1g figure). The airspeed fell through that band only afterwards, to about 70 kt. | Show the **angle of attack** crossing its limit at 89 kt, then the airspeed falling through the band to 70. The band shows the margin lost, not the cause of the stall. | C13, C73 |
| 4 | 11:35; 12:10 | "Power up, 126 kt; then level at 4,000 ft and power back a second time"; "70 kt; **5,000 fpm**" | The second power cut came **before** level-off: "About 3 minutes later, before leveling off at 4,000 ft, the pilot reduced engine power a second time" (p. 45; 1518:16 at about 126 kt, p. 4). Finding 10: he did not increase power as the airplane leveled off. The descent rate "ultimately exceeded 5,000 fpm"; the last avionics point was about **7,800 fpm** (p. 5). | "Power back a second time on the way down to four thousand feet; as the airplane levelled off, the N - T - S - B found, he did not increase power" (finding 10). Say "more than five thousand feet a minute"; never a "5,000" readout. | C72, C13, C74 |
| 5 | 8:15; brief (human through-line) | "weekly visits"; his belief that 445 "**was not the first**" (in quotation marks) | The report contradicts itself. The factual section, from his interview, says "the POI visited Bering Air for **1 week per month**", a self-imposed interval (p. 37); the analysis says "visited the operator weekly" (p. 60). "Was not the first" is the NTSB's paraphrase, not his words (p. 57). | "He spent a week there each month, by his own choice" (p. 37), or no frequency at all. No quotation marks on "was not the first". | C47, C19 |
| 6 | 14:20 the other side | Bering Air's response: "declined to provide a statement" (KTOO) | On 30 JUL 2026 the company did not comment (KNBA story carried by KYUK: "Bering Air declined to provide a statement when reached for comment"; ADN separately: "no comment on the report"). On 05 AUG 2026 its president emailed the Nome Nugget a statement: "The loss of Flight 445 will always weigh heavily on the Bering Air family … Safety has always been and will continue to be our highest priority. Our hearts remain with the families, friends, and communities affected by this tragedy." | Use the 05 AUG statement, attributed, beside the 30 JUL "no comment". Lawsuits: "families have filed wrongful-death lawsuits … they allege the company knowingly flew an overweight plane into dangerous conditions" (ADN's summary; the plaintiffs' word, never ours), pending as of a stated date, with the company's February response. No number of suits (outlets give three, "several", five). | C60–C64 |
| 7 | 0:20 | "The NTSB board meeting, 30 JUL 2026: Homendy on scene in Nome, FEB 2025 (no board meeting was held…)" | The beat contradicts itself. No record of a board meeting was found, and none that says there was none: "no board meeting was held" is an unsourced absolute. Homendy was in Nome in February 2025: she "traveled to Nome Sunday" (KNOM via Alaska Public, published 10 FEB 2025, so 09 FEB). The press release says she "was on scene in Nome". | Drop "NTSB board meeting". The real human at 0:20 is Homendy in Nome, FEB 2025, if licence-clean footage exists, or the Coast Guard alternative. Never say on air that no meeting was held. | C65, C42 |
| 8 | 9:50 | "a standard inspectors **must** audit, and a **falsified** one becomes an enforcement matter", next to "the flight report he already filled in" | The NTSB: "a required standard for inspectors to audit against", and "*intentionally* misrepresenting data on a required manifest would entail enforcement action" (p. 61). The NTSB says the weights were "underreported" and never says it was intentional. | "A standard inspectors could audit against." Say the enforcement point as a general rule, nowhere near the pilot's report. Never "falsified". | C23, C66 |
| 9 | 3:40; 4:20; 4:50; 12:10 | "about 6 kt" band; "Its margin is certified for weights within the limits"; "**Six knots of margin**, and a handover at ninety-nine" | "About 6 kts" is the NTSB performance study's result (pp. 27, 45–46). A plain square-root-of-weight estimate from 78 kt at 8,807 lb gives about 82 kt (+4), so a pilot who does the sum may query it. The NTSB says the LAA gives its warning margin "for all combinations of weight, center of gravity (CG), and flap settings" (p. 13). The weight took six knots *away*; six knots was not the margin. | Put "NTSB PERFORMANCE STUDY" on the band. Never derive its height from weight in our own graphic. Keep a comment reply ready citing pp. 27 and 45–46. At 4:20, say it as ours, or better, use our labelled arithmetic: the LAA warns at a fixed 97.5 kt, about 19.5 kt above the book's 78 but only about 13.5 kt above 84. At 4:50: "Six knots of margin gone, and a handover at ninety-nine." | C10, C33, C34, C73 |
| 10 | 7:40 | "54 pilots, **40 aircraft**"; the ledger returns with "no action required" **stamped beside 7 red rows** | The report contradicts itself on the fleet: 30 airplanes and 13 helicopters on p. 28, but "40 aircraft (30 airplanes and 10 helicopters)" on p. 56. The CHAT entries were yearly risk-profile assessments (p. 57), not reviews of these flights. | "Fifty-four pilots and thirty airplanes" (both pages agree). Put "no action required" on the assessment record, not beside the flight rows. Add the record's fact for both sides: no enforcement action against Bering Air in the 24 months before the crash (p. 61). | C48, C21, C70 |
| 11 | 5:40 | First leg: "8,873 lb reported, about **9,807** estimated" | The report contradicts itself: p. 16 gives about 9,807 lb; Table 3 (flight 830) gives 781 lb over 9,062, i.e. 9,843 lb. The fuel figures agree (642 lb gap). | "About nine thousand eight hundred pounds", or Table 3's "seven hundred and eighty-one pounds over"; never 9,807 to the pound. | C16 |
| 12 | Signature 1; 0:12 | "The paper's '1,000 lb' **in the pilot's hand**" | The flight report came out of the operator's application from values the pilots entered: "used by the operator application in the preflight weight and balance calculations" (p. 27); "Flight Report will not generate and print with missing or invalid data" (p. 34). | No handwriting unless the docket scan shows it (§4). Thumbnail C v2 already uses a typed figure. | C76 |
| 13 | 7:00 | "no SMS yet, 'infantile stages'"; "G1000 data on hand, **no monitoring**" | The Part 135 SMS rule took effect 28 MAY 2024 with an implementation date of **28 MAY 2027** (p. 35): the company was not yet late. The G1000 data existed because "the operator had enabled the G1000 logging function and installed an SD card" (p. 66). The NTSB's words for the gap: its tools "could not detect the latent pattern" (p. 55). | Add "a safety management system the FAA would require from May 2027". Replace "no monitoring" with the NTSB's words. Say once that the data exist because the company switched logging on. | C28, C71, C68 |
| 14 | 6:00 and hero 3 (the ledger) | "28 present but blank"; last column "what a required manifest **or FDM** would compare"; "We run the audit on Table 3" | Fn 33: two more legs were over the icing limit but are not listed because icing could not be determined, so the blank rows are not "within limits". Only FDM compares avionics data with manifests (p. 55); a 135.63(c) manifest is a record and compares nothing. The comparison is the NTSB's (p. 27). | Mark the 28 rows "not published", never "OK". The column reads "what an FDM programme would compare (NTSB)". Say "the NTSB's comparison". Every cell of the 7 rows is in C94. The logline's "the check that no rule required anyone to run" holds as an FDM check (C95). | C08, C24, C57, C94, C95 |
| 15 | 6:00; viewers' question 3 | "Flown by the company's line pilots" | Fn 33 says the five other flights were flown by "Bering Air line pilots". The accident pilot was one too, so this does not show other pilots. The NTSB's own words carry the point: "a pattern of Bering Air manifests having weights underreported by pilots" (p. x); "pilots were consistently underreporting fuel load" (p. 52). | Use the NTSB's words, and finding 15's "normalization of deviance" (C90). Optional, and only labelled as our reading: four of the five were flown while the accident pilot was off shift (p. 7 duty dates; Table 3). | C36, C66, C67, C89, C90 |
| 16 | 11:05; 0:50 | "ice on unprotected surfaces, likely SLD (p. 44)"; "the only passenger-carrying operator in the region (C20)" | The NTSB hedges: "consistent with minor ice accretion on the airframe's unprotected surfaces" (p. 26); "could be the result of" (p. 45; the 6,250 ft figure is on p. 45, not p. 44). The "only operator" absolute is finding 18 (p. 68), not in C20. | Add the hedge. Cite C46. | C31, C75, C46 |
| 17 | Glosses | POI "the FAA official assigned to watch **one** airline's flying"; G1000 "which also record"; SLD "freezing drizzle…"; "single-engine **commuter** aircraft are outside the federal load-manifest rule" | This POI covered about six operators, plus the designated pilot examiner group (p. 37). The G1000 records only when the operator enables logging and fits an SD card (pp. 21, 66). SLD covers freezing drizzle *or freezing rain* (p. ix fn 1). 135.63(c) covers multiengine aircraft only: every single-engine aircraft is outside it. | POI: "the FAA inspector assigned to oversee an airline's flight operations". G1000: "…which also record, when the operator switches it on". SLD: add "or rain". "Single-engine aircraft". | C79, C68, C87, C57 |
| 18 | 12:10 sound | "engine drone thins; one hit" | The engine was running; at impact the propeller blades were "in a high-power, forward thrust condition" (p. 24). | No sound that suggests an engine failure. | C85 |
| 19 | 8:50 text; on-screen record ids | "A-99-61. A-99-61, A-15-29" (typo); docket id | Footnote 2 of the report prints the case number as "ANC25MA108". The correct id is **ANC25MA018** (report p. 82, press release, CAROL, PDF metadata). | Fix the typo. On screen, always ANC25MA018. | — |
| 20 | Thumbnail B; four-letter exhibit | Tabs 1989 / 1999 / 2015 / 2024 | The NTSB itself dates the first three "1989, 1999, and 2015" (AIR-24-03 p. 23). But the A-99-61 letter is dated **08 FEB 2000** (adopted 26 OCT 1999), and A-24-18 was adopted 24 JUL 2024 with its letters dated 08–09 AUG 2024 (CAROL). | The thumbnail can stay. Label the real scans by their own dates ("A-99-61 · adopted OCT 1999 · sent FEB 2000") so a viewer never sees a "1999" tab on a letter dated 2000. | C49 |

## 2. The package

| Item | Check | Note |
|---|---|---|
| Title A "The Paperwork Said 9,044 lb. The NTSB Estimated 9,798." | CONFIRMED | C03. "Estimated" stands in for the record's "about"; the narration and description say "about". |
| Title B "The Weight Rule the NTSB Has Asked For Since 1989" | PARTLY | C05, C06. True, and still open (reiterated 30 JUL 2026). "Weight rule" is our shorthand for a load-manifest and recordkeeping requirement, not a weight limit: the narration and description name it ("a load manifest: the weight-and-balance record for each takeoff"). |
| Title C "The Fuel Gauge That Contradicted the Paperwork" | PARTLY | C04. "Fuel gauge" is our gloss for the G1000's recorded fuel quantity, which the NTSB treats as the fuel actually on board (p. 52). Fair; the narration says "the airplane's own avionics recorded". |
| Thumbnail A "736 LB OVER" | CONFIRMED | C02. The lower figure (over the STC limit). The limit that applied in forecast icing was 8,807 lb (991 over): sentence 1 names the limit or gives both. |
| Thumbnail B "ASKED 4 TIMES", tabs 1989/1999/2015/2024 | CONFIRMED | C06, C49. The 30 JUL 2026 reiteration is not a fifth request. On the scan dates see item 20. |
| Thumbnail C "1,464 LB" / "1,000" | CONFIRMED | C04. Typed figure, no handwriting: consistent with C76. |
| The promise | PARTLY | Numbers and the four requests are confirmed. "Legal" and "checkable" say more than the record (item 2). |

## 3. The treatment's "to confirm" list: what the record settled

- **The four letters and the FAA's replies, with dates (CAROL; letters on ntsb.gov, reachable):** A-89-135, letter
  07 DEC 1989; FAA reply 05 APR 1990 ("would not enhance the effectiveness or the efficiency of Part 135 weight and
  balance programs"); closed 02 JUL 1990. A-99-61, adopted 26 OCT 1999, letter 08 FEB 2000 (born of a Cessna 208B
  crash near Montrose, Colorado, 08 OCT 1997, in which the pilot and eight passengers died: the same type as flight
  445); FAA "agrees with the intent" (03 MAY 2000); rulemaking committee for single-engine turbines (2005); rulemaking
  started (2009); NPRM 12 OCT 2010; left out of the 21 FEB 2014 final rule; closed 11 SEP 2014. A-15-29, letter 21 AUG
  2015; FAA 30 OCT 2015 ("we do not believe we will be successful in rulemaking"); FAA 07 OCT 2020 (the SAS review);
  closed 18 MAY 2021. A-24-18, adopted 24 JUL 2024, letters 08–09 AUG 2024; FAA 04 NOV 2024 ("consider our actions
  complete"); NTSB 27 AUG 2025, Open—Unacceptable Response; reiterated 30 JUL 2026. (C05, C49–C56, C80, C84)
- **The November 2024 reply's date:** 04 NOV 2024, 94 days before the crash. (C50)
- **Bering Air's response to the report:** no comment on 30 JUL 2026; a statement from its president on 05 AUG 2026. (C60, C61)
- **Any FAA reply to the 30 JUL 2026 letter (90 days asked, to 28 OCT 2026):** as of CAROL's 19 DEC 2026 build, none
  is listed on A-24-18, A-26-64 or A-26-65. On 16 SEP 2026 the FAA did answer reiterated A-24-17 (certificated
  dispatchers): "neither cost-beneficial nor supported by the safety risk data … consider our actions complete". Say it
  as "no reply is listed in the NTSB's records as of [date]", and re-check at fresh facts. (C58, C59)
- **Is it still in service:** 14 CFR 135.63(c) still begins "For multiengine aircraft" (eCFR, 15 DEC 2026). The
  sign-off's second sentence holds; re-check on release day. (C57)
- **Table 3, which legs have figures:** only the 7 listed; the other 28 have none published, and 2 of those were over
  the icing limit with icing undetermined (fn 33). (C08)
- **Homendy in Nome:** 09 FEB 2025 (KNOM via Alaska Public). (C65)

**New leads for the writer (all confirmed, all optional):** the 2010 proposal and 2014 withdrawal (C52, C53); the
FAA's 2015 line that rulemaking would not succeed (C55); the 1997 Caravan crash behind A-99-61 (C80); the NTSB's 2021
Huslia probable cause, a Cessna 208B in Alaska, which already named "the Federal Aviation Administration's failure to
require weight and balance documentation" for single-engine Part 135 flights as contributing (C82); an FAA SAS entry of
10 FEB 2025, four days after the crash, saying no action was required (C81: fairness-sensitive, do not use without the
FAA's context).

## 4. Unverified: blocked here or not found (not in the gated file)

These stay **unverified**. None may appear on screen or in the narration until opened.

| # | Item | Why unverified | What verifies it |
|---|---|---|---|
| U1 | Docket ANC25MA018: the pilot flight report scans (and whether they are handwritten), the POI, director of safety and president interview transcripts, the weight-and-balance study, wreckage photos, any ATC transcript or audio | Docket blocked from the cloud (redirects to the `my.ntsb.gov` app) | Cowork request r1 (`scenes/cowork_request_r1.md`). Until then the facts come from the report (C03, C04, C16, C17–C19, C28) and no scan or transcript page is shown. |
| U2 | "No board meeting was held" (0:20 note) | No record found either way | Not for air; drop it (item 7). |
| U3 | The lawsuits' details ("negligence, overloading, punitive damages") and their status today | The Alaska Beacon is blocked (403); the Alaska court docket was not checked | The court docket, or two opened reports with dates. Until then: ADN's allegation wording, no count, "as of August 2026" (C62, C63). |
| U4 | KTOO's copy of the KNBA story | Blocked (403) | Not needed: KYUK and KNBA carry the same story (C60). |
| U5 | The FAA's public reaction to the final report ("takes NTSB recommendations seriously…"), seen only in a search summary | Page not opened | Open the wire story, or rely on the FAA's own letters (C50, C58). |
| U6 | Coast Guard search footage and photos | Exhibit, not checked here | `source-exhibits`: public-domain status and licence in `media_manifest.csv`. |
| U7 | Scans of the FAA's reply letters | CAROL gives the text of each reply (read); the scans are attachments, not fetched | The `source-exhibits` step; the quotes already come from CAROL's text. |

## 5. Fairness notes for the fairness pass (pilot, Bering Air, FAA, POI)

- **The pilot.** "Underreported" is the NTSB's word (pp. 44, 51–52); never "lied" or "falsified", never a motive (items
  8, 15). Finding 1 sits with findings 4 and 9 (C25). Add finding 11: he "likely did not recognize the airplane's low
  airspeed state and high angle of attack in enough time to provide control input to prevent the onset of an
  aerodynamic stall" (p. 68), with the NTSB's workload analysis (pp. 46–48). The record holds his
  partner's account that he complained his flights were overweight and that "basically his concerns were disregarded"
  (p. 7, C83). It is her statement, not a finding, and it alleges something about the company. The pass decides whether
  to use it; if used, attribute it and give the company's side. He is not named anywhere.
- **Bering Air.** The NTSB's findings are said as the NTSB's ("normalization of deviance", finding 15). The record also
  holds facts on its side: it kept manifests voluntarily (C69); it switched on the logging whose data exposed the
  pattern (C68); no enforcement action in 24 months (C70); its changes after the crash (C40); the SMS deadline was May
  2027 (C71); and its president's 05 AUG 2026 statement (C61). Lawsuits only as allegations, pending, dated, with its
  response (C62–C64).
- **The FAA.** Same scrutiny, same fairness: its reasons in its own words in every beat where it refuses (item 1;
  C50–C56, C84), and its 2010 proposal told. Never put the NTSB's paraphrase in the FAA's mouth.
- **The POI.** Public role only, never named (the report does not name him). Use his own wording (p. 38), his visit
  pattern as he described it (C47), his own view of his workload as "manageable" (C79), and the NTSB's assessment of
  the approach (p. 57: "It is this approach that resulted in no related data being entered into SAS"). His praise of
  the operator ("gold star airline", p. 39) is his opinion and should be used only with care.
- **Families and communities.** No names, no faces. The press pages opened name victims and families: none of that
  is copied into our files. "Lifeline" only in Homendy's mouth (C39).

## 6. Our arithmetic, re-run

| What | Result | Status |
|---|---|---|
| lb→kg | 736 = 334; 9,798 = 4,444; 9,062 = 4,110; 8,807 = 3,995 (as the treatment says); also 991 = 450; 9,044 = 4,102; 1,464 = 664; 1,000 = 454; 464 = 210 | OK |
| kt→km/h | 78 = 144; 6 = 11; 97.5 = 181; 99 = 183 (as the treatment says); also 84 = 156; 89 = 165; 70 = 130; 160 = 296; 114 = 211; 126 = 233 | OK |
| ft→m | 4,000 = 1,219 (as the treatment says); 6,250 = 1,905; 1,325 = 404; 8,000 = 2,438 | OK |
| Gaps | 9,798 − 9,062 = 736; 9,798 − 8,807 = 991; 1,464 − 1,000 = 464; 1,842 − 1,200 = 642; 5,618 − 5,500 = 118; 5,388.2 + 230 = 5,618.2 | OK |
| Table 3 | Over-icing minus over-STC = 255 lb (= 9,062 − 8,807) for all 7 rows; flight 4440 implies 10,222 lb and the largest fuel gap (739 lb) | OK |
| First leg | p. 16's 9,807 vs Table 3's implied 9,843 | Report-internal conflict (item 11) |
| Paper vs the icing limit | Paper's 9,044 is 237 lb over 8,807; first leg's 8,873 is 66 lb over | Ours; fits item 2 |
| Stall speed | √(9,798/8,807) × 78 ≈ 82.3 kt (+4.3); the NTSB says about +6 | Use the NTSB's figure, attributed (item 9) |
| LAA margin | 97.5 − 78 = 19.5 kt; 97.5 − 84 = 13.5 kt; POH icing minimum 95 kt | Ours, labelled |
| Dates | 04 NOV 2024 → 06 FEB 2025 = 94 days ("about three months" holds); 90 days from 30 JUL 2026 = 28 OCT 2026; 09 FEB 2025 was a Sunday | OK |
| Level-off → autopilot off | 1519:20–24 → 1519:35 = 11–15 s; p. 45 says "about 30 seconds" | Report-internal conflict: never state it (C12) |
| "The 95-page final report" (0:40) | The PDF has 95 pages: cover, xii front pages, 82 numbered pages | OK as a page count of the PDF; no row unless spoken |

## 7. What changed in `claims.csv`

- **C01–C42 kept, corrected or extended:** C02 (limits named), C07 (quote extended; NTSB's words, not the FAA's),
  C08 (fn 33), C10 (page break, our check), C12 ("30 s" dropped), C13 (70 kt and >5,000 fpm in the quote), C15 (5,500
  quote added), C16 → **disputed**, C17 (p. 38 wording), C18 (split: visits → C47), C19 (no quotation marks), C20
  (split: fleet → C48), C23 (no "must audit", no "falsified"), C25/C26/C33/C34/C40 (quotes extended), C28 (SMS date),
  C31 (page 45, 6,250 ft added), C36/C37 (limits of the claim), C42 (release date). Every `on_screen` and `timecode`
  filled against treatment v2.
- **New rows C43–C95:** route (C43), last ADS-B point (C44), seats and engine (C45), "only passenger-carrying operator"
  (C46), the two report-internal conflicts (C47 visits, C48 fleet), the four years (C49), the FAA's own letters
  (C50–C56, C84), 135.63(c) today (C57), FAA replies since July 2026 (C58, C59), Bering Air's responses and the lawsuits
  (C60–C64), Homendy in Nome (C65), the pattern in the NTSB's words (C66, C67, C89, C90), fairness facts (C68–C71, C79),
  mechanism (C72–C75, C85, C91), the flight report's form (C76), "within limits" (C77), p. xi (C78), leads (C80–C83),
  same level of safety (C86), SLD (C87), passenger and cargo figures (C88), findings 4, 9 and 11 (C92), the new and
  reiterated recommendations (C93), every Table 3 cell for the ledger (C94), FDM not required (C95, the logline).
  C04 and C72 quotes extended (p. 51 gaps; the 126 kt recovery).

## 8. Records opened (20 DEC 2026)

- NTSB AIR-26-05 (report date 03 JUL 2026), read in full: https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR-26-05.pdf
- NTSB press release, 30 JUL 2026: https://www.ntsb.gov/news/press-releases/Pages/NR20260730.aspx
- NTSB letter A-26-064/065, 30 JUL 2026: https://www.ntsb.gov/safety/safety-recs/recletters/A-26-064-065.pdf
- NTSB AIR-24-03 (24 JUL 2024), §3.2 and appendix B: https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR-24-03.pdf
- CAROL records A-89-135, A-99-061, A-15-029, A-24-017, A-24-018, A-26-064, A-26-065 (database build 19 DEC 2026),
  e.g. https://data.ntsb.gov/carol-main-public/sr-details/A-24-018
- NTSB letters: A89_135.pdf, A99_59_63.pdf, A-15-029.pdf, A-24-017-019.pdf (all under https://www.ntsb.gov/safety/safety-recs/recletters/)
- 14 CFR 135.63, eCFR point-in-time 15 DEC 2026: https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-135/subpart-A/section-135.63
- Press, only for the company's statements, the lawsuits and Homendy's visit: KYUK (KNBA story, 30 JUL 2026); ADN
  (30 JUL 2026); Nome Nugget (05 AUG 2026); Alaska Public (11 FEB 2026; 10 FEB 2025). URLs are in the `claims.csv` rows.
- Blocked here: the NTSB docket (`my.ntsb.gov`), KTOO (403), the Alaska Beacon (403).
