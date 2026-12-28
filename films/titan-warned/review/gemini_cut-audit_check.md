# Gemini cut audit of round 2, checked (28 DEC 2026)

Voice APPROVED (enhanced takes), verdict CHANGES. Each point was checked in the code, `vo/timing.json`, the clip files or a still. Times are round 2.

| # | Point | Check | What changed in round 3 |
|---|---|---|---|
| 1 | Hearing clips: stray words at the edges (5:52, 7:02, 8:06, 8:13), 6:56 cut off | CONFIRMED by word times and energy. L2 ended before "than yours" was finished | Spans in `script/holds.json`: L0 20.3-24.36, M1 from 72.02, L2 to 31.9, L3 from 21.2, L4 20.92-27.42. Film re-timed (931.25 s to 929.58 s), captions and SRT moved with it |
| 2 | Depth counter over the tick labels (4:53); no ILLUSTRATION badge | CONFIRMED | Counter moved to the right, badge added |
| 3 | $105,129 over paragraph 4.6.3 (5:05) | CONFIRMED | Figure moved to a dark band under the page |
| 4 | Fig. 18 label clipped (2:04) | CONFIRMED | Reframed on the whole left panel; our two chips moved off its labels |
| 5 | Two reports shown for "none of these reports" (12:38) | CONFIRMED | Third report added, set in type (Crown copyright cover not shown) |
| 6 | ILLUSTRATION badge early (10:11) | CONFIRMED | Badge enters with the first box |
| 7 | Miami page about 1 s (4:07) | CONFIRMED | Starts 1.5 s earlier |
| 8 | JUL 2018 after AUG 2019 (9:36) | PARTLY: dated, but easy to misread | "EARLIER · JUL 2018" |
| 9 | Canada repeats its pictures (10:03-11:30) | CONFIRMED | Map from St. John's to the wreck (twice), two new St. John's clips |
| 9b | Show pages of the Canadian report | NOT ADOPTED: Crown copyright; it is quoted with credit | none |
| 10 | One page held 19 s (13:03) | CONFIRMED | Goes to the empty slot on "lack of effective communication", then back |
| 11 | Agency statement on recycled stills (13:37) | CONFIRMED | Coast Guard cutter and Everett boats on the jurisdiction line |
| 11b | A quote card for the statement | NOT ADOPTED: no quote boxes (PLAYBOOK §6.8) | none |
| 12 | Sign again at 14:52 | CONFIRMED | The investigator's own interview line, CG-082 p. 24 |
| 13 | Small text marked MAYBE | PARTLY: axis ticks and footnotes on record scans; no narrated fact depends on them | none |
| 14 | Title (a) wins | AGREED | "Titan: The 2018 Email the Coast Guard Never Received" |

Found while fixing: the harbour aerial (`stj_aerial`) was credited to the wrong author. It comes from "St John's Harbour" by Meandering
Newfoundlander (CC BY), shown by matching frames. Corrected on screen and in the manifest. The first Titan film uses the same clip with the same wrong credit.
Every other on-screen credit was then compared with the manifest: the open-sea clip (now `atl_passage`) was credited to Saga47swan Sailing and is
Real Navigation's. Corrected. It also had 5:4 pixels and showed black bars in rounds 1-3; now square.
