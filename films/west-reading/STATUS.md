# West Reading: status and handoff (23 DEC 2026)

**28 DEC 2026, owner's decision: REWRITE THE NARRATION BEFORE RELEASE, after the second Titan film.** Don't publish the finished 4K master. One new full recording; picture and master are rebuilt to it.
Why: it opens on a crack, a fitting and a limit before saying a factory exploded; the middle loses a first-time listener. Test the new script first (PLAYBOOK §7.4a).

**29 DEC 2026: narration v3 FINAL, listener and Gemini reviews on file, recording blocks sent to the owner** (`vo/vo_blocks.md`) (`script/narration.md`, `review/fairness_v3_check.md`). Everything timed to v2 (vo/, scenes/, remotion beats, the 4K) is superseded. Next: the owner's four takes (`rhotic_check.py` and `vo_review.py` on each, cut the lead-ins off blocks 2-4), then a new beat sheet and the picture rebuilt.

## RESUMED by the owner, 23 DEC 2026 (late evening IST): full production
- **Round 7 (720p) was approved by the owner, 24 DEC 2026: no more edits to the cut**, 14:51.4 (run 51471590529, three blocks over round 6): Drive `west-reading/renders/west-reading_r7_720p.mp4`. It carries every
  confirmed point of the independent forensic review (`review/forensic_review_r5_720p_check.md`); round 5 passed every measurement.
- Round 6 passed every measurement (`review/picture_gate_r6.md`). **The 4K master is done and checked** (24 DEC 2026, run 51516793395): Drive `west-reading/renders/west-reading_master_4k.mp4`, 2.03 GB.
- `youtube/package.md` and the SRT are drafted, with the approved title as the main one.
- Still the owner's to approve: sending the right-of-reply notes, the release date.
- **Owner, 25 DEC 2026: West Reading is scheduled later; work moved to the next film** (`films/titan-warned`). Re-check the PUC docket and send the notes about
  7 days before whatever date is chosen.
- `public/films/west-reading/clips/` needs the board clips from Drive `west-reading/clips`.

## The earlier pause, 23 DEC 2026: where it stopped
- **Done:** picture complete (0:00–14:45), sync audit 0 of 161 failing, sound mixed (−14.0 LUFS, −1.4 dBTP; Drive
  `west-reading/mix/mix.wav`), media in Drive `west-reading/render-media/`.
- **720p round 1 is rendered** (run 51279863107, finished 23 DEC 2026 after the pause; joined without errors): Drive
  `west-reading/renders/west-reading_r1_720p.mp4`.
- **Not done:** nobody has reviewed the cut. The page share and minute 6 were never re-measured after the last
  three footage beats; 414 of the 884 word cues are generated camera accents (PLAYBOOK §16).
- **Next action on resume:** `/review-cut` on that file; then fill `handoff/to_gemini.md` with the Drive link and
  push the cut audit; independent reviews; the owner's approval; 4K.
- **Waiting for the owner:** the right-of-reply drafts (`youtube/right_of_reply.md`; nothing has been sent) and a release
  date. Re-check the PUC docket before release.
- **Also stopped:** the Bering Air 24-hour read (it was due 23 DEC, 8:00 PM IST). Run a full reach read on resume.

---

Read this first in a new session, then `CLAUDE.md`, `brief.md`, `treatment.md` and `script/narration.md`.

## Gates passed
- Treatment v2, title "Chocolate Factory" and three thumbnails approved by the owner (22 DEC 2026).
- Narration v2 approved by the owner (22 DEC 2026); right of reply YES (notes to UGI, R.M. Palmer and the PA PUC about
  7 days before release; drafts to the owner first; "we asked" in the description).
- **Audio approved** (Claude and Gemini, 23 DEC 2026): masters in Drive `west-reading/vo/final/` (block 1 enhanced;
  block 2 enhanced with the "Reading firefighters" re-take spliced). `vo/audio_check.md`, `review/gemini_audio-audit_check.md`.

## Timing (done)
`vo/timing.json`: 14:45.4, 161 sentences, 2,442 words measured (word_align) and 28 fixed by Whisper word times
(`vo/word_fix.json`). Holds in `script/holds.json` (9). Open loop 300.8 s (promise sentence 9, reveal "There is a
second record."). Rebuild: `scripts/vo_timing.py` → `film_timing.py` → `word_align.py` → `word_fix.py` (takes linked in
`films/west-reading/assets/vo/takes/`, gitignored).

