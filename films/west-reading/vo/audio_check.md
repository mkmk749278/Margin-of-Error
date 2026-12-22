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
