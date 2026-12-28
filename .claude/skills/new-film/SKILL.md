---
name: new-film
description: Make a Margin of Error forensic film from a slate case or the owner's idea - case sheet, research (what everyone says vs the record, our edge), the treatment with its beat sheet (owner approves), facts, fairness, narration (owner approves), channel-voice audio (Marcus) (owner approves), exhibits, word-level choreography, GitHub renders, sound, the 720p cut, independent reviews (owner approves), the 4K master, the YouTube package, release. Stops for the owner at each gate.
---

# New film

Rules: `CLAUDE.md`. Each step in full: `docs/PLAYBOOK.md` §3a, the acts in §5. `high`/`xhigh` effort for building,
`max` for facts, fairness and final reviews. Every step has a creative question; the obvious answer is the floor.
Only finished work goes to the owner. At session start: unmerged branches check (§3).

**Phase A: find the case**
1. **Case** → `films/<slug>/brief.md`: the case sheet (decision · failure mode · smoking-gun document · target
   length, argued from the story: §5), **the demand sheet** (the case name as US/UK viewers type it, the 3–5 biggest
   videos on it, the news hook; no searched name and no big neighbour, the case waits: §3a step 1) and the package
   made first (30+ title variants, the promise in one sentence; three thumbnail concepts → Gemini `thumbnail` handoff →
   remove the mark, check, 1280×720, 168 px test: §13.3); rank the variants with `scripts/title_lint.py` (§13.2). The slate's fact flags: §17.3; the 2026 candidates and the final-report kit: §17.4.
2. **Research** → `research/landscape.md`: what everyone says (news, statements, regulator releases, the 3–5
   strongest films and what their comments say they missed), what the record says (draft `claims.csv` as you go),
   **our edge in one sentence**, what exhibits exist and their licence, and the human through-line the record offers
   (one person in a public role, §5). No edge or no dated decision: the case waits.

**Phase B: decide everything**
3. **Treatment** → `treatment.md`: logline, the margin in one line, 3+ angles / cold opens / sign-offs, the viewers'
   real questions, the beat sheet (time · act · Q · turn · exhibit + record id · sound · bed; the 0:07 confirm, the
   0:30 hook, the 2:30 question, the minute-3 and minute-6 re-hooks marked; each beat earns its minutes, so the run
   time is argued here), 2–3 signature moments
   in full, hero builds, fairness flags, what was cut; **the locked promise at the top** (main title-and-thumbnail
   pair + 2 challengers sharing one promise, as finished images, §3a step 3); **the Shorts plan** (2–3 doors, §13.5).
   Independent treatment review (§14.5, new session, no repo) → `review/treatment_review_vN.md` → fixes.
   **[owner approves the treatment, the title and the thumbnails]** The same day: Gemini `media-scout`.

**Phase C: words; pictures start in parallel**
4. **Facts:** `/fact-check` on everything the treatment claims.
5. **Narration** → `script/vo.txt`, `script/screenplay.md` (TIME | AUDIO | VISUAL | Q): **the opening (0:00–0:45)
   first, through the promise check** (§5.1: sentence 1 confirms the thumbnail), then the rest; creative pass, lean-in test,
   `vo_lint.py`, `/fairness-pass`, audience review (§7.8), **the cold-listener test on the final words (§7.4a;
   `listener_gate.py` refuses the recording blocks without it)** → `script/narration.md` with SendUserFile and the recording
   blocks in the chat. **[owner approves the narration]**
   In parallel from treatment approval: `/source-exhibits`, owner fetch requests, reference sheets, hero builds in stills (the hero object in 3D from the record's dimensions, and a contact sheet of every photograph and figure in the record, §6.8).
6. **Audio** (never before the opening is verified and the narration approved): `vo_blocks.py` → recording blocks to
   the chat → the owner's takes from the ElevenLabs app into Drive `<slug>/vo/raw/` (or `tts_elevenlabs.py --blocks 1`
   first when the API has credits) → `vo_review.py` and listen → `modal-enhance.yml` (Resemble) → the A/B check and
   the Gemini `audio-audit` with the MP3 copies (§7.7a) → the chosen take. Then `vo_timing.py` → `film_timing.py` →
   `word_align.py`. **[Claude and Gemini approve the audio; tell the owner (PLAYBOOK §3a step 6)]**

**Phase D: the picture**
7. **Exhibits and footage** (`/source-exhibits`): the record first; recordings from the scout downloaded whole by
   one Termux line and cut by us; every file looked at and logged.
8. **Choreography** (`/choreograph`): scene handoffs, code, stills at every cue, `sync_audit.py`, the sentence pass.
9. **Render** (`/parallel-render`): 720p first, at most 18 runners (owner, 08 DEC 2026) (check what is already running).
10. **Sound** (PLAYBOOK §12): library beds per act, cues exported from the picture, `mix_film.py`, −14 LUFS / −1 dBTP.

**Phase E: review and finish**
Before release: the catalogue distinctness audit (§14.2a) and the method statement in the description (§13.4).
11. **720p cut:** `/review-cut` until a round finds nothing; to Drive.
12. **Independent reviews:** the viewer review (§14.5) and the forensic review (§14.4, `prompts/forensic_review_v1.md`);
    every point checked (§14.3) → fixes → `_check.md` with outcomes to the owner. **[owner approves the cut]**
    Then nobody edits it.
13. **4K master** once (`/parallel-render`, scale 2).
14. **Package and release** (`/deliver`): the thumbnails made at step 1; the Shorts doors one a day after the film
    is public, each with the related link; **the 48-hour reach read** and its fixes (§13.6).
After the film: each lesson into the rule it belongs to, with its reason (§16).
