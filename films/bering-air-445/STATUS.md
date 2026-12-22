# Bering Air 445: status and handoff (20 DEC 2026, 17:35 IST)

Read this first in a new session, then `CLAUDE.md`, `brief.md` and the playbook parts it names.

## Where the channel stands (20 DEC 2026)
- 8 subscribers, 249 watch hours. Titan is the only long film the home feed pushed (1,876 of 2,117 views from Browse,
  51% viewed); Potomac drew 1 view in 11 days. Why, and the demand for 16 cases:
  `docs/research/2026-12-20_demand_scan.md`. Analytics now reads with the channel token.
- **Owner's decisions today:** next film **Bering Air 445**; rescue Potomac (Shorts + concrete title).

## Done today
- **Potomac rescue:**
  - Title changed by API to "Potomac Midair Collision: The Black Hawk's Altimeter Likely Read 100 Feet Low".
  - Three Shorts built on the runners (`.github/workflows/shorts-build.yml`), checked (captions, covers, −13.5/−13.6 LUFS)
    and scheduled: PM1 https://youtu.be/-R6mOrbxQY4 (20 DEC 17:00 UTC), PM2 https://youtu.be/YpnbEwYiKhE (21 DEC),
    PM3 https://youtu.be/kX50oyVTE3k (22 DEC). Sheet: `films/shorts_upload.md`.
  - **Owner to do:** Studio → each Short → Related video → the Potomac film (not in the API).
- **Bering Air 445:** `brief.md` (case sheet, demand, promise, three title/thumbnail pairs, fairness flags incl. the
  pending wrongful-death suits), 32 titles in `youtube/title_variants.txt`, `claims.csv` C01–C09 (gate passes),
  `handoff/to_gemini.md` = the **thumbnail** request, filled, not yet pushed.
- Tooling: `scripts/demand_scan.py` (the demand gate, measured); `gdrive_pull.sh` takes `GDRIVE_INCLUDE=<file>`;
  `Short.tsx` joins spelled acronyms across longer pauses and a trailing 's.
- Drive login re-minted by the owner (new client, GitHub secrets saved; Claude environment variables pasted after this
  session started, so this session never saw them).

## Done in the second session (20 DEC 2026, PR #206 open)
- **Drive:** this session's `GDRIVE_RCLONE_TOKEN` arrived cut (73 chars, no refresh token); the GitHub secrets work
  (drive-check passed). New `.github/workflows/drive-ops.yml` (PR #205, merged) runs radar and Gemini handoff steps on
  a runner; dispatch it with `gh api ... dispatches -f ref=<branch>`. **Owner: re-paste the three Drive lines into the
  Claude environment** before the next session.
- Radar read and our dated line pushed (Gemini still had "repackage or pause" open; closed as decided).
- **Gemini:** one request on Drive carrying `research` (docket items, rival transcripts, both sides' responses, USCG
  footage) and the `thumbnail` task (one `to_gemini.md` per film: a second push replaces the first, PLAYBOOK §14.6).
  Emails sent 15:14 and 15:20 IST. Wake-ups land on PR #206.
- `claims.csv` C10–C30 from AIR-26-05 (gate passes, 30 confirmed). `research/landscape.md` (rivals via the API, top
  comments, edge). `treatment.md` v1: "the audit nobody ran", 16:00, three signature moments, three hero builds,
  three Shorts doors.
- Independent treatment review running in a no-repo session (`review/treatment_review_packet_v1.md`).

- **Gemini research and thumbnails back and checked** (`review/gemini_research_check.md`, `review/gemini_thumbnail_check.md`):
  no rival film tells the 1989–2024 chain; claims C31–C42; thumbnails A, B, C v2 finished in `youtube/thumbnails/`
  (`thumb_finish.py` now finds the mark on 2560×1440). Treatment v2 after the independent review.
- **Owner approved treatment v2, title and thumbnails (20 DEC 2026, ~16:25 IST).**
- Gemini `media-scout` pushed 16:30 IST (wake-up on PR #206; Gemini may save without commenting: check
  `drive-ops handoff-status`). Fact-check at max running in session `session_014NUgNjcRosLTHCPuB1iwEe`, pushing to
  branch `claude/bering-factcheck-r1` (owner may delete it after it is folded in).
- Cowork request r1 written (`scenes/cowork_request_r1.md`: docket files, CAROL letters, KTOO, USCG photo), given to the owner.

## Done later in the second session (17:35 IST)
- Gemini media-scout checked (`review/gemini_media-scout_check.md`): DVIDS 996283 (4K Jayhawk exercise) and 9497959
  (HC-130J still) fetched in the cloud and kept; the Chefornak rescue (living survivors) and the Kivalina clip rejected;
  the St. Mary's NTSB briefing left out (another crash). `media_manifest.csv` started. DVIDS files are in `assets/` of
  this container only; they re-download from the URLs in the manifest.
- Fact-check r1 (fresh session, max) merged: claims C01–C95, gate passes. All 20 items confirmed by us
  (`review/factcheck_r1_check.md`) and applied: **treatment v3**. The promise's wording changed ("within limits",
  "a required record inspectors could audit"); titles and thumbnails unchanged.
