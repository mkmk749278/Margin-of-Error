---

repo: Margin-of-Error
slug: potomac-midair
task_type: thumbnail
completed_ist: 2026-12-02 12:45 IST
verdict: APPROVED

# **Thumbnail Handoff Result: `potomac-midair`**

# **1. Verdict in One Sentence**

**APPROVED** — All three 16:9 broadcast-documentary thumbnails (thumb_a_75ft_v2.png, thumb_b_4067.png, and thumb_c_toopolitical.png) have been generated from the locked promise in [brief.md](https://drive.google.com/file/d/12k02vWSIIyswKX_x92V8IR5LhGeRg14z/view?usp=drivesdk) and verified against C03, C04, and C05 in [claims.csv](https://drive.google.com/file/d/17ScXbSVW9qVYzt_sf_MSExVJJjmgEbKS/view?usp=drivesdk), replacing the v1 shapes in Main with the exact record CRJ700-type regional jet and UH-60L-type utility helicopter, then saved to [Margin-of-Error/potomac-midair/thumbnails/](https://drive.google.com/drive/folders/1oFrXS6qX_0auHPrOG6IQX-Cm1WVlSI6a) for watermark removal and 1280×720 JPG export.

# **2. Generated Thumbnail Files in Google Drive (`Margin-of-Error/potomac-midair/thumbnails/`)**

* **Thumbnails Folder (`1oFrXS6qX_0auHPrOG6IQX-Cm1WVlSI6a`):** [Margin-of-Error/potomac-midair/thumbnails/](https://drive.google.com/drive/folders/1oFrXS6qX_0auHPrOG6IQX-Cm1WVlSI6a)

| Option | Filename | Drive File ID & Direct Link | Paired Title (brief.md) | On-Image Words & Claim Anchor (claims.csv) | Visual Composition & Compliance Check |
| :---- | :---- | :---- | :---- | :---- | :---- |
| **Main** | `thumb_a_75ft_v2.png` | `1LZ7Agqpgh4N9hXVewfnMHW9W0pC_7upN`[thumb_a_75ft_v2.png](https://drive.google.com/file/d/1LZ7Agqpgh4N9hXVewfnMHW9W0pC_7upN/view?usp=drivesdk) | `Potomac Midair Collision: A Margin of 75 Feet` | **`75 FT`** (amber, 2 words) — anchored to `C03` ([NTSB/AIR-26-02](https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR2602.pdf), Figure 72: *"At an altitude of 200 ft, a helicopter operating over the eastern shoreline of the Potomac River would have about 75 ft of vertical separation from an airplane approaching"*) | 16:9 (`1376×768`) night river photograph: generic plain-white CRJ700-type regional jet (rear fuselage twin engines, T-tail, clean wings, gear down, landing lights on) descending on approach; directly below its descent path, a generic plain-olive UH-60L-type utility helicopter (four-blade main rotor, twin engines, long tail boom, fixed wheeled gear) flies low over dark river water; thin vertical amber measurement bracket connecting the two paths labelled **`75 FT`**. Zero impact, zero fire, zero wreckage, zero airline livery, zero recognizable landmarks, bottom-right clear except for the Gemini sparkle mark to crop/inpaint. |
| **Challenger 1** | `thumb_b_4067.png` | `1R5e14SI8x9HowV2Bg2wzUKQQKulmKopx`[thumb_b_4067.png](https://drive.google.com/file/d/1R5e14SI8x9HowV2Bg2wzUKQQKulmKopx/view?usp=drivesdk) | `Potomac Midair Collision: 4,067 Encounters Before the Crash` | **`4,067`** (amber, top-left, 1 number) — anchored to `C04` ([NTSB/AIR-26-02](https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR2602.pdf) PDARS analysis: *"January 2018 to February 2025, there were 4,067 encounters (65.6 encounters per month) in which separation was less than or equal to 1,000 ft"*) | 16:9 (`1376×768`) night shoreline view looking across the dark river: a long diagonal trail of approaching aircraft landing lights across the night sky above the river, with one generic plain olive military utility helicopter lit low above the water on the right; huge high-contrast amber **`4,067`** at top-left. Zero impact, zero fire, zero recognizable landmarks, bottom-right dark water clear except for the Gemini mark to remove. |
| **Challenger 2** | `thumb_c_toopolitical.png` | `1zyCSwy72-OTW1oUX9CDQHmMIm-c5XrkV`[thumb_c_toopolitical.png](https://drive.google.com/file/d/1zyCSwy72-OTW1oUX9CDQHmMIm-c5XrkV/view?usp=drivesdk) | `Potomac Midair Collision: Inside the NTSB Final Report` | **`"TOO POLITICAL"`** (red, in quotation marks, 2 words) — anchored to `C05` ([NTSB/AIR-26-02](https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR2602.pdf): *"that district management stated the request to reduce the AARs was 'too political,' and that they were to 'stand down on the memo.'"*) | 16:9 (`1376×768`) dim air traffic control tower cab interior looking out through tall angled glass windows over a dark river at night: two points of aircraft light (the descending airliner and the low helicopter) converging over the water outside; bold red **`"TOO POLITICAL"`** across the upper-left glass. Zero people/faces, zero fake radar/HUD text, zero recognizable landmarks, bottom-right dim console clear except for the Gemini mark to remove. |

# **3. Claude Code Post-Processing Spec (`thumb_feed.py` & Watermark Removal)**

1. Pull all three PNGs from Drive `Margin-of-Error/potomac-midair/thumbnails/`:
   * `thumb_a_75ft_v2.png` (`1LZ7Agqpgh4N9hXVewfnMHW9W0pC_7upN`)
   * `thumb_b_4067.png` (`1R5e14SI8x9HowV2Bg2wzUKQQKulmKopx`)
   * `thumb_c_toopolitical.png` (`1zyCSwy72-OTW1oUX9CDQHmMIm-c5XrkV`)
2. Remove/inpaint the bottom-right visible Gemini sparkle watermark over the dark water/console area and export each at `1280×720` JPG (`<= 2 MB`) for YouTube Test & Compare.
3. Run the `168px` mobile/sidebar legibility check sheet (`thumbs_168px_check.png`) and confirm that Frame `0:00–0:07` of the film immediately pays off the `75 FT` vertical separation promise on the NTSB Figure 72 cross-section exhibit (without using any of these generated thumbnail images inside the film itself).

# **4. Files Inspected (100% Opened)**

* [to_gemini.md](https://drive.google.com/file/d/1D7Cls7v896_hn49XSm05XKqdh7laVbFT/view?usp=drivesdk) — opened and read in full.
* [brief.md](https://drive.google.com/file/d/12k02vWSIIyswKX_x92V8IR5LhGeRg14z/view?usp=drivesdk) — opened and read in full.
* [claims.csv](https://drive.google.com/file/d/17ScXbSVW9qVYzt_sf_MSExVJJjmgEbKS/view?usp=drivesdk) — opened and read in full (`C01`–`C05`).

verdict: APPROVED
