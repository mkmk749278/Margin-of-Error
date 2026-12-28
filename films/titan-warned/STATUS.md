# Titan, the undelivered email: status (28 DEC 2026)

**28 DEC 2026, 7:00 PM IST: script v6 is recorded (two blocks) and the film is re-cut to it: 11:40, seven parts (`remotion/scenes/act1-7.tsx`), timing measured on the takes.**
- Block 1 passes every check. **Block 2 drifts to a British accent from its start to "Titan went back down."** (`rhotic_check.py` fails it; from "On June eighteenth" it passes). The owner was asked
  for a re-take of that part, twice, with a two-paragraph lead-in that is cut off. The timing in git is therefore provisional from Act V on.
- Re-take 1 (8:30 PM IST): 99.2% of the words, but British throughout (2,305 Hz, 12%). Not used. Asked again as `vo/retake_v6_A.txt` and `vo/retake_v6_B.txt`, each twice; everything up to "sent to."
  is lead-in and is cut off. A runs to "the complaint was closed.", B from "In April twenty nineteen" to "Titan went back down."
- 720p round 1: `review/r1_v6_measured.md`. Round 2 waits for the voice.
- **When the re-take is in:** `vo_review`, `rhotic_check`, cut the lead-in, splice, then `vo_timing` > `film_timing` > `word_align` > `beats_auto` > `sync_audit` > `sound/make_mix.py` >
  `sound/export_cues.ts` > `mix_film` > `youtube/make_srt.py`, and render only the blocks that moved.
- Enhancement runs on Kaggle (two GPU sessions at most on the account; `tools/kaggle/enhance.py` now says when a job is refused).
- Then: 720p, measured review, Gemini audio-audit and cut-audit, the forensic review in a fresh session, 4K, package.
- Everything about v5 below (takes, cues, cuts, picture plan by paragraph) is superseded.

**Superseded: round 4 of the v5 720p cut** (run 52275153631: four blocks, the rest reused from round 3, run 52266220677). Film 15:29.6, 55,775 frames.
Gemini audited round 2: voice APPROVED (enhanced takes), cut CHANGES; its points are fixed (`review/gemini_cut-audit_check.md`). Next: Gemini's second look at
round 4 (the request is `handoff/to_gemini.md`), then the forensic review in a fresh session, then the 4K master.
Title: "Titan: The 2018 Email the Coast Guard Never Received" (both agreed).

## Done
- Treatment v2, titles and thumbnails approved by the owner (25 DEC); thumbnails remade 26 DEC by Claude and Gemini (`brief.md`).
- Narration v5 final. `claims_check.py`: 104 of 104 confirmed. `vo_lint.py` passes. The recording blocks match `vo.txt` word for word (only "Lockridge" is respelled).
- Fairness pass: 12 of 12 musts and the delta check's 5 are in; the edits made after it (v3 to v5) were read against their claim rows on 27 DEC, nothing found.
- Hearing clips cut list (`scenes/hearing_clips.md`), footage in Drive, record pages (`render_media.sh`; copy in Drive `titan-warned/render-media/pages/`).
- Picture plan for every paragraph: `scenes/picture_plan.md`.

- **3D builds, first version (28 DEC):** `remotion/sub3d.tsx` (the submersible from outside, falling) and `remotion/mailrack.tsx` (the mail log as a post rack with one
  empty slot; originals stay, copies go down, as an email does). Checks: compositions `TwSubCheck`, `TwRackCheck`. Labels and word cues come with the scenes.
  **Still to check:** the submersible's outside shape against the report's own photographs (drawn without them, so ILLUSTRATION and no dimensions).

## Next, in order
1. DONE: the enhanced voice (Kaggle) is in the mix; numbers in `vo/audio_check.md`.
2. DONE: Gemini audio-audit (approved) and cut-audit of round 2.
3. Gemini's second look, the forensic review (`prompts/forensic_review_v1.md`), their points checked. No 4K before the cut is approved.
4. Release day: T75 (the Commandant's final response) and T39 read again; the first film's end screen should point here.

## Open
- The first Titan film (public) shows `stj_aerial` credited to Alick Tsui; it is Meandering Newfoundlander's (CC BY, youtube.com/watch?v=TImOrzteBRI). The
  owner chose on 28 DEC 2026 to leave that live page as it is: don't change it or ask again.
- The API account is on ElevenLabs' free plan (10,000 characters, narration 13,700), so the session can't generate the voice. ElevenLabs says free-plan audio has no
  commercial licence; the owner was told on 27 DEC and may record from another account.
- Branches are stacked: PR #216, #218, #219, then #220 (`claude/project-thread-eyikxa`). Merge in that order.
