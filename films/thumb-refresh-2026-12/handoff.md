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

## Result (02 DEC, about 1:15 PM IST)
Gemini delivered 12 images at 12:48 PM IST; each carried the visible mark at one fixed place, removed with
`scripts/thumb_finish.py` (measured alpha template, `config/gemini_mark_alpha.png`), every corner checked by eye.
Finished JPGs: Drive `Margin-of-Error/thumb-refresh-2026-12/thumbnails/final_1280x720/`. All four set by the API.

| Film | Live now | Why | Kept for Test & Compare |
|---|---|---|---|
| east-palestine | `BILLING RULE` (main) | the hot bearing fills the frame; reads at 168 px. Repeats a title word (lint warning, accepted for the hero) | CREW NOT TOLD, 19 MILES |
| four-missing-bolts | `108 DAYS` (challenger 1) | the only one that reads as an aircraft at browse size; plain fuselage, no livery | 0 OF 4, NO RECORD |
| titan | `DIVE 80` (main) | the delaminated carbon wall, the film's mechanism | THE BANG. SENT BACK DOWN **rejected**: it shows a ship-deck launch, and the record describes a towed launch platform |
| lpt-goes-steel | `920 MM` (main) | the coil, the tape across its width, a worker for scale | ONLY ONE MILL, TOO NARROW |

`live_thumbnails_02DEC.jpg` is the four as YouTube served them at 1:06 PM IST: lpt-goes-steel still shows the old image although the API accepted the new one twice; its package planned a two-week Test & Compare, which keeps serving its own arms. The owner checks Studio and ends the test if one is running. Read CTR at 7 days (09 DEC).

## Steps (done)
1. Done: Gemini `thumbnail` request pushed (`handoff/to_gemini.md`), [GEMINI-HANDOFF] email sent 12:39 PM IST.
2. Next: pull the 12 images from Drive `Margin-of-Error/thumb-refresh-2026-12/thumbnails/`,
   `scripts/thumb_finish.py` each (mark removal, 16:9, 1280x720), check words, the empty corner and no livery or
   logo, the 168 px squint test, pick one per film.
3. Set the four mains with the API, record them in each film's `youtube/package.md`.

## Owner's verdict on version 1 (02 DEC, about 1:10 PM IST): rejected
Too calm next to the owner's own ONE FACTORY thumbnail for lpt-goes-steel (made with Gemini on 01 DEC), which the
owner keeps: the failure happens in the frame (arcs, sparks, fire glow, a storm, a camera frame). Our second API set
on lpt-goes-steel at about 1:08 PM IST overwrote the owner's restore; ONE FACTORY was put back at about 1:12 PM IST.
The three others were rolled back to their previous thumbnails. Version 2 request pushed 1:20 PM IST: Gemini plans
each thumbnail for click-through itself, inside the hard lines. **The owner approves v2 before anything is set.**

## Version 2 (02 DEC, about 2:20 PM IST)
Gemini saved only two Margin of Error images, at the root of Drive `thumb-refresh-2026-12/` (none for east-palestine),
plus four copies of the other channel's images, which were deleted on the owner's yes after an md5 check against
their originals. Finished: `thumbnails/v2_final_1280x720/`.
- four-missing-bolts: **`108 DAYS` (v2_03) live**, owner approved ("737 only"); serving checked. A dark hangar, a
  glow at the plug, a REC frame; the airliner reads more like an Airbus than a 737 (no livery).
- titan: `11 MONTHS` (v2_02), the carbon wall splitting with a red crack: **not set** (owner); previous thumbnail stays.
- east-palestine: no v2 image; previous thumbnail stays.
- lpt-goes-steel: the owner's ONE FACTORY stays.
