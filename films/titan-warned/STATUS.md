# Titan, the undelivered email: status (28 DEC 2026)

**28 DEC 2026, 9:00 PM IST: the voice is complete.** Block 1, then `retake_v6_A` and `retake_v6_B` (both American by `rhotic_check`: 1,796 Hz / 77% and 1,766 Hz / 89%; words 100% and 99.8%),
then block 2 from "On June eighteenth". Joined with 0.7 s at the first joint; every piece within 0.6 dB, gain-matched. The film is 11:30 (41,423 frames), timed on this voice; 0 of 150 sentences fail the cue audit.
- The accent slipped twice on the long re-take and held on both short pieces that opened with the film's first lines and `[American accent]` (PLAYBOOK §7.7a).
- Enhancement on Kaggle is pending; until then the mix uses the raw takes. `enhanced_vo.py` keeps every word on its frame, so the picture doesn't change.
- 720p round 1: `review/r1_v6_measured.md`. Round 2: `titan-warned_v6_720p_r2.mp4`.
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
