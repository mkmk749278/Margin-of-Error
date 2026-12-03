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
