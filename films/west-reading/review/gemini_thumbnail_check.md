# Gemini thumbnail round 1: check (22 DEC 2026)

Gemini's reply: PASS, three 1920x1080 PNGs in Drive `west-reading/thumbnails/` (thumb_a_15in, thumb_b_retired,
thumb_c_collapsed). Each point checked on the image; finished with `scripts/thumb_finish.py` to
`youtube/thumbnails/*.jpg` (1280x720).

| Point | Verdict | Notes |
|---|---|---|
| Words exactly as given | CONFIRMED | A "15 IN" red, "100°F MAX" amber; B "RETIRED" red, "STILL CONNECTED" amber; C "COLLAPSED" red |
| Numbers on claims rows | CONFIRMED | 15 in (W04), 100°F (W03); B (W02); C (W07) |
| Generic, no faces, logos, fake records | CONFIRMED | soil, pipes, a street of houses with no signage |
| Bottom-right clear for the badge | CONFIRMED | soil/pipe only |
| Readable at 168 px | PARTLY | B and C read at once; **A's two labels are small** (about half B's word height) |
| Faithful to the record | PARTLY | A: the steam pipe runs parallel above the main; the record has it crossing perpendicular, about 2 ft west and 15 in above (W04). B: the longitudinal crack down the tower matches Fig. 13. C: the ball split at the seam and crushed in matches §1.6.2.6 |
| Mark | FIXED | the tool's fixed position was wrong for 1920x1080 (it darkened a star ~80 px up-left and missed the mark); `thumb_finish.py` now places it for 1920x1080 (0.75 of the 2560 rule); checked by eye at 8x on all three |

**Next:** round 2 for A only: labels about twice the size, the steam pipe crossing end-on above the tee.
B and C are final.

## Round 2 (A v2, 22 DEC 2026)
| Point | Verdict | Notes |
|---|---|---|
| Steam pipe crosses the main, end-on, above the tee | CONFIRMED | a rusted pipe in section with a dark bore, steam from its side toward the tee (W04: crosses, 15 in above) |
| Labels about twice the height | PARTLY | about 1.3x; "15 IN" and "100°F MAX" now read at 168 px (strip checked). Good enough; not worth another round |
| Words exactly as given | CONFIRMED | "15 IN" red, "100°F MAX" amber, nothing else |
| Mark | FIXED | removed at the 1920x1080 position, checked at 8x |
A v2 replaces A. All three final: `youtube/thumbnails/thumb_a_15in_v2.jpg`, `thumb_b_retired.jpg`, `thumb_c_collapsed.jpg`.
