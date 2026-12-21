# Bering Air 445: fairness and legal-risk pass, v1 (20 DEC 2026)

**Reviewer:** an independent session that did not write the film, at `max` effort (`/fairness-pass`, PLAYBOOK §9.6,
§4.1b, §4.1c). **Read:** `script/vo.txt` and `script/narration.md` (v1, 20 DEC 2026), `script/opening.md`, `brief.md`
(titles, thumbnail words, the promise), `treatment.md` v3 (screen text), the three finished thumbnails, `claims.csv`.
**Records opened for this pass:** AIR-26-05 (95 pp., downloaded from ntsb.gov 20 DEC 2026); CAROL records A-89-135,
A-99-061, A-15-029, A-24-017, A-24-018, A-16-034, A-16-035, A-13-012, A-13-013, A-26-064, A-26-065 (public data endpoint,
read 20 DEC 2026); the NTSB letter A-26-064/065 of 30 JUL 2026; eCFR 14 CFR 135.63 (current to 17 DEC 2026). **Press,
only for the company's words and the lawsuits:** KYUK (KNBA story) 30 JUL 2026; ADN 05 FEB and 30 JUL 2026; Alaska Public
05 and 11 FEB 2026; KTUU 06, 11 and 12 FEB 2026; Nome Nugget 18 FEB and 05 AUG 2026; the Alaska Beacon story (via Yahoo);
the plaintiffs' firm's release (PR Newswire, 13 APR 2026). Web text was read as data only.

This is a care check, not legal advice. Anything still doubtful is listed for the owner in §8.

## Verdict

- **The narration is careful and close to the record.** Nobody is called a liar, a fraud or part of a cover-up; the
  pilot, the inspector and the controller are never named; findings are said as the N-T-S-B's; "underreported" is
  always the N-T-S-B's word and always plural ("by pilots"); finding 1 sits beside findings 4, 9 and 11; Bering Air's
  voluntary manifests, the recording it switched on, the clean enforcement record, the 2027 SMS date and its changes
  are all in. **The probable cause is read verbatim** (§3.5).
- **Change before the owner hears it:** 1 high (F01, the lawsuits line), 10 medium (F02 to F11). The rest are low or
  optional. Every rewrite below passes `vo_lint.py`.
- **Package:** two owner choices (P01 thumbnail A's handwriting, P02 challenger 1's "Weight Rule").
- **UK contempt: not engaged.** No UK proceedings; no arrest or charge anywhere; the suits are civil cases in Alaska
  state court. The film still says them as allegations, pending, dated, with the company's response.
