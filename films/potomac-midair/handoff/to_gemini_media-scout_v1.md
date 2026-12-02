---
repo: Margin-of-Error
slug: potomac-midair
task_type: media-scout
created_ist: 2026-12-02 13:21 IST
return_path: potomac-midair/handoff/from_gemini.md
---

# Request for Gemini: media-scout, potomac-midair

## Files in Drive to inspect
- The approved treatment and beat sheet: https://drive.google.com/file/d/1fE2niNB2N70bgJFlBTywaRrrMOTKk6Kn/view (v2, approved; the beat sheet's Exhibit column names each beat's record)
- claims.csv (record ids and pages): https://drive.google.com/file/d/17ScXbSVW9qVYzt_sf_MSExVJJjmgEbKS/view

## Specific checks requested
1. For every beat, find the real record on video or in photos, in this order: the investigator's own media (NTSB,
   CSB, FAA, TSB, ATSB, AAIB, HSE: board meetings, investigative hearings, animations, docket photos, drone video),
   US federal agencies (public domain), court and congressional hearing video, Wikimedia Commons, YouTube videos
   marked Creative Commons ("Reuse allowed"), Pexels/Pixabay real footage (never AI-generated). News footage only as
   a lead to the original record.
2. **Name whole videos, not timestamps:** for each, the URL, publisher, length, licence and which beats it serves,
   with a rough "around MM:SS" only as a hint. We download the whole file and pick the exact seconds ourselves.
3. Return ONE click-to-copy Termux line that downloads the whole videos (no @ranges), in exactly this form:
   curl -sL https://raw.githubusercontent.com/mkmk749278/Margin-of-Error/main/scripts/termux_fetch_to_drive.sh | bash -s -- potomac-midair "URL" "URL"
   Prefer a few long official recordings over many short clips. No reaction videos, reposts, vertical clips or
   watermarked uploads.
4. A table: beat, URL, licence, length, what it shows (as far as you saw), the credit line.
5. Priority targets for this case (check each and say if it exists, where, and its length):
   - The NTSB board meeting video for AIR-26-02 (the final-report meeting) and any NTSB investigative hearing video
     on DCA25MA108 (the 2025 hearing); NTSB B-roll and on-scene media briefings.
   - The NTSB animation(s) of the collision and the ATC/CVR material, if published (the docket DCA25MA108).
   - Senate Commerce / House hearing video on the collision and on ADS-B In (2025–2026), official channels only.
   - Public-domain FAA or Army footage of Route 4, DCA runway 33 approaches, UH-60L in the Washington corridor.
   - Licence-clean night footage of DCA approaches over the Potomac (Creative Commons, commercial use allowed).
6. Fairness: no victims' faces, no recovery or wreckage close-ups, no family grief footage, no re-voiced audio.
Do not suggest AI-generated images or video for the film.
