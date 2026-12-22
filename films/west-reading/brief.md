# West Reading: brief (package first)

Owner's pick, 22 DEC 2026 (`docs/research/2026-12-20_demand_scan.md` §4). Track A. Primary record: NTSB Pipeline
Investigation Report **PIR-25-01**, *UGI Corporation Natural Gas-Fueled Explosion and Fire, West Reading,
Pennsylvania, March 24, 2023* (110 pp; adopted 2025). Second record: the Pennsylvania PUC Bureau of Investigation and
Enforcement (I&E) formal complaint against UGI, **C-2026-3061133**, filed 18 MAR 2026, active (in mediation since
AUG 2026; UGI's answer filed 22 MAY 2026, restricted on the docket). Claim ids are in `claims.csv` (draft, step 2).

## Case sheet (PLAYBOOK §4.3)
- **The failure:** 24 MAR 2023, about 4:55 p.m.: gas from a UGI main collected in the basement of R.M. Palmer's
  Building 2 and exploded; 7 Palmer employees killed, 10 people injured, the building destroyed (W01).
- **The mechanism (Acts II and IV):** a 1982 Aldyl A polyethylene service tee with a Delrin insert, specified for
  ground no hotter than **100°F** (W03), retired in 2021 but left capped on the live main (W02). Palmer's steam pipe
  crossed **15 inches above** it (W04), corroded to under 20% of its wall, with a 4-inch crack (W06). Escaping steam
  heated the ground; slow crack growth split the tee's tower and the Delrin insert decomposed (NTSB). The heat left its
  own record: start-stop crack bands in the main from thermal cycling, and a 2021 marker ball found collapsed (W07).
- **The decision layer (Act III; dated, documented, no motive invented):** the warnings (NTSB 1998 special report;
  RSPA/PHMSA bulletins 1999, 2002, 2007, W09); UGI's risk model scored early Aldyl A like any other polyethylene,
  "counter to PHMSA guidance" (W08); 2021: a Palmer employee told the UGI crew about the steam pipe, and UGI had no
  procedure for reporting it (W11). The NTSB found UGI was *unaware* of the steam pipe (W10); the PUC's enforcement bureau (I&E)
  **alleges** UGI knew of the Palmer lines in 1968 and 1982 (W12) and designed for 73°F (W13); pending; UGI has answered each allegation (ALJ order, 24 AUG 2026; W52), in mediation (docket C-2026-3061133).
  The state regulator declined to give the NTSB its UGI inspection reports, citing state confidential-security law, and handed them over on 23 APR 2024 after a subpoena (W15, W39); the NTSB calls it otherwise responsive (W66).
- **The cascade and the verdict:** PHMSA's 2026 answer is an advisory bulletin, which is not a rule (W17); UGI's own
  count: 86,891 active services of potential Aldyl A (W16); I&E seeks $2,576,627, the federal maximum for a related
  series of violations (W14); 27 civil suits pending in Philadelphia (news; to source).
- **Smoking-gun documents:** PIR-25-01 Figs. 13–17 (the fractured tee, the insert, the cracked steam pipe), Fig. 5
  (main and tees from above), Table 3; I&E Exhibits 2–4 (the plan of the tees and the Palmer lines).
- **Our edge in one sentence:** two official records disagree on one question, whether the utility knew a steam pipe
  sat 15 inches above its 100°F fitting, and the heat itself left the evidence (crack bands, a collapsed marker ball)
  that the only big film on the case doesn't show.
- **Target length:** 15–17 minutes (the under-1,000-subscriber band, CLAUDE.md). Act I 2:00, II 3:00, III 4:30, IV
  3:00, V 3:00; each beat argued in the treatment.

## Demand sheet (measured 22 DEC 2026, YouTube Data API)
- **As typed:** "West Reading explosion", "chocolate factory explosion", "R.M. Palmer explosion", "Pennsylvania
  chocolate factory explosion".
- **Neighbours:** Dark Records, *The INFAMOUS Pennsylvania Chocolate Explosion*, 17 min, 04 SEP 2026, **1,009,644**
  views; nothing else long and recent above 200 views; 2023 news clips under 100K. One big explainer in our format:
  the Suggested slot beside it is the open lane.
- **News hook:** the PUC complaint (MAR 2026) in mediation (sessions OCT–DEC 2026); PHMSA's bulletin (JAN 2026).

## The promise: LOCKED (owner approved the treatment, titles and thumbnails, 22 DEC 2026)
**One sentence:** in West Reading, the NTSB found a retired but still-connected 1982 gas fitting, rated for a maximum
ground temperature of 100°F, cracked after steam from a corroded pipe 15 inches above it heated the ground.

| # | Title | Thumbnail (final, `youtube/thumbnails/`) | Record |
|---|---|---|---|
| 1 (main) | Chocolate Factory Explosion: A 100°F Gas Fitting Under a Steam Pipe | **A:** `thumb_a_15in_v2.jpg`, street cutaway, the steam pipe end-on above the tee, red "15 IN", amber "100°F MAX" | W03, W04 |
| 2 | Chocolate Factory Explosion: The Retired Gas Tee Still Connected | **B:** `thumb_b_retired.jpg`, the capped tee, a crack down the tower, "RETIRED / STILL CONNECTED" | W02, W20 |
| 3 | Chocolate Factory Explosion: A Marker Ball Crushed by Heat | **C:** `thumb_c_collapsed.jpg`, the crushed orange ball by the pipe, "COLLAPSED" | W07, W27 |

Title choice (owner, 22 DEC): "Chocolate Factory" leads (the words searched; UK viewers read "West Reading" as
Berkshire). "West Reading, Pennsylvania" is in description line 1 and the first spoken minute. Lint: 1 PASS 100,
2 WARN 94 (64 ch), 3 PASS 100.

Thumbnails: Gemini `thumbnail` handoff (generic objects only: no real faces, logos, the Palmer building or a fake
record), the mark removed, 1280×720, the 168 px test (§13.3). Variants: `youtube/title_variants.txt` (35, linted).
237°F (W05): the steam at 9 psig, according to Palmer, not a measured ground temperature; kept out of the package
until the docket confirms the steam pressure.

## Fairness flags (the fairness pass at max before the narration)
- **Three parties carry the cause** (NTSB): UGI's tee and its risk programme; Palmer's corroded, unmarked steam pipe
  and its emergency procedures; the regulators' guidance. No single villain; each gets its finding and its response.
- I&E's complaint is **allegations, pending**, always with UGI's public response (W18) and the NTSB's contrary finding
  (W10). Never "UGI knew".
- Workers: never "ignored the smell"; the NTSB's finding is about procedures and training. No victims' faces or names
  beyond what the record gives; the families' suits are allegations.
- The PA PUC's withholding: say its stated reason (state confidentiality law) every time.

## Records to collect (step 2)
NTSB docket PLD23LR002 (photos, interviews, the steam pressure, the 2021 photographs); NTSB board meeting video;
I&E Exhibits 1–9; PHMSA ADB 02-07 and ADB 07-01 originals; the 1998 NTSB special report SIR-98/01; OSHA's Palmer
citations; the civil docket (Philadelphia CCP) status.