- Gemini research round 2 pushed (the docket and the Coast Guard wreck photo are the parts still open; the CAROL
  letters and Bering Air's response are now settled by the fact-check).
- Owner's Termux line sent: 8 YouTube videos + 4 Commons stills to Drive `bering-air-445/footage/`.

## Progress (00:40 IST, 22 DEC 2026)
- All five acts built on the film clock (`remotion/film.tsx`, composition BeringFilm): open, act1, act2, act3, act4,
  act5. `sync_audit.py` passes 171/171 (open's sentences 0, 2, 6, 7, 8 fixed). Act V stills reviewed; choreography
  tables in `scenes/choreography/`.
- Sound: `sound/cues.json` (244 cues exported from the picture by `sound/export_cues.ts`), `sound/mix.json`
  (library tracks act by act). The mix is built on a runner (drive-ops op `mix`: `sound/vo_build.sh` rebuilds
  film_vo.wav from Drive's enhanced takes, bit-identical) and lands in Drive `<slug>/mix`.
- Render media refreshed on Drive (Act V pages). Next: the full 720p cut on the runners, slide_audit, review.

## Next, in order (09:50 AM IST, 22 DEC 2026)
- Done: picture, sound mix, Gemini cut audits r1–r2 (each point checked, `review/gemini_cut-audit_r2_check.md`),
  picture gates r1–r3 (`review/picture_r3.md`). **The owner approved the 720p cut r3b on 22 DEC 2026**
  (Drive 1pkhNlcKlcb1Z3kp9Gmsv39ovW4ofu-p7). The cut is locked: no more edits.
1. Done (22 DEC): 4K master checked against r3b (`review/picture_r3.md`), Drive 1hQEEhahT4L3mWgyIpSRNxnYP6I-Vr8td;
   YouTube package final (`youtube/package.md`); S55 closed with the dated wording (`youtube/cowork_s55.md`).
2. Done (22 DEC): film uploaded, public 22 DEC 14:30 UTC (8 PM IST): https://youtu.be/1v6zuznqtXg. Shorts doors scheduled
   23/24/25 DEC 17:00 UTC (`films/shorts_upload.md`). Owner: Test & Compare, the pinned comment at 8 PM IST, Related video on each Short.
3. Re-apply the location once public; the 24 h read, the 48-hour reach read, 7 d and 28 d. Was: Release, Shorts doors one a day, the 48-hour reach read.

## Earlier plan (11:30 IST, 21 DEC 2026)
- Done: **audio approved** (Claude's measurements + Gemini audio-audit r4 APPROVED). Block 1's tail re-taken twice (the
  first re-take stayed British RP, caught by Gemini and confirmed by the new `scripts/rhotic_check.py`); take b with
  American lead-in, enhanced, joined to b01_enh at 456.25 s / take b 50.71 s (`assets/bering-air-445/vo/enhanced/
  bering-air-445_vo_b01_final_enh.wav`, 543.8 s). Timing chain run: `script/acts.txt`, `blocks_performance.md`,
  `holds.json` (7 holds), vo_timing, film_timing, word_align, word_fix (14 words measured and fixed).
  **Film 16:05.5**; acts at 0:00, 1:34, 3:32, 10:19, 12:43; open loop 249.5 s (window 90-330).
1. Hero builds and exhibits to the locked timeline: the Caravan in 3D, the airspeed tape with the AOA trace, the
   Table 3 ledger (Att 16), the four letters; docket PDFs in `assets/bering-air-445/records/`.
2. Word-level choreography (`/choreograph`), act by act, from `vo/timing.json`.
3. Gemini `thumbnail` round for A's printed field; fairness pass (fresh session) on the FAA party-submission line.
4. **Open:** the final b01 and `film_vo.wav` exist only in this session (the session's Drive token is cut short).
   The render runners pull the mix from Drive `<slug>/mix`: get the mix there before the first render (owner's
   Termux `rclone` by folder id, or a Drive connector upload).
5. Before release: court-record check of the suits' status.

## Watch
- Potomac 48-hour read after PM1 (Tue 22 DEC afternoon IST): Browse impressions, CTR; 7-day read 27 DEC.
- FAA nationwide ground stop of 13 NOV 2026: a film once the root-cause record is public. UPS 2976: board 18 MAY 2027.
- Session branches to delete: `claude/peaceful-davinci-hh2nsq`, `claude/bering-factcheck-r1`, later `claude/bering-fairness-r1`.
