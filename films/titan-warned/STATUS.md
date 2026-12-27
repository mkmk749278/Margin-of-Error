# Titan, the undelivered email: status (27 DEC 2026)

**Waiting for: the owner's voice recordings**, blocks 1 to 3 of `vo/vo_blocks.md`, as MP3s in the chat or Drive `titan-warned/vo/`. None there on 27 DEC, 9:40 PM IST.
Block 3 is the version of 26 DEC (new closing lines).

## Done
- Treatment v2, titles and thumbnails approved by the owner (25 DEC); thumbnails remade 26 DEC by Claude and Gemini (`brief.md`).
- Narration v5 final. `claims_check.py`: 104 of 104 confirmed. `vo_lint.py` passes. The recording blocks match `vo.txt` word for word (only "Lockridge" is respelled).
- Fairness pass: 12 of 12 musts and the delta check's 5 are in; the edits made after it (v3 to v5) were read against their claim rows on 27 DEC, nothing found.
- Hearing clips cut list (`scenes/hearing_clips.md`), footage in Drive, record pages (`render_media.sh`; copy in Drive `titan-warned/render-media/pages/`).
- Picture plan for every paragraph: `scenes/picture_plan.md`.

## Next, in order
1. `vo_review.py` on block 1, then 2 and 3; Resemble Enhance and the A/B check; Gemini `audio-audit`.
2. `vo_timing.py`, `word_align.py`: measured words.
3. The 3D submersible and the mail log can be built before the voice; every other scene waits for measured words.
4. Release day: T75 (the Commandant's final response) and T39 read again; the first film's end screen should point here.

## Open
- The API account is on ElevenLabs' free plan (10,000 characters, narration 13,700), so the session can't generate the voice. ElevenLabs says free-plan audio has no
  commercial licence; the owner was told on 27 DEC and may record from another account.
- Work moved to branch `claude/project-thread-sh4jq5`; the earlier branch is PR #216.
