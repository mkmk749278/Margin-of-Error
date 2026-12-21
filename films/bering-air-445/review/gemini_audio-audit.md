---
repo: Margin-of-Error
slug: bering-air-445
task_type: audio-audit
round: 2
completed_ist: 2026-12-20 23:05 IST
verdict: CHANGES
summary: Round 2 Check 6 A/B on b02 = enhanced better (0 artifacts; fixes the Round 1 02:32-06:41 room-tone shift). b02_enh is APPROVED as-is for assembly. Overall verdict remains CHANGES because b01 still requires re-taking the final 4 paragraphs (07:43-09:08 British accent shift) in American Marcus, splicing at 07:42/07:43, and running Resemble Enhance on the repaired b01.
---

# **Audio Audit — bering-air-445 (Round 2: Raw ElevenLabs & Resemble Enhance A/B, Marcus)**

Audited by ear in full across both raw ElevenLabs takes against vo.txt (v5):

* bering-air-445_vo_b01.mp3 (9:07.6, mean -24.7 dB, max -4.6 dB, 0 silences > 1.2s)
* bering-air-445_vo_b02.mp3 (6:41.5, mean -24.8 dB, max -4.4 dB, 0 silences > 1.2s)

Round 1 audited both raw ElevenLabs takes in full; Round 2 completes Check 6 (Resemble Enhance A/B comparison) on b02 (vo/raw/bering-air-445_vo_b02.mp3 vs. vo/enhanced/bering-air-445_vo_b02_enh.mp3).

## **Priority Check — Exact Spoken Forms (ALL PASS)**

Every single requested flight number and technical figure was pronounced cleanly and exactly as scripted:

Block 1 (b01):

* 0:01 — "Bering Air flight four four five" -> PASS (spoken digit-by-digit as "four four five")
* 1:32 — "Textron two-oh-eight B, a Caravan" -> PASS (spoken cleanly as "two-oh-eight B")
* 3:02 — "Below ninety-seven and a half knots, give or take two" -> PASS (spoken cleanly as "ninety-seven and a half")
* 3:25 — "The flight report for flight four four five" -> PASS (spoken digit-by-digit as "four four five")
* 4:54 — "The worst was not four four five." -> PASS (spoken digit-by-digit as "four four five")
* 4:57 — "It was flight four four four zero, on the third of February." -> PASS (spoken digit-by-digit as "four four four zero")
* 7:14 — "flight four four five was the first overweight flight" -> PASS (spoken digit-by-digit as "four four five")
* 7:24 — "Federal regulation one thirty-five point six three, paragraph c" -> PASS (spoken cleanly as "one thirty-five point six three")
* 7:34 — "Flight four four five had one engine." -> PASS (spoken digit-by-digit as "four four five")

Block 2 (b02):

* 0:59 — "Ninety-four days later, flight four four five took off from Unalakleet." -> PASS (spoken digit-by-digit as "four four five")
* 1:02 — "Flight four four five." -> PASS (spoken digit-by-digit as "four four five")
* Later in b02 (1:03–6:41.5) — None present in vo.txt or audio (confirmed by ear in both raw and Resemble-enhanced takes; zero digit-read regressions across b01 and b02).

## **Round 2 — Check 6: Resemble Enhance A/B Comparison (b02 raw vs. b02_enh)**

* **Verdict for Check 6:** enhanced better (clean upgrade; recommend applying Resemble Enhance across the episode).
* **Files compared in full (0:00 to 6:41.5):**
  * Raw: vo/raw/bering-air-445_vo_b02.mp3 — duration 401.476 s (6:41.5), 6,423,658 bytes, 128 kbps, mean volume -24.8 dB, max volume -4.4 dB.
  * Resemble Enhance: vo/enhanced/bering-air-445_vo_b02_enh.mp3 — duration 401.502 s (6:41.5), 8,030,608 bytes, 160 kbps, mean volume -26.0 dB, max volume -5.2 dB.
* **Room-Tone / Reverb Shift Fixed:** The subtle room-tone/reverb shift flagged in Round 1 at 02:32 ("A wing stalls at an angle, not at a speed.") through 06:41 is cleanly removed by Resemble Enhance. The enhanced take sounds acoustically dry, intimate, and uniform from 0:00 to 6:41.5.
* **Artifacts & Regressions Check (0:00–6:41.5):** Zero metallic or watery ringing, zero smeared s/sh/f/th sibilants (even with the slight upper-air brightness lift above 6 kHz), zero clipped or cut breaths, zero noise-gate pumping, and zero voice-identity shift.
* **Timestamps where Resemble made anything worse:** None (0 regressions across the full 6:41.5).
* **Assembly recommendation:** Lock b02_enh as-is for assembly. After re-taking and splicing b01 (07:43–09:08), run Resemble Enhance on the repaired b01 so both blocks match acoustically before final loudness normalization.

## **Check 1 — Word Accuracy vs vo.txt (v5)**

* PASS across both blocks (100% word-for-word match to vo.txt). Zero skipped words, zero repeated phrases, zero hallucinations, zero cutoffs.

