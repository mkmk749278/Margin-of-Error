# Bering Air 445: YouTube package (PLAYBOOK §13.7)

**Status: final, for the 4K master (22 DEC 2026).** The owner approved the 720p cut r3b on 22 DEC 2026; the master
(run 50997171250 over 50963524511) is 965.55 s, 3840×2160, 60 fps, −14.0 LUFS, LRA 2.3, true peak −1.3 dBFS, and
matches r3b frame for frame at 12 spot times. Chapters are from `vo/timing.json`, the timing the master is rendered on.

- 4K master (upload this): https://drive.google.com/file/d/1hQEEhahT4L3mWgyIpSRNxnYP6I-Vr8td/view
- Approved cut r3b (720p): https://drive.google.com/file/d/1pkhNlcKlcb1Z3kp9Gmsv39ovW4ofu-p7/view
Every fact below is a confirmed row of `claims.csv` (ids in brackets in the notes, never in the public text).

## Title (Test & Compare: the three pairs locked in `brief.md`)

| # | Title | Thumbnail | Record |
|---|---|---|---|
| 1 (main) | Bering Air 445: The Paperwork Said 9,044 lb. The NTSB Estimated 9,798. | `thumbnails/thumb_a_736lb.jpg` (736 LB OVER) | C03, C02 |
| 2 | Bering Air 445: The Manifest Rule the NTSB Has Asked For Since 1989 | `thumbnails/thumb_b_4times.jpg` (ASKED 4 TIMES) | C05, C06 |
| 3 | Bering Air 445: The Fuel Gauge That Contradicted the Paperwork | `thumbnails/thumb_c_fuel_v2.jpg` (1,000 vs 1,464) | C04 |

```
Bering Air 445: The Paperwork Said 9,044 lb. The NTSB Estimated 9,798.
```

```
Bering Air 445: The Manifest Rule the NTSB Has Asked For Since 1989
```

```
Bering Air 445: The Fuel Gauge That Contradicted the Paperwork
```

Search-safe fallback (company + flight + report; §13.2), for a 7-day read under 1,000 impressions, through Test & Compare:

```
Bering Air Flight 445: What the NTSB Final Report Found
```

`title_lint.py`: all four PASS (22 DEC 2026).

## Description

```
Bering Air flight 445, from the NTSB final report (AIR-26-05): the Textron 208B Caravan that crashed near Nome, Alaska, on 6 February 2025 took off about 736 pounds over its maximum weight, the NTSB estimated, on a flight report that showed it within limits. The pilot and nine passengers died.

The paperwork said 9,044 pounds; the US National Transportation Safety Board (NTSB) estimated about 9,798. The airplane's own avionics logged 1,464 pounds of fuel; the flight report said 1,000. This film reads the report and the public docket record by record: how the Caravan was certified for weight and ice, what the airplane's last 35 legs show, how the US regulator (the Federal Aviation Administration, FAA) oversaw the airline, and the federal load-manifest rule the NTSB first asked to extend to single-engine aircraft in December 1989, and has asked for four times.

Findings are the NTSB's; our own reading is said as ours. The NTSB found the pilot's qualifications and medical condition were not factors. The lawsuits filed by victims' families are allegations, in cases pending as last reported (August 2026), and Bering Air's responses are given as published.

0:00 Bering Air 445: the paperwork and the avionics
1:34 The Caravan: built for weight and for ice
3:32 Flight 445's flight report
4:46 35 legs, seven over the limit
5:34 The company's checks and the FAA's oversight
7:29 The manifest rule, asked for since 1989
10:18 The last flight
11:49 How the wing stalled
12:43 The NTSB's probable cause
13:43 Since the crash
14:52 The company, the lawsuits, the rule today

SOURCES
NTSB Aircraft Accident Report AIR-26-05, Bering Air flight 445, Textron Aviation 208B, N321BA (dated 3 July 2026, released 30 July 2026): https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR-26-05.pdf
NTSB public docket ANC25MA018 (pilot flight reports, interviews, the FAA party submission of 14 April 2026): https://web.ntsb.gov/Docket/?ntsbnumber=ANC25MA018
NTSB safety recommendation letter to the FAA, A-26-64 and -65 (30 July 2026): https://www.ntsb.gov/safety/safety-recs/recletters/A-26-064-065.pdf
NTSB news release, 30 July 2026: https://www.ntsb.gov/news/press-releases/Pages/NR20260730.aspx
NTSB safety recommendations A-89-135, A-99-061, A-15-029, A-24-018 (CAROL): https://data.ntsb.gov/carol-main-public/sr-details/A-24-018
14 CFR 135.63, recordkeeping requirements (eCFR): https://www.ecfr.gov/current/title-14/chapter-I/subchapter-G/part-135/subpart-A/section-135.63
Lawsuits: Alaska Public Media, 11 February 2026: https://alaskapublic.org/news/alaska-desk/2026-02-11/3-more-families-sue-bering-air-a-year-after-deadly-crash-near-nome
Bering Air's response to the report: The Nome Nugget, 5 August 2026: https://www.nomenugget.com/news/ntsb-releases-final-report-flight-445

PICTURES
U.S. Coast Guard photograph, released 7 February 2025 (public domain). Bering Air hangar, Nome: U.S. House of Representatives (public domain, via Wikimedia Commons). Bering Air Caravan N215BA, a sister aircraft, not the accident airplane: Quintin Soloviev, CC BY 4.0, via Wikimedia Commons. Icing footage: NASA Glenn Research Center and FAA training films (public domain). The 3D airplane is our reconstruction from the report and is labelled RECONSTRUCTION on screen.

Reconstructions, illustrations and transcriptions are labelled on screen. Corrections are pinned in the comments the day we learn of them.

#BeringAir #NTSB #Alaska
```

