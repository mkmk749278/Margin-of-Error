# Gemini cut-audit r4: check (PLAYBOOK §14.3)

Source: `review/gemini_cut-audit_r4.md`, **verdict APPROVED**. Gemini names the right file this time:
`potomac-midair_review_r4_720p.mp4`, 705,954,887 bytes, 17:02.15 (matches our copy). It confirms all five r3 → r4
fixes. Its five optional leads, checked:

| # | Gemini lead | Check | Status | Action (r5) |
|---|---|---|---|---|
| 1 | 4:18: the tablet-in-a-simulator cutaway plays over S53 (Army and FAA standards: hold altitude within 100 ft), before the narration raises tablets (S144, 12:25), so it can hint that tablet distraction caused the exceedance | S53 is about altitude-holding standards; the record raises the tablets only at S144. A picture can carry an implication the record doesn't make: a fairness point, not only polish | CONFIRMED | `relief.tsx` R53: the NTSB animation's route altitudes continue (`c01_alt` from 10 s, the shot R52 opens a sentence earlier). The tablet is now first seen at S144, where the narration names it |
| 2 | 9:03: the reused `DCA TRAFFIC` animation shows an unrelated takeoff clearance ("Jazz seven eight nine… cleared for takeoff") in its transcript panel, over S105 ("no account from district management") | Frame 543.5 s: the left 46% of the frame is the animation's transcript panel with that clearance | CONFIRMED | R105: framed on the map alone (focus right, ×1.86); stills at 542.5 / 544.5 s show the map and its labels with no transcript text. The other uses of the clip are on words about that night's traffic, where the panel fits |
| 3 | 3:37: the NTSB staff cutaway over S45 is "mildly unmotivated" | The shot is the board meeting's investigators over the investigators' own finding ("within specification"); Gemini says it is not distracting | NOT CONFIRMED (judgement call) | kept |
| 4 | 5:30, 10:06, 14:04, 15:55: chips sit over unhighlighted report lines | The highlighted, cited lines are clear in all four; Gemini calls it cosmetic | NOT CONFIRMED as a defect | kept |
| 5 | 7:11–7:18: the voice sounds slightly deeper on S88 ("…874 possible events around Reagan National") | S88 is re-take r03, the one patch cut in without context generation on 03 DEC (`review/audio_check.md`); Gemini's audio audit kept it (KEEP), and the audio is locked (Claude and Gemini, owner's rule 03 DEC) | PARTLY (a known patch, subtle) | kept; a context re-take would need a new owner recording for a subtle ear-catch |

## Gates after the fixes
`tsc` clean; sync audit 0 fails (956 word cues, `sync_audit_r5.md`); claims passed; text floor 0; sound cues
unchanged (460), so the r4 mix stands. Re-rendered blocks 14400 and 32400, plus 50400 and 54000 (unchanged code; their
r3 shards sit in a third earlier run, past the workflow's two reuse slots).
