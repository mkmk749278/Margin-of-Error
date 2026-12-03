# Potomac Midair Collision: status and handoff (2026-12-03, 10:20 AM IST)

Read this first in a new session, then `CLAUDE.md`, `treatment.md` (v2, approved) and PLAYBOOK §17.4 (the reach slate).

## Done
- **Case and direction (owner, 02 DEC):** reach slate, Potomac first, Key Bridge second; 14–18 min until 1,000 subs
  (`docs/research/2026-12-02_reach_and_content_review.md`).
- **Owner gate passed 02 DEC:** treatment v2 (about 14:45), title and three thumbnails. **Promise locked:** "The NTSB's
  own record shows the FAA routed helicopters about 75 feet under a runway approach, logged 4,067 encounters over seven
  years, and turned down the fixes."
  - Main: *Potomac Midair Collision: A Margin of 75 Feet* + `thumb_a_75ft_1280.jpg`; challengers *…4,067 Encounters
    Before the Crash* (`thumb_b`) and *…Inside the NTSB Final Report* (`thumb_c`, "TOO POLITICAL"). Finished JPGs in
    Drive `potomac-midair/thumbnails/`. 32 title variants in `youtube/title_variants.txt`.
- **Facts:** `claims.csv` C01–C51, all confirmed, gate passes. Record: NTSB AIR-26-02 (PDF page numbers) and docket
  DCA25MA108 Exhibit 23-A (combined CVR/ATC transcript, C40; Drive `potomac-midair/src/DCA25MA108_ex23A_combined_transcript.pdf`).
- **Gemini reviews checked:** thumbnail (`review/gemini_thumbnail_check.md`), treatment
  (`review/gemini_narration-review_check.md`: 9 confirmed, 5 partly, 4 not confirmed; the not-confirmed points
  are recorded there so no later session reuses them).
- **Docket:** transcript public; no official ATC audio release found; CVR audio not public. The 0:20 advisory and the
  0.8 s moment use the NTSB transcript text over a waveform labelled RECONSTRUCTION unless media-scout finds an
  official recording.

## Next, in order
1. ~~Media-scout~~ **done 03 DEC.** The owner's Termux fetch (02 DEC) put ten official videos in Drive
   `potomac-midair/footage/` (NTSB animations ×4, board meeting, hearing days 1–3, two Senate Commerce hearings).
   Checked in `review/gemini_media-scout_check.md`; logged as CANDIDATE in `media_manifest.csv`. **The NTSB
   animation (clip04) carries the released ATC audio**, so 0:20 and the 0.8 s moment use the real recording, not a
   reconstruction. New claim C50 (the "circling" / "for" columns). **Owner, 03 DEC: the surveillance video cuts on the
   crossing, right before the flash, to black and silence; the impact is never shown.**
2. **Narration** (step 5): the opening 0:00–0:45 first through the promise check (S1 = the Fig. 72 75 ft bracket),
   then the rest to the v2 beat sheet; glosses and metres-beside-feet as listed in the treatment; `vo_lint.py`,
   `/fairness-pass` at max, audience review; Gemini `narration-review` on the script. Owner approves.
3. **Hero builds in parallel:** the 3D cross-section to Fig. 72, the margin column (Act II) that turns into six gates
   (Act III), the three-seat Act IV.
4. **C23** ("11 of 33 unacceptable", SEP 2026): the NTSB's own grades weren't found online; say it attributed, re-check
   NTSB CAROL at the fresh-facts gate. **C24** (ADS-B In, not yet law) also re-checked then.

## Fairness locks (never drop)
"Too political" only as the tower manager's account (C05); 2013 requests always with "no documentation" (C39);
the NOV 2024 ADS-B reply is about air tours (C18), never tied to flight 5342; no "18 alerts" (C37 says tones in 18
transmissions); probable cause always in the NTSB's order (C16, C17); no victims' faces, no re-voiced audio.

## Housekeeping
- Branch `ccr-d4127eb5-3ue7mc` is merged: the owner deletes it in Margin-of-Error, Comments and Be-Practical-with-Kishore.
- Be Practical with Kishore `grid-7pm` is paused at word map / shot picking (its own `handoff.md`).