## **Check 2 — Numbers, Flight Numbers & Acronyms**

* PASS across both blocks. All altitudes, airspeeds, angles, dates, dollar figures, flight counts ("35 legs, seven over"), and regulatory citations are clear and accurate.
* Acronyms ("N-T-S-B", "F-A-A", "U-S") are articulated cleanly without slurring.

## **Check 3 — Names & Places**

* Unalakleet (b01 0:03, 0:55; b02 1:01): PASS — natural and consistent.
* Nome (b01 & b02): PASS.
* Norton Sound (b01): PASS.
* Ravn Alaska (b01 6:16): PASS — pronounced "Raven Alaska".
* Fairbanks (b01): PASS.
* Jennifer Homendy (b02 4:13): PASS — clear and natural.
* Nome Nugget (b02 5:40): PASS — clear and natural.

## **Check 4 — Delivery, Voice Consistency, Glitches & Accent Shifts**

* CRITICAL FAULT — b01 7:43 to 9:08 (final ~85 seconds, 4 paragraphs): Abrupt American-to-British voice/accent shift starting right at 7:43 ("The FAA replied that operators were already required to check...") and lasting through the end of b01 at 9:08 ("...than a manifest requirement for single-engine aircraft."). From 0:00 to 7:42 Marcus is consistently American; from 7:43 to 9:08 the narrator switches to a noticeably British/non-rhotic accent ("already", "aircraft", "Colorado", "passengers", "further", "dollars", "oversight"). This is an audible persona break that must be re-taken before assembly.
* MINOR NOTE — b02 2:32 to 6:41.5: Accent remains 100% American Marcus throughout b02 (no British drift), but there is a subtle room-tone/reverb shift starting at 2:32 ("A wing stalls at an angle, not at a speed."). Not a re-take blocker; easily smoothed during post/EQ or Resemble Enhance once available.
* No clicks, pops, robotic warbles, or clipping detected in either file.

## **Check 5 — Pacing & Pauses**

* PASS. Measured, restrained documentary cadence (~153 wpm in b01, ~149 wpm in b02) with well-placed beats on key turns and zero awkward dead air (>1.2s).

## **Check 6 — Resemble Enhance Comparison**

* ROUND 2 COMPLETE (b02 raw vs. b02_enh): enhanced better — 0 artifacts, fixes the Round 1 02:32–06:41 room-tone shift, and approves b02_enh as-is for assembly (see Round 2 — Check 6 section above). Re-run Resemble Enhance on b01 after splicing the 07:43–09:08 re-take.

## **Check 7 — Re-Take List, Keep List, Scores & Verdict**

### **Re-Take List (in order of importance)**

1. [MUST FIX] b01 7:43–9:08 (last 4 paragraphs of Block 1, from "The FAA replied that operators were already required to check..." through "...than a manifest requirement for single-engine aircraft."): Re-generate only this ~200-word tail in American Marcus and splice cleanly at the 7:42/7:43 paragraph break right after "The federal manifest rule did not apply to it." No need to re-generate b01 0:00–7:42 or b02.
2. [RESOLVED IN ROUND 2] b02 2:32–6:41.5: Resemble Enhance (vo/enhanced/bering-air-445_vo_b02_enh.mp3) cleanly fixed the subtle room-tone shift with zero artifacts; b02_enh is locked for assembly.

### **5 Best Moments (Keep List)**

1. b01 0:00–0:29 — Cold open hook ("Bering Air flight four four five... The pilot and nine passengers died."): crisp, restrained gravity.
2. b01 1:20–1:28 — "The airplane recorded one number. The paper said another. So where did the margin run out: on the wing, on the paper, or in the rulebook?" — sharpest rhetorical cadence in Block 1.
3. b01 2:36–2:54 — "Weight has a price, and the price is paid in airspeed..." — clear, authoritative physics delivery.
4. b01 4:48–5:19 — "The worst was not four four five. It was flight four four four zero... Its finding: a normalization of deviance." — strong dramatic weight without melodrama.
5. b02 6:15–6:41 — Closing beat ("The federal load manifest rule still begins with three words: for multi-engine aircraft. Thirty-five legs. Seven over. ... It still does not apply to single-engine airplanes like this one.") — clean, haunting finish.

### **Scores (1–10)**

* Clarity: 9/10
* Naturalness: 9/10
* Authority: 9/10
* Pace: 9/10
* Consistency: 5/10 (pulled down strictly by the 85-second American-to-British accent shift at b01 7:43–9:08; would be 9/10 once that tail is spliced)

### **Verdict**

CHANGES — b02_enh (vo/enhanced/bering-air-445_vo_b02_enh.mp3) is APPROVED as-is for assembly following Round 2 Check 6 A/B verification. Re-take and splice b01 7:43–9:08 (last 4 paragraphs) in American Marcus at the 7:42/7:43 break to fix the American-to-British accent shift, then run Resemble Enhance on the repaired b01 so both blocks match acoustically before final loudness normalization.
