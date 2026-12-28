# Titan, the undelivered email: status (28 DEC 2026)

**Blocks 1 and 2 are recorded (28 DEC); block 3 is still to come.** First check: `vo/audio_check.md`, nothing to re-record found so far; the full audio gate is open.
**This needs a session on the "Full" cloud environment** (Drive, the speech model, the record sites). The built-in environment reaches GitHub only: it can dispatch
workflows but can't read their artifacts.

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
1. Takes to Drive `titan-warned/vo/raw/`; `vo_review.py` (medium.en) and `rhotic_check.py` on all three blocks; Resemble Enhance and the A/B check; Gemini `audio-audit`.
2. `vo_timing.py`, `word_align.py`: measured words.
3. Scenes on the measured words, from `scenes/picture_plan.md`.
4. Release day: T75 (the Commandant's final response) and T39 read again; the first film's end screen should point here.

## Open
- The API account is on ElevenLabs' free plan (10,000 characters, narration 13,700), so the session can't generate the voice. ElevenLabs says free-plan audio has no
  commercial licence; the owner was told on 27 DEC and may record from another account.
- Branches are stacked: PR #216, then #218, then this one (`claude/project-thread-6adljp`). Merge in that order.
