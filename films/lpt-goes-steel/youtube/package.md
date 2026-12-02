# Transformer steel: YouTube package (PLAYBOOK §13.7)

Master: `lpt-goes-steel_master_4k60.mp4` (Drive `lpt-goes-steel/renders/`, https://drive.google.com/file/d/1neGi_HUiXq3Co7HX2PgOJS7gwYAWbiGT/view), 3840×2160, 60 fps, 14:27.6 (52,057 frames), -14.0 LUFS / -1.7 dBTP (`review/picture_gate_4k.md`),
rendered from `main` at `4093a03` (r04 picture, approved by the owner after Gemini's cut audit, 29 NOV 2026). Mix
-14.0 LUFS (locked). Chapters from `vo/timing.json`, the timing the master is rendered on.

## Titles: the locked three (brief.md, approved 27 NOV 2026; one promise)
The promise: America's only transformer-steel mill makes coils no wider than 920 mm; in 2020 Commerce's national
security report recorded transformer makers' concern that the larger cores need steel wider than 932 mm. Sentence 1
confirms it ("Only one mill in America makes the steel for transformer cores. Its widest coil is nine hundred and
twenty millimeters.").

| # | Title | Thumbnail | Record |
|---|---|---|---|
| A (main) | America Has One Transformer Steel Mill. Its Coils Stop at 920 mm | `thumb_a_920mm.jpg` | C07, C10, C16 |
| B | Transformer Shortage: America's One Core-Steel Mill Stops at 920 mm | `thumb_b_12mm_gap.jpg` | C07, C10 |
| C | The 2020 Transformer Security Report: US Core Steel Stops at 920 mm | `thumb_c_national_security.jpg` | C13, C16, C10 |

All three pass `scripts/title_lint.py` (100). Search-safe fallback (click-through low after 7 days):
`Why America Can't Build Its Own Power Transformers: 920 mm of Steel` (from `title_variants.txt`).

## Thumbnails
**02 DEC 2026:** a Gemini v1 thumbnail was set and rolled back the same hour (owner: too calm); the previous thumbnail is live again (`thumb-refresh-2026-12`).
Rebuilt 29 NOV 2026 (owner): documentary photography, not graphic slides. `make_thumbnails.py` pulls each picture
from the RAW source clip (no scrim, HUD, CG coil or credit strip baked in), a light grade with highlight roll-off, a
soft local gradient behind the words only; no credit strips, chips or honesty labels on the thumbnail (illegible at
168 px, under the duration badge): credits stay in the film and the description. No red. Checked at 168 px:
`../release/thumbs_168px_check.png`. Copies in `../release/` and Drive `lpt-goes-steel/release/`.
- A: the BPA 500 kV transformer on rails, the worker in the blue hard hat beside it, Custer Substation (public domain,
  1.0 s). Words `920 MM / NEED 932+` (C07, C16).
- B: the UHP electric arc furnace's spark shower (Technical Museum of Slovenia, CC BY 3.0, 16.6 s; labelled
  ILLUSTRATION in the film). Words `ONLY 1 MILL` and the pill `STOPS AT 920 MM` (C10, C07).
- C: the 232 report's cover (trimmed to the page, soft shadow) over the Fort Randall Dam LPT install at sunset (USACE,
  DVIDS, public domain, 0.5 s), cropped left of the telehandler so no logo shows. Words `NATIONAL SECURITY 2020` (C13).

## Description, tags, captions
`description.txt` (4.4k characters: case line, method line, 19 chapters, sources, footage credits, corrections line;
no AI wording). Tags and settings in `metadata.json`. English captions: `lpt-goes-steel.en.srt` (`make_srt.py`,
measured word times; the two hearing witnesses named).

## Pinned comment (post within 60 s of going public)
```
Every finding here is from the record: the Commerce Department's Section 232 report on transformers (15 OCT 2020), the Energy Department's transformer studies of 2014, 2022 and 2024, the Federal Register tariff proclamations, USTR's statements, Cleveland-Cliffs' own datasheets and releases, and the 13 SEP 2023 House hearing. Sources are in the description. If you know this record and see something we got wrong, reply with the source and we will pin the correction.
```

## Released (owner, 29 NOV 2026: "Schedule for today 8pm IST")
Uploaded private by API at 3:10 PM IST and scheduled: **https://youtu.be/DeU14R3m2IU**, public **Sunday 29 NOV 2026,
8:00 PM IST (14:30 UTC; 9:30 AM US Eastern, 2:30 PM UK)**, with title A, thumbnail A, tags, the English SRT; category
Science & Technology, English, not made for kids, altered or synthetic content No. Owner in Studio: Test & Compare
(B, C), mid-rolls, pin the comment at 8:00 PM.

## Release plan (§13.6, as written before the owner's slot)
- Upload **Unlisted** at least 3 hours before the slot, with thumbnail A, the SRT, chapters in the description.
- Slot (the default window): **Thursday 03 DEC 2026, 2:00 PM US Eastern = 7:00 PM UK = 12:30 AM IST Friday 04 DEC**,
  scheduled in Studio so it goes public on its own. Upload by **9:00 PM IST Thursday 03 DEC**.
- Mid-roll markers in the act-turn pauses: **2:02, 5:10, 10:03, 12:23**; check no automatic slot lands mid-sentence.
- Test & Compare: titles A/B/C with thumbnails A/B/C, run the full two weeks, no hand edits mid-test.
- No self-views for 48 h; don't touch for the first 2–4 h; read Studio at 24 h, 7 d and 28 d
  (`scripts/retention_read.py` at 7 and 28 days).

## Predicted outcome at 7 days (to judge the reads against)
Impressions 1,500–4,000 · click-through 3–5% · average view duration 4:00–5:30 (28–38%) · TV share 15–25%.
