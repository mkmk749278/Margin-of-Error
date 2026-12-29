# Titan, the undelivered email: status (28 DEC 2026)

**30 DEC 2026, 1 AM IST: PUBLIC** since 12:30 AM IST (29 DEC, 19:00 UTC), https://youtu.be/fMBsZo8cvIA. Captions, thumbnail and playlist checked; opening comment posted and pinned; end screen saved (first Titan film at right, Subscribe below it, from 11:30, chart clear); Test & Compare running with the three title-and-thumbnail pairs. Next: the 48-hour reach read (31 DEC 19:00 UTC), then the Shorts from the treatment's plan.

**29 DEC 2026, 7:30 AM IST: cut approved by Gemini and Claude; 4K master DONE and measured** (`review/master_v6_4k.md`), `titan-warned_v6_4k.mp4`, 11:40. Uploaded private and scheduled for 29 DEC 2026, 19:00 UTC (moved from 31 DEC by the owner) (https://youtu.be/fMBsZo8cvIA; the owner left the date to us, 29 DEC). Date read from Analytics: the first Titan film had 3 views on its release day and took off two weeks later from the home feed, so an early start matters more than the slot. T75 and T39 are not said or shown in v6, so nothing waits on them. Left: the 48-hour read, the Shorts. Checks: `review/gemini_cut-audit_r4_check.md`, `review/fallback_cut_r4.md`.

**29 DEC 2026, 12:05 AM IST: round 4 of the 720p cut** (`titan-warned_v6_720p_r4.mp4`, 11:39, 41,966 frames). Both reviews of round 3 are answered in `review/forensic_v6_r3_check.md`; one clause was cut out of
sentence 139 (no re-take), about 30 shots rebuilt, the room under the witnesses at -42 dB, 127 of 127 claims confirmed, fairness `review/fairness_v6_r4.md` (nothing MUST), fresh listener PASS on the final words.
- Next: measured review of r4, Gemini `cut-audit` round 4, then the 4K master, package (`youtube/package.md`; chapters and captions against the final cut), merge. The release date is the owner's word.
- Enhanced voice in the master mix since 29 DEC (Gemini heard both; `vo/audio_check.md`).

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
