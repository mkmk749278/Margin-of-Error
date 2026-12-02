# Thumbnail refresh, 02 DEC 2026 (owner)

Owner's choices (02 DEC, 12:30 PM IST): new Gemini thumbnails (PLAYBOOK §13.3) for the four long films, all under
250 views, **set directly by the API**; titles kept (they pass `title_lint.py`). Any Test & Compare still running on
these films ends when the API sets a new thumbnail; at 5–203 views those tests had no signal.

| Film | Video | Views 02 DEC | Words (records) |
|---|---|---|---|
| east-palestine | PzY0teB3Pdc | 22 | BILLING RULE (C25) · CREW NOT TOLD (C07) · 19 MILES (C13) |
| four-missing-bolts | 2IEMyDxu4yU | 10 | 0 OF 4 (C12, C15) · 108 DAYS (C35, C69) · NO RECORD (C29) |
| titan | OdV_50qoRRk | 203 | DIVE 80 (C08) · SENT BACK DOWN (C13) · THE BANG (C08) |
| lpt-goes-steel | DeU14R3m2IU | 5 | 920 MM (C07) · ONLY ONE MILL (C10) · TOO NARROW (C16) |

## Steps
1. Done: Gemini `thumbnail` request pushed (`handoff/to_gemini.md`), [GEMINI-HANDOFF] email sent 12:39 PM IST.
2. Next: pull the 12 images from Drive `Margin-of-Error/thumb-refresh-2026-12/thumbnails/`,
   `scripts/thumb_finish.py` each (mark removal, 16:9, 1280x720), check words, the empty corner and no livery or
   logo, the 168 px squint test, pick one per film.
3. Set the four mains with the API, record them in each film's `youtube/package.md`.
