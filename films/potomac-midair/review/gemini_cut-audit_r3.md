*

```
repo: Margin-of-Error
slug: potomac-midair
task_type: cut-audit
completed_ist: 2026-12-09 08:57 IST
verdict: FIX
```

# **Potomac Midair — Round 2 Full-Motion Cut Audit (`potomac_r2_720p.mp4`)**

**Verdict: FIX** (2 quick must-fix bugs before 4K master + 4 targeted visual/audio polish fixes; optional P2 pacing pass on long white PDF stretches).
**Technical & Audio Verification (`17:02.15`, `1280x720`, `60 fps`, `701 MB`):**

* Watched 100% of the cut (`00:00–17:02`) in full motion with audio and inspected native 720p frames at round-2 changed moments (`0:43`, `2:07`, `3:28`, `5:46`, `11:40`, `12:56`, `16:15`).
* Broadcast loudness: `-14.1 LUFS` integrated, `-1.4 dBTP` true peak, `2.8 LU` LRA. Zero unintended silences (`>= 0.8s` below `-45 dB`).
* Overall craft is strong: Act I (`00:00–02:13`), early Act II (`02:14–03:29`), the 0.8s mic-key waveform (`12:44–13:00`), and the three-seat convergence (`11:50–14:25`) are broadcast-grade. Tone and fairness are exemplary.

---

## **Specific Checks Requested (1–9)**

### **1. First 60 Seconds (`00:00–01:02`) — PASS WITH 1 TIMING TWEAK**

* Hook delivers the 75-foot thumbnail promise immediately: NTSB Fig. 72 (`00:02–00:04`) -> 3D vertical-scale x10 diagram with `ABOUT 75 FT (23 m) · NTSB` spoken and displayed (`00:05–00:10`) -> real satellite track & aircraft IDs (`00:11–00:22`) -> real ATC audio (`00:23–00:29`) -> real east-shore surveillance camera cutting respectfully to black before impact (`00:30–00:36`) -> Finding 31 + 4,067 PDARS encounters + margin-subtraction setup (`00:37–01:02`).
* **Lead (`00:49–00:50`):** The `TRUE: ABOUT 300 FT` 3D shot flashes for <1.5s and gets covered by the incoming white Fig. 70 page almost immediately. Extend that shot by ~`1.0s` (or delay the Fig. 70 page entrance) so the 200 ft vs. 300 ft contrast lands cleanly.

### **2. Picture Against Words — 3 SPECIFIC SYNC/COLLISION FIXES**

* General word-to-highlight and stat-counter sync is very tight across all 17:02.
* **P0 Defect (`10:58–10:59`):** During the NTSB Chair ADS-B In hearing clip (`10:44–11:00`), the off-camera `"Yes, ma'am."` subtitle renders directly on top of the Chair's previous subtitle (`"...aircraft registered in the U.S. be equipped with ADS-B In?"`), overlapping the text for ~1 second.
* **P1 Defect (`13:20–13:27`):** On the Flight 5342 CVR exhibit (`EXHIBIT 23-A · PG 33 OF 34`), the two dark callout pills (`TRAFFIC ADVISORY · 19.2 S · NTSB P. 277` and `BELOW 900 FT AGL (274 m): TA ONLY · NTSB P. 62`) sit directly over the first row of exhibit text (`"PAT two five you got the C-R-J in sight?..."`), obscuring it.
* **P1 Defect (`11:40` & `16:15`):** On the 6-gate summary diagram, the horizontal red strike line stops after Gate 4 instead of spanning all 6 gates, and the background dashed glidepath line cuts across the red/white labels under Gates 3–6 (`ADS-B IN`, `3`, `4`, `5`).

### **3. Legibility on TV & Landscape Phone**