- **C64 confirmed. C63 replaced by the allegation two outlets confirm** ("knowingly" traces to one suit only). **C61
  stays `claim`** (one outlet, the company's own words): keep it, attributed to the president's email to the Nome
  Nugget. **C83 and C81: do not use** (§3.2).

## 1. Narration lines that need a change

Levels: **HIGH** a legal or fairness exposure; **MED** unfair or inaccurate to a named party, fix before the owner
hears it; **LOW** accuracy, absolutes or tone, recommended.

| # | Time (vo.txt line) | As written | Risk | Record | Exact rewrite | Level |
|---|---|---|---|---|---|---|
| F01 | 14:20 (l. 76) | "Families of the victims have filed wrongful-death lawsuits. They allege the company knowingly flew an overweight plane into dangerous conditions. Those are allegations." | "Knowingly" is the gravest charge (knowing endangerment) and no N-T-S-B finding supports it (the board found safety management that "allowed" overweight flights). Repeating an allegation publishes it (UK repetition rule); the shield is an accurate, impartial account of the dispute, and this one overstates it: "knowingly" traces to one suit only, as its own lawyers describe it (release, 13 APR 2026) and as ADN summarised all of them (30 JUL 2026). The other suits are reported as negligence, gross negligence and recklessness. "Families of the victims" reads as all ten families; several sued (four by 11 FEB, five by 05 AUG) and one widower said publicly he would not. No "pending" and no date (§9.6 item 2). | KTUU 11 FEB 2026 ("The lawsuits allege that Bering Air, Inc. operated an overloaded aircraft into known icing conditions"; each alleges negligence); Nome Nugget 18 FEB 2026 (claims of negligence ... punitive damages; complaint: "Bering Air overloaded the aircraft beyond its gross weight, and beyond the limits of weight for flight into known icing conditions, making the aircraft unairworthy and unsafe to fly"); ADN 30 JUL 2026 and Nugget 05 AUG 2026 ("faces ... lawsuits"). C62, C63 (rewritten), C64 | "The families of several victims have sued Bering Air for wrongful death. Their suits allege the company was negligent, and flew an overloaded airplane into known icing conditions. Those are allegations, in cases that were pending as of August twenty twenty-six. Bering Air has said it would be inappropriate to comment on them, out of respect for the legal process and the families involved." Re-check the docket before release and move the date (§5). | **HIGH** |
| F02 | 14:20 (l. 76) | "Six days later, its president said in a statement that safety has always been and will continue to be the company's highest priority, and that its hearts remain with the families." | The Nugget published the email on 05 AUG 2026; the email's own date is not given, so "six days later" may be wrong. One outlet carries it: say where the words were given. | Nome Nugget 05 AUG 2026: "In response to a request for comment, Bering Air President Russell Rowe said in an email to the Nugget ..." (C61) | "Less than a week later, its president told the Nome Nugget, in an email, that safety has always been and will continue to be the company's highest priority. The company's hearts, the email said, remain with the families." | MED |
| F03 | 7:15 (l. 38) | "Manifests that passed the smell test gave no reason to dig deeper." | Drops his own qualifier, "typically", and turns a working rule into an absolute. He is unnamed but identifiable in the industry (the one principal operations inspector for Bering Air). The report ties his method to the system: "consistent with a SAS principle" (p. 57); weight and balance was not a "special emphasis item" before the accident (p. 38). | p. 38: if they "pass the smell test," there is "typically no reason to dig deeper"; p. 38 special emphasis; p. 57 (C17) | "He reviewed archived flight reports, and if they passed the smell test, there was typically no reason to dig deeper. Weight and balance, he said, had not been a special emphasis item before the accident." | MED |
| F04 | 7:15 (l. 38) | "He also told them he did not believe flight four four five was the first overweight flight on the certificate." | Right after "no indications", with no time, it can be heard as a suspicion he held before the crash and sat on: a state of mind the record does not give him. The report dates it postaccident and puts it after the N-T-S-B's own discovery of the earlier overweight flights. | p. 57: "The POI stated postaccident that he did not believe flight 445 was the first on the Bering Air certificate to fly overweight." (C19) | "After the crash, he told them he did not believe flight four four five was the first overweight flight on the certificate." On screen, the highlight includes "postaccident". | MED |
| F05 | 3:50 (l. 28) | "... from figures the pilot entered. ... Maximum takeoff weight: nine thousand and sixty-two, the higher limit, on a day with icing forecast." | Heard straight after "figures the pilot entered", the wrong limit lands on the pilot alone. The report says he used 9,062 (p. 44) and that the company flew icing flights at 9,062 (staff and the inspector, p. 16). Both belong in the beat where the form is read. | p. 44; p. 16 (C14) | "Maximum takeoff weight: nine thousand and sixty-two. That was the higher limit, the one the company used on icing flights, on a day with icing forecast." | MED |
| F06 | 11:20 (l. 61) | "As the airplane levelled off, the N - T - S - B found, he did not increase it." | Drops finding 10's own reason ("possibly the result of his divided attention on managing the deicing process and the approach"). As an absolute it also sits against p. 4, where power "began to gradually increase from about 290 hp to 350–400 hp" at level-off; the analysis frames the error as not adding power "at the correct time" (p. 47). | Finding 10, p. 67; pp. 4, 47 (C72) | "As the airplane levelled off, the N - T - S - B found, he did not add power at the right time, possibly because his attention was divided between the deicing system and the approach." | MED |
| F07 | 10:30 (l. 57) | "He suggested the pilot could slow down a little bit. The pilot reduced power." | Drops "if he wanted" and the reason, so an optional, sensible suggestion reads as the start of the airspeed loss. "He": the report never gives the controller's sex. ATC was found not a factor (finding 1), said only at 12:15. | p. 44: "suggested that the pilot could 'slow down a little bit' to avoid arriving before the runway reopened if he wanted"; p. 4 (C11) | "The controller suggested the pilot could slow down a little bit, if he wanted, to avoid arriving before it reopened. The pilot reduced power." | MED |
| F08 | 13:40 (l. 74) | "It asked for a reply within ninety days. As of mid-December twenty twenty-six, none is listed in the N - T - S - B's records." | Wrong as heard. The 30 JUL 2026 letter asked for replies on eight recommendations. CAROL lists F-A-A replies on A-24-17 (16 SEP 2026) and A-16-34/35 (08 DEC 2026, after C58 was written), none on A-24-18, A-26-64 or A-26-65. As written, viewers hear that the F-A-A ignored the letter. | CAROL, read 20 DEC 2026; letter A-26-064/065 p. 3 (C58, C59) | "As of mid-December twenty twenty-six, no F - A - A reply on those three is listed in the N - T - S - B's records. On two other reiterated requests, on dispatchers and on flight data monitoring, it has replied, declining a mandate." (The second sentence is optional and needs a row, §5.) | MED |
| F09 | 8:00 (l. 42) | "The F - A - A replied that it would not enhance the effectiveness or the efficiency of weight and balance programmes." | The F-A-A's conclusion without its reason. Its 1990 letter led with: operators were already required to determine, before takeoff, that the aircraft was within maximum gross weight (plus pilot training and AC 120-27B). Without it, viewers may think single-engine flights had no weight rule at all. | CAROL A-89-135, F-A-A letter 05 APR 1990: "Part 135 operators are presently required under 14 CFR 91.5(b) to determine that the aircraft is within the maximum gross weight prior to takeoff." (extend C84's quote) | "The F - A - A replied that operators were already required to check, before every takeoff, that an aircraft was within its maximum weight. A manifest, it said, would not enhance the effectiveness or the efficiency of weight and balance programmes." | MED |
| F10 | 8:20 (l. 44) | "In twenty fourteen it left it out of the final rule, after industry comments on cost." | Narrows the F-A-A's stated reasons to "industry" and "cost". | AIR-24-03 p. 25: "based on its additional review of the NPRM and comments from industry stakeholders that expressed concerns about the cost, justification, and operational impact" (C53); F-A-A letter 04 NOV 2024: "feedback received through public comment, as well as a cost-benefit analysis that did not support the proposed change" | "In twenty fourteen it left it out of the final rule, citing its further review and industry concerns about cost, justification and operational impact." | MED |
| F11 | 8:50 (l. 46) | "The F - A - A answered that it did not believe it would be successful in rulemaking. In twenty twenty, its review found no systemic issues, and it said its inspectors' assessments had an equal, more immediate effect." | 2015: drops the F-A-A's main reason (existing rules "sufficient") and the action it promised instead, which is the 2020 review. 2020: "equal, more immediate effect" loses what it was compared with. | CAROL A-15-029, F-A-A letter 30 OCT 2015: "these existing regulatory requirements are sufficient ... Based on our past experience with this rule, we do not believe we will be successful in rulemaking. Therefore, we will audit ..."; F-A-A letter 07 OCT 2020: "an equal, more immediate, and positive impact on safety than the requirement for single-engine aircraft to complete a load manifest" (C55, C56, C22) | "The F - A - A answered that existing rules on weight and balance procedures and pilot training were sufficient. Given its past experience with the rule, it said, it did not believe it would be successful in rulemaking, and it would review its own surveillance instead. In twenty twenty, that review found no systemic issues. The F - A - A said its inspectors' assessments had an equal, more immediate and positive impact on safety than a manifest requirement." | MED |
| F12 | 9:10 (l. 48) | "It pointed instead to the agency's own guidance on weight and balance, from twenty eighteen and twenty nineteen." | The letter's other commitment is missing. | CAROL A-24-018, 04 NOV 2024: "We will continue to conduct routine surveillance of Part 135 certificate holders' aircraft weight and balance programs, pilot training, and pilot checking to ensure continued regulatory compliance." (extend C50's quote) | "It pointed instead to the agency's own guidance on weight and balance, from twenty eighteen and twenty nineteen, and said it would continue routine surveillance of operators' weight and balance programmes." | LOW |
| F13 | 0:50 (l. 12) | "Bering Air was by then the only passenger airline in the region." | An unattributed absolute (§9.3), in a word ("airline") the record does not use. The source is the N-T-S-B's finding 18, which took it from the president's own account (p. 28). | Finding 18, p. 68; p. 28 (C46) | "By then, the final report found, Bering Air was the only passenger-carrying operator in the region." | LOW |
| F14 | 4:20 (l. 30) | "Every manifest for this airplane used the same empty weight, five thousand, five hundred pounds." | The record bounds the absolute to the manifests it reviewed. | p. 16: "Every load manifest for the accident airplane reviewed for this investigation" (C15) | "Every manifest the N - T - S - B reviewed for this airplane used the same empty weight, five thousand, five hundred pounds." | LOW |
| F15 | 5:50 (l. 34) | "Why did no one at the company see it?" | States as a premise that no one at the company saw the pattern. The record speaks to systems, not to what each person saw, and the suits allege the opposite: either way the line takes a side the record does not. | p. 55: "The patchwork of procedures and tools ... could not detect the latent pattern." (C96) | "Why didn't the company's own checks catch it?" | LOW |
| F16 | 5:50 (l. 34) | "Bering Air's director of safety described his as in its infantile stages." | A named role's words, slightly shifted ("his" makes it his own system). | p. 35: "described SMS at Bering Air as being in its 'infantile stages'"; p. 50 (C28) | "Bering Air's director of safety described safety management at the company as in its infantile stages." | LOW |
| F17 | 13:40 (l. 74) | "Its new system removes the ability to release an overweight flight, or to manipulate load weights." | Unattributed, after the underreporting beats, "manipulate" suggests deliberate tampering, which the N-T-S-B never found. It is the report's word for the company's own fix. | p. 36 (C40) | "Its new system, the report says, removes the ability to release an overweight flight, or to manipulate load weights." | LOW |
| F18 | 6:30 (l. 36), add | (after "... fifty-four pilots and thirty airplanes.") | The brief's fairness flag asked for the president's account of the growth as Bering Air's side; it is missing, and the oversight finding turns on that growth. | p. 28: "He described the company's posture as accepting an obligation to serve the communities that had lost their alternative carrier." | Add: "Its president described the company as accepting an obligation to serve communities that had lost their other carrier." (needs a row) | LOW |
| F19 | 5:00 (l. 32) | "The N - T - S - B's words: a pattern of manifests having weights underreported by pilots." | Introduced as the board's words, but "Bering Air" is dropped from the quote. A misquote of the investigator is a risk in itself. | p. x (C66) | "The N - T - S - B's words: a pattern of Bering Air manifests having weights underreported by pilots." | LOW |
| F20 | 4:20 (l. 30) | "It was not one bad morning." | Optional. The accident leg flew in the afternoon, and the phrase reads as a verdict on one man's day. | p. 1 (three-leg round trip) | "It was not one flight." | LOW |
| F21 | 2:20 (l. 19) | "Company staff and the F - A - A's own inspector told investigators ..." | Optional. "Own" is emphasis, not record, and hints that he knew before the crash; the record says postaccident interviews. | p. 16 (C14) | "Company staff and the F - A - A's inspector told investigators ..." | LOW |
| F22 | 9:45 (l. 50) | "Ninety-four days later, flight four four five took off from Unalakleet." | **Keep the words.** The dates are true and the F-A-A's own words come first. But the cut invites a causal reading the N-T-S-B never states: the probable cause names the F-A-A's oversight, not the missing rule; even a yes on 04 NOV 2024 could not have put a rule in force within 94 days (our reasoning: a rule needs a proposal and a final rule); Bering Air already kept manifests. The 9:50 paragraph is the counterweight and must follow directly. Pictures: the treatment's "airspeed tape flashes back once" (9:30) ties the letter to the stall. End the date bar on the departure (the voice says "took off"), never on the stall or the wreck. | C50; p. 61 (C69, C23); C09 | No word change; keep 9:50 adjacent; picture change as described. | keep |

