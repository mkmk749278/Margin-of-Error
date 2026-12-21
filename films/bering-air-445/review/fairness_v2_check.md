# Fairness v2 (screen text): check and fixes, 22 DEC 2026

Source: `review/fairness_v2.md` (fresh session, max effort; 58 rows). Each point checked in the code and on stills.

| Row | Verdict | What was done |
|---|---|---|
| S03 | CONFIRMED | MGTOW 9,062 on the pilot's form: red → amber (open.tsx chip, act3 ring at s45) |
| S05 | PARTLY | Stills at 0:25 / 0:31 show no personal effects in frame; the push now stops at 52% of the photo's height, above the lower third |
| S09 | NOT CONFIRMED | BERING AIR lettering is legible on the hangar in the frame used; logged in media_manifest.csv |
| S11 | CONFIRMED | THE WING / THE PAPER / THE RULE chips all in ink |
| S14 | CONFIRMED | 84 no longer on screen: "+6 KTS · NTSB", "78 + ABOUT 6 KTS · NTSB", speed-trace label "78 + ABOUT 6 KTS FOR THE WEIGHT · NTSB" |
| S17 | CONFIRMED | The 28 unpublished legs are grey from their first frame, never cyan |
| S20 | CONFIRMED | Label: NTSB · EXECUTIVE SUMMARY |
| S22 | CONFIRMED | No year roll: "2027" lands on its word, never 2024–2026 |
| S24 | CONFIRMED | Chip says what the voice says: FDM NOT REQUIRED FOR PART 135 |
| S27 | CONFIRMED | Source: PP. 40, 57 |
| S29 | CONFIRMED | Archived reports blurred (no flight number reads); labelled ILLUSTRATION · ARCHIVED REPORTS |
| S32 | CONFIRMED | BEFORE TAKEOFF · WITHIN MAX GROSS WEIGHT · FAA, 1990 (C101's words) |
| S33 | CONFIRMED | Level amber chip NTSB CLASSIFICATION · CLOSED—UNACCEPTABLE ACTION · JUL 1990, soft cue; the 1989 letter in place of the 445 report |
| S35 | CONFIRMED | FAA: FURTHER REVIEW · COMMENTS ON COST · JUSTIFICATION · OPERATIONAL IMPACT |
| S38 | CONFIRMED | "complete." ringed amber with a soft cue; end label 06 FEB 2025 · FLIGHT 445 DEPARTS in ink |
| S40 | CONFIRMED | p. 61 shown as a cut-out strip: the enforcement sentence is outside the frame in all three shots |
| S42 | CONFIRMED | POWER NOT ADDED IN TIME AT LEVEL-OFF · NTSB FINDING 10 |
| S43 | CONFIRMED | POWER REDUCED AGAIN |
| S46 | CONFIRMED | One tone (ink chips, amber rings), one soft cue each; the NTSB's nouns: THE PILOT'S HANDLING / THE WEIGHT / BERING AIR'S SAFETY MANAGEMENT · THE FAA'S OVERSIGHT |
| S48 | CONFIRMED | No ring or highlight on "manipulate"; cyan ring on "release" of the new system |
| S52 | CONFIRMED | THE NOME NUGGET · PUBLISHED 05 AUG 2026 · BERING AIR'S PRESIDENT · BY EMAIL |
| S53 | CONFIRMED | SEVERAL FAMILIES |
| S54 | CONFIRMED | THE COMPLAINTS ALLEGE · KTUU 11 FEB 2026 · NOME NUGGET 18 FEB 2026 (C63's two sources) |
| S55 | OWNER | Court-record check (Alaska CourtView) before release; until then "PENDING AS OF AUG 2026" stays |
| S58 | NOT CONFIRMED | Both docket flight reports already carry the NTSB's black box over the pilot's name; no other name or signature; logged in the manifest |

Gates after the fixes: `tsc`, `sync_audit.py` 171/171, `claims_check.py` passed.
