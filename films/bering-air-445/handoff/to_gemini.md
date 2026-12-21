---
repo: Margin-of-Error
slug: bering-air-445
task_type: media-scout
created_ist: 2026-12-21 12:11 IST
return_path: bering-air-445/handoff/from_gemini.md
---

# Request for Gemini: media-scout, bering-air-445

## Files in Drive to inspect
- The treatment is in the repo: https://github.com/mkmk749278/Margin-of-Error/blob/claude/adoring-wozniak-rbzasz/films/bering-air-445/treatment.md
- Already have (do not re-find): the USCG photo of the wreck (Commons "Bering_Air_Crash_USCG_Alaska.jpg"), N215BA at
  Nome (Commons, CC BY 4.0), Nome Airport hangar (Commons, PD), DVIDS 996283 (Kodiak Jayhawk exercise), the USCG
  "Healy, Renda arrive with fuel to Nome" video (YouTube iSIa2qE9ufs).

## Round focus (21 DEC 2026): REAL footage for the realism the film lacks
The owner chose real footage over AI for every realistic shot. We need, most important first:
1. **U.S. Coast Guard (District 17 / Arctic District, Air Station Kodiak, HC-130J Kodiak) video or photos of the
   search for and recovery of Bering Air flight 445, 6–9 FEB 2025** (DVIDS, uscg.mil news releases, USCG YouTube /
   Facebook originals). DVIDS search pages do not load for us (JavaScript): please open DVIDS yourself and list
   the asset IDs and URLs. Never anything showing victims or remains.
2. **NTSB media for ANC25MA018**: the board meeting video of AIR-26-05 adoption (03 JUL 2026), any investigator
   B-roll or docket photos of the wreckage recovery, any NTSB animation or media briefing (Nome, FEB 2025).
3. **Real Cessna 208B Caravan footage in Alaskan winter** under a commercial-use licence (US federal, CC BY or CC0;
   no NC/ND): taxi, takeoff, a TKS-equipped wing in flight, a cargo pod, a G1000 panel in a 208B.
4. **Real icing footage** (NASA Glenn Icing Research Tunnel, FAA William J. Hughes Technical Center): ice accreting
   on an airfoil leading edge, tailplane icing, SLD ridges. US federal = public domain.
5. Norton Sound / Nome sea ice in February from the air (US federal: NOAA, USCG, NASA, BLM, USGS).

## Specific checks requested
1. For every beat, find the real record on video or in photos, in this order: the investigator's own media (NTSB,
   CSB, FAA, TSB, ATSB, AAIB, HSE: board meetings, investigative hearings, animations, docket photos, drone video),
   US federal agencies (public domain), court and congressional hearing video, Wikimedia Commons, YouTube videos
   marked Creative Commons ("Reuse allowed"), Pexels/Pixabay real footage (never AI-generated). News footage only as
   a lead to the original record.
2. **Name whole videos, not timestamps:** for each, the URL, publisher, length, licence and which beats it serves,
   with a rough "around MM:SS" only as a hint. We download the whole file and pick the exact seconds ourselves.
3. Return ONE click-to-copy Termux line that downloads the whole videos (no @ranges), in exactly this form:
   curl -sL https://raw.githubusercontent.com/mkmk749278/Margin-of-Error/main/scripts/termux_fetch_to_drive.sh | bash -s -- bering-air-445 "URL" "URL"
   Prefer a few long official recordings over many short clips. No reaction videos, reposts, vertical clips or
   watermarked uploads.
4. A table: beat, URL, licence, length, what it shows (as far as you saw), the credit line.
Do not suggest AI-generated images or video for the film.

## Part B (added 21 DEC 2026, 12:15 IST): the most realistic AI workflow, as a test for the owner
Do Part A (real footage) first. Then this: the owner is weighing whether to disclose synthetic content on YouTube.
If they do, the clips must be **far more realistic** than the first Flow test (yours rated 8.5–9; ours: the
in-flight airplane had no struts, the ice grew as fluffy snow, the tail had boots and a low wing, the paper was
gibberish). Nothing goes into the film unless the owner decides; this is a test.
1. **Tell us the best realism workflow you can run today**, from your own tests: e.g. a photoreal still first
   (Imagen / Nano Banana, iterate until the airplane is right), then Veo image-to-video or "frames to video"
   (first and last frame) in Flow, then the 1080p upscale. Which models, which settings, prompt structure,
   negative instructions, how to stop the shape drifting between frames.
2. **Use the attached references for shape only** (from the [GEMINI-HANDOFF] email): two renders of our 3D
   208B (`caravan_shape_ref_front34.jpg`, `caravan_shape_ref_side.jpg`) and the NTSB's Figure 2 of the TKS
   surfaces (`ntsb_fig2_tks_surfaces.jpg`, public domain). The record facts every image must match (NTSB
   AIR-26-05, 1.3.2): a **four-blade** McCauley propeller; an underbelly cargo pod; TKS porous panels on the wing,
   strut and tail leading edges (dull grey metal, never black rubber boots); high strut-braced wing; fixed tricycle
   gear. Plain white, **no livery, no name, no registration**.
3. **Make the test:** shot 1 (ramp, the airplane parked, light snow, dusk) and shot 5 (in flight low over broken
   sea ice) through your best workflow: still first, then 8 s of video. Two takes each. Export from Flow (no
   sparkle watermark) and upload stills and clips to Drive `Margin-of-Error/bering-air-445/flow-test/`, named
   `v2_ramp_still.png`, `v2_ramp_take1.mp4`, etc. If you cannot export, say so, and the owner downloads them.
4. Same hard limits as before: no crash, wreckage, people's faces, rescue, documents or text in the picture.
5. In from_gemini.md: the workflow, the prompts, the links, your honest realism rating, and the credits used.
