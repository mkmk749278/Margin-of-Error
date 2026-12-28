# Gemini handoff request templates

`scripts/gemini_handoff.sh new <slug> <task>` copies one section below into `films/<slug>/handoff/to_gemini.md`
under its front matter. Fill every `<fill: …>` line (push refuses a file that still has one), cut what does not
apply, add what this film needs. Never name anyone or anything outside this channel in a request. Gemini's answer is
a list of leads: each point is checked and logged (PLAYBOOK §14.3).

## task: research
## Files in Drive to inspect
- Case brief: <fill: Drive link to brief.md>

## Specific checks requested
1. Run Deep Research (really run it; open every page you cite) on the case: <fill: case in one line>.
2. What everyone says: the 3–5 strongest YouTube films on it (views, length, angle, what their top comments ask) and
   the common news line.
3. What the record says: NTSB / CSB / FAA / FERC-NERC / DOE / HSE / TSB / ATSB reports, dockets, SEC filings, court
   records, hearing transcripts; each point with its URL, record id and the exact sentence.
4. The dated, documented decision that traded a safety margin for a financial one, if the record shows one; the
   other side's public response.
5. Exhibits that exist (report figures, docket photos, public hearing video, released radio calls) with links.
6. Search words US and UK viewers type.
Do not write a script or a title.

## task: fact-check
## Files in Drive to inspect
- Narration: <fill: Drive link to narration.md>
- Claims file: <fill: Drive link to claims.csv>

## Specific checks requested
1. For every row of claims.csv: open the source URL. Is the quote on the page? Does it support the narration line
   exactly (number, unit, date, name, tense, who found it)? Answer per row: OK / WRONG / UNSUPPORTED / SOURCE DEAD,
   with the correct figure and a better primary record where you find one.
2. Any factual line without a row; any allegation said as fact; any pending case said as settled; any absolute
   ("never", "zero", "permanent") the record does not support.
3. Fairness: any line about a real company or person a US or UK lawyer would flag, and why.

## task: fresh-facts
## Files in Drive to inspect
- Claims file: <fill: Drive link to claims.csv>
- Package: <fill: Drive link to youtube/metadata.json>

## Specific checks requested
1. Anything new in the last 30 days (final reports, rulings, settlements, recalls, statements) that changes or dates a
   line, the title or the description? Give the page and its date.
2. Every "now", "still", "currently" row: still true today?

## task: narration-review
## Files in Drive to inspect
- Narration: <fill: Drive link to narration.md>
- Locked promise (title + thumbnail concept): <fill: one line>

## Specific checks requested
Read it as five viewers: a US airline pilot, a UK civil engineer, a Canadian finance analyst, an Australian
mechanic, and a curious German software developer watching in English.
1. Does sentence 1 keep the thumbnail's promise? Open loop by 0:30, the question by 2:30, re-hooks near 3 and 6 min?
2. Where would each viewer stop watching? Quote the line.
3. Any line that sounds like commentary, outrage, PR or an AI voice-over script; any partisan word; any US body not
   glossed for UK viewers or UK body not glossed for US viewers.
4. Scores 1–10 per viewer: watch to the end, trust, subscribe.
5. Now as someone who knows nothing about the case and hears it once: retell it in five sentences and give its point
   in one. Quote every line that lost you. If you can't retell it, the verdict is CHANGES NEEDED.