## Picture (in progress)
- `render_media.sh` rebuilds `public/films/west-reading/` from the NTSB report and the PUC complaint (both public domain).
- `remotion/tee3d.tsx`: the hero, the Cherry Street section in inches from the record (W71–W74); RECONSTRUCTION always.
- `remotion/scenes/open.tsx`: **the cold open, 0:00–1:00, built and checked one frame a second** (two rounds).
  Fixed in round 2: brackets now inside an svg (BracketLock is an SVG group); the 100°F spec lands fixed (no roll);
  place and date chips off Fig. 11's own labels; both tees framed; the method shot reads three different pages
  (cover, complaint with ALLEGATION, p. 50's 2002 bulletin highlighted on "warnings"); section tags 1.5.1 and 1.7.1.
- **Slot to fill:** sentence 7 ("A crewmember recalled...") shows Fig. 3 until the NTSB board-meeting spans arrive
  (`research/board_meeting_spans.md`; the phone's fetch_media job has been stuck in running/ since 22 DEC 18:21 IST,
  fetch_clip waits behind it; the owner chose not to stop it).
- `remotion/scenes/act1.tsx`: **Act I, 1:00–2:08, built and checked one frame a second** (Fig. 4 with the NTSB timeline
  clock, Fig. 12, page 23's alarm line, the explosion as a red clock on the void (never pictured), Fig. 10, the 3D question).
- `remotion/scenes/act2a.tsx`: **Act II part A, 2:08–4:00, built and checked** (the street layer by layer on the hero:
  1911 steel, 1982 plastic inside, the tee, Palmer's pipes, 23 in / 15 in; the 16 FEB 2021 survey on Fig. 4; the new tee,
  the cap, 53 psig; Fig. 5; the soap test; Figs. 14, 16, 15; the 100°F scale with no level on it; the three drivers).
  Check in the 720p cut: frame 11400 rendered blank in the still pass (neighbours fine).
- `remotion/scenes/act2b.tsx`: **Act II part B, 4:00–5:00, built and checked** (Fig. 7; PIR p. 75 in two pushes with the
  1998/2002/2007 bar; p. 76 the risk-model line; p. 78 the caps and "not the only material failure risk").
- `remotion/scenes/act3.tsx`: **Act III, 5:00–7:20, built and checked** (the 2021 dig; p. 78 crewmember; the unseen pipe;
  p. 17 PA One Call; p. 78 procedure finding; the street going dark; the complaint p. 1, ¶ 25, ¶ 29, ¶ 176 with the T3
  label; the mediation order caption; p. 65 with the JUN 2023 → 23 APR 2024 bar and the stated reason (T6); p. 92).
- `remotion/scenes/act4a.tsx`: **Act IV part A, 7:14–9:10, built and checked** (T1/T2 scale: +27–40°F bracket beside it,
  nothing plotted to 100°F; 237°F on its own inset per Palmer; p. 71 "limited capacity"; the flare; p. 72 driver; the patch
  reconstruction; Fig. 17 with "not determined"; p. 72 Palmer records; heat tape ruled out; Building 1 tee on Fig. 4).
- `remotion/scenes/act4b.tsx`: **Act IV part B, 9:10–11:14, built and checked** (p. 71 main crack and "rarely, if ever";
  the retired tee cracks and loses its cap on the hero; the marker ball collapses; no number, "significantly elevated";
  the gas path; p. 33 ignition undetermined; p. 24 fire; p. 25 valves with a 4:55→6:15 bar; finding 21).
- `remotion/scenes/act5.tsx`: **Act V, 11:14–14:45, built and checked** (probable cause p. viii–ix, clauses alike; p. 62
  CEO and employees; p. 63 Palmer's changes and P-25-18; p. 49 OSHA with the $44,483 counter and the settlement; PUC
  complaint p. 35 as allegations, pending, in mediation; the back page's no-fault line and 49 U.S.C. 1154(b); the Federal
  Register bulletin in three pushes; Table 3; UGI's steam search counters; the rated 100°F, no reading; the outro).
  `remotion/film_frames.ts` holds FILM_FRAMES so scenes can import it without a cycle.
- **Picture complete, 0:00–14:45.** Next: the board-meeting clips into sentence 7 when the phone job lands; then
  music and SFX, choreography tables, sync_audit / slide_audit, and the 720p render on the runners per the treatment's beat
  sheet and its "Screen text after fairness v1" (T1–T14); SI beside every unit; then sound, the 720p cut, slide_audit.

## Gates on the full picture (23 DEC, 10:45 AM IST)
- **slide_audit (1 fps stills joined):** cards 29% (pass) but card runs 48 s at 1:53 and 36 s at 3:24, first minute 32%;
  pages 60% (gate 45%), longest page run 83 s at 10:44–12:07, minutes 11–13 at 97–100%. Fix 1 done: the hero's soil cut is
  now a lit clay texture with a key light (the 3D shots no longer read as dark cards; re-measure). Fix 2 waits on the
  board-meeting clips (`20261223_0942_west-reading_fetch_clip.json`, worker stopped about 9:49 AM IST; owner asked to
  restart): cut them into Act IV/V between the pages (126 probable cause, 140–145 recommendations) to break the runs.
- **sync_audit:** r1 128/161 fail, r2 125/161 (466 cues). `Doc` highlights now take `steps: [wf(...)]` (and `pitch` in
  points for small type): the highlight is cut into its printed lines, each landing on its word. Acts IV–V docs have
  steps; next: steps on Acts I–III docs, camera keys and pins on words in the 3D shots, numbers with no cue (27 rows),
  until no stretch over 1.5 s. Choreography tables in `scenes/choreography/` still to write.

## Footage in (23 DEC, about 12:30 PM IST)
- The phone delivered the five board-meeting spans (Drive `west-reading/clips`). Four are used (`render_media.sh` encodes them
  into `clips/`; `media_manifest.csv` rows): the chair, the full dais, the staff table, and the staff slides' photographs (the
  steam pipe close-up, the 2021 tee, the collapsed and exemplar balls). The text-only slide span is not used.
- `remotion/scenes/footage.tsx`: 25 overlay beats on whole sentences (footage and lit 3D), drawn over the document scenes.
  The 3D beats before the failure show the fitting intact. Slide audit r3: cards 3% (pass), longest card run 12 s (pass),
  pages 46%, longest page run 21 s, minute 6 at 88%. Three more Act III beats (72, 74, 77) and a longer chair beat at 126–127
  were added after r3: re-measure on the 720p cut.
- **Before the runners render:** upload `public/films/west-reading/` (or run `render_media.sh` and upload) to Drive
  `west-reading/render-media`; the workflow pulls it from there.
