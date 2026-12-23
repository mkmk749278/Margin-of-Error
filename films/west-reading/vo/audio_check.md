# West Reading: narration takes, our measurements (22 DEC 2026)

The owner's takes (Marcus, Eleven v4, stability Natural) were uploaded to Drive `west-reading/` as `b1` and `b2`. They
are copied, under their proper names, to `vo/raw/west-reading_vo_b01.mp3` and `_b02.mp3`.

| block | length | words as written | wpm | LUFS (raw) | flags |
|---|---|---|---|---|---|
| 1 | 9:34.9 | 99.9% | 162 | -25.8 | 5 × "point" at 60–100 s: the transcriber writes the clock times as "4.42". 1 × "tee"→"t". All artifacts. |
| 2 | 4:55.7 | 97.8% | 156 | -25.4 | 22–29 s missing in the full-file pass. Re-transcribed alone, it reads exactly as written. "lakh" at 230 s re-checked: "six hundred and seventeen thousand" as written. All artifacts. |

**Every spoken number matches the script** (`vo_review.py --model medium.en`; each flag re-checked on its own segment).
Reports: `vo/review/`.

**Resemble Enhance on Modal (λ 0.1):** both blocks have the same length (timing unchanged). The noise floor drops from
about −62 to −84 dB (SNR 39 → 60 dB). The enhanced takes are slightly brighter: 8–16 kHz up 1.3–1.5 dB, sibilance band
(5–9 kHz) up 0.9 dB. The by-ear A/B goes to Gemini's `audio-audit` (request pushed 22 DEC, PR #211). The take is chosen
on its verdict (§7.7a).

**For the edit:** a clear beat between "four fifty-three" and "four fifty-four" (Gemini narration review, point 7.5).

## Re-take (23 DEC 2026)
Three takes of the "Reading firefighters" sentence (voice text "Redding"). All three transcribe as written, and the
first vowel moved from the "ee" of the old take (F1 254 Hz, F2 2010 Hz) to the "eh" of block 1's correct "West
Reading" (F1 282–365 Hz, F2 ~1535 Hz): r1 404/1476, r2 430/1474, r3 421/1412. **r1 chosen**: closest F2 to block 1,
loudness within 0.2 dB of the old sentence. It was enhanced on Modal (λ 0.1), matched in level (−0.76 dB) and spliced
into the existing pauses (0.76 s before, 0.52 s after; 15 ms fades). The sentence is 0.8 s longer (4.67 s against
3.83 s), so everything after 0:42 in block 2 moves 0.77 s later. No click at either seam; block 2 final reads −26.0 LUFS.
**Masters:** `vo/final/west-reading_vo_b01_enh.wav` and `vo/final/west-reading_vo_b02_enh_final.wav`. Gemini re-checks
the splice by ear before the audio is approved.
