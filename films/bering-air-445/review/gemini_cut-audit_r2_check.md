# Gemini cut-audit, round 2: our check (PLAYBOOK §14.3, §14.6)

Reply: `gemini_cut-audit_r2.md` (verdict CHANGES, 22 DEC 2026 06:07 IST). Each point checked in the code and on a
rendered still before any fix.

| # | Point | Verdict | What we found | Fix (round 3) |
|---|---|---|---|---|
| 1 | "A-24-018" on the FAA 04 NOV 2024 letter, 9:23–9:57 | **PARTLY** | Not a typo: A-24-018 is CAROL's own record number. But the film writes the id A-24-18 everywhere else, and the viewer sees two spellings of one recommendation. The same mix was in Act V's chip (A-99-061, A-15-029). | Both letter shots' source reads `NTSB CAROL · A-24-18`; Act V's chip reads A-99-61 · A-15-29. The FAA submission's own scan still prints its own forms (a record, shown unaltered). |
| 2 | Label pill over the highlighted "pass the smell test" line, 7:08–7:18 | **CONFIRMED, wider** | Stills at 7:05, 7:12, 7:18: as the rostrum moves down p. 38, the earlier highlighted line passes under the label. The same happens at 9:12 (p. 60) and at 9:23 (transcription header). | Every DocCam shot gets a dark band at the top (void, 94% → 0 over 200 px): text scrolling up passes under the band, never collides with the label. p. 38's drift lowered to 0.06. Checked on stills at 7:12, 7:18, 9:14, 9:25, 12:50, 14:15. |
| 3 | "REQUEST 1 OF 4" for 2 s before "4 OF 4", 9:12–9:15 | **CONFIRMED** | The badge counted up 1 → 4 over the four letters; over the 2024 letter, "1 OF 4" reads wrong. | The badge reads REQUEST 4 OF 4 from its entry (a label, not a counter). |
| 4 | Act II holds 2:09–2:40 and 2:41–3:30 "static" (optional) | **NOT CONFIRMED** | 2:41–3:30 is three shots (tape, LAA, margin), each with its own camera and a dolly of about 12% over its length, plus the readouts and tape moving on cues (sync audit: no uncued stretch over 1.5 s). The ramp shot moves 4.5 units over 33 s. | None. |
| 5 | First 60 s, Act V pacing, sound, labels, fairness | PASS, as ours | Our slide audit and loudness agree (−14.0 LUFS, longest page run 18 s, busiest minute 58%). | — |

Also in round 3, from our own r2 review: the Nome hangar push raised from 5% to 13% over its 18 s (§6.4).
Gates: `tsc` clean; sync_audit 171/171; cues unchanged (251); claims_check passes.
