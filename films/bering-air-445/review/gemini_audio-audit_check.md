# Gemini audio-audit (round 1, raw takes): check (20 DEC 2026)

Reply: `review/gemini_audio-audit.md`. Verdict CHANGES.

| Point | Verdict | Note |
|---|---|---|
| Flight number read "four four five" / "four four four zero" (b01 0:01, 3:25, 4:54, 4:57, 7:14, 7:34; b02 0:59, 1:02) | CONFIRMED (by Gemini's ear) | Our transcript writes digits and cannot tell; every other spoken number matches the script in our transcript too |
| "two-oh-eight B", "ninety-seven and a half", "one thirty-five point six three" | CONFIRMED | Matches our transcript |
| Words 100% | PARTLY | Our measure: 99.4% / 99.8%, with the differences all digit spellings |
| **b01 7:43–9:08 accent drifts American to British** | PARTLY | We cannot measure accent. Our timbre and pitch check shows a small step: median pitch 91–96 Hz after 8:00 vs 96–104 Hz before, timbre distance at the high end of its range. Nothing contradicts the lead, and the owner does not judge the voice by ear (owner, 03 DEC 2026), so we act on it: re-take from the start of that paragraph. Gemini's "splice after" sentence is not in the script; the real joint is after "Flight four four five had one engine." (b01 7:35.96) |
| b02 room tone shift at 2:32 | NOT CONFIRMED yet | To be checked in the enhancement A/B (round 2) and the mix |
| Keep list, scores | noted | Clarity, naturalness, authority, pace 9; consistency 5 because of the tail |

**Action:** the owner re-records `vo/retake_b01_tail.txt` (three paragraphs, 1989 to 2015) as one take, same settings;
we cut it in at 7:35.96 on the pause and run vo_review on the joint.

# Round 2 (enhancement A/B on b02): check (21 DEC 2026)

Reply: `review/gemini_audio-audit.md` (round 2, 20 DEC 23:05 IST; round 1 kept as `gemini_audio-audit_r1.md`). Verdict CHANGES.

| Point | Verdict | Note |
|---|---|---|
| b02 enhanced better than raw, no artifacts | CONFIRMED | Our measurements agree: same length, same noise floor, 2.3 dB brighter above 6 kHz, nothing lost. b02_enh is the take for the mix |
| Room-tone shift at b02 2:32 fixed by enhancement | PARTLY | We had not confirmed the shift; the enhanced take is uniform by our spectrum, so either way the mix uses b02_enh |
| b01 tail must be re-taken in American Marcus | DONE | Re-take (21 DEC) cut in at 7:36.40 on the pause after "Flight four four five had one engine." (Gemini's 7:43 lies inside our span). Spliced b01: 99.1% words, 153 wpm, timbre distance 0.001 vs b02, no stretch off the reference (the old take had a pitch step after 8:00). Joint pause 0.46 s (original 0.44 s), silence at -80 dB across the cut. The one word flag before the splice ("typically", 6:58) is a transcriber miss: the audio is identical to the original take, where it was heard |
| Run Resemble on the repaired b01 | PENDING | The re-take must reach Drive `vo/raw` first (studio `upload_vo` queued 07:47 IST); we enhance the re-take alone and cut the enhanced pieces at the same point |
| Accent of the re-take | PENDING | Gemini round 3: listen to the spliced b01 from 7:00 to the end |

# Round 3 (the re-take's accent): check (21 DEC 2026)

Reply: `review/gemini_audio-audit.md` (round 3, 07:52 IST; round 2 kept as `gemini_audio-audit_r2.md`). Verdict CHANGES.

| Point | Verdict | Note |
|---|---|---|
| Re-take still British RP / non-rhotic from its first word | **CONFIRMED (measured)** | New `scripts/rhotic_check.py`: re-take median F3 low 2,150 Hz, 35% of post-vowel r words under 2,000 Hz; b01 before the joint 1,712 Hz / 88%; b02 1,758 Hz / 88%; the old tail 2,208 Hz / 22%. Our pitch and timbre checks cannot see this, which is why they passed it |
| Room resonance jump at the joint | PARTLY | Not measured; the enhanced takes will be cut together, and Resemble removed b02's room shift |
| Words, numbers, level, pause | CONFIRMED | Matches our review |
| Fix: generate with American lead-in, trim back | ADOPTED | `vo/retake_b01_tail_r2.txt` starts two paragraphs earlier (the inspector paragraph and "Now the rule.", American in the first take); two takes asked; each must pass rhotic_check against b02 before it goes to Gemini round 4 |

# Round 4 (the second re-take, take b): check (21 DEC 2026)

Reply: `review/gemini_audio-audit.md` (round 4, 08:17 IST; round 3 kept as `gemini_audio-audit_r3.md`). Verdict **APPROVED**.

| Point | Verdict | Note |
|---|---|---|
| Accent American from the joint to the end; "aircraft", "dollars", "answered" pass | CONFIRMED | rhotic_check on take b's tail: 1,728 Hz, 80% under 2,000 Hz, the same as b02 (1,758 Hz, 88%) |
| Joint seamless in voice and pace | CONFIRMED | Pause 0.41 s (original 0.44 s); pitch +0.2 semitones, timbre 0.000 vs b02 |
| Words, numbers, names, delivery | CONFIRMED | vo_review 99.4%, differences only digit spellings |
| Room floor -85 vs -62 dB at the joint | CONFIRMED (expected) | Join the enhanced pieces: b01_enh 0 to 456.25 s, take b enhanced from 50.71 s |

**Audio approved by Claude and Gemini (owner, 03 DEC 2026 rule).** The final b01 = b01_enh head + take b enhanced tail.
