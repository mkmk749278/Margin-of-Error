# Bering Air 445: landscape (step 2, 20 DEC 2026)

What everyone says vs what the record says, and our edge. Record: NTSB **AIR-26-05** (adopted and released 30 JUL
2026; 95 pp; local text `assets/bering-air-445/records/AIR-26-05.txt`). Every fact below has a row in `claims.csv`
(C01–C30, all `confirmed` from the report, page in `note`). Gemini `research` reply checked in `review/gemini_research_check.md` (20 DEC 2026).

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
Gemini's transcript audit (lead, `review/gemini_research_check.md` #1): none of Mentour, Pilot Debrief or Taking Off (05 OCT 2026,
18 min, 60,720 views) mentions the 1989–2024 recommendation chain or the NOV 2024 reply; Pilot Debrief says it will not "get
into the weeds" of the FAA oversight.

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

## 2. What the record says (AIR-26-05)
- **The flight:** 06 FEB 2025, Unalakleet to Nome, single pilot, nine passengers, all killed (C01). Descent on the
  controller's suggestion to "slow down a little bit" for runway deicing: 160 → 114 kt (C11). Likely SLD icing, more
  severe than forecast; the TKS system worked but is not approved for SLD (C26). Level at 4,000 ft, power back, the
  autopilot let go at 99 kt as designed (C12); elevator input at 89 kt, pitch 10–12°, critical AOA, 70 kt, descent
  past 5,000 fpm (C13).
- **The physics (the margin):** stall speed 78 kt at maximum weight; the excess weight raised it about 6 kt (C10). The
  airplane had two limits: 9,062 lb by STC, 8,807 lb in known or forecast icing; the company flew icing flights at
  9,062 (C14). Estimated takeoff about 9,798 lb: 736 lb over one limit, 991 over the other (C02, C03).
- **The paper:** the pilot flight report said 9,044 lb, fuel 1,000 lb; the G1000 recorded 1,464 lb (C03, C04). First
  leg that day 1,200 vs 1,842 lb, 8,873 lb reported vs about 9,807 lb estimated (C16). Every manifest carried 5,500 lb
  empty; the company's own formula gives about 5,618 (C15). 35 legs, 7 overweight (C08). The NTSB calls it a
  "normalization of deviance" across manifests, not one man's act (finding 15).
- **The operator:** no SMS yet, "infantile stages" (C28); no operational control for flights leaving outstations
  (finding 13); G1000 data available but no flight data monitoring; an FDM comparison "would have shown the pattern"
  (C24).
- **The regulator:** three inspectors in Fairbanks, about 520 miles away, for 54 pilots and 40 aircraft after Ravn
  Alaska's 2020 bankruptcy made Bering Air the region's only passenger carrier (C20). Every annual risk reassessment
  2022–2025: no action required (C21). The POI's manifests passed the "smell test" (C17); "no indications of
  overweight operations" (C18); afterwards he did not believe 445 was the first overweight flight (C19).
- **The rule:** single-engine aircraft are outside the Part 135 load-manifest rule, 14 CFR 135.63(c). Asked to close
  the gap: A-89-135 (DEC 1989, declined, closed JUL 1990), A-99-61, A-15-29 (declined "despite agreeing with the
  intent"), FAA 2020 review "no systemic issues" (C22), A-24-18 (JUL 2024; NOV 2024 reply: accident data and costs
  would not support rulemaking) (C05–C07, C29). Three months later, 445. The NTSB, AUG 2025: the exclusion
  "unjustifiably applies a different level of safety" (C30). With the rule, a falsified manifest is an enforcement
  matter and inspectors have a standard to audit (C23).
- **Probable cause, whole (C09):** the pilot's airspeed management and inputs; also causal, the overweight; contributing,
  the operator's safety management and the FAA's oversight. The pilot's qualifications and medical were not factors
  (C25).

## 3. Our edge, in one sentence
**The big films ask why one pilot wrote the wrong numbers; the NTSB's report shows why nobody was required to check
them: a rule asked for four times since 1989, refused the last time on cost three months before the crash, while the
airplane's own avionics recorded the true fuel on every leg.**

That is Act III with a dated decision (NOV 2024 FAA reply) and documents behind every step, and it answers the
viewers' own sense of a "culture" with the record of one. The pilot stays exactly where the NTSB put him: first in
the probable cause.

## 4. Exhibits that exist (to collect; record first)
| Exhibit | Source | Status |
|---|---|---|
| AIR-26-05 figures: flight track, G1000 plots (airspeed, AOA), weight tables, Table 3 manifests, wreckage photos | NTSB report (public domain) | in hand (PDF); figures to extract |
| Docket ANC25MA018: interviews (POI, director of safety, president), performance study, G1000 data, photos | NTSB docket | Gemini item 2; Cowork if blocked |
| A-89-135, A-99-61, A-15-29, A-24-18 letters and FAA replies | NTSB CAROL | to fetch |
| NTSB 2024 Part 135 special investigation report (id to confirm) | ntsb.gov | to fetch; check id |
| US Coast Guard search footage and photos, 06–08 FEB 2025 | USCG / DVIDS (public domain) | Gemini item 5 |
| NTSB board meeting video, 30 JUL 2026 | NTSB YouTube (public domain) | to check; Termux line |
| ADS-B track | report figure (not third-party sites) | in report |

## 5. Fairness map
- The pilot died and is first in the probable cause. Say his error as the NTSB found it, and finding 1 (qualified,
  fit). Never "lied": the record says "underreported" and "pattern"; the motive is not in the record.
- Bering Air: the NTSB's findings as findings; its public response quoted (Gemini item 4); pending wrongful-death
  suits as allegations, pending (brief.md).
- The FAA: its reasons in its own words (2020 review: SAS assessments give an "equal, more immediate" effect, p. 60–61;
  NOV 2024: data and cost; guidance SAFO 18012, AC 120-27F). Same scrutiny as the company, no sneer.
- The POI: public role only, his documented words, no name on screen; the system (SAS) is the subject, not the man.
- Nome, Unalakleet and the communities: the airline as a lifeline, as viewers from there say.
