# Voice check, blocks 1 to 3 (28 DEC 2026): FIRST PASS, the audio gate is still open

Takes: the owner's uploads of 28 DEC, 128 kbps mono. Copies in the project's files, `titan-warned/vo/`; not yet in Drive `titan-warned/vo/raw/`.
**Block 3** (five spare lines and the closing bridge): 44.6 s, every word matched in both passes (132 of 132), -24.2 LUFS, peak -4.9 dBFS, no clipping, median pitch 96 Hz.
Pace 179 wpm over the whole take, the fastest of the three; the bridge alone is 162 wpm, so only the spare lines run fast, and they may never be used.

| | Block 1 | Block 2 |
|---|---|---|
| Length | 448.3 s | 398.2 s |
| Pace, pauses included (target 145-160) | 168 wpm | 161 wpm |
| Longest pause | 0.85 s | 0.91 s |
| Loudness / peak | -25.1 LUFS / -4.6 dBFS, no clipping | -25.2 LUFS / -3.9 dBFS, no clipping |
| Median pitch per minute | 95-101 Hz | 90-100 Hz |
| Words matched to the script (two passes) | 97.1% / 98.3% | 97.8% / 98.6% |

- **Words:** no sentence missing, doubled or out of order. What stays unmatched is small words the recogniser swallows ("it", "a", "the", "had") and
  a few word endings: block 1 at 88.2 s ("are not the same"), 162.7 s ("The email, they determined"), 222.1 s and 446.3 s ("Coast Guard"); block 2 at 323.5 s ("timeline").
- **Limits, read before trusting this:** the recogniser (pocketsphinx, local) knew only the script's words plus number words, so a word misread as one
  outside that list would be reported as the script's word. It can't judge accent or tone. It does not replace `vo_review.py --model medium.en`,
  `rhotic_check.py` or Gemini's `audio-audit`: the speech model's host is blocked on the environment this session ran in.
- **Pace:** block 1 is a little fast because the voice leaves no pause over 0.9 s. The longer beats after exhibits are cut in the edit
  (`script/holds.json`), as on the earlier films; no re-take for pace.

Next: `vo_review.py` with medium.en and `rhotic_check.py` on all three blocks, Resemble Enhance, the A/B check, the Gemini `audio-audit`.

## Enhanced against raw (28 DEC 2026): the film uses the ENHANCED takes
Resemble Enhance on Kaggle (`tools/kaggle/enhance.py`), laid on the unchanged timing with `scripts/enhanced_vo.py` (35 stretches, all matched).

| | Block 1 | Block 2 | Block 3 |
|---|---|---|---|
| Words heard, medium.en, raw then enhanced | 99.7% / 99.9% | 99.8% / 99.9% | 100% / 100% |
| Loudness, raw then enhanced | -25.1 / -25.7 LUFS | -25.2 / -25.5 | -24.2 / -25.0 |
| 6 to 16 kHz share, enhanced against raw | +2.9 dB | +2.5 dB | +1.5 dB |
| 100 ms windows over 8 dB off | 3 of 3738 | 23 of 3371 | 1 of 375 |

The four largest differences in block 2 are pauses and breath made quieter just before a word; the word itself keeps its level. The number at 289 s
("one hundred and five thousand...") is written as "lakh" on both takes by the recogniser: a spelling, not a misreading.
Still to hear: Gemini listens to the enhanced voice in the cut audit.
