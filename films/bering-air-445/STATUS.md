# Bering Air 445: status and handoff (20 DEC 2026, 14:40 IST)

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

## Next, in order
1. Check Drive works in the session: `GDRIVE_LS=1 scripts/gdrive_pull.sh bering-air-445 -` (errors are hidden in LS
   mode; if empty, test with `rclone lsf` as in the script, showing stderr).
2. `scripts/bridge_inbox.sh`; `scripts/radar.sh pull`, add a dated line under this project in `radar/where_we_are.md`
   ("20 DEC: demand scan → Bering Air 445 next; Potomac retitled, 3 Shorts doors scheduled"), `radar.sh push`.
3. Open the session's PR, then push the thumbnail handoff with it:
   `scripts/gemini_handoff.sh push bering-air-445 thumbnail --pr <N> --attach films/bering-air-445/brief.md --attach films/bering-air-445/claims.csv`,
   send the printed `[GEMINI-HANDOFF]` email (Gmail connector, owner's own address), `subscribe_pr_activity`, one
   `send_later` check-in 10 min later.
4. Same day: a Gemini **research** handoff: (a) list the NTSB docket ANC25MA018 items with their docBLOB ids
   (data.ntsb.gov/Docket now redirects to the my.ntsb.gov app; direct docBLOB links still work), especially the POI,
   director of safety and president interviews, the weight-and-balance study, photos; (b) transcripts or summaries
   of the three biggest films (Mentour Pilot 07 NOV 2026, Pilot Debrief 02 AUG 2026, Taking Off 05 OCT 2026): does
   any tell the A-89-135 → A-24-18 chain? (c) Bering Air's and the FAA's public responses to the report.
   If Gemini can't open the docket, a one-tap Cowork request (PLAYBOOK §11.1).
5. `research/landscape.md` (what everyone says vs the record, our edge), then `treatment.md` (3+ angles, 3+ cold
   opens, beat sheet, signature moments, hero build: the Caravan's two weight limits and the stall margin in 3D,
   Shorts plan) → independent treatment review → **owner approves treatment, title and thumbnails**.
6. Target 15–17 min. Fact-check at max in a fresh context before narration.

## Watch
- Potomac 48-hour read after PM1 (Tue 22 DEC afternoon IST): Browse impressions, CTR; 7-day read 27 DEC.
- FAA nationwide ground stop of 13 NOV 2026: a film once the root-cause record is public. UPS 2976: board 18 MAY 2027.
- Session branches to delete: `claude/peaceful-davinci-hh2nsq`.