## task: audio-audit
## Files in Drive to inspect
- Takes (in order): <fill: Drive links to the enhanced takes: the MP3 copies (under 10 MB, your Drive reader's limit), plus the WAV and the raw take for an A/B>
- Script: <fill: Drive link to narration.md or vo.txt>

## Specific checks requested
Listen to every file in full against the script. The voice is clinical, precise, understated, never dramatic.
1. Wrong, skipped, repeated or added words.
2. Every number, date and decimal read exactly as scripted; acronyms letter by letter as written.
3. Names and places: any mispronunciation, with how it sounded.
4. Delivery: uptalk, vocal fry or whisper, breathiness, swallowed endings, robotic or glitchy spots, clicks,
   loudness, tone or room changes between files.
5. Pace: rushed numbers, quotes or document lines; missing pause before a key number or after an exhibit line.
6. Enhancement A/B: compare each enhanced take with its raw take. Anything Resemble made worse (metallic or watery
   sound, smeared s/sh/f/th, cut breaths, pumping, a changed voice)? Say: enhanced better, same, or worse.
7. Re-take list (exact sentences, in order of importance) and a keep list (5 best moments). Scores 1–10: clarity,
   naturalness, authority, pace, consistency.

## task: cut-audit
## Files in Drive to inspect
- 720p review cut: <fill: Drive link>
- Narration: <fill: Drive link to narration.md>

## Specific checks requested
Watch it in full as a US viewer on a TV across the room, then as a phone viewer holding it sideways.
1. Any still or hold over 1.5 s, any stretch that looks like slides (dark cards, text panels, names on black), any
   frame with nothing real in it.
2. Every critical noun, number and verb: does its picture land on its word? Drift over 100 ms?
3. Text too small to read on a phone; honesty labels (RECONSTRUCTION, ILLUSTRATION) missing where a viewer could be
   misled; on-screen dates not in `05 JAN 2024` form.
4. Music or sound clashing with the voice, dropouts, dead air.
5. The first 30 seconds: would you keep watching? Where in the film would you leave, and why?
6. Return a fix list as a Claude Code spec: timestamp, what is wrong, the exact change.

## task: analytics-audit
## Files in Drive to inspect
- Studio export or screenshots: <fill: Drive link>

## Specific checks requested
1. Read impressions, CTR, average view duration, retention dips, traffic sources, countries, devices, subscribers per
   film; progress to 1,000 subscribers and 4,000 public watch hours.
2. Where viewers leave (timestamps) and why, from the film itself.
3. Three changes for the next film, most valuable first.

## task: media-scout
## Files in Drive to inspect
- The approved treatment and beat sheet: <fill: Drive link to treatment.md>

## Specific checks requested
1. For every beat, find the real record on video or in photos, in this order: the investigator's own media (NTSB,
   CSB, FAA, TSB, ATSB, AAIB, HSE: board meetings, investigative hearings, animations, docket photos, drone video),
   US federal agencies (public domain), court and congressional hearing video, Wikimedia Commons, YouTube videos
   marked Creative Commons ("Reuse allowed"), Pexels/Pixabay real footage (never AI-generated). News footage only as
   a lead to the original record.
2. **Name whole videos, not timestamps:** for each, the URL, publisher, length, licence and which beats it serves,
   with a rough "around MM:SS" only as a hint. We download the whole file and pick the exact seconds ourselves.
3. Return ONE click-to-copy Termux line that downloads the whole videos (no @ranges), in exactly this form:
   curl -sL https://raw.githubusercontent.com/mkmk749278/Margin-of-Error/main/scripts/termux_fetch_to_drive.sh | bash -s -- <slug> "URL" "URL"
   Prefer a few long official recordings over many short clips. No reaction videos, reposts, vertical clips or
   watermarked uploads.
4. A table: beat, URL, licence, length, what it shows (as far as you saw), the credit line.
Do not suggest AI-generated images or video for the film.

## task: thumbnail
## Files in Drive to inspect
- The brief or treatment with the locked promise: <fill: Drive link>
- Facts the thumbnail may show: <fill: Drive link to claims.csv>

## Specific checks requested
Make the three thumbnail images for this film (Gemini makes them, the session finishes them).
1. Concepts, from the locked promise: main <fill: main concept, its words>; challenger 1 <fill>; challenger 2 <fill>.
   Same promise, different composition and angle words.
2. 16:9, 2560x1440 preferred (at least 1280x720), photographic and broadcast-level: natural light, one hero subject
   readable at phone size in one second, at most 3 words exactly as given (big, heavy, high contrast), the number in
   amber and the failure word in red where the concept says so, bottom-right corner empty (the duration badge).
3. Honest: the real kind of aircraft, vessel, part or plant shown generically; never a real person's face, never a
   real airline's or company's livery or logo, never a fake document, report page, record id, chart or news
   screenshot; every number exactly as in claims.csv. No dark slide look, no neon, no HUD readouts.
4. Save the three images in Drive `Margin-of-Error/<slug>/thumbnails/` as `thumb_a_<word>.png`, `thumb_b_<word>.png`,
   `thumb_c_<word>.png`, and reply with their links.
We remove the visible Gemini mark, check every word and number, and export 1280x720 JPG.

## task: second-opinion
## Files in Drive to inspect
- <fill: Drive links>

## Specific checks requested
1. <fill: the exact question>

## How to answer (every task)
Save the answer as `from_gemini.md` (a file or a Google Doc named from_gemini) at the `return_path` above. If you
cannot write to Drive, say so in the `notify_claude` job's summary line (no email: it is retired, 22 DEC 2026). Work
only from the project brief and the files linked in this request; ask if something you need is missing.
Start with this front matter, then the sections:
```
---
repo: <repo>
slug: <slug>
task_type: <task_type>
completed_ist: YYYY-MM-DD HH:MM IST
verdict: APPROVED | FIXES_REQUIRED | DO_NOT_PROCEED
---
```
1. Verdict in one sentence. 2. Findings, most serious first, each with a timestamp (file, mm:ss) or line, what you
saw or heard, why it matters to the viewer, and the exact fix. 3. What is good and must be kept. 4. Anything you
could not open or check (say so; never guess). Every fact you report carries the URL of the page you opened.