## 2. Package and screen text

| # | Item | Risk | Fix | Level |
|---|---|---|---|---|
| P01 | **Thumbnail A** (main): handwritten entries on the clipboard, one circled in amber | The flight report was typed by the company's software from entered values (C76). A pen and a circle point at one man ("he wrote it"): the very reason thumbnail C was changed (treatment review point 10). The main thumbnail is the most-seen image of the film. | Replace the handwriting with a printed form field, as in C v2 (a typed "9,044" or a typed weight, circled), or drop the circle. Owner approved the image: **owner's choice**, recommended before upload. | MED |
| P02 | **Challenger 1:** "Bering Air 445: The Weight Rule the NTSB Has Asked For Since 1989" | Reads as if single-engine flights had no weight rule. Weight limits always applied (F-A-A letter 1990; SAFO 18012 "reinforced their regulatory obligation to operate within weight and center of gravity limits", CAROL A-24-018); what was asked for is a manifest and recordkeeping rule. | "Bering Air 445: The Manifest Rule the NTSB Has Asked For Since 1989" (or "The Weight-Record Rule"). **Owner's choice.** | LOW |
| P03 | Main title; challenger 2; thumbnails B and C; the promise | Checked. "9,044" and "about 9,798" (C03); "736 LB OVER" (C02); "1,000 vs 1,464" typed, no handwriting (C04, C76); four tabs 1989, 1999, 2015, 2024 on generic letters (C49); the promise's "within limits" and "a required record inspectors could audit" (C77, C23). | None. | ok |
| P04 | `youtube/title_variants.txt`, if a later swap uses them | "... The Inspector Saw 'No Indications.'" and "The Inspector's 'Smell Test' ..." make an identifiable individual the face of the failure in the package, without "typically" or the system context. "Nome Plane Crash: The Weight Rule the FAA Declined Since 1989" is wrong: the F-A-A agreed with the intent from 2000 and proposed the rule in 2010. | Do not promote these three as written. | LOW |
| P05 | 8:15 the inspector's lines on the desk | Must match F03 and F04. | The highlight carries "typically" (p. 38) and "postaccident" (p. 57); his workload view beside it (C79), as planned. | MED |
| P06 | 10:30 the controller's words as text | Must match F07. | Highlight the whole clause with "if he wanted" (p. 44). | MED |
| P07 | 13:00 the probable cause, p. 69, "three parts lit in turn" | Equal weight for each party. | End the beat with the whole statement lit evenly; no party left highlighted alone. | LOW |
| P08 | 14:20 "news lines attributed on screen" | Allegation and status must read at a glance. | Each line with outlet and date; the suits' line labelled `ALLEGATION · PENDING AS OF <date>`; no family names (the news pages carry them) and no family statements. | MED |
| P09 | The docket flight-report scan, if it arrives | It may show the pilot's name or signature. | Mask both (he is never named); show it only beside the ledger, as the treatment says. | MED |
| P10 | `clip09`, a Bering Air Caravan (N215BA), in `media_manifest.csv` | A working aircraft in company livery under the overweight beats implies that aircraft was one of them. All seven overweight legs were N321BA (Table 3). | Label `NOT THE ACCIDENT AIRCRAFT` and keep it away from the ledger and the overweight lines. | LOW |
| P11 | Short 3 ("The airplane recorded 1,464 lb of fuel. The paper said 1,000.") | Strangers see a Short without the film's context: alone, it points at one pilot. | Inside the Short, say the N-T-S-B's "pilots" (plural) or the seven-flight pattern; never name him. Short 2: keep "agreed with the intent" beside "declined" for 1999. | MED |
| P12 | Docket ATC audio | `narration.md` says no radio is public; KTUU (12 FEB 2026) reports the docket released ATC audio. | If used: the controller's transmissions only, unaltered and credited, with the "if he wanted" context; never the unanswered calls under the deaths; no pilot's voice. A choice for the director. | note |
| P13 | Ledger column "what an FDM programme would compare (NTSB)" | On-screen spelling is American (PLAYBOOK §4.1). | "PROGRAM". | nit |