* 3D diagrams, stat callouts (`75 FT`, `4,067`, `874`, `0`, `36`, `32`, `30`, `11 OF 33`), ATC captions at `00:23`, and the 0.8s waveform (`12:45–12:54`) are crisp on both TV and landscape phone.
* **Watch-outs:**
  * `10:59` overlapping subtitle (P0 above).
  * Bottom-edge citation bars (`NTSB AIR-26-02 · PDF P. XXX`) sit in the bottom 4% of the frame (`y ≈ 690–715 px` at 720p), inside the YouTube player-control zone on phone/TV. Fine for secondary citations, but keep all essential callouts above `y = 620 px` (at `07:03`, the `348 WITHIN 500 FT` box sits right over the YouTube bottom-right timestamp zone).
  * Surrounding unhighlighted text on full-screen white NTSB PDF pages is small on 6-inch phones, and dark callout pills overlap adjacent PDF lines at `03:52`, `04:14`, `04:26`, `05:22`, `06:32`, `07:15`, `09:25`, `10:03`, `13:21`, `13:45`, `13:59`, and `15:54`.

### **4. Real Recordings (All 6 Checked)**

* `00:23–00:29` (ATC — DCA Tower to PAT25): **PASS.** Clear radio audio, clean BGM duck, high-contrast synced caption box.
* `07:37–07:44` (NTSB Hearing — FAA ATO Acting COO): **PASS.** Clear audio, clean subtitles, restrained BGM.
* `08:12–08:27` (NTSB Hearing — FAA Visual Charting Manager): **P0 FIX.** Clip cuts in mid-word on an orphan `"three,"` syllable (from `"In 2023"`) before `"We implemented all of the changes..."`, while the subtitle starts at `"We implemented..."`. Trim `~0.4s` off the head of the clip.
* `10:44–11:00` (NTSB Hearing — NTSB Chair & off-camera `"Yes, ma'am."`): **P0 FIX.** Audio and pacing are excellent, but `"Yes, ma'am."` subtitle collides with the Chair's question subtitle at `10:58–10:59`.
* `12:39–12:44` (ATC — `"PAT two five, you have the CRJ in sight? ... pass behind that CRJ"`): **P1 POLISH.** Audio is slightly thin/quiet compared to narration, and text only appears in the small blue NTSB box in the upper-left. Add the same high-contrast centered caption overlay used at `00:23`, boost ATC `+2 dB`, and duck BGM an extra `3 dB`.
* `13:03–13:09` (ATC — PAT25 visual separation request & Tower `"vis separation"`): **PASS (minor `+2 dB` boost optional on `"vis separation"` at `13:06`).** Heavy static is authentic to the docket and the CVR yellow highlight makes it readable.

### **5. Sound (Music, SFX, Levels, Silences)**

* Consistent `-14.1 LUFS` mix, smooth `2.8 LU` LRA, dignified investigative score that never fights narration, zero dead-air gaps.
* Only audio fixes needed: `08:12` head trim (`~0.4s`) and `12:39–12:44` ATC lift (`+2 dB`) + deeper BGM duck (`-3 dB`).

### **6. Pace & Visual Fatigue (Main Retention Risk)**

* **Acts I & early II (`00:00–03:29`):** High-retention pacing with strong visual variety (3D glidepath, satellite animation, NVG view, tower study, altimeter dial, Swiss-cheese layers).
* **Mid Act II, Act III, and Act V:** Heavy consecutive stretches of white NTSB PDF pages slow the visual rhythm:
  * `04:36–05:11` (35s consecutive PDFs)
  * `06:26–07:36` (70s PDF-heavy stretch)
  * `08:30–10:43` (133s mostly white PDF pages, broken only by short 6-gate hits and one tower graphic at `09:32`)
  * `14:36–15:34` (58s consecutive PDF pages for Probable Cause & Contributing Factors)
* **Recommendation (P2 — decide together before 4K):** Keep primary-source PDF pages as 6–10s forensic "receipts," then cut to dark-mode custom diagrams/cards for the explanation—especially in `09:38–10:43` (Gate 5 & Gate 6 history) and `14:36–15:34` (4-pillar Probable Cause summary card).

### **7. Fairness and Tone — PASS (10/10)**

