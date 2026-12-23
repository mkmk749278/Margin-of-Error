# West Reading: Gemini audio-audit, checked (22 DEC 2026)

Gemini 2 listened to all four takes (raw and enhanced, both blocks) against `vo_blocks.md`. Verdict CHANGES (one
re-take); enhancement verdict ENHANCED_BETTER.

| # | Point | Verdict | Evidence / action |
|---|---|---|---|
| 1 | Block 2 at 0:37: "Reading firefighters" said REED-ing, not RED-ing, which also clashes with block 1's "West RED-ing" | CONFIRMED | The city is said RED-ing; "Reading" is a homograph the voice can misread. Our transcript puts the sentence at 37.80–41.70 s, with pauses of 0.76 s before it (after "unknown." ends at 37.04) and 0.52 s after it (before "A deputy" at 42.22), so it can be spliced. Re-take: voice text "Redding firefighters ...", only in the recording block. `vo.txt`, the subtitles and the screen keep "Reading". |
| 2 | Words, numbers and acronyms clean in both blocks | CONFIRMED | Matches our `vo_review` (every flag re-checked: transcriber artifacts). |
| 3 | Enhanced clearly better: the raw has room reverb, the enhanced none; no metallic, sibilance or breath artifacts; same voice | CONFIRMED | Matches our numbers (noise floor −62 → −84 dB; sibilance +0.9 dB, judged clean by ear). **The enhanced takes are the masters** (§7.7a); the re-take goes through the same enhancement. |
| 4 | b01 2:29–2:36: slight cadence or closeness shift at a paragraph join | NOTED | Not a re-take (Gemini agrees). Check by measurement at the mix; music sits under it. |
| 5 | b01 7:34–7:41: slight energy dip on the "limited capacity" line | NOTED | Not a re-take. A quote read lower suits the record's own words; check at the mix. |

Scores: clarity 9.5, naturalness 9.0, authority 9.5, pace 9.0, consistency 9.0.

**Next:** the owner records the one sentence (`vo/retake_b02.md`). We enhance it on Modal, splice it at the pauses
above, and re-run `vo_review`. Then the audio is approved (Claude and Gemini, owner 03 DEC 2026) and `word_align.py`
starts the timing chain.

## Splice check (23 DEC 2026, 07:07 IST): verdict APPROVED
| # | Point | Verdict | Evidence |
|---|---|---|---|
| 1 | "Reading" now RED-ing, matching block 1 at 0:17 | CONFIRMED | Our F1/F2 measurement of r1 (404/1476 Hz) against block 1's "West Reading" (282–365/~1535 Hz) agrees. |
| 2 | No level step, click or room change at either join | CONFIRMED | Our seam check: max sample step 0.0047 / 0.0022 at the joins, none audible; block 2 final −26.0 LUFS. |
| 3 | Rest of block 2 unchanged and clean | CONFIRMED | Only the splice changed; vo_review on the takes passed. |

**The audio is approved** (Claude and Gemini, owner 03 DEC 2026): masters `vo/final/west-reading_vo_b01_enh.wav` and
`vo/final/west-reading_vo_b02_enh_final.wav`. The timing chain was run on them (`vo/timing.json`, 14:45.4).