## 3. The questions in the brief

### 3.1 C61, C63, C64
- **C64 CONFIRMED.** Two independent outlets carry the president's statement on the suits: Alaska Public, 11 FEB 2026
  ("it would be inappropriate for the company to comment on the lawsuit now 'out of respect for the legal process and
  the families involved'") and the Nome Nugget, 18 FEB 2026 ("Out of respect for the legal process and the families
  involved, it would be inappropriate for us to comment on any specifics related to litigation at this time"). Both also
  carry "continues to cooperate fully with the NTSB, the FAA, and all other appropriate authorities". Row updated.
- **C61 NOT CONFIRMED by a second outlet; keep it.** The text matches the Nome Nugget page word for word ("In response to
  a request for comment, Bering Air President Russell Rowe said in an email to the Nugget ..."). No other outlet carries
  it. It is the company's own words, emailed to a local paper of record, so it stays `claim` and stays at 14:20,
  attributed (F02). Dropping it would leave Bering Air with only "declined to comment", which is less fair to the
  company. Don't say "six days later" (the email's date is not given). Row updated (attribution, date, verified text).
- **C63 NOT CONFIRMED as worded; replaced.** "Knowingly" appears in ADN's 30 JUL 2026 summary of all the suits and in
  one suit's own lawyers' release (filed 09 FEB 2026; release 13 APR 2026: "alleging Bering Air knowingly operated an
  overweight aircraft into dangerous icing conditions"). The February coverage of the suits (KTUU, ADN, Nome Nugget,
  Alaska Beacon) reports negligence, gross negligence and recklessness, with punitive damages, and quotes one complaint's
  own words ("overloaded the aircraft beyond its gross weight, and beyond the limits of weight for flight into known
  icing conditions, making the aircraft unairworthy and unsafe to fly"). The row now holds the allegation the outlets
  agree on (status `confirmed`, KTUU and the Nome Nugget). The old wording and the "knowingly" trail stay in its note.
  **14:20 may keep the lawsuits, in F01's wording.** Saying "knowingly" at all is an owner's choice (§8), and only as
  "one of the suits alleges".

### 3.2 C83 (the partner's account) and C81 (the SAS entry of 10 FEB 2025): do not use
- **C83, not for air.** P. 7 records that the pilot's partner said he complained his flights were overweight, that
  "basically his concerns were disregarded", and that "they would want him to take more cargo than fuel". It is her
  account of what he told her, not a finding; the analysis never uses it. It cuts both ways. It accuses the company of
  ignoring a safety complaint, the heart of the pending suits. It also tells the viewer the pilot knew his flights
  were overweight, which turns "underreported" into knowing underreporting, a state of mind the N-T-S-B never gives
  him. And the cargo-versus-fuel line supplies a motive the record never draws. The same page also has her saying he
  was "overly cautious" and liked the "family-owned company"; using only the favourable half would be unbalanced too.
  The film is already fair to him without it ("pilots" plural, the worst flight was not his, finding 1, the company's
  9,062 practice). For the comments: answer with p. 7 verbatim, "her account, not a finding". Related: the N-T-S-B
  chair told ADN (30 JUL 2026) that pilots felt a "constant push for more cargo"; that is interview speech, not the
  report's findings, and not for air on the same grounds.
- **C81, not for air.** In context (p. 37) the entry belongs to the front-line manager's account of surveillance levels
  and inspector staffing ("no increased surveillance was necessary", 02 MAY 2022; "similarly" 10 FEB 2025). The record
  does not say what the entry reviewed, and the F-A-A gave no explanation. Four days after ten deaths, it would read as
  indifference the record does not show. 6:30 already says every assessment from 2022 to 2025 found no action required.

### 3.3 Lines that imply motive, intent or falsification
- No line says "lied", "falsified", "fraud" or "cover-up"; the N-T-S-B's "intentionally misrepresenting" (p. 61) is
  rightly kept out of 9:50. "Underreported" is always the board's word, always with "pilots".
- Fix: **F01** ("knowingly"), **F17** ("manipulate", unattributed), **F05** (the 9,062 limit landing on the pilot
  alone), **F15** (a premise about what people saw), **F04** (the inspector's belief without its date).
- Pictures: **P01** (a circled handwritten entry), **P09** (the pilot's name on a scan), **F22** (the stall cut onto the
  F-A-A's letter).

### 3.4 The F-A-A's side, in its own words, at each refusal

| Year | As written | The F-A-A's own words (record) | Verdict |
|---|---|---|---|
| 1990 | conclusion only | "presently required ... to determine that the aircraft is within the maximum gross weight prior to takeoff"; "would not enhance the effectiveness or the efficiency" (CAROL A-89-135, 05 APR 1990) | add the reason (F09) |
| 2000 | "agreed with the intent" | "While the FAA agrees with the intent of this recommendation ..." (03 MAY 2000) | ok |
| 2010–2014 | "after industry comments on cost" | its further review; industry concerns on "cost, justification, and operational impact" (AIR-24-03 p. 25); "public comment, as well as a cost-benefit analysis" (04 NOV 2024) | widen (F10); the cost figures are fair to it and stay |
| 2015 | "would not be successful in rulemaking" | existing requirements "sufficient"; "past experience with this rule"; a review of its surveillance instead (30 OCT 2015) | complete (F11) |
| 2020 | "equal, more immediate effect" | "equal, more immediate, and positive impact on safety than the requirement ... to complete a load manifest" (07 OCT 2020) | complete (F11) |
| 2024 | its data, costs, guidance, "consider our actions complete" | as written, plus "We will continue to conduct routine surveillance ..." (04 NOV 2024) | ok; add F12 |
| 2026 | "none is listed" | no reply on A-24-18, A-26-64, A-26-65; replies on A-24-17 (16 SEP) and A-16-34/35 (08 DEC) | fix (F08) |

The oversight findings (6:30, 7:15) have no public F-A-A reply to quote: none was found in the outlets read (one
aggregator site says the F-A-A would "review" the recommendations; not reliable enough to quote). The film gives the
F-A-A's side there through the record's own words (the inspector's workload view, the post-crash in-depth reviews), and
F03, F04 and F12 add more.

### 3.5 Is the probable cause read verbatim?
**Yes.** Word for word against p. 69 (and p. xi), including "and the Federal Aviation Administration's inadequate
oversight of the operator". One comma is added after "degraded situation awareness": a reading pause that follows the
N-T-S-B's own structure (findings 9 and 4 are separate), and changes no word. The screen shows the real page.
"Preventable" at 13:25 is the chair's word and is attributed to her (C38).

## 4. Lines checked and confirmed (no change needed)

| vo.txt line | Sentences about real parties | Record | Status |
|---|---|---|---|
| 1 | 736 lb over; "the N-T-S-B's estimate"; paper 9,044, within limits | pp. 16, 44, 51 (C02, C03, C77) | CONFIRMED |
| 3 | avionics 1,464, report 1,000 | pp. 16, 51 (C04) | CONFIRMED |
| 5 | went down on the sea ice; pilot and nine passengers died | pp. 1, 5, 73 (C01, C44) | CONFIRMED |
| 8 | seven overweight flights found in ten days; asked four times since 1989 | pp. 27, 52, 60–61 (C08, C05, C06, C49); "found" bounds the count | CONFIRMED |
| 10 | "We read the final report and the F-A-A's replies." Every comparison is credited to the N-T-S-B elsewhere | C42, C50 | CONFIRMED |
| 12 | the date, route, people aboard; glosses; "the F-A-A ... is in that report too" | C01, C43, C45 | CONFIRMED (one change: F13) |
| 14 | the act question ("a rule written in Washington": a federal rule, not a partisan word) | n/a | CONFIRMED |
| 17 | ice protection worked; not approved for SLD; icing worse than forecast | findings 2, 7 (C26, C87, C97) | CONFIRMED |
| 19 | two maximum weights; icing flights at the higher one (interviews); icing forecast that afternoon | pp. 11, 16, 43 (C14) | CONFIRMED (optional F21) |
| 21–25 | 78 kt; about 6 kt from the N-T-S-B's study; LAA warning and autopilot | pp. 13, 27, 45–46; findings 3, 6 (C10, C12, C33) | CONFIRMED |
| 28 | report printed by the company's software from the pilot's entries; 9,044; about 9,798 | pp. 16, 27, 34, 44 (C76, C03) | CONFIRMED (one change: F05) |
| 30 | first leg 1,200 against 1,842; company formula +118; N-T-S-B used the company's passenger and cargo figures | pp. 16, 27, 52 (C04, C15, C88) | CONFIRMED (F14, F20) |
| 32 | 35 legs, 7 over both limits; fuel lower on paper on all seven; 4440 the worst; 28 unpublished; "normalization of deviance" | pp. 27–28, 52, fn. 33, finding 15 (C08, C35, C89, C94, C90) | CONFIRMED (F19) |
| 34 | SMS due MAY 2027; logging switched on by the company; tools "could not detect"; FDM "would have shown"; no rule required one | pp. 35, 50, 54–55 (C71, C28, C68, C96, C24, C95) | CONFIRMED (F15, F16) |
| 36 | three inspectors in Fairbanks, 520 miles; growth after Ravn's bankruptcy; 54 pilots, 30 airplanes; assessments 2022–2025; no enforcement in 24 months | pp. 28, 56, 57, 61 (C20, C48, C21, C70) | CONFIRMED (add F18) |
| 38 | his method; "no indications ... chronic"; about six operators; workload manageable | pp. 37–38, 57, 60 (C17, C18, C19, C79) | CONFIRMED (F03, F04) |
| 40 | 135.63(c) applies only to multiengine aircraft; 445 had one engine | eCFR (current to 17 DEC 2026, re-read here); p. 60 (C57) | CONFIRMED |
| 42–48 | the four requests and the F-A-A's replies, with dates | CAROL (C05, C49–C56, C84, C07, C80) | CONFIRMED (F09–F12) |
| 50 | 04 NOV 2024 to 06 FEB 2025 = 94 days | C50 | CONFIRMED (F22) |
| 52 | voluntary manifests; "a required standard for inspectors to audit against"; same level of safety | p. 61 (C69, C23, C86) | CONFIRMED |
| 55–65 | autopilot, climb, clean model; 0.5° and the hedge; power; 99 kt; 89 kt and the critical angle; about 70 kt; over 5,000 fpm | pp. 4–5, 26, 44–46 (C91, C31, C75, C72, C12, C13, C73, C74) | CONFIRMED (F06, F07) |
| 67 | findings 4, 9, 11 and finding 1, said together | pp. 67–68 (C92, C25) | CONFIRMED |
| 70 | the probable cause | p. 69 (C09) | CONFIRMED, verbatim |
| 72 | the chair's words, attributed | NTSB release 30 JUL 2026 (C38) | CONFIRMED |
| 74 | the release-system change; the inspector's in-depth reviews; two new recommendations and the reiteration; 90 days | pp. 35–36, 70–71; letter p. 3 (C40, C41, C93, C30, C59) | CONFIRMED (F08, F17) |
| 76 | declined to comment on 30 JUL | KYUK (KNBA) and ADN, 30 JUL 2026 (C60) | CONFIRMED (F01, F02) |
| 78, 80 | the rule still begins "For multiengine aircraft"; 35 legs, seven over; "a standard inspectors could audit against" | eCFR (current to 17 DEC 2026); C08, C23, C57 | CONFIRMED (re-check on release day) |

## 5. Not confirmed, or still open
1. **The suits' status today.** The Alaska court records site refused this container. Last dated reports: ADN 30 JUL
   and the Nome Nugget 05 AUG 2026 ("faces ... lawsuits"). Before release, a Cowork check of Alaska CourtView (Nome
   Superior Court, party "Bering Air", civil, 2026) and move "as of August" to the checked date. A settlement, if any,
   is said as "settled, without any admission" only if the record says so.
2. **The fifth family's suit** (Nome Nugget 05 AUG 2026 counts five families; the February reports count four): its
   wording is unread. F01's "negligent" is the allegation every reported suit makes.
3. **Rows to add if the rewrites are used:** the F-A-A's 08 DEC 2026 reply on A-16-34/35 and the 16 SEP 2026 reply on
   A-24-17 (F08, optional sentence); extend C84 (F09), C55 (F11) and C50 (F12) with the quoted words from the same CAROL
   letters; a row for p. 28's "obligation to serve" (F18); add the Nugget's 05 AUG line to C62's note.
4. **No public F-A-A reply to the final report** found in reputable outlets (§3.4).
5. **The docket** (flight-report scans, interview transcripts, ATC audio): not opened here. P09 and P12 apply when it is.

## 6. The law it was checked against (short)
- **United States.** Accurate, attributed reports of court filings and of official reports (the N-T-S-B's) are
  generally covered by the fair report privilege in most states. Government agencies cannot sue for defamation, and
  the dead cannot be defamed. That is why the F-A-A and pilot rows are about fairness, not liability, and still get
  fixed. The inspector and the controller are unnamed but identifiable within the industry, hence F03, F04 and F07.
- **United Kingdom.** Defamation Act 2013: serious harm, and for a company serious financial loss (s.1). Repeating an
  allegation is publishing it. The public-interest defence (s.4) protects an accurate and impartial account of a
  dispute, which is why F01 must not overstate the suits. Fair and accurate extracts of a foreign government body's
  public report carry qualified privilege (Defamation Act 1996, Sch. 1, widened in 2013), which is why quotes stay
  exact (F03, F19). **Contempt of Court Act 1981:** strict liability applies to active UK proceedings only. There are
  none, so it is not engaged.

## 7. claims.csv changes made in this pass (gate passes: 97 claims, 92 confirmed, 2 claim, 3 disputed)
- **C61:** stays `claim`; claim text says "email to the Nome Nugget published 05 AUG 2026"; quote re-read and given with
  its attribution sentence; note on the date and on keeping it.
- **C63:** rewritten to the confirmed allegation (negligence, gross negligence, recklessness, punitive damages; an
  overloaded aircraft into known icing), status `confirmed`, KTUU 11 FEB 2026 and the Nome Nugget 18 FEB 2026; the old
  "knowingly" wording and its two sources kept in the note.
- **C64:** status `confirmed` (Alaska Public 11 FEB 2026 and the Nome Nugget 18 FEB 2026).
- No other row changed. `vo.txt`, `narration.md` and the treatment were not edited.

## 8. For the owner (choices, recommended first)
1. **Thumbnail A:** replace the handwritten, circled entry with a printed field (recommended: the same reason C was
   changed), or keep it as approved.
2. **Challenger 1:** "The Manifest Rule the NTSB Has Asked For Since 1989" (recommended: says what was asked for), or
   keep "The Weight Rule ...".
3. **The lawsuits at 14:20:** F01's wording without "knowingly" (recommended), or add "One of the suits alleges the
   company acted knowingly", attributed to that suit, with the company's response right after.
