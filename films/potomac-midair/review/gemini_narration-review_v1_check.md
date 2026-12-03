# Gemini narration-review v1: check (03 DEC 2026)

Source: `review/gemini_narration-review_v1.md` (verdict APPROVED, 11:12 IST, five-viewer audit of narration v1).
Every point checked against NTSB AIR-26-02 (PDF page numbers) and docket Exhibit 23-A. Fixes land in narration v2.

| # | Lead | Verdict | What the record shows / what we did |
|---|---|---|---|
| 1 | "It blocked four words: two five, pass behind that" is five words | **CONFIRMED** | Counted: two, five, pass, behind, that. v2: "five words". |
| 2 | "Three other helicopters showed the same hundred feet" overstates (p. 151) | **NOT CONFIRMED** | p. 151 is the chest-camera test. The report's analysis, p. 273, says it directly: "the 100-ft pressure altitude discrepancy … was observed on three other UH-60L helicopters operated by the 12th Aviation Battalion" (C54). v2 keeps the fact, worded closer to the record: "Altimeter tests found the same hundred-foot discrepancy on three other helicopters from the same Army battalion." |
| 3 | Downwash is part of the 50 ft position error, not a third term | **CONFIRMED** | p. 151: position errors are "external aerodynamic effects on the static system, including main rotor downwash". p. 152: the stack is instrument (20–45 ft) + position (50 ft with ESSS) + a temperature correction. v2 folds downwash into the position error: "Downwash from the rotor raises the pressure the instrument feels, so it reads low. On a Black Hawk carrying external fuel tanks, as this one was, the Army put that error at about fifty feet." |
| 4 | Link runway 1's rate to runway 33: controllers offloaded jets to 33 (cited p. 105) | **PARTLY** | p. 105 does not say it (it says runway 1/19 saturation left too little time for departures). §1.7.6.5, PDF p. 108, does: "controllers routinely offloaded every few arrivals to runway 33 to build space for departing aircraft", and the airplane ahead of flight 5342 declined runway 33 (C73). v2 puts it in Act I, where the runway change happens: "The airplane ahead of them had declined. They accepted. At Reagan National this was routine…" Not added to gate 4: the record ties offloading to traffic flow, not to the memo's rate, and we draw no link it doesn't. |
| 5 | Act IV out of order: tablet alert (48 s, 20:47:11) before the wrong light (20:46) | **CONFIRMED** | v2 swaps them: the advisory, then the line of lights, then the tablets. |
| 6 | Add 6.5 nm apart and "one of five airplanes" at the advisory (p. 251) | **CONFIRMED** | p. 251, verbatim (C74). v2: "The two aircraft were about six and a half nautical miles apart. The jet was one of five airplanes approaching in darkness from the south." Units as the record states them; `6.5 NM (12 km)` on screen. |
| 7 | "Vis separation" at 20:47:47.3 is the tower, not PAT25 | **CONFIRMED (picture)** | Docket 23-A: DCA-LC. The narration never attributes it; the transcript card and subtitles will label it `DCA TOWER`. Logged for choreography. |
| 8 | Gloss V-F-R in speech | **PARTLY** | The phrase sits inside the chart manager's quoted words ("in her words"), so we don't insert into it. Glossed on screen instead: `VFR · VISUAL FLIGHT RULES`. |
| 9 | Reagan National "in Washington"; "U-S Congress" | **CONFIRMED** | Both added (opening and Act V). The opening's promise check is unaffected (sentence 1 unchanged). |
| 10 | Metric units beside every altitude on screen | **CONFIRMED (picture)** | Already the rule (CLAUDE.md); listed for the choreography tables. |
| 11 | Keep the camera hold before black to 3.0–3.5 s | **NOTED** | Set from measured audio at choreography. |
| 12 | Play PAT25's released reply once, as released | **AGREES** | Same as our recommendation; it goes to the owner as a choice with the narration. |
| 13 | Thin beats: board-meeting clip, hearing clips, chest-camera test detail | **PARTLY** | Hearing and board clips are the planned hearing-clips pass after narration approval. The chest-camera test detail is not added: the run time is already inside the target. |
| 14 | Earlier circle call (20:43:39) also lost "circle"; the crew noted degraded reception at 20:34 | **PARTLY** | Exhibit 23-A: at 20:34:18.5 and 20:34:35.9 a crew member remarks on the intercom that the tower radio sounds poor: CONFIRMED. No 20:43:39 line of that kind was found; the nearest is a 20:40:40 call to another airplane, received broken. Not added to v2: finding 26 already carries the degraded reception, and run time. |

Run time: v2 now about 15:00 with the real audio and holds (target 14–18). `vo_lint` and `claims_check` (74 confirmed) pass.
