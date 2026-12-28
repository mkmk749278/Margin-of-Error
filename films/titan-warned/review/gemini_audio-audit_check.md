# Gemini audio-audit of the v6 voice: check (28 DEC 2026)

Verdict: **APPROVED** by Gemini, and by our measurements. It listened to the four source recordings, not the joined file (over its size limit), so the finished joints are heard for the first time in the cut audit.

| Point | Check | Outcome |
|---|---|---|
| American throughout; 5:47 to 8:58 has no British slip | CONFIRMED | `rhotic_check`: 1,796 Hz / 77% and 1,766 Hz / 89% |
| Every word, number and name right | CONFIRMED | `vo_review` medium.en: 99.4 to 100% |
| Levels differ by up to 1.5 dB | PARTLY | measured 1.0 dB at most (-25.4, -26.2, -25.5, -26.4 LUFS); all four now at -25.4 |
| 8:58 on sounds a little further from the microphone | ADOPTED | we can't measure distance; +1.2 dB around 4 kHz on that part |
| Four rushed spots | CONFIRMED | that stretch is 172 to 178 words a minute; six breaths of 0.3 to 0.5 s in `holds.json`; the film is 11:32 |
| Music out under "This one was not", the names, "May have" | ALREADY SO | `sound/mix.json` silences |
| Attention may drop at 6:36 to 7:05 and 10:21 to 10:47 | OPEN | for the cut audit: is the picture carrying these two stretches? |
| "But hold on to what he saw here" leans towards a host's voice | KEPT | Gemini calls it non-blocking; listeners used it to link the two hulls |
