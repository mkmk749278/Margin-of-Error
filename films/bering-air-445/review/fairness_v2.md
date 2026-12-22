# Bering Air 445: fairness pass v2, what the viewer sees (21 DEC 2026)

**Reviewer:** an independent session that did not build the film, at `max` effort (`/fairness-pass`; PLAYBOOK §9.6,
§4.1b, §4.1c). This is a care check, not legal advice.

**Scope:** every visible string, chip, label, honesty label, ring colour and caption in `remotion/scenes/open.tsx` and
`act1.tsx` to `act5.tsx`, plus `remotion/speedtrace.tsx` (it draws Act IV's trace notes). Each was read against
`claims.csv` and the sentence it sits under (film times and sentence numbers `s0`–`s170` come from `vo/timing.json`).
The narration passed in v1 (`review/fairness_v1.md`, applied in narration v3) and is not repeated here. The lines added
since v1 (s56 and s151–153, from the docket) were read once against C106 and C107, and they are fair.

**Records opened for this pass (21 DEC 2026):**
- AIR-26-05 (ntsb.gov, 95 pp.): pp. x, 4, 29, 36–38, 40, 47, 52, 57, 60, 61 and 67–69. Line positions on p. 61 were
  measured at the 150 dpi the desk pages are rendered at.
- NTSB CAROL, public data endpoint: A-16-34, A-16-35, A-24-17, A-24-18, A-26-64 and A-26-65, including status and every
  FAA letter. The FAA's letter of 04 NOV 2024 was read in full and set against the on-screen transcription.
- `media_manifest.csv` and `render_media.sh`.

**Not opened:** the docket scans, the Coast Guard photo, the hangar photo and the FAA submission pages, all in Drive
`bering-air-445/records/`. This session's Drive pull was declined. The four rows that depend on them say "verify"
(S05, S09, S49, S58).

**Status:** **OK** means nothing to change. **FIX** means change it: MED before the 720p review, LOW recommended, NIT
optional; "verify" means look at the asset and fix if needed. **OWNER** means it needs the owner (an action only they
can take). Nothing in the scene code was edited.

## Verdict

- **24 FIX** (6 MED, 15 LOW, 2 verify, 1 nit), **1 OWNER**, 33 OK, across 58 rows.
- **Mostly as careful as the voice.** Every page on the desk carries its record id and page, and each page number
  checked against the PDF is right. RECONSTRUCTION, ILLUSTRATION, TRANSCRIPTION and NOT THE ACCIDENT AIRPLANE are where
  they belong. The transcription of the FAA's 04 NOV 2024 letter is verbatim, with every cut marked. The lawsuits read
  ALLEGATIONS · PENDING AS OF AUG 2026, with the company's answer, its outlet and its date. No pilot, inspector,
  controller or family is named on screen.
- **Where the picture says more than the record (MED, fix before the 720p review):**
  1. **S46:** the probable cause in colour. The NTSB's primary cause is in the brand's "nominal" cyan, the contributing
     parties are in failure red, and the stamp sound lands on the company.
  2. **S40:** p. 61 appears twice straight after the 445 flight report, with "Further, intentionally misrepresenting
     data on a required manifest would entail enforcement action" readable in mid-frame (C23, C98).
  3. **S48:** a red ring on "manipulate aircraft load weights", in the beat about the company's own fix (v1 F17).
  4. **S29:** "how he checked the paperwork" plays over a stack of the 830 and 445 flight reports. The inspector could
     not have reviewed either one before the crash.
  5. **S38:** the FAA's "complete." gets a red ring and a stamp. The next shot is the 94-day bar, which ends in red on
     "FLIGHT 445" (v1 F22).
  6. **S58:** the pilot flight reports go on screen with no masking step anywhere in the build, although v1 P09 and the
     manifest ask for one. Not verified here.
- **UK contempt is not engaged.** There are no UK proceedings and no arrest or charge anywhere; the suits are civil
  cases in Alaska. This is unchanged since v1.
- **OWNER (S55):** the suits' status, from a court-record check before release.

## The questions asked

1. **The lawsuit shot (ShotSuits, s160–163): allegations, pending, dated, with the company's response?** Yes, on all
   four counts:
   - ALLEGATIONS · PENDING AS OF AUG 2026, in amber at 52 px, lands on "Those are allegations".
   - The suits are shown as filed from FEB 2026 in Nome Superior Court.
   - The president's statement carries its outlet and date (Alaska Public, 11 FEB 2026, C64).
   - No family is named, and the picture is neutral (the labelled 3D airplane).

   Three changes remain:
   - **S53:** "FAMILIES OF VICTIMS" becomes "SEVERAL FAMILIES".
   - **S54:** the complaints' credit should match C63 and say ALLEGE.
   - **S55:** the date moves after a court check (OWNER).
2. **The company's statements (ShotStatements, s157–159).** Fair. "NO COMMENT" is credited to KNBA via KYUK (30 JUL
   2026, C60). The president's email is credited to the Nome Nugget, "BY EMAIL", and the sister aircraft is labelled.
   **C61** (status `claim`, one outlet) is shown as the Nugget's report, which is correct. One change (**S52**): 05 AUG
   2026 is the date the Nugget published, not the date of the email.
3. **The probable-cause chips (s144–146).** The words keep the NTSB's order and its verbs, and the statement itself is
   read whole and verbatim (p. 69). Three things tilt them (**S46**):
   - **Colour:** cyan, amber, red inverts the NTSB's own weighting (probable cause, then also causal, then
     contributing).
   - **Sound:** the stamp lands only on the company.
   - **Naming:** "THE PILOT" stands for his airspeed management and inputs. "BERING AIR · THE FAA" stands for the
     operator's safety management and the FAA's oversight.

   The fix: one tone, one cue, and the NTSB's own nouns.
4. **Act III's chips about the operator and the FAA.**
   - **Fair and sourced:**
     - The practice and the operator's side: COMPANY STAFF · FAA INSPECTOR · NTSB INTERVIEWS; DIRECTOR OF SAFETY ·
       INTERVIEW; ENABLED BY THE OPERATOR; KEPT BY BERING AIR · OUTSIDE 135.63(c).
     - The oversight record: FAA ENFORCEMENT ACTIONS 0; RISK PROFILE UNCHANGED; FAA POI · AFTER THE ACCIDENT; NTSB
       INTERVIEW · P. 38 (his own view of his workload).
     - The FAA's side: FAA: AGREES WITH INTENT; the FAA's cost estimate; INSTEAD: A REVIEW OF SAS INSPECTION TOOLS;
       the guidance chips (SAFO 18012, AC 120-27F, ROUTINE SURVEILLANCE).
   - **To fix:**
     - S22: the SMS year rolls through false years.
     - S24: the FDM verdict is undated, and the FAA's 08 DEC 2026 reply is missing.
     - S29: the stack of flight reports.
     - S32: the FAA cited 14 CFR 91.5(b), not Part 135.
     - S33: the 1990 stamp.
     - S35: the FAA's "further review" is dropped.
     - S27: page credits.
