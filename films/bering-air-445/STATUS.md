# Bering Air 445: status and handoff (20 DEC 2026, 15:25 IST)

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

## Next, in order
1. Gemini reply: `drive-ops` op `handoff-pull` (slug bering-air-445) → `review/gemini_research.md` →
   `review/gemini_research_check.md`; thumbnails from Drive `bering-air-445/thumbnails/` → remove the mark, check
   words and numbers, 1280×720 JPG.
2. Treatment review → `review/treatment_review_v1.md` and its check → treatment v2.
3. Owner: approve treatment, title and thumbnails. Same day: Gemini `media-scout`.
4. Fact-check at max in a fresh context; then the opening (0:00–0:45) through the promise check.

## Watch
- Potomac 48-hour read after PM1 (Tue 22 DEC afternoon IST): Browse impressions, CTR; 7-day read 27 DEC.
- FAA nationwide ground stop of 13 NOV 2026: a film once the root-cause record is public. UPS 2976: board 18 MAY 2027.
- Session branches to delete: `claude/peaceful-davinci-hh2nsq`.