* Strictly grounded in NTSB AIR-26-02, Army Oct 2026 findings, and Reuters/AP reporting.
* Respectful to the 67 victims (cuts away before impact at `00:32`).
* Explicitly flags evidentiary boundaries (`"no account from district management itself"` at `09:03`, `"ONE PARTICIPANT'S RECOLLECTION"` at `06:32`, and ADS-B Out `"did not contribute"` at `11:24`).

### **8. Signature Moments**

* **0.8-second mic key (`12:44–13:00`):** **PASS (standout sequence).** Waveform + word alignment + red `0.8 S` block over the 5 lost words -> direct cut to PAT25 CVR exhibit lands with forensic precision.
* **Three-seat clock (`11:50–14:25`):** **PASS WITH MINOR POLISH.** The 3-track top bar and full-screen convergence (`14:15–14:25`) work great. Boost brightness/contrast of the active seat label (`HELICOPTER` / `JET` / `TOWER`) in the top bar for phone viewers, and fix the `13:21` callout overlap.

### **9. Ending: Act V (`14:30–17:02`) — PASS**

* Pays off the opening margin thesis cleanly: probable cause, Oct 2026 Army review, post-crash arrival-rate drop to `30` (below the `32` refused in 2023), `11 OF 33` unacceptable FAA responses (Sep 2026), Nov 17, 2026 Congressional ADS-B In agreement (`STATUS · PENDING`), and the full-circle return to the 2013 Route 4 proposal vs. Mar 14, 2025 removal, ending on a clean `MARGIN OF ERROR` end card.

---

## **Claude Code Fix Spec (`Margin-of-Error / potomac-midair`)**

| Priority | Timestamp | Defect | Exact Change |
| :---- | :---- | :---- | :---- |
| **P0** | `10:58–10:59` | `"Yes, ma'am."` subtitle overlaps NTSB Chair's question subtitle. | End Chair's caption at `10:58.5` (before off-camera response starts); render `"Yes, ma'am."` cleanly at `10:58.7–11:00.2` with zero overlap. |
| **P0** | `08:12` | FAA Visual Charting Manager clip starts mid-word on orphan `"three,"`. | Trim `0.40s` from clip in-point so audio begins cleanly on `"We implemented all of the changes..."` (matching subtitle). |
| **P1** | `12:39–12:44` | Critical ATC call (`"pass behind that CRJ"`) is slightly quiet and lacks high-contrast captioning. | Add centered dark-scrim ATC caption box (same component as `00:23–00:29`), boost ATC audio `+2 dB`, duck BGM `-3 dB` during `12:39–12:44`. |
| **P1** | `00:49–00:50` | `TRUE: ABOUT 300 FT` 3D shot is cut short / covered by Fig. 70 page in <1.5s. | Hold `TRUE: ABOUT 300 FT` shot an extra `1.0s` (or delay Fig. 70 page entrance) so the 200 ft vs. 300 ft contrast is legible. |
| **P1** | `13:20–13:27` | `TRAFFIC ADVISORY · 19.2 S` and `BELOW 900 FT AGL` pills cover top CVR text row. | Move both callout pills to lower-right or bottom-safe band (`y <= 600 px` at 720p) clear of the `20:47:39.1` exhibit box. |
| **P1** | `11:40`, `16:15` | 6-gate red strike line stops at Gate 4; dashed glidepath cuts across gate text (`ADS-B IN`, `3`, `4`, `5`). | Extend red strike line across all 6 gates (`1–6`); reduce background dashed glidepath opacity to `0.15` (or mask behind gate label container). |
| **P2 (Optional)** | `09:38–10:43`, `14:36–15:34` | Long consecutive white PDF stretches create visual fatigue on YouTube. | Convert Probable Cause (`14:36–15:34`) to an 8s PDF receipt followed by a dark-mode 4-pillar summary card; break `09:38–10:43` with 1–2 dark-mode timeline cards (2007 -> 2012 -> 2018 -> 2025). |

**Next Step for Claude:** Apply all P0 + P1 fixes (quick render), and let's decide together if you want to include the P2 dark-mode card breaks in `09:38–10:43` and `14:36–15:34` before locking the 4K master.
