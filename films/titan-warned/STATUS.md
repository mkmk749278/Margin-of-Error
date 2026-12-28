# Titan, the undelivered email: status (28 DEC 2026)

**The first 720p cut is rendering** (run 52243073252, picture on commit 57ae8e9, the raw voice in the mix). Film 15:31.2, 55,875 frames.
Voice: all three blocks passed `vo_review.py` (99.7%, 99.8%, 100%) and `rhotic_check.py`, no re-takes. All five acts, the bridge and the sound mix are built.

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
1. Voice enhancement: Modal is over its spend limit, so it runs on Kaggle (`tools/kaggle/enhance.py`, private). Then the A/B check (PLAYBOOK §7.7a). A changed voice
   only needs `mix_film.py` again and a remux: the picture stands on the same word times.
2. Gemini `audio-audit` (asked 28 DEC): `gemini_handoff.sh pull titan-warned`, then `review/gemini_audio-audit_check.md`.
3. Review the cut (`/review-cut`: slide, stillness, sync, frames against the audio), fix, round 2, Gemini `cut-audit`, the forensic review. No 4K before the cut is approved.
4. Release day: T75 (the Commandant's final response) and T39 read again; the first film's end screen should point here.

## Open
- The API account is on ElevenLabs' free plan (10,000 characters, narration 13,700), so the session can't generate the voice. ElevenLabs says free-plan audio has no
  commercial licence; the owner was told on 27 DEC and may record from another account.
- Branches are stacked: PR #216, #218, #219, then #220 (`claude/project-thread-eyikxa`). Merge in that order.
