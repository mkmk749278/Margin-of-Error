# Potomac Midair Collision: status and handoff (2026-12-08)


## r3: breaking the page wall (09 DEC 2026)
- **Why:**
  - Gemini's r2 cut-audit was APPROVED, but its note on retention named report-page fatigue.
  - We measured r2 at 54% full-frame pages, with a 59 s run and minute 4 at 80%. That is where the owner stopped
    watching.
  - The owner chose "break the page wall (r3)" (`review/gemini_cut-audit_r2_check.md`).
- **Built:**
  - 24 cutaways in `remotion/scenes/relief.tsx`, from the NTSB overview animation (clip01) and the board meeting
    (clip05), 11 new excerpts in `render_media.sh`.
  - The polish fixes, and the mix patched with 21 cut cues.
  - `slide_audit.py` now gates page share, page runs and the busiest minute (PLAYBOOK §6.8 rule 9).
- **Measured** (`review/picture_gate_r3.md`): 41% pages, longest run 20 s, busiest minute 57%, stillness 0,
  −14.0 LUFS.
- **Next:**
  1. Gemini cut-audit on r3 (handoff pushed on PR #193).
  2. The independent reviews.
  3. The owner's cut gate.

## Sound and the 720p review cuts (08–09 DEC 2026)
- **Sound:** `scenes/cues_gen.py` derives a cue for every visual event from this film's kit. Each cue copies its
  event's frame expression, and no cue lands inside a real recording. Result: 438 cues, 0 uncued gaps over 11 s outside
  the two longest hearing clips. `sound/mix.json` lays the library beds:

  | Act | Beds |
  | --- | --- |
  | I | fx08 |
  | II | fx02, then fx09 as the margin goes below zero |
  | III | fx03, then fx07 |
  | IV | fx04, then fx09 for the profile |
  | V | fx05 |

  The six real recordings play on their timeline frames, unaltered, with the music 14 dB under them (ATC at −15.5 LUFS,
  hearing lines at −15.5). Master −14.00 LUFS, −1.40 dBTP, measured twice (`sound/mix_report.md`). Drive
  `potomac-midair/mix/mix.wav` (the round-1 mix is beside it as `mix_r1.wav`). The voice track was rebuilt from
  `vo/final/` and checked against the committed timeline: 191 sentences and 6 clips on identical frames.
- **Render media** (930 MB, 67 files) is in Drive `potomac-midair/render-media/`. **Runners:** at most 18 at once
  (owner, 08 DEC 2026), in the workflow, CLAUDE.md, PLAYBOOK §10 and the new-film skill.
- **r1** (run 48132981691, 18 blocks, about 23 min): length, loudness and black frames pass. Two gates fail: the slide
  audit (seven dark-card runs over 12 s, the longest 35 s; the first 60 s 45% card) and a 10 s freeze on the open seat
  board (`review/picture_gate_r1.md`).
- **r2:** the runs are broken with records the narration cites, and the freeze gets a playhead with the aircraft
  closing beneath it. Rendering as run 48143126510.
- **Note on the opening's first 60 s:** the card share stays above the script's 25% line by design. Frame 0 is the 3D
  hero (the thumbnail's exhibit, required by 0:07), and 0:33 is the owner's black and silence after the shore camera.
  CLAUDE.md's gate is the three measures (≤ 30% overall, no run over 12 s, a real image by 0:02); the 60 s share is
  recorded in the picture gate as a known deviation with this reason.

## Picture build, phase 4 (08–09 DEC 2026): Acts IV, V and the outro built and checked
- **Act IV** (`scenes/act4.tsx`, 15 scenes; `seats.tsx`): **three seats on one clock**. A three-lane rail (HELICOPTER /
  JET / TOWER, −120 s to impact) rides above the desk from the act chip on. It adds each event on its spoken word,
  opens to the full board on "called … twice … pass" and pulses the lanes on "Neither", with clock labels from Docket
  Exhibit 23-A ("TIMES ARE THE RECORD'S"). Hollow ticks stand for alerts that never sounded: ADS-B In (none approved
  for the CRJ700, p. 175) and the tablet alert. A dashed slot stands for NO SAFETY ALERT. Between the rail beats come
  the transcript pages (t030 "circling" / "for", t033 reply and TCAS rows), findings 26, 28, 23 and 38 (pp. 323–325),
  the visibility study from both seats (stops at 8:47:49, before the CVR impact text), the tower study, p. 117
  "pretty common" and the 18 tones (not 18 separate alerts), and Fig. 24 and pp. 24, 259, 277, 289. The act ends on
  the profile view, "ABOUT 278 FT (85 m)" (p. 23).
- **The signature, the 0.8 s key** (`KeyWave`): the real ATC audio's waveform plays live, then grows to the window
  3.15–4.85 s, where the tower's words sit on their measured times (faster-whisper medium.en: "PASS BEHIND" 3.88–4.18 s).
  A red bar marks the PAT-25 mic key, and the blocked words strike through. The bar is labelled `RECONSTRUCTION · KEY
  PLACED FROM THE NTSB TRANSCRIPT`.
- **Act V** (`scenes/act5.tsx`, 9 scenes): the Chair at the probable-cause vote (c05_board, framed above the name
  placard, role only), probable cause p. 330 in four numbered parts, the contributing factors and p. 343, the Army's
  four layers with its gaps (Army investigation 08 OCT 2026 *as reported by the AP*), what changed (p. 239 restriction,
  Table 11 with 36 → 30 beside the 32 asked for in May 2023), what is still open (11 OF 33, attributed chips, STATUS ·
  PENDING), p. 273, and the sign-off on the route map with Route 4 struck. **Outro:** the 3D desk empties and "MARGIN OF
  ERROR" sits alone; the channel name appears only here.
- **Checked:** tsc clean; stills at every scene and at each fix, looked at, with the rail-label, waveform, footer,
  board-label and Table 11 overlaps fixed and re-rendered; `sync_audit` 0 fails, 948 cues over the film
  (`review/sync_audit_act4.md`, `review/sync_audit_act5.md`); choreography `scenes/choreography/act4.md` (91 cues) and
  `act5.md` (78 cues); claims gate 96/96 (C96, finding 38, added); text floor 0. Highlights from `act4_spec.json`
  (20 phrases) and `act5_spec.json` (15 phrases).
- **Media:** `render_media.sh` adds c01_traffic, c05_board, pages 24 39 239 251 277 289 323 324 325 330 331 343 and the
  transcript pages t030 and t033; `media_manifest.csv` updated.
- **Next:** `cues_gen` (the SFX cue list from every visual event), music from `Music-Library/forensic/`, the mix, then the
  720p review cut on GitHub's runners. The owner asked for 18 runners (08 DEC 2026), so the `max_parallel` cap moves
  15 → 18 with that render. After that come our measured review, the Gemini `cut-audit` and the owner's cut gate.

## Picture build, phase 3 (08 DEC 2026): Act III built and checked
- **Act III** (`scenes/act3.tsx`, 5:53–11:42, 16 scenes): the hero changes mode (`gates.tsx`): the margin column stays
  red at −25 FT (OUR SUM) beside **six gates**, each opening on its spoken number and locking shut on its record line
  (1 · 2013 MOVE ROUTE 4, shut on "stayed"; 2 · THE DATA; 3 · MARK THE CHART, shut after the chart manager's own
  words; 4 · SLOW THE FLOW, shut on the night's 36; 5 · HC POSITION, shut on "reason"; 6 · ADS-B IN, shut on
  "collision", with the 2007 → 29 JAN 2025 rail). Between gates, the record: the NTSB animation's own route map with
  Route 4's segment lit and the 2013 proposal drawn east over I-295 (ILLUSTRATION · AFTER NTSB P. 48), p. 48 (PDF 79),
  Fig. 70 with 4,067 and 348 (PDF 231, 230), ARIA 874 / 0 NMAC (PDF 306), finding 71, Fig. 16 with hotspot 3 ringed
  (PDF 81), PDF 80, the May 2023 memo and Table 10 36 → 32 (PDF 104–105), "too political" always with the OM's
  attribution chip, the TRACON manager and "violated" (PDF 279–280), the SOP (PDF 101), finding 11, 1540 (PDF 100),
  PDF 259, ADS-B In 2007/2008/2012/2018 (PDF 246–247), no regulation (PDF 58), 59 s (PDF 300), the CRJ700 (PDF 175),
  ADS SQTR OFF (PDF 133), finding 55.
- **The three sworn hearing lines** play on the NTSB hearing video (`Hearing` in `gates.tsx`): lip-synced to the audio
  cut (3 s picture pad either side, `render_media.sh` h06_/h08_ excerpts), role-only lower thirds, captions by
  sentence. **The desk placards show names, so each shot is framed on the speaker with the placards outside the crop**
  (fairness_v1: individuals unnamed, role only; the footage is not altered, only framed). The ADS-B answer is heard off
  camera on the Chair's shot, so its lower third reads "ANSWER · … (OFF CAMERA)".
- **Media:** clip06/clip08 are 1.7–2.5 GB; `render_media.sh` reads only the spans with
  `FOOTAGE_SRC=http://127.0.0.1:8099` and `rclone serve http gd:potomac-midair/footage` (seconds, not an hour).
- **Checked:** tsc clean; `sync_audit` 0 fails (`review/sync_audit_act3.md`); choreography `scenes/choreography/act3.md`
  (144 cues); claims gate 95/95; highlights from `act3_spec.json` (44 phrases located; Table 10's row by hand from
  the PDF word boxes, the table's words read out of order).
- **Next:** Act IV (three seats, the 0.8 s signature), Act V, outro; then `cues_gen`, music, the mix, the 720p render.

## Picture build, phase 2 (06 DEC 2026): Act II built and checked
- **Act II** (`scenes/act2.tsx`, 2:14–5:53, 17 scenes): the four layers (`layers.tsx`, ILLUSTRATION), the ceiling in 3D,
  the eye on the NTSB visibility study (clip02), the controller in the NTSB/FAA tower study (clip03), TCAS on the jet;
  the altimeter (ILLUSTRATION), the tolerance stack (PDF p. 152) subtracted on the margin column (20–45 ft, 50 ft;
  5 FT left, −20 FT at the top of the range, OUR SUM), finding 31 (p. 324), three more helicopters (p. 273), 200 vs ~300
  and 278 in 3D, the barometric reference (p. 83), ±100 ft and the route altitudes (p. 274), 75 against ±100 on the
  section, Fig. 71 (523, row lit) and 260 / 49% (p. 274), finding 33, what the pilots believed (p. 84), footnote 62,
  Fig. 63 TA ONLY, TCAS inhibits below 900 ft (p. 62), the TCAS conclusion (p. 300), the column red at −25 FT (OUR SUM).
- **Checked:** stills every 1.5 s over 2:13–5:53, looked at, two fix rounds re-rendered; tsc clean; `sync_audit` 0 fails
  (`review/sync_audit_act2.md`); choreography `scenes/choreography/act2.md` (117 cues); claims gate 95/95; text floor 0.
  Report highlights in `remotion/data/act2_rects.json` from `act2_spec.json` (`scripts/page_phrases.py`).
- **Next:** Act III (six gates), Act IV (three seats, the 0.8 s signature), Act V, outro; then `cues_gen`, music, the mix,
  the 720p render on the runners.

## Picture build, phase 1 (06 DEC 2026): Act I built and checked
- **Remotion workspace:** `films/potomac-midair/remotion/` (`Film.tsx`, composition `Potomac` in `src/Root.tsx`, dev
  `PotomacXCheck`). Render media from `render_media.sh` (NTSB footage excerpts and report pages into
  `public/films/potomac-midair/`, gitignored): needs `scripts/gdrive_pull.sh potomac-midair/footage films/potomac-midair/assets/footage`
  (clips 01–04 are enough for Act I; the hearing videos 05–10 are 1–2.5 GB each) and the report PDF
  (`assets/records/AIR2602.pdf`, the claims.csv URL).
- **Hero:** `xsection3d.tsx`, the NTSB's Fig. 72 rebuilt in 3D to its own geometry (3° PAPI path, ~275 ft over the east
  bank at ~4,220 ft from the threshold, the 200 ft ceiling, the corridor), labelled RECONSTRUCTION · AFTER NTSB FIG. 72 ·
  VERTICAL SCALE ×10; overlays in `hero.tsx` (projected labels, the bracket, the margin column).
- **Act I** (`scenes/act1.tsx`, 0:00–2:14): the cold open (3D from frame 0, the real Fig. 72 legible on "drawing", the
  bracket on "seventy-five"), the NTSB animation (date, aircraft, routes, runway change, the released advisory and the
  visual-separation text plate), the shore camera cut before the flash (owner, 03 DEC), black, the empty river, finding 31
  (LESS THAN ZERO · OUR SUM · NTSB FIGURES), Fig. 70 with 4,067, the margin column, report p. 77 (PDF 108), 278 ft.
- **Checked:** stills at 1 fps over 0:00–0:45 and every 1.5 s to 2:16, looked at; tsc clean; `sync_audit` 0 fails
  (`review/sync_audit_act1.md`; word-keyed desk-camera steps in `remotion/beats.ts` from `scenes/beats_gen.py`);
  choreography table `scenes/choreography/act1.md` (69 scene cues); claims gate 95/95; text floor 0.
- **Next:** Act II (the four layers, the stack-up on the margin column, Fig. 71, Fig. 63), Act III (six gates), Act IV
  (three seats, the 0.8 s signature), Act V, outro; then `cues_gen`, music and the mix, the 720p render on the runners.



Read this first in a new session, then `CLAUDE.md`, `treatment.md` (v2, approved) and PLAYBOOK §17.4 (the reach slate).

## Done
- **Case and direction (owner, 02 DEC):** reach slate, Potomac first, Key Bridge second; 14–18 min until 1,000 subs
  (`docs/research/2026-12-02_reach_and_content_review.md`).
- **Owner gate passed 02 DEC:** treatment v2 (about 14:45), title and three thumbnails. **Promise locked:** "The NTSB's
  own record shows the FAA routed helicopters about 75 feet under a runway approach, logged 4,067 encounters over seven
  years, and turned down the fixes."
  - Main: *Potomac Midair Collision: A Margin of 75 Feet* + `thumb_a_75ft_1280.jpg`; challengers *…4,067 Encounters
    in Seven Years* (`thumb_b`; was "Before the Crash", owner 03 DEC) and *…Inside the NTSB Final Report* (`thumb_c`, "TOO POLITICAL"). Finished JPGs in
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
2. **Narration v2: reviewed, waiting on the owner (03 DEC).** The opening was approved by the owner. The full narration went
   through three independent reviews on v1, each checked in `review/`: the audience panel, the Gemini
   narration-review and the fairness pass at max. v2 applies them: about 17:00, `vo_lint` passes, C01–C92 all
   confirmed. Sent to the owner with the recording blocks (`vo/vo_blocks.md`) and three choices: crew voice (O1),
   challenger 1 title (O3), "TOO POLITICAL" thumbnail (O2). **Owner, 03 DEC: crew voice played once, as released, with the fairness conditions; challenger 1 is now "…4,067 Encounters in Seven Years"; "TOO POLITICAL" kept with the three conditions (visible quotation marks, attributed in the description's first three lines, paid at gate 4).** After approval: audio (Marcus), then the hearing-clips
   pass (3–5 sworn lines, the FAA's own testimony as right of reply; check the chart manager's exact words, F12).
2a. **Audio: LOCKED (03 DEC, Claude and Gemini by the owner's rule).** Gemini audio-audit round 3: APPROVED. The final
   takes are in Drive `vo/final/`. Three patches are in-context re-takes with no pitch processing (`review/audio_check.md`,
   `review/gemini_audio-audit_r3_check.md`). Timing chain on the locked takes: film 16:21.1 before the ATC clips, words
   measured.
2b. **Real audio placed (03 DEC).** Six clips in `script/holds.json`, each cut on measured silences: three released ATC
   calls (NTSB animation clip04) and three sworn hearing lines (NTSB hearing video, public domain): the chart office
   manager's own words replace our paraphrase (F12 resolved, C93); the FAA acting COO "some things that we missed…
   Not intentionally" after our sentence (C94); the Chair's ADS-B In question and "Yes, ma'am" replace our summary
   (C95; C84 note: the report names the acting deputy COO, the transcript shows the acting COO answering). Speakers
   on screen by public role only. Film **17:02.1**, words re-measured, claims gate 95/95. Clip loudness differs
   (−20 to −27 LUFS): levelled at the mix. **Next:** exhibits, hero builds and choreography.

3. **Hero builds in parallel:** the 3D cross-section to Fig. 72, the margin column (Act II) that turns into six gates
   (Act III), the three-seat Act IV.
4. **C23** ("11 of 33 unacceptable", SEP 2026): the NTSB's own grades weren't found online; say it attributed, re-check
   NTSB CAROL at the fresh-facts gate. **C24** (ADS-B In, not yet law) also re-checked then.

## Fairness locks (never drop)
"Too political" only as the account of the tower's operations manager **at the time of the collision** (C05, C60),
with the second account and the NTSB's "violated their established review process" (C81); 2013 **replies** always
with "no documentation" (C39); the NOV 2024 ADS-B reply is about air tours (C18), never tied to flight 5342; no "18
alerts" and no "its tone" (C37, C88); probable cause and contributing factors always whole and in the NTSB's order
(C16, C17, C89); ADS-B In always with Congress's 2012/2018 history and "none approved for the CRJ700, none required"
(C83, C85); never "blame" (p. 419); no victims' faces, no re-voiced audio; the crew's voice only as the owner decides.

## Housekeeping
- Branches `ccr-37853296-nnthet`, `potomac-fairness-v1`, `ccr-479e707e-ymhqqx` and `ccr-a49ee005-ntdmnk` (this session) can be deleted once merged.

## Owner reminders
- None open. (The Drive OAuth client of our own was set up on 06 DEC 2026; uploads are no longer throttled.)

## Cut approved (09 DEC 2026)
- r4: Gemini APPROVED (five optional leads checked: two fixed in r5, `review/gemini_cut-audit_r4_check.md`).
- r5 (`potomac-midair_review_r5_720p.mp4`): Gemini APPROVED (`review/gemini_cut-audit_r5.md`); picture gate `review/picture_gate_r5.md`.
- **Owner approved the cut, 09 DEC 2026 11:16 IST, and asked for the 4K master on 18 runners.** No further edits to the cut.
- 4K master: run 48238798970 (scale 2, 18 runners), → Drive `potomac-midair/renders/potomac-midair_master_4k.mp4`.
- Forensic review (§14.4) of r5: started, then cancelled by the owner (09 DEC 11:50 IST): facts were checked at max before the
  narration was final (claims_check passes), fairness pass done; the session was archived with no findings written.
- **4K master done (09 DEC 2026):** run 48238798970, Drive `potomac-midair/renders/potomac-midair_master_4k.mp4`
  (2,107,952,882 bytes, 3840×2160, 60 fps, 1022.15 s, −14.0 LUFS); checked at full size, 0 still runs.
- **YouTube package:** `youtube/package.md` (titles, thumbnails A–C, description with chapters and sources, tags,
  pinned comment, Studio checklist, release window, predicted outcome), `youtube/potomac-midair.en.srt` (293 cues).
  Next: release (owner), then the three Shorts doors one a day.
