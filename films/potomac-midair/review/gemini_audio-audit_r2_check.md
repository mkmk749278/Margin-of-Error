# Gemini audio-audit round 2: check (03 DEC 2026)

Source: `review/gemini_audio-audit_r2.md` (verdict **FIX**, 15:12 IST). It heard the final takes with the four re-takes cut in.
Under the owner's rule (PLAYBOOK §3a step 6), Claude and Gemini approve the audio. A FIX keeps the gate open.

| # | Lead | Verdict | Evidence / action |
|---|---|---|---|
| 1 | b01 6:55 "…around Reagan National." (r03): clean, blends | **CONFIRMED (keep)** | Measured 100 Hz vs 99 Hz around it; the words are correct. |
| 2 | b01 7:30 "The third: mark the chart." (r01): darker, formant-shifted after a −3.7 st shift; join tight | **CONFIRMED** | The largest shift of the four. Lowering pitch with rubberband (formants preserved) still changes timbre at that size; we can't hear it, so the ear decides. **Fix: re-take in context** (r06). The join gets about 150 ms more air before "In twenty twenty-two". |
| 3 | b02 0:54 simulation sentence (r02): mild metallic edge, drier room | **CONFIRMED (minor)** | Shift −1.8 st on an 11.7 s sentence. **Fix: re-take in context** (r07). |
| 4 | b02 3:26 "Conflict alerts were common…" (r04): boomy, the most noticeable | **CONFIRMED** | −1.9 st on a 2.9 s line, between two crisp sentences. **Fix: re-take in context** (r05). |
| 5 | b02 0:23 glottal catch on "F-A-A" | **NOT CONFIRMED** | With digits suppressed, it's heard as "Congress ordered the FAA to begin a rule". It was also in round 1 and not raised there as a fix; it's Gemini's own "minor". Kept. |
| 6 | b02 ~5:48 softened /k/ in "unique" | **NOT CONFIRMED** | It's heard as "are not unique to military helicopters". Kept. |
| 7 | b01 5:21 linking-r after "Route four" | **NOTED** | Gemini's own "minor enough to ignore". Kept. |

**Why context re-takes, not more processing.** Each sentence was generated alone, so ElevenLabs placed it about 2
semitones higher than the same sentence inside its paragraph. Shifting it down fixes the pitch but colours the voice. A
sentence generated between its real neighbours comes out at the paragraph's pitch with no processing. We cut out the
middle sentence and gain-match it only. The three blocks are in `vo/vo_blocks.md` § Re-takes, round 2: r05, r06, r07.
They go through Modal enhance and the spot pass, then Gemini hears the patches again (round 3). The gate closes on its
`APPROVED`.
