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

## Next, in order (18:45 IST, 20 DEC 2026)
- Done since: audience review (9 of 10 applied) and fairness pass at max (F01-F21 applied, F22 kept as a picture rule)
  → narration v3, about 2,310 words, about 16:15-16:45 (`review/fairness_v1_check.md`); claims C99-C104, gate passes
  (104: 99 confirmed). Gemini round 2 research APPROVED. Owner chose (20 DEC): thumbnail A a printed, typed weight
  field (image to be remade); challenger 1 "The Manifest Rule the NTSB Has Asked For Since 1989"; no "knowingly".
1. Owner phone step: the three docket PDFs and the Commons licence into Drive `bering-air-445/records/`, then
   "docket done". Then pull (drive-ops op=pull task=records), confirm the FAA party submission (AVP-110 supports the
   rule), the weight-and-balance sheet (fly kit 80 + TKS 92 = the 172 lb gap) and the photo licence; fold into v4.
2. Gemini `narration-review` on v3 (then a `thumbnail` round for A's printed field; one request file at a time).
3. Owner approves the narration, with the recording blocks.
4. In parallel: hero builds (Caravan in 3D, airspeed tape with the AOA trace, the Table 3 ledger).
5. Before release: court-record check of the suits' status (moves "as of August twenty twenty-six").

## Watch
- Potomac 48-hour read after PM1 (Tue 22 DEC afternoon IST): Browse impressions, CTR; 7-day read 27 DEC.
- FAA nationwide ground stop of 13 NOV 2026: a film once the root-cause record is public. UPS 2976: board 18 MAY 2027.
- Session branches to delete: `claude/peaceful-davinci-hh2nsq`, `claude/bering-factcheck-r1`, later `claude/bering-fairness-r1`.