## Tags (Studio "Tags" field)

```
Bering Air 445, Bering Air crash, Bering Air flight 445, Nome Alaska plane crash, NTSB final report, AIR-26-05, Cessna Caravan crash, Textron 208B, load manifest, overweight aircraft, aviation accident investigation, Unalakleet
```

## Pinned opening comment (§13.8)

```
If you've flown or dispatched single-engine commuter flights in Alaska: with no federal manifest required, how did the operators you worked for actually check the weights before takeoff? We'd like to hear how it's done in practice.
```

## Captions

`bering-air-445.en.srt` (262 cues), built from the measured word times by `make_srt.py`; figures as digits,
acronyms written plainly. Rebuild: `python3 films/bering-air-445/youtube/make_srt.py`.

## Studio checklist (for the owner at release)

- [ ] Title 1, thumbnail A; Test & Compare with pairs 2 and 3.
- [ ] Description and tags above; English SRT uploaded and set to serve.
- [ ] Altered or synthetic content: **No** (owner, 10 NOV 2026).
- [ ] Category: Science & Technology. Made for kids: **No**. Language: English.
- [ ] Location: Nome, Alaska (re-applied and read back once public).
- [ ] Pinned comment above, posted from the channel.
- [ ] Before release: the suits' status re-checked on Alaska CourtView (owner item S55); the CAROL status line
      ("as of mid-December 2026") re-read the day before release and the narration's date still true.

## Released

- **Uploaded 22 DEC 2026, 09:05 UTC, by the session (owner's slot: today 8 PM IST):** https://youtu.be/1v6zuznqtXg,
  private, publishes 22 DEC 2026 14:30 UTC (8:00 PM IST, 9:30 AM ET). Title 1, thumbnail A, captions, tags, category 28,
  not made for kids, altered or synthetic content No. Location to re-apply once public (the API drops it while private).
- Owner in Studio: Test & Compare with pairs 2 and 3; the pinned comment within 60 s of 14:30 UTC.

## Release plan (§13.6)

- **Upload Unlisted at least 3 hours before the slot** (4K at 60 fps processes slowly); schedule it public at the slot.
- **Slot:** Thursday 14:00–16:00 US Eastern (19:00–21:00 UK) by default; the owner picks the day.
- At the slot: the pinned comment within 60 s. No self-views for 48 hours; touch nothing for the first 2–4 hours.
- **Shorts doors**, one a day from the day after, each with Related video set to the film (treatment, "Shorts"):
  1. two maximum weights (9,062 lb; 8,807 lb when ice was forecast); 2. the rule asked for since 1989;
  3. 1,464 lb of fuel recorded, 1,000 on the paper.
- **Reads:** 24 h (impressions over 1,500 and click-through under 2.5%: the challenger, unless Test & Compare is running);
  48 h reach read (under about 1,000 impressions: the fix order of §13.6); 7 d and 28 d with
  `scripts/retention_read.py films/bering-air-445 --csv FILE`.
- **The day before release:** CAROL re-read for any FAA reply to A-26-64/-65 and A-24-18 (the narration says "as of
  mid-December twenty twenty-six"); a news search for the suits (S55 closed with the dated wording, `cowork_s55.md`).

## Predicted outcome at 7 days (written 22 DEC 2026, before upload)

Baseline from `channel_stats.py` (22 DEC 2026): 8 subscribers; long films 3–23 views each except Titan (2,143);
Shorts 19–1,183 views. Prediction: impressions 400–1,500; click-through 3–5%; average view duration 4:00–5:30
(25–35% of 16:05); views 20–80, most arriving from the Shorts doors; TV share under 15%. Judged at the 7-day read.
