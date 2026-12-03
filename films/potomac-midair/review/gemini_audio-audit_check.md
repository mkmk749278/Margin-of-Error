# Gemini audio-audit: check (03 DEC 2026)

Source: `review/gemini_audio-audit.md` (the text of the owner's PDF, `gemini_audio-audit.pdf`). Verdict:
APPROVE_WITH_PATCHES, use the enhanced takes. Each point was checked against `vo_review` (raw and enhanced) and a
digit-suppressed speech-to-text spot pass on both versions.

| # | Point | Verdict | What we found / did |
|---|---|---|---|
| 1 | "warn the pilots" heard as "won", raw and enhanced (b01 450–453 s) | **CONFIRMED** | Our pass heard "won" on both takes too. Reworded to "The third: mark the chart." → re-take 1. |
| 2 | "Reagan" read as "Raiden" (b01 ~418 s; b02 ~206 s) | **PARTLY** | Speech-to-text hears "Reagan National" on both takes at both spots, but it leans towards known names. A listener heard a "d". A misspoken airport name costs trust with US viewers, and each patch is one short line → re-takes 3 and 4. |
| 3 | "warned" at b02 0:54 lands cleanly | **PARTLY** | Speech-to-text heard "won" on both takes. The line is reworded anyway ("would have sounded in the jet's cockpit", matching Act IV) → re-take 2. |
| 4 | Numbers, dates, acronyms 100% accurate | **CONFIRMED** | Matches our digit-suppressed checks (`review/vo_review/check.md`). |
| 5 | Enhanced better: removes a small-room ring; no artefacts | **CONFIRMED** | Measured: +3 dB above 6 kHz, no window > 8 dB off, words intact (`review/audio_check.md`). **The enhanced takes are used.** The re-takes go through the same enhancement. |
| 6 | "Route" as "root" in Acts I–IV, "rowt" in Act V | **NOT CHANGED** | Both are standard US pronunciations. A re-take of the sign-off would risk its delivery, which the review itself praises. Noted for the next film: say how a word is pronounced in the recording notes. |
| 7 | Hold after "Sixty-seven people died." 0.86 s; extend to ~1.2 s | **NOTED (edit)** | Set in the timing chain. |
| 8 | +0.3–0.5 s after "The jet.", "The tower." and before "Eight forty-seven…" | **NOTED (edit)** | Set in the timing chain. |
| 9 | Block 2 at 0:24, 0:54, 1:24: no audible change | **CONFIRMED** | The measured 0.05 distance is inaudible. Kept. |

Re-take blocks: `vo/vo_blocks.md` § Re-takes (four lines).
