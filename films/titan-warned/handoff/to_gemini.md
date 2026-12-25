---
repo: Margin-of-Error
slug: titan-warned
task_type: narration-review
created_ist: 2026-12-25 22:44 IST
return_path: titan-warned/handoff/from_gemini.md
---

# Request for Gemini: narration-review (Part 1) and media-scout (Part 2), titan-warned

One reply in two parts. Part 1 first.

## Files in Drive to inspect
- `narration.md`: the full narration as the voice will read it (attached). About 2,330 words plus five hearing clips in the witnesses' own voices, about 16 to 17 minutes (version 2, after an independent fact and fairness pass)
- `claims.csv`: every fact with its source record and exact quote (attached).
- `treatment.md`: the approved treatment and beat sheet (attached).
This request replaces an earlier copy of 22:44 IST: use only the files attached here.

**The case:** in February 2018 the US workplace safety agency emailed the Coast Guard about OceanGate, the company behind the Titan submersible. The Coast
Guard's own 2025 report found the email was not received. Titan imploded on 18 JUN 2023.
**Locked package:** "Titan: The 2018 Email the Coast Guard Never Received" with thumbnail `UNDELIVERED` (an envelope sinking past a submersible).

## Specific checks requested
### Part 1: the narration, as five viewers
A US airline pilot, a UK civil engineer, a Canadian finance analyst, someone who has watched two big Titan films, and a casual US viewer on a TV.
1. Do the first three sentences keep the title's promise? Is there a new hook by 0:30?
2. Where would each viewer stop watching? Quote the line, and give the smallest fix using only rows in claims.csv.
3. Any line that sounds like commentary, outrage or an AI script; any US body not explained for UK viewers; any line a listener would mishear.
4. Does anyone (the CEO who died, the two agencies, the Canadian ministry, the fired director) come out worse or better than claims.csv supports?
5. Is it clear that the 2018 complaint was about the first hull, and that no report says the email would have saved anyone?
6. Length: name any paragraph that drags. Don't propose cutting a line that gives a party's own answer: those are there for fairness.
7. Scores 1-10 per viewer: watch to the end, trust, subscribe. Then `verdict: APPROVED` or `verdict: CHANGES` with a numbered list.

### Part 2: real footage and photos
1. Find the official recordings, whole videos only: the Coast Guard's Titan hearing of SEPTEMBER 2024, day of 17 SEP (David Lochridge) and and 27 SEP (a former Coast Guard Reserve member): we already have clips of both, so only extra views of the room and the board; the Coast Guard's AUG 2025 report release; Coast Guard recovery and St. John's footage;
   the Transportation Safety Board of Canada's JUNE 2026 report release; NTSB material on Titan.
2. Real footage of places and things, public domain or Creative Commons: Coast Guard headquarters in Washington, the US Department of Labor building, Seattle and Everett waterfront,
   St. John's harbour, a government office mail room or in-tray, the federal court in Norfolk, Virginia, deep-sea water column shots (NOAA Ocean Exploration).
3. For each: URL, publisher, length, licence, which beat it serves, the credit line, and how you know it shows what it says. Name whole videos, not timestamps.
4. One click-to-copy Termux line for the whole videos, in exactly this form:
   curl -sL https://raw.githubusercontent.com/mkmk749278/Margin-of-Error/main/scripts/termux_fetch_to_drive.sh | bash -s -- titan-warned "URL" "URL"
Never victims' faces, no reposts, no AI-generated images or video. OceanGate's own promotional footage only as a lead, not for use.
