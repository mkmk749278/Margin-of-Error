---

## repo: Margin-of-Error slug: potomac-midair task_type: audio-audit completed_ist: 2026-12-03 15:12 IST verdict: FIX

# Round 2 Audio Audit: potomac-midair (Block 1 & Block 2 Final)

## 1. Verdict

FIX — All four scripted word fixes now land accurately with clean edit joins, but the pitch-lowering on Block 2 (~3:26) and Block 1 (~7:30) introduces an audible formant-shifted ("slowed"/boomy) timbre jump that a US/UK viewer on headphones or TV will notice.

Files inspected in full:

- Block 1 final: [https\://drive.google.com/file/d/1JEEjKhG4usbl6ay8XxAu6_qtAithxrro/view](https://drive.google.com/file/d/1JEEjKhG4usbl6ay8XxAu6_qtAithxrro/view)
- Block 2 final: [https\://drive.google.com/file/d/1icehZYpvtc_wzc_L-zuE5S6lX6-YeQgO/view](https://drive.google.com/file/d/1icehZYpvtc_wzc_L-zuE5S6lX6-YeQgO/view)
- Script (narration.md): [https\://drive.google.com/file/d/1SV8gwggbsvYN2VSkT-XkGDqRT4dqz9_D/view](https://drive.google.com/file/d/1SV8gwggbsvYN2VSkT-XkGDqRT4dqz9_D/view)

## 2. The Four Patches (Ear-First Check)

1. **Block 1 · ~6:55 — "From June twenty twenty-two to May twenty twenty-five, it flagged eight hundred and seventy-four possible events around Reagan National."**

   - Join & continuity: Clean cut, no clicks or awkward pauses.
   - Pitch/processing: Slight dryness/closeness on "eight hundred and seventy-four", but the 2-semitone shift blends well.
   - Verdict: KEEP



2. **Block 1 · ~7:30 — "The third: mark the chart."**

   - Join & continuity: No click; pause before "In twenty twenty-two" is slightly tight (~150 ms more breath room would help).
   - Pitch/processing: Noticeably darker and thicker from the ~4-semitone drop; sounds slightly formant-shifted compared to "The first" / "The second" / "The fourth".
   - Verdict: FIX



3. **Block 2 · ~0:54 — "In the N - T - S - B's simulation, built from the traffic data recorded that night, an A - D - S - B In alerting system would have sounded in the jet's cockpit fifty-nine seconds before the collision."**

   - Join & continuity: Stutter on "A-D-S-B" and "warned -> won" are both resolved.
   - Pitch/processing: Mild metallic/formant-shifted quality on "simulation" and "cockpit" with a slightly drier room floor. Borderline passable, but audible on headphones.
   - Verdict: MINOR FIX



4. **Block 2 · ~3:26 — "Conflict alerts were common at Reagan National."**

   - Join & continuity: Clean cut, no clicks.
   - Pitch/processing: Most noticeable jump. Snaps from crisp "five helicopters." into a heavy, boomy, formant-lowered "Conflict alerts were common at Reagan National." then back to crisp "In the half hour before...".
   - Verdict: FIX

## 3. Full-File Check (Remaining Items Only)

- **Acronyms, numbers, dates, places:** 100% accurate across both files (`N-T-S-B`, `F-A-A`, `A-D-S-B`, `P-S-A`, `V-F-R`, `U-S`, "Tee-cas", "Pat two five").
- **Unpatched Round-1 minor glitches still present:**
  - Block 2 · ~0:23–0:24: Slight glottal catch on the first "F-A-A" ("ordered the F-eh-A-A to begin a rule").
  - Block 2 · ~5:48: Softened /k/ in "unique" ("are not you-neet to military helicopters").
  - Block 1 · ~5:21: Very faint linking-r feel after "Route four" ("where Route four-er meets"), minor enough to ignore.

## 4. Priority Fix List & Keep List

### Fixes (for Claude Code)

1. **Block 2 · ~3:26 ("Conflict alerts were common at Reagan National."):** Re-process with formant preservation (e.g., Rubberband formant-preserved pitch shift) and match the high-shelf/presence EQ + room tone of the surrounding take.
2. **Block 1 · ~7:30 ("The third: mark the chart."):** Re-process with formant preservation (or keep closer to native pitch since it sits after a full section pause) and add ~150 ms breath room before "In twenty twenty-two".
3. **Block 2 · ~0:54 ("In the N-T-S-B's simulation..."):** Apply the same formant-preserving pitch shift + room-tone match to remove the slight metallic edge on "simulation" / "cockpit".

### 5 Best Moments to Keep

1. Block 1 · ~0:24–0:32: "Two minutes later, they collided. Sixty-seven people died."
2. Block 1 · ~4:10–4:26: "Seventy-five feet of margin, against a hundred feet the instrument was allowed to hide."
3. Block 1 · ~8:00–8:20: "According to the tower's operations manager at the time of the collision... called the request too political..."
4. Block 2 · ~1:24–1:40: "Now the last two minutes, from three seats. The helicopter."
5. Block 2 · ~3:42–4:05: "Eight forty-seven and fifty-nine seconds. About two hundred and seventy-eight feet."

## 5. Scores (1–10)

- Clarity: 9.5 / 10
- Naturalness: 8.5 / 10
- Authority: 9.5 / 10
- Pace: 9.5 / 10
- Consistency: 8.0 / 10
