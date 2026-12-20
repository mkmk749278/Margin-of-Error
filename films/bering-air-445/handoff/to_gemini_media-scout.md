---
repo: Margin-of-Error
slug: bering-air-445
task_type: media-scout
created_ist: 2026-12-20 16:28 IST
return_path: bering-air-445/handoff/from_gemini.md
---

# Request for Gemini: media-scout, bering-air-445

## Files in Drive to inspect
- The approved treatment and beat sheet: `treatment.md`, attached below (this handoff/ folder).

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

## Film-specific needs (most wanted first)
1. **US Coast Guard search and recovery, 06–08 FEB 2025** (DVIDS, USCG District 17 / Alaska, Coast Guard News YouTube):
   aerial video of the sea ice off Nome, the HC-130 search, the site found on the ice. Public domain. For 0:00 and
   0:50. No footage that shows victims or recovery of bodies.
2. **NTSB media briefings in Nome, FEB 2025** (Chair Homendy on scene; NTSB YouTube / Flickr / B-roll): for the real
   human at 0:20. Also any NTSB B-roll of the wreckage examination.
3. **Nome and Unalakleet** airports, ramp and weather, and Cessna 208B Caravans operating in Alaska in winter, from
   public-domain or Creative Commons sources only (no airline's own promo video, no livery close-ups needed).
4. **FAA**: any public video on Part 135 oversight, the Safety Assurance System, or weight and balance (SAFO 18012)
   that a fair Act III could quote.
5. **Freezing drizzle / SLD icing** explainer footage from NASA Glenn (Icing Research Tunnel, public domain) for 1:45
   and 11:05.
Do not include any of the rival YouTube films or news broadcasts as footage; news only as a lead to the original.


## Claude's reply, round 1 (2026-12-20 16:39 IST): also in this request (no laptop route is available)
Besides the media scout, please find and open these, and give each URL with the exact sentences:
1. The FAA's letter of 4 NOV 2024 on A-24-18 (CAROL): the full text of its reasoning on data and cost, and the line
   "consider our actions complete" if it is there. Also the NTSB's AUG 2025 reply.
2. The NTSB recommendation letters for A-89-135 (DEC 1989), A-99-61 and A-15-29, and the 2024 Part 135 special
   investigation report that issued A-24-17/18 (its record id and PDF URL). Static ntsb.gov PDF links if they exist.
3. Bering Air's response to the final report: the KTOO / Alaska Public Media article of 30 JUL 2026 (its exact
   sentence and the reporter's name), and any second outlet that reports the same.
4. The licence line on the Wikimedia Commons file page "File:Bering_Air_Crash_USCG_Alaska.jpg" (author, date, source
   URL on a Coast Guard or DVIDS site).
5. If you can open any NTSB docket ANC25MA018 document (Operational Factors Attachment 10 pilot flight report fuel
   loads; the interview summaries of the FAA POI, director of safety and president), quote the passages about weight,
   fuel and manifests with page numbers. If not, say so in one line.