5. **Every red ring.** All are listed in Appendix A. Red is right where it marks an exceedance, a stall, the crash or
   the NTSB's own words for a failure. Six uses imply a finding the record doesn't make, or put the failure colour on a
   party beyond what the NTSB found: S03, S11, S33, S38, S46 and S48.
6. **Every source credit.** All are listed in Appendix B. Each matches its claims row or manifest row except three:
   S27 (pages), S52 (the date is the publication date) and S54 (outlets). C99's row gives the wrong page, while the
   screen is right (Appendix C).
7. **C61, status `claim`, one outlet:** see item 2.

## Main table

| # | Where (file:line · film time · sentence) | On screen | Risk | Suggested fix | Status |
|---|---|---|---|---|---|
| S01 | open.tsx:119–128 · 0:00 · s0 | NTSB AIR-26-05 · FIG. 1 · GROUND TRACK; FLIGHT 445 · N321BA; red ring on the site; LAST ADS-B 15:20:09 AKST · 1,325 FT (404 m) | The ring is the NTSB figure's own red marker. C44 ✓ | None | OK |
| S02 | open.tsx:196–203 · 0:05–0:11 · s0–1 | TAKEOFF WEIGHT 9,044 → 9,798 LB; 736 LB OVER (red); NTSB ESTIMATE · AIR-26-05 | The source line arrives at s1, about 3 s after "736 LB OVER". The NTSB states 736 as a finding (p. 51, C02), and the voice attributes it at 0:08 | Optional: give the readout "NTSB ESTIMATE" from its first frame | OK |
| S03 | open.tsx:238–239 · 0:12 · s2; act3.tsx:771 · 3:46 · s45 | T.O.W. 9,044 · **MGTOW 9,062** (red, red border) on the pilot's own form; at s45 the 9,062 field ringed amber, then **red** on "sixty-two" | Red, the film's failure colour, lands on a field of the pilot's form before s46 says 9,062 was the limit the company used on icing flights (C14; v1 F05). It reads as his error. This is the reason thumbnail A's circled entry went to the owner (v1 P01) | Amber for both, as the fuel ring at s43 already is | FIX (LOW) |
| S04 | open.tsx:289–290 · 0:22 · s4 | AVIONICS 1,464 LB; 464 LB NOT ON PAPER | Neutral and exact; no intent implied (C04) | None | OK |
| S05 | open.tsx:298–319 · 0:24–0:31 · s5–6 | U.S. COAST GUARD PHOTO · RELEASED 07 FEB 2025; PILOT 1; PASSENGERS 9; NORTON SOUND · ABOUT 32 MI EAST OF NOME | The credit matches the manifest, and "32 mi east" matches p. x. The toll is kept in neutral ink ✓. The manifest says to crop away the dark objects in the photo's lower third, which may be personal effects, with no push-in on them. The push ends centred at 60% of the photo's height at 1.86×, so the frame reaches about 78% of its height, into the lower third | Look at stills at 0:25 and 0:31. If any object from the lower third is in frame, raise the end centre or stop the push earlier | FIX (verify) |
| S06 | open.tsx:357–379 · 0:31–0:37 · s7 | Table 3 ledger (LB OVER MAX in red, 445's row outlined red); NTSB AIR-26-05, TABLE 3 · 7 OF 35 LEGS · 28 JAN – 06 FEB 2025 | Red marks the exceedances Table 3 records (C08, C94) | None | OK |
| S07 | open.tsx:384–396 · 0:37–0:45 · s8 | 14 CFR 135.63(c) · LOAD MANIFEST · MULTIENGINE AIRCRAFT ONLY (red); A-89-135 · NTSB · DEC 1989 … A-24-18 · NTSB · JUL 2024 | The dates match C49. Red marks the rule's cut-off; the NTSB calls the exclusion unjustified (p. 61) and finding 19 backs the rule | None | OK |
| S08 | open.tsx:413–418 · 0:46 · s9 | FINAL REPORT · NTSB AIR-26-05 · ADOPTED 03 JUL 2026; FAA REPLIES · NTSB CAROL | Matches C42 | None | OK |
| S09 | act1.tsx:213, 220 · 1:03 · s13; act3.tsx:1256, 1265 · 5:35 · s68 | BERING AIR HANGAR · NOME · FILE PHOTO 30 OCT 2018; PHOTO U.S. HOUSE OF REPRESENTATIVES · PUBLIC DOMAIN · VIA WIKIMEDIA COMMONS | Credit and date match the manifest. But the Commons file is titled "Nome Airport", and nothing logged shows that Bering Air's name is legible on the building. If it isn't, the label pins the beat "why didn't the company's own checks catch it?" on a building nobody has identified | Check a still for Bering Air signage and log it in the manifest. If none is legible, relabel it NOME AIRPORT · FILE PHOTO 30 OCT 2018 | FIX (verify) |
| S10 | act1.tsx:215–218 · 1:03 · s13 | NTSB AIR-26-05 · FINDING 18 · P. 68; PASSENGER OPERATORS IN THE REGION: 1 | An absolute, attributed to finding 18, which says "the only passenger-carrying operator in the region" (C46) | None | OK |
| S11 | act1.tsx:338–346 · 1:25 · s18 | THE WING (cyan) · THE PAPER (amber) · **THE RULE · 135.63(c) (red)** | The colours answer the open question before the film does, putting the failure colour on the rule. The probable cause names the pilot's handling and the weight, with the operator's safety management and the FAA's oversight contributing. It never names the rule (v1 F22) | One neutral tone (ink) for all three chips at the question | FIX (LOW) |
| S12 | act2.tsx:233–234 · 1:34; act3.tsx:1462–1463 · 6:21; act5.tsx:717–718 · 14:52 | SISTER AIRCRAFT N215BA · NOT THE ACCIDENT AIRPLANE; PHOTO QUINTIN SOLOVIEV · CC BY 4.0 · NOME | v1 P10 is met: labelled every time, never under the ledger or the overweight lines. The credit matches the manifest | None | OK |
| S13 | act2.tsx:381 · 2:24 · s29 | COMPANY STAFF · FAA INSPECTOR · NTSB INTERVIEWS | Puts the icing-flights practice on the interviews (C14) | None | OK |
| S14 | act2.tsx:526 · 2:52 · s34; act2.tsx:591 · 3:18 · s39; speedtrace.tsx:144 · 11:53 · s132 | +6 KTS · ABOUT 84; **78 → ABOUT 84 KTS · NTSB**; STALL SPEED ≈ 84 KTS · +6 FOR THE WEIGHT | 84 is our sum (78 + about 6), and it is a 1 g figure (C73 note); the NTSB never states it, and C34's note says never to show 84 as this airplane's stall speed. "· NTSB" puts our arithmetic in the investigator's mouth (§9.6 item 5) | "78 + ABOUT 6 (NTSB) ≈ 84 · OUR SUM", or drop 84 and keep "+ ABOUT 6 KTS · NTSB" | FIX (LOW) |
| S15 | act3.tsx:779–817 · 3:39–4:02 · s43–48 | FUEL · AVIONICS RECORD 1,464; PAPER 1,000 LB; NTSB ESTIMATE · OPS. ATT. 15; 736 LB OVER · 991 OVER ICING | Matches C02, C03 and C107 | None | OK |
| S16 | act3.tsx:884–889 · 4:22–4:33 · s53–54 | OPERATING EMPTY WEIGHT 5,500 → 5,618 · GOM FORMULA · NTSB AIR-26-05; +118 LB · NTSB; NTSB ESTIMATE · MANIFEST · FAA DATA · G1000 | p. 52 checked ("about 5,618 lbs—118 lbs more"); C15, C88 | None | OK |
| S17 | act3.tsx:1022–1025 (ledger) · 4:46, 5:18, 7:19; act5.tsx:836 · 15:42 | The 28 legs with no published figures are drawn as cyan tiles | Cyan is the brand's "nominal" colour. C08's note says the 28 must not read as "within limits" (fn 33: two more legs were over the icing limit). This is accuracy, not a risk to a party; it flatters the operator | Draw the 28 in `colors.sub` grey from the first frame, not only when they are hatched at 5:18 | FIX (LOW) |
| S18 | act3.tsx:1094–1100 · 4:46–5:04 · s57–60 | N321BA · 35 LEGS · 28 JAN – 06 FEB 2025 · NTSB · 7 > 9,062 LB; GAP = G1000 − PAPER, LB · OUR ARITHMETIC FROM TABLE 3; FLIGHT 4440 · 03 FEB 2025 | Our arithmetic is labelled as ours; no pilot is named | None | OK |
| S19 | act3.tsx:1132–1146 · 5:04–5:17 · s61–63 | TABLE 3 · OVERWEIGHT FLIGHTS · P. 27; 1,589 − 850 = 739 LB · OUR ARITHMETIC; +1,160 LB OVER 9,062 | Matches C35 | None | OK |
| S20 | act3.tsx:1190–1192 · 5:22 · s65 | Label **WHAT WE FOUND** · NTSB AIR-26-05 · EXECUTIVE SUMMARY; amber ring on "pilots" | "What We Found" is the NTSB's own heading (p. x). But in this film "we" is the narrator ("We read the final report…", s9). On the film's most sensitive line, weights underreported by pilots, the label reads as our finding (§9.6 item 1). The ring on the plural "pilots" is fair | Quote and attribute the heading: NTSB · "WHAT WE FOUND", or just NTSB · EXECUTIVE SUMMARY | FIX (LOW) |
| S21 | act3.tsx:1212–1214 · 5:31 · s67 | FINDING · NTSB AIR-26-05 · P. 52; red ring on "normalization of deviance" | p. 52 holds "The NTSB concludes that the repeated underreporting … represented a normalization of deviance", which is finding 15. The red ring encloses the NTSB's own words | None | OK |
| S22 | act3.tsx:1260–1264 · 5:42 · s69 | REQUIRED FROM 28 MAY **2027**, the year rolling up from 2024 | For about a second the chip reads REQUIRED FROM 28 ··· 2024, then 28 MAY 2024, 2025, 2026. That is false, and it would put Bering Air out of step with a rule that applied only from 2027 (C71; C28 note: "say it was not yet required"). A paused frame or a screenshot shows it | Land "2027" on its own word with no roll, or show EFFECTIVE 28 MAY 2024 · REQUIRED FROM 28 MAY 2027 | FIX (LOW) |
| S23 | act3.tsx:1292–1328 · 5:46–5:58 · s70–71 | DIRECTOR OF SAFETY · INTERVIEW · P. 35 (amber ring on "infantile stages"); G1000 · DATA LOG · ON · SD CARD; ENABLED BY THE OPERATOR · NTSB AIR-26-05 | Attributed (C28), and the operator's side is shown (C68) | None | OK |
| S24 | act3.tsx:1392 · 6:10 · s74 | NTSB A-16-34 · A-16-35 · **OPEN—UNACCEPTABLE RESPONSE** | The NTSB's verdict on the FAA, undated and on screen only, with no FAA side. CAROL (21 DEC 2026) still shows Open—Unacceptable Response. But on 08 DEC 2026 the FAA Administrator replied that "existing safety programs and industry technologies already address the objectives" with "a more favorable overall cost-benefit", and that the FAA considers its actions complete. No claims row holds that reply | Show what the voice says: NTSB A-16-34 · A-16-35 · FDM NOT REQUIRED FOR PART 135. Or keep the classification, dated AS OF 21 DEC 2026 · FAA REPLY 08 DEC 2026, with a new row (Appendix C) | FIX (LOW) |
| S25 | act3.tsx:1446–1461 · 6:21 · s77 | RAVN ALASKA · BANKRUPT 2020; NTSB AIR-26-05 · PP. 28, 56 · GROWTH FROM 2020; 54 PILOTS; 30 AIRPLANES; BERING AIR · BY 06 FEB 2025 | The NTSB's words, dated (pp. 28–29, 56). Keep the year: the Ravn brand flies today under new owners | None | OK |
| S26 | act3.tsx:1489–1490 · 6:32 · s78 | PRESIDENT · INTERVIEW · NTSB AIR-26-05 · P. 29 | The operator's side. The sentence is on p. 29, so the screen is right and C99 (p. 28) is wrong (Appendix C) | None on screen | OK |
| S27 | act3.tsx:1521–1532 · 6:39 · s79–81 | FAA OVERSIGHT · CHAT ASSESSMENTS · P. 40; 2022 → 2025; RISK PROFILE UNCHANGED | p. 40 supports "no action required" and "neither … rapid growth". The years 2022–2025 and "risk profile remained unchanged" are on p. 57 (C21), not on the page credited | Source line: PP. 40, 57 | FIX (NIT) |
| S28 | act3.tsx:1555–1564 · 6:50 · s82 | 24 MONTHS · SAS RECORDS; FAA ENFORCEMENT ACTIONS 0 · P. 61; CERTIFICATE · BERING AIR | Matches C70 and cuts both ways; neutral | None | OK |
| S29 | act3.tsx:1578–1590 · 6:56 · s83 | Four real flight reports (830 and 445) stacked; the **445 report lifts on "checked"**; FAA POI · PRINCIPAL OPERATIONS INSPECTOR | Implies the inspector checked these reports. He could not have reviewed either one before the crash, because both were flown that day. He is unnamed but identifiable (the one POI for Bering Air), and the record shows only that he reviewed archived reports in general (p. 38) | Plain paper cards, or the stack blurred so no flight number reads; lift no 445 report; label it ILLUSTRATION | FIX (MED) |
| S30 | act3.tsx:1629–1677 · 7:01–7:29 · s84–88 | FAA POI · INTERVIEW · P. 38 ("typically" highlighted); FAA POI · AFTER THE ACCIDENT · NTSB AIR-26-05 P. 57; NTSB INTERVIEW · P. 38 on "manageable" | v1 P05 is met: "typically", "after the accident" and his own view of his workload are all shown. Pages checked | None | OK |
| S31 | act3.tsx:1708 · 7:39 · s91; act5.tsx:820 · 15:35 · s164; act5.tsx:944 · 15:58 · s170 | Red ring on "multiengine"; red ring on "For multiengine aircraft,"; 14 CFR 135.63(c) · MULTIENGINE ONLY | Literal scope, and what the NTSB argues against (p. 61, finding 19) | None | OK |
| S32 | act3.tsx:1830 · 7:54 · s94 | BEFORE EVERY TAKEOFF · **14 CFR 135** | The FAA's 1990 letter cites 14 CFR 91.5(b) (C101), not Part 135, so the chip misstates the FAA's reason | BEFORE TAKEOFF · 14 CFR 91.5(b) · FAA, 1990 | FIX (LOW) |
| S33 | act3.tsx:1832–1834, 2419 · 8:00–8:06 · s95 | The 445 flight report slides in on "manifest"; a red, tilted rubber stamp **CLOSED—UNACCEPTABLE ACTION · JUL 1990** lands on "programs" with a loud stamp cue | The classification is the NTSB's (C05), but the stamp doesn't say so. It reads like a mark on a record. It lands on the last word of the FAA's reason, beside the accident flight's paper, which ties a 1990 decision to 445's paperwork; a manifest rule would not have changed those rows (s167) | NTSB CLASSIFICATION · CLOSED—UNACCEPTABLE ACTION · JUL 1990 as a level amber chip with a soft cue. Use the rule's text or a blank manifest form, not the 445 report | FIX (LOW) |
| S34 | act3.tsx:1868–1874 · 8:07–8:18 · s96–97 | A-99-59 TO -63 · ADOPTED 26 OCT 1999 · NTSB LETTER · 08 FEB 2000; red ring on "the pilot and all eight passengers were killed"; A-99-61 · FAA: AGREES WITH INTENT · CAROL | Sourced. The cold open keeps 445's toll in neutral ink | Optional: a yellow highlight only on the toll | OK |
| S35 | act3.tsx:1906–1946 · 8:19–8:42 · s98–100 | NPRM · 12 OCT 2010; 135.63(c) · ALL AIRCRAFT; FINAL RULE · 21 FEB 2014; SINGLE-ENGINE MANIFEST struck; **COMMENTS: COST · JUSTIFICATION · OPERATIONAL IMPACT**; $82M / ~$20M · FAA ESTIMATE · PRESENT VALUE (2009 $) · NTSB AIR-24-03 · P. 25; NTSB CAROL · A-99-61 · CLOSED 11 SEP 2014 | The FAA's cost estimate gives its side ✓. But "COMMENTS:" drops the first reason the FAA gave, its own further review (AIR-24-03 p. 25). v1 F10 fixed this in the voice, not on screen | FAA: FURTHER REVIEW · INDUSTRY COMMENTS ON COST · JUSTIFICATION · OPERATIONAL IMPACT | FIX (LOW) |
| S36 | act3.tsx:2005–2011 · 8:46–8:59 · s102–103 | FAA · TRAINING & CHECKING SUFFICE · CAROL A-15-29; FAA LETTER · 30 OCT 2015 · AFTER THE 2014 FINAL RULE; INSTEAD: A REVIEW OF SAS INSPECTION TOOLS · NTSB AIR-26-05 P. 60 | p. 60 checked: the FAA "would review its SAS data collection tools … procedures, training, and checking" (C102) | None | OK |
| S37 | act3.tsx:2083–2129, 2167–2169 · 9:17–9:58 · s106–111 | FAA · 04 NOV 2024; FAA → NTSB · SAFETY RECOMMENDATION A-24-18 · 04 NOV 2024 · FROM THE FAA ADMINISTRATOR · EXTRACTS; TRANSCRIPTION · NTSB CAROL | Checked word for word against CAROL on 21 DEC 2026: verbatim, with every cut marked. The first cut removes the FAA's own reason ("we did not publish a final rule due to feedback received through public comment, as well as a cost-benefit analysis that did not support the proposed change") | Optional: restore that sentence; it is the FAA's reason in its own words | OK |
| S38 | act3.tsx:2226, 2458 · 9:55 · s111; act3.tsx:2295 · 10:12 · s114 | Red ring and stamp cue on the FAA's **"complete."**, then the 0.8 s hold; then 04 NOV 2024 · FAA LETTER → 94 DAYS → **06 FEB 2025 · FLIGHT 445 (red)** | Every other quoted line gets an amber ring. The agency's own word gets the failure colour and a stamp, and the next bar ends in the crash colour. Together they draw the causal line v1 F22 kept out: the probable cause names the FAA's oversight, not the rule; no rule could have been in force 94 days after a yes; and Bering Air already kept manifests. The words stay (F22) and the layout follows F22, but the picture adds the verdict | Amber ring and a soft cue in place of the stamp; end label "06 FEB 2025 · FLIGHT 445 DEPARTS" in ink. Keep the hold and s112–113 in between, as built | FIX (MED) |
| S39 | act3.tsx:2245–2248 · 9:58 · s112 | PILOT FLIGHT REPORT · 445 · KEPT BY BERING AIR · SINGLE-ENGINE; OUTSIDE 135.63(c) · NTSB AIR-26-05 P. 60 | The operator's side (C69) | None | OK |
| S40 | act3.tsx:2263–2272 · 10:03 · s113; act5.tsx:880–890 · 15:50 · s168; act5.tsx:628–639 · 14:37 · s155 | p. 61 with "required standard for inspectors to audit against" highlighted (label ANALYSIS, then THE NTSB'S CONCLUSION) | The next lines read **"Further, intentionally misrepresenting data on a / required manifest would entail enforcement action."** Measured at 150 dpi: the highlight sits at y 1039–1069 px and that sentence at y 1069–1130 px (x 484–912). The camera, at 2.6×, frames about ±210 px around y 1055, so the sentence sits in mid-frame. Twice it follows the 445 flight report directly (s112 "KEPT BY BERING AIR"; s167 "what was written on these rows"). C23: never place it beside the pilot's report. C98: the report does not find the underreporting deliberate | Dim or crop the page outside the highlighted sentence in all three shots (cropping is allowed, §9.5). At s155 the same sentence sits just above the "entitled" lines | FIX (MED) |
| S41 | act4.tsx:389–390 · 10:42 · s119 | ATC → 445 · ABOUT 15:14; AIRSPEED ABOUT 160 KTS · NTSB 1.1 | None of the controller's words are on screen, so v1 P06 is moot. Finding 1 (ATC not a factor) is said at s139 | None | OK |
| S42 | act4.tsx:470–471 · 11:25 · s127 | **NO POWER INCREASE AT LEVEL-OFF** · NTSB FINDING 10 | Finding 10's words are "did not increase engine power as the airplane leveled off". But p. 4 records power beginning "to gradually increase from about 290 hp to 350–400 hp" at that level-off. The voice (v1 F06) says "did not add power at the right time", following p. 47 ("at the correct time"). The screen keeps the absolute that the voice dropped. The divided-attention chips are shown ✓ | POWER NOT ADDED IN TIME AT LEVEL-OFF · NTSB FINDING 10 | FIX (LOW) |
| S43 | speedtrace.tsx:29 · 11:20 · s126 | Trace note **POWER CUT AGAIN** | The record says power "decreased to 265–290 hp" (p. 4), and the voice says "reduced power a second time". "Cut" overstates an action by a man who cannot answer | POWER REDUCED AGAIN, or POWER 265–290 HP | FIX (LOW) |
| S44 | act4.tsx:495, 587–589, 698–700 · 11:08–12:14 · s124, s129, s135 | NTSB FINDING 6; FIG. 9 · THE FIN, PHOTOGRAPHED AFTER THE ACCIDENT; ICE · UNPROTECTED SURFACE; AUTOPILOT OFF 15:19:35 · AS DESIGNED · NTSB FINDING 3 | Findings 3 and 6 match p. 67. The photo label is honest about when it was taken | None | OK |
| S45 | act5.tsx:359–366 · 12:15–12:42 · s136–139 | FINDINGS 4, 9, 11 AND 1 · NTSB AIR-26-05 · PP. 67–68; amber rings on 4 and 9, red on 11, cyan on 1 | Words and numbers match pp. 67–68. Finding 1 (not factors) gets its own ring ✓. Red on 11 alone is inconsistent | Optional: amber on 11 | OK |
| S46 | act5.tsx:421–435, 973 · 13:25–13:31 · s144–146 | 3.2 PROBABLE CAUSE · P. 69; chips **PROBABLE CAUSE · THE PILOT (cyan)**, **ALSO CAUSAL · THE WEIGHT (amber)**, **CONTRIBUTING · BERING AIR · THE FAA (red)**; rings in the same colours; a stamp cue on "company", relay clicks on the other two | The order and verbs are the NTSB's, and the statement is read whole ✓. The colours invert it: the probable cause wears the brand's "nominal" cyan, the contributing factors wear failure red, and the stamp lands on the company. A viewer who reads colour as meaning sees Bering Air and the FAA as the failure and the NTSB's primary cause as calm. v1 P07 asked for equal weight. "THE PILOT" names a man where the NTSB names his airspeed management and inputs (the voice says "the pilot's handling"). "BERING AIR · THE FAA" names entities where the NTSB names "the operator's inadequate safety management" and "the FAA's inadequate oversight". A fair-report defence needs a fair and accurate account, and this is the one place it slips | One tone for all three chips and rings (ink or amber) and the same cue on each. Text: PROBABLE CAUSE · THE PILOT'S HANDLING / ALSO CAUSAL · THE WEIGHT / CONTRIBUTING · BERING AIR'S SAFETY MANAGEMENT · THE FAA'S OVERSIGHT | FIX (MED) |
| S47 | act5.tsx:467–478 · 13:32 · s147 | CHAIRWOMAN · NTSB · LETTER A-26-64/65 · P. 3 · 30 JUL 2026; NTSB NEWS RELEASE · 30 JUL 2026; HER WORDS · ATTRIBUTED; amber rings on her name | Attributed (C38). "Preventable" lights her name, so it stays her word, not ours | None | OK |
| S48 | act5.tsx:504–518 · 13:43–14:00 · s148–150 | SINCE THE CRASH · P. 36; **red ring on "manipulate aircraft load weights"**; GOM BULLETINS 90-10 AND -11 · 29 MAR 2025; FAA POI · AFTER THE ACCIDENT | The beat is about the company's fix. The red ring puts the failure colour on "manipulate", after five minutes of "underreported", and says what v1 F17 kept out of the voice: deliberate tampering, which the NTSB never found (C98). Line position checked on p. 36: the ring sits on "manipulate aircraft load weights." | Ring "removes the ability to release an overweight flight" (cyan or amber) and put no ring on "manipulate" | FIX (MED) |
| S49 | act5.tsx:547–570 · 14:01–14:21 · s151–153 | FAA PARTY SUBMISSION · AVP-110 · NTSB DOCKET ANC25MA018 · 14 APR 2026; 14 APR 2026 · ACCIDENT INVESTIGATION DIVISION; 14 CFR 135.63(c) · + SINGLE-ENGINE; A-89-135 · A-99-061 · A-15-029 · 1989 → | Said as the division's party submission, not as FAA policy (C106 note) ✓; date ✓. The narration lines are new since v1 and are fair. Pages 1 and 5 were not seen here | Check that the division's own 9,865 lb estimate (C106: not used) isn't legible on pp. 1 and 5 | OK |
| S50 | act5.tsx:609–615, 636–639 · 14:22–14:44 · s154–155 | NTSB LETTER TO THE FAA · A-26-64 AND -65 · 30 JUL 2026; THE NTSB'S CONCLUSION · P. 61 ("entitled") | p. 61's paragraph ends "the NTSB concludes …", which is finding 19. The legible sentence above is covered in S40 | None | OK |
| S51 | act5.tsx:658–674 · 14:45 · s156 | NTSB CAROL · SAFETY RECOMMENDATIONS TO THE FAA · AS OF 19 DEC 2026; A-24-18 / A-26-64 / A-26-65 · FAA REPLY: NONE LISTED; TRANSCRIPTION · NTSB CAROL | Re-read 21 DEC 2026: still no FAA reply on any of the three (A-26-64 and -65 are Open—Await Response). Dated ✓, not called overdue ✓, three rows as the voice says ("those three") | None | OK |
| S52 | act5.tsx:708–719 · 14:52–15:12 · s157–159 | 30 JUL 2026 · REPORT RELEASED · NO COMMENT · KNBA VIA KYUK; **05 AUG 2026** · BERING AIR'S PRESIDENT · THE NOME NUGGET · NOME, ALASKA · BY EMAIL; THE COMPANY'S RESPONSE · ATTRIBUTED | Attributed to the outlet and the channel ✓. C61 is `claim` (one outlet) and is shown as the Nugget's ✓. But 05 AUG 2026 is the Nugget's publication date. The email's own date isn't given (C61 note), and in this chip the date reads as the statement's date | THE NOME NUGGET · PUBLISHED 05 AUG 2026 | FIX (LOW) |
| S53 | act5.tsx:748 · 15:12 · s160 | NOME SUPERIOR COURT · **FAMILIES OF VICTIMS** · WRONGFUL DEATH · FILED FROM FEB 2026 | Court and date match C62. "FAMILIES OF VICTIMS" drops the voice's "several" and can read as all ten families: several sued, and one widower said publicly he would not (v1 F01) | SEVERAL FAMILIES · WRONGFUL DEATH · NOME SUPERIOR COURT · FILED FROM FEB 2026 | FIX (LOW) |
| S54 | act5.tsx:751 · 15:17 · s161 | THE COMPLAINTS · **ALASKA PUBLIC · KTUU · 11 FEB 2026** | The allegation's wording (negligent; an overloaded airplane flown into known icing) rests on KTUU, 11 FEB, and the Nome Nugget, 18 FEB (C63). Alaska Public, 11 FEB, is C62's source, for the filings. Until s162 lands, nothing on screen calls these allegations; repeating an allegation publishes it | THE COMPLAINTS ALLEGE · KTUU 11 FEB 2026 · NOME NUGGET 18 FEB 2026 | FIX (LOW) |
| S55 | act5.tsx:754–760 · 15:23 · s162 | **ALLEGATIONS · PENDING AS OF AUG 2026** | Allegations ✓, pending ✓, dated ✓; v1 P08 is met. But the status rests on press reports (ADN 30 JUL, Nome Nugget 05 AUG 2026); the court record has never been read (Alaska CourtView refused this container) | Before release, the owner runs a Cowork check of Alaska CourtView (Nome Superior Court, party "Bering Air", civil, 2026). Then move the date here and in s162 together. Say "settled, without admission" only if the record says so | OWNER |
| S56 | act5.tsx:762–766 · 15:28 · s163 | BERING AIR'S PRESIDENT · STATEMENT · ALASKA PUBLIC · 11 FEB 2026; THE COMPANY'S RESPONSE · ATTRIBUTED | Matches C64 (the Nome Nugget, 18 FEB, is its second source) | None | OK |
| S57 | act5.tsx:821–823, 838, 944–951 · 15:35–16:05 · s164–170 | 14 CFR 135.63(c) · AS OF 15 DEC 2026 · ECFR.GOV · TRANSCRIPTION; N321BA · 35 LEGS · 7 OVER · NTSB AIR-26-05 TABLE 3; 1 ENGINE · N321BA; MARGIN OF ERROR (outro only) | The rule's text matches C57's quote. The channel name appears only in the outro ✓ | On release day, re-check the rule (C57) and move both "AS OF" dates | OK |
| S58 | render_media.sh:20, 39 → pfr_445.png and docs/pfr_830.png; full frame at open.tsx:224–236 (0:11), 277–285 (0:22), act3.tsx:747–775 (3:31), act5.tsx:850–868 (15:46); mounts at 1:25, 4:03–4:22, 6:56, 7:57, 9:58 | The pilot flight reports (Ops. Att. 14, pp. 2–3) | v1 P09 and the manifest row both say "mask any pilot name or signature". But the build renders the pages straight from the PDF with no masking step, and no scene overlays one. The docket copy may already be redacted (the docket's file names end in "_Redacted-Rel"), but nobody has logged that. The full-frame views at 0:11, 3:31 and 15:46 frame the header at a readable size. Not verified here | Look at both PNGs (header, PIC, dispatcher and signature fields). Mask any name or signature with a solid box in `render_media.sh` and log it in the manifest as a redaction. If there is none, log "no name on the docket copy" | FIX (MED, verify) |

## v1's picture rules, as built

| v1 | Rule | As built | Status |
|---|---|---|---|
| P05 | The inspector's lines carry "typically", "postaccident" and his workload view | "typically" highlighted (7:01); FAA POI · AFTER THE ACCIDENT (7:19); NTSB INTERVIEW · P. 38 on "manageable" (7:26) | Met (S30) |
| P06 | The controller's words appear with "if he wanted" | No controller text on screen | Moot (S41) |
| P07 | Probable cause: equal weight, lit evenly at the end | Every line highlighted, but rings and chips are in three colours, with red on the contributing parties | Not met (S46) |
| P08 | Suits: outlet, date, ALLEGATION · PENDING AS OF, no names | As specified | Met (S53, S54 refine it; S55 moves the date) |
| P09 | Mask any pilot name or signature on the scans | No masking step | Unverified (S58) |
| P10 | N215BA labelled, kept away from the overweight lines | Labelled at 1:34, 6:21 and 14:52 | Met (S12) |
| P13 | American spelling | PROGRAMS; no British spelling on screen | Met |
| F22 | No airspeed tape on the FAA letter; date bar ends on the departure; s112–113 adjacent | The layout complies, but the red ring and red end label add the verdict | Partly (S38) |

## Appendix A: every red element and what it implies

| Where | Red element | What red says | Verdict |
|---|---|---|---|
| open.tsx:119, 128 | The site ring; LAST ADS-B | The end of the track (the NTSB figure's own marker) | OK |
| open.tsx:156, 166–168, 197 | Gauge fill over 9,062; MAXIMUM 9,062 LB; the weight readout | Exceedance (C02) | OK |
| open.tsx:200 | 736 LB OVER | NTSB finding | OK |
| open.tsx:239; act3.tsx:771 | MGTOW 9,062 on the pilot's form; the ring at s45 | The pilot's error, before the company's practice is said | S03 |
| open.tsx:368–373 | LB OVER MAX column; 445's row | Table 3's exceedances | OK |
| open.tsx:386 | MULTIENGINE AIRCRAFT ONLY | The rule's cut-off (p. 61, finding 19) | OK |
| act1.tsx:346 | THE RULE · 135.63(c) at the open question | Answers the question in advance | S11 |
| act2.tsx:361, 373–374; act3.tsx:697, 712 | MAXIMUM / MAX 9,062 LB · STC lines and fills | The limit line | OK |
| act2.tsx:438 | Stall band | Physics | OK |
| act2.tsx:493–499 | AUTOPILOT OFF | The designed disconnect (finding 3) | OK |
| act2.tsx:521, 591; speedtrace.tsx:143 | STALL 78 KTS; 78 → ABOUT 84; STALL SPEED ≈ 84 | Physics; the attribution is wrong | S14 |
| act2.tsx:568, 581 | 6 KTS OF MARGIN · TO WEIGHT | Finding 6 | OK |
| act3.tsx:810, 817 | NTSB ESTIMATE; 736 LB OVER · 991 OVER ICING | NTSB finding | OK |
| act3.tsx:925 | Ring on the NTSB weight sheet's total at "gaps" | The NTSB's own figure | OK |
| act3.tsx:1022–1034, 1052, 1067, 1094, 1100, 1161, 1648; act5.tsx:838 | The seven legs; 7 OF 7; 7 > 9,062 LB; FLIGHT 4440; TABLE 3 · …; 7 OVER | Table 3 | OK |
| act3.tsx:1127, 1130, 1146 | 4440's row; 1,160; +1,160 LB OVER 9,062 | Table 3 | OK |
| act3.tsx:1212 | "normalization of deviance" | Finding 15's own words | OK |
| act3.tsx:1321 | Recording light | Convention | OK |
| act3.tsx:1381 | FDM gap fill | The comparison the NTSB describes (p. 55) | OK |
| act3.tsx:1555 | 06 FEB 2025 at the end of the 24 months | The crash date | OK |
| act3.tsx:1708; act5.tsx:820, 944 | "multiengine"; "For multiengine aircraft,"; MULTIENGINE ONLY | Literal scope | OK |
| act3.tsx:1834 | CLOSED—UNACCEPTABLE ACTION · JUL 1990 stamp | A verdict, unattributed, beside 445's paper | S33 |
| act3.tsx:1868 | "the pilot and all eight passengers were killed" | A toll | OK (optional yellow) |
| act3.tsx:1917–1918 | SINGLE-ENGINE MANIFEST, struck | What the 2014 rule left out (C52), with the FAA's reasons and costs beside it | OK |
| act3.tsx:2226 | The FAA's "complete." | Our verdict on the agency's word | S38 |
| act3.tsx:2295 | 06 FEB 2025 · FLIGHT 445 at the end of the 94 days | The crash colour on the departure | S38 |
| act4.tsx:483, 490 | LEVEL FLIGHT = 1 G; descent rate past 5,000 FPM | Physics | OK |
| act4.tsx:632, 657–660 | CRITICAL ANGLE; the AOA arc past it | Physics (ILLUSTRATION) | OK |
| act4.tsx:668 | Airspeed under 95 kt | The POH icing minimum, labelled on the trace (speedtrace.tsx:137) | OK |
| act4.tsx:676 | STALL ONSET · NTSB 2.3 | The record | OK |
| act5.tsx:361 | Finding 11's ring (4 and 9 are amber) | Inconsistent emphasis | OK (optional amber) |
| act5.tsx:424, 434–435 | CONTRIBUTING · BERING AIR · THE FAA, with the pilot in cyan | The parties as "the failure" | S46 |
| act5.tsx:507 | "manipulate aircraft load weights" | Tampering, which the NTSB never found | S48 |

## Appendix B: every source credit against its row

| Credit on screen | Where | Row or manifest | Match |
|---|---|---|---|
| NTSB AIR-26-05 · FIG. 1 · GROUND TRACK | open.tsx:123; act4.tsx:236 | Manifest (AIR-26-05 figures) | ✓ |
| NTSB DOCKET ANC25MA018 · OPS. ATT. 14 | open.tsx:217; act1.tsx:309; act3.tsx:774, 849; act5.tsx:867 | Manifest; C76 | ✓ |
| G1000 · NTSB AIR-26-05 | open.tsx:263; act3.tsx:779, 848 | C04 | ✓ |
| U.S. COAST GUARD PHOTO · RELEASED 07 FEB 2025 | open.tsx:313 | Manifest (USCG Alaska post, 07 FEB 2025) | ✓ |
| NTSB AIR-26-05, TABLE 3 · 7 OF 35 LEGS · 28 JAN – 06 FEB 2025 | open.tsx:378–379 | C08, C94 | ✓ |
| NTSB AIR-26-05 · ADOPTED 03 JUL 2026; RELEASED 30 JUL 2026 · DATED 03 JUL | open.tsx:413; act1.tsx:253 | C42 | ✓ |
| FAA REPLIES · NTSB CAROL | open.tsx:417 | C50–C56, C84 | ✓ |
| BERING AIR HANGAR · NOME · FILE PHOTO 30 OCT 2018; PHOTO U.S. HOUSE OF REPRESENTATIVES · PUBLIC DOMAIN · VIA WIKIMEDIA COMMONS | act1.tsx:213, 220; act3.tsx:1256, 1265 | Manifest (clip10) | ✓ (identification: S09) |
| NTSB AIR-26-05 · FINDING 18 · P. 68 | act1.tsx:215 | C46 | ✓ |
| NTSB LETTER TO THE FAA · A-26-64 AND -65 · 30 JUL 2026 | act1.tsx:284–285; act5.tsx:613–615 | C59; manifest | ✓ |
| PHOTO QUINTIN SOLOVIEV · CC BY 4.0 · NOME | act2.tsx:234; act3.tsx:1463; act5.tsx:718 | Manifest (clip09) | ✓ |
| NASA GLENN · ICING TUNNEL ANIMATION | act2.tsx:283 | Manifest (NASA Glenn animation) | ✓ |
| FAA TRAINING FILM · ICE ON ANOTHER AIRPLANE | act2.tsx:313 | Manifest (approved span 23:57–24:29) | ✓ |
| COMPANY STAFF · FAA INSPECTOR · NTSB INTERVIEWS | act2.tsx:381 | C14 | ✓ |
| NTSB AIR-26-05 · 1.3 | act2.tsx:553 | C33 | ✓ |
| GOM FORMULA · NTSB AIR-26-05; +118 LB · NTSB | act3.tsx:884–886 | C15 (p. 52) | ✓ |
| DOCKET ANC25MA018 · OPS. ATT. 15 · 24 NOV 2025 | act3.tsx:928 | C107 | ✓ |
| NTSB AIR-26-05 · P. 27 | act3.tsx:1133 | C35 | ✓ |
| NTSB AIR-26-05 · EXECUTIVE SUMMARY | act3.tsx:1192 | C66 (p. x) | ✓ (label: S20) |
| NTSB AIR-26-05 · P. 52 | act3.tsx:1213 | C90 | ✓ |
| NTSB AIR-26-05 · P. 35 | act3.tsx:1266, 1293 | C71, C28 | ✓ |
| NTSB AIR-26-05 · P. 55 | act3.tsx:1355, 1390 | C96, C24 | ✓ |
| 837 KM · NTSB AIR-26-05; NTSB AIR-26-05 · PP. 28, 56 | act3.tsx:1426, 1449 | C20, C48 | ✓ |
| NTSB AIR-26-05 · P. 29 | act3.tsx:1490 | C99 (says p. 28) | Screen ✓, row ✗ (Appendix C) |
| NTSB AIR-26-05 · P. 40 | act3.tsx:1522 | C21 (p. 57) | Partly (S27) |
| NTSB AIR-26-05 · P. 61 (enforcement) | act3.tsx:1561 | C70 | ✓ |
| NTSB INTERVIEW · AIR-26-05 PP. 37–38; P. 38; P. 57 | act3.tsx:1590, 1630, 1645, 1673, 1677 | C17–C19, C79, C100 | ✓ |
| NTSB LETTER A-89-135 · 07 DEC 1989 | act3.tsx:1711; act5.tsx:915 | C05, C49 | ✓ |
| FAA REPLY · 05 APR 1990 · NTSB CAROL A-89-135 | act3.tsx:1827, 1837 | C84, C101 | ✓ |
| A-99-59 TO -63 · ADOPTED 26 OCT 1999 · NTSB LETTER · 08 FEB 2000 | act3.tsx:1869–1870 | C49; manifest | ✓ |
| NTSB AIR-24-03 · P. 25; NTSB CAROL · A-99-61 · CLOSED 11 SEP 2014 | act3.tsx:1945–1946 | C53; AIR-26-05 fn 61 | ✓ |
| NTSB LETTER · 21 AUG 2015; FAA LETTER · 30 OCT 2015 | act3.tsx:1973, 2008 | C49, C55 | ✓ |
| NTSB AIR-26-05 · P. 60 | act3.tsx:2011, 2044, 2248 | C22, C69, C102 | ✓ |
| FAA · 04 NOV 2024; NTSB CAROL · A-24-018 · TRANSCRIPTION | act3.tsx:2083–2086, 2167–2169, 2196, 2228–2230 | C50, C51, C103 | ✓ (verbatim) |
| SAFO 18012 · 02 OCT 2018; AC 120-27F · 2019 | act3.tsx:2187, 2190 | C07, C51 | ✓ |
| NTSB AIR-26-05 · P. 61 | act3.tsx:2272; act5.tsx:639, 890 | C23, C86 | ✓ (content: S40) |
| NTSB AIR-26-05 · 1.1; 1.6; FIG. 9; FIG. 5; FINDINGS 3, 6, 10 | act4.tsx | C11–C13, C31, C72, C75; pp. 67 | ✓ |
| NTSB AIR-26-05 · PP. 67–68; P. 69 | act5.tsx:366, 428 | C92, C25, C09 | ✓ |
| LETTER A-26-64/65 · P. 3 · 30 JUL 2026; NTSB NEWS RELEASE · 30 JUL 2026 | act5.tsx:471, 475 | C38 | ✓ |
| NTSB AIR-26-05 · P. 36; GOM BULLETINS 90-10 AND -11 · 29 MAR 2025 | act5.tsx:511, 515 | C40, C41 | ✓ |
| NTSB DOCKET ANC25MA018 · 14 APR 2026 | act5.tsx:560, 564 | C106 | ✓ |
| NTSB CAROL · AS OF 19 DEC 2026; DATA.NTSB.GOV · CAROL | act5.tsx:660–662, 674 | C58 (re-read 21 DEC 2026: unchanged) | ✓ |
| KNBA VIA KYUK · 30 JUL 2026 | act5.tsx:708 | C60 | ✓ |
| THE NOME NUGGET · 05 AUG 2026 · BY EMAIL | act5.tsx:711 | C61 (published 05 AUG; the email is undated) | Partly (S52) |
| NOME SUPERIOR COURT · FILED FROM FEB 2026 | act5.tsx:748 | C62 | ✓ |
| THE COMPLAINTS · ALASKA PUBLIC · KTUU · 11 FEB 2026 | act5.tsx:751 | C63 (KTUU 11 FEB, Nome Nugget 18 FEB); Alaska Public is C62's source | Partly (S54) |
| BERING AIR'S PRESIDENT · STATEMENT · ALASKA PUBLIC · 11 FEB 2026 | act5.tsx:763 | C64 | ✓ |
| 14 CFR 135.63(c) · AS OF 15 DEC 2026 · ECFR.GOV | act5.tsx:821–822, 944 | C57 | ✓ (re-check on release day) |

## Appendix C: for `/fact-check` (claims.csv not edited in this pass)

- **C99:** the page is p. 29, not p. 28. The sentence "He described the company's posture as accepting an obligation
  to serve the communities that had lost their alternative carrier" is on p. 29.
- **C58:** re-read on 21 DEC 2026. A-24-18, A-26-64 and A-26-65 still have no FAA correspondence after 30 JUL 2026, and
  A-26-64 and -65 are Open—Await Response. The date can move to 21 DEC 2026.
- **New row, only if S24 keeps the classification:** the FAA's letter of 08 DEC 2026 on A-16-34 and -35, from CAROL:
  "we believe existing safety programs and industry technologies already address the objectives of Safety
  Recommendations A-16-34 and -35 and provide a more favorable overall cost-benefit for Part 135 operators … consider
  our actions complete". Both remain Open—Unacceptable Response.
- **C21 and C78:** the years 2022–2025 and "risk profile remained unchanged" are on p. 57 (and p. xi). p. 40 holds the
  24-month CHAT summary (S27).
- **C72 and finding 10:** p. 4 says "the engine power began to gradually increase from about 290 hp to 350–400 hp" at the
  4,000 ft level-off, and p. 47 says "at the correct time". Both support S42.
- **Ops. Att. 14 (P09):** log in `media_manifest.csv` whether the docket copy carries any name or signature (S58).

## Appendix D: the law, briefly (unchanged from v1 §6, applied to the picture)

- **United States.** The fair-report privilege covers an accurate, attributed account of the NTSB's findings. S46 and S48
  are where the picture stops being an accurate account of them. A government agency cannot sue for defamation and the
  dead cannot be defamed, so the FAA and the pilot rows are about fairness, not liability. The inspector is unnamed but
  identifiable within the industry, hence S29.
- **United Kingdom.** Under the Defamation Act 2013, s.1 requires serious harm (for a company, serious financial loss),
  and s.4 protects publication on a matter of public interest. Qualified privilege for fair and accurate copies or
  extracts of a foreign government's published material (Defamation Act 1996, Sch. 1, as widened in 2013) needs the
  extract to stay fair and accurate, which is the same point as S40, S46 and S48. Repeating an allegation publishes it,
  so S53 and S54 keep its scope exact. The Contempt of Court Act 1981 is not engaged: there are no UK proceedings and no
  arrest or charge anywhere.
- **Bering Air** is the party with standing; S40, S46 and S48 bear on it.
