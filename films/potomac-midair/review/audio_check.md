# Audio: enhancement A/B and re-takes (03 DEC 2026)

Raw takes: `vo/raw/potomac-midair_vo_b01.mp3`, `_b02.mp3`. Enhanced by Resemble Enhance on Modal (run 47052312111,
nfe 64, lambd 0.1): `vo/enhanced/*_enh.wav`, with 128k MP3 copies for Gemini.

## Measured A/B (§7.7a)
| | Block 1 raw | Block 1 enhanced | Block 2 raw | Block 2 enhanced |
|---|---|---|---|---|
| Length | 568.53 s | 568.53 s | 393.33 s | 393.33 s |
| Loudness / true peak | −25.6 LUFS / −5.2 dBTP | −26.2 / −5.9 | −25.6 / −5.2 | −26.2 / −5.8 |
| Share above 6 kHz | −23.3 dB | **−20.0 dB (+3.3)** | −22.5 dB | **−19.7 dB (+2.8)** |
| 100 ms windows > 8 dB off the median (voiced) | — | **0** | — | **0** |
| Words as written (vo_review, medium.en) | 98.9% | 98.8% | 99.8% | 99.7% |
| Voice vs batch | +0.1 st | +0.1 st | +0.0 st | −0.2 st |

The enhanced takes are brighter, with no dulled fricatives and no lost words. They come out 0.6 dB quieter, which
mastering levels out. The enhanced-only flags were checked with the digit-suppressed spot pass. "third the" at the end
of block 1 is "The sixth. The warning in the cockpit.", heard correctly on both takes. The "a" → "one" and "route" →
"root" flags are formatting. **Measured verdict: enhanced at least as good.** The final pick waits on the Gemini
audio-audit, which hears both versions (§7.7a: used only if at least as good by ear).

## Re-takes: "warn"
With digits suppressed, the model hears "warn" as "won" on both the raw and the enhanced takes:
- Block 1, 451.5 s: "The third: warn the pilots." → heard "The third won the pilots".
- Block 2, 62 s: "…would have warned the jet's crew…" → heard "would have won the jets crew".

"Warning" (b01 end; b02 Act IV) is heard correctly. This is the voice's reading of "warn", not the enhancement. Both
lines are reworded without the word, and `vo_lint` passes:
- "The third: mark the chart." (the gate is the chart hotspots; C22, C10)
- "…an A-D-S-B In alerting system would have sounded in the jet's cockpit fifty-nine seconds before the collision."
  (C36; matches Act IV's "when that alert would have sounded")

The re-take blocks are in `vo/vo_blocks.md` § Re-takes. Each will be cut in at its sentence's pauses (§10.4), after the
same vo_review and enhancement.

## Re-takes cut in (03 DEC 2026)
Four sentences re-recorded by the owner (`vo/raw/_r01–r04`), enhanced on Modal like the blocks, and cut in at the
quietest 10 ms of each sentence's pauses (§10.4), gain-matched on active speech, with 10 ms fades:

| Re-take | Block, at | Why | Heard in the final (digits suppressed) |
|---|---|---|---|
| r03 | b01 415 s | insurance on "Reagan" (Gemini ear-flag, not confirmed by speech-to-text) | "…eight hundred and seventy four possible events around Reagan National." |
| r01 | b01 450 s | "warn" heard as "won" | "The third. Mark the chart." |
| r02 | b02 54 s | "warned" heard as "won" | "…would have sounded in the jet's cockpit fifty-nine seconds before the collision. None had been approved for its type of jet and none was required." |
| r04 | b02 206 s | insurance on "Reagan" | "Conflict alerts were common at Reagan National." |

**Pitch.** As generated, every re-take sat higher than the sentence it replaces (r01 +3.7 semitones, the others about
+2), which an ear notices at a splice. Each was lowered by its measured amount, keeping the formants (rubberband,
quality mode), and re-measured: 100 Hz at both b01 patches and 98 Hz at b02 54 s, against 99–103 Hz in the originals.
At b02 206 s it is 70 Hz, against 73 Hz. The words are unchanged after the shift. Joins are clean (largest sample step
≤ 0.0003). Lengths: b01 569.06 s, b02 394.49 s.

**Final takes:** Drive `potomac-midair/vo/final/` (WAV for the edit, 192k MP3 to listen).

## Gate and timing (03 DEC 2026)
**Gate:** the owner handed the audio decision to Claude and Gemini (PLAYBOOK §3a step 6). Our side passes (above). Gemini's
audio-audit round 2 on the final takes (the patches first) is requested: `handoff/to_gemini.md`. The gate closes
on its `APPROVED`; a FIX reopens only the sentences it names.

**Timing chain on the final takes:**
- `script/blocks_performance.md`: the blocks as spoken, with the r01/r02 wording, identical to `vo.txt`.
- `vo_timing.py`: 969.8 s, 193 sentences, 2,662 words, 0 sentences to check.
- `script/holds.json`: 7 holds, 8.4 s in all. They are the three act turns (2.0 s each); 1.2 s after "Sixty-seven people
  died."; and 0.4 s each after "The jet.", "The tower." and before "Eight forty-seven and fifty-nine seconds." (Gemini round 1). The tail is 3.5 s.
  The open loop runs 0:34 → 2:48 (133.7 s, window 90–240).
- `film_timing.py`: **16:21.7** before the released ATC recordings go in as `clips`. Acts start at 0:00, 2:07,
  5:46, 11:14 and 13:49.
- `word_align.py`: 2,662 words measured (median shift 84 ms from the estimates). 147 words scored under 0.35. Nearly
  all are number words ("twenty" ×21, "hundred" ×11): the aligner's character model scores spelled-out numbers low.
  Every spoken number was already confirmed by the digit-suppressed spot pass. Each one is checked against its frame at
  choreography (§10.6), as usual.

## Round 2 fix: context re-takes cut in (03 DEC 2026)
r05, r06 and r07 were each generated with the sentence before and after (`vo/vo_blocks.md` § Re-takes, round 2). They were
enhanced on Modal (run 47082809166), and only the middle sentence was cut out, at the quietest point of its pauses. They
were gain-matched only, with **no pitch processing**. They replace r04, r01 and r02. r03 (Gemini KEEP) is unchanged.

| Patch | Pitch, raw middle sentence | In the final | Original sentence | Heard (digits suppressed) |
|---|---|---|---|---|
| r06 b01 ~7:30 | 111 Hz (+1.3 st) | 105 Hz | 103 Hz | "The third. Mark the chart. In twenty twenty two, the working group…" |
| r07 b02 ~0:54 | 102 Hz (+0.5 st) | 104 Hz | 99 Hz | "…would have sounded in the jet's cockpit fifty-nine seconds before the collision." |
| r05 b02 ~3:26 | 77 Hz (+0.9 st) | 77 Hz | 73 Hz, with the sentences either side at 96 and 109 Hz | "Conflict alerts were common at Reagan National." |

r06 gets 150 ms more air before "In twenty twenty-two" (Gemini round 2). The block lengths are now b01 569.12 s and b02 393.93 s.
Gemini audio-audit round 3 is requested; the gate closes on its `APPROVED`. The timing chain re-runs on these finals
after that (each splice shifts its block by under 0.6 s).
