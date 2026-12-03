# Gemini media-scout: check (03 DEC 2026)

Gemini's reply (`gemini_media-scout.md`, 09:47 IST) came through as its verdict paragraph only; no table and no
Termux line. That doesn't matter much: the owner had already run a Termux fetch on 02 DEC (Drive
`potomac-midair/footage/`, `fetched.csv`, ten videos, about 8.7 GB). Each lead is checked below against the files
themselves (`.info.json`, ffprobe, speech-to-text on the audio, docket Exhibit 23-A).

| # | Gemini's lead | Verdict | What we found |
|---|---|---|---|
| 1 | The NTSB animations carry official ATC audio playback and a synchronized CVR/ATC transcript | **CONFIRMED** | The NTSB's own descriptions say so (C51). clip04 (SQm-fRrNMjM): the released tower audio runs 7:56–9:43. The advisory (20:46:01) is at ~7:56, "do you have the CRJ in sight" / "pass behind that CRJ" / "aircraft in sight, request visual separation" at ~9:34–9:42. An NTSB narrator speaks between the calls, so we cut only the ATC spans. |
| 2 | 0:20 and 9:40–11:10 can use that audio | **CONFIRMED** | The treatment's fallback (transcript over a waveform labelled RECONSTRUCTION) is no longer needed. 0:20 uses the real advisory; the 0.8 s moment plays the real tower call with the docket's three columns (C40). |
| 3 | Board meeting, hearing days 1–3, Senate hearings exist on official channels | **CONFIRMED** | clip05 board meeting (27 JAN 2026, 7:48:35, chaptered), clip06–08 hearing days (7:22, 10:06, 11:19), clip09 Senate Commerce 12 FEB 2026, clip10 subcommittee 19 MAY 2026. |
| 4 | Lengths 12:44, 8:51, 3:03, 11:20 | **PARTLY** | Measured: 12:44, 8:50, **2:42** (not 3:03), 11:20. |
| 5 | @CommerceRepublicans as a source | **PARTLY** | The footage is Senate committee proceedings (a US government work). The channel is the majority's: we credit "U.S. Senate Committee on Commerce, Science, and Transportation" and never show the channel name (no side). |
| 6 | DVIDS "Flyover 40th annual Army Ten-Miler" | **NOT CHECKED YET** | Not fetched. Would be UH-60 B-roll over Washington; only if Act II needs a real helicopter shot not in the NTSB set. |
| 7 | Wikimedia Commons category | **NOT CHECKED YET** | The Commons API rate-limited this IP today. Low priority: the NTSB set covers every beat. |
| — | Pexels "sunset cruise on the Potomac" (clip11 in `fetched.csv`) | **FAILED** at fetch | Not needed: night river shots come from the NTSB surveillance and visibility videos. |

## New fact from the check (C50)
The docket's columns show what each party heard. Tower recording, 20:46:01: "…a C-R-J at one thousand two hundred
feet **circling** runway three three." The helicopter's recorder: "…one thousand two hundred feet **for** runway
three three." That is finding 26 (C28, degraded reception) heard word for word. It goes into Act IV as the
helicopter seat's first beat, with the two columns on the desk.

## Fairness and care
- clip04's surveillance camera (10:03–11:11) shows the two sets of lights crossing. **The owner decides** whether the
  film shows the moment of impact. Our recommendation: cut on the crossing, before the flash, and hold the river.
- The instructor pilot is addressed as "ma'am" in the CVR (20:47:52). The crew stays unnamed, as the report keeps
  them; no CVR line is used beyond those the narration needs.
- The tower interior photo (clip03) is already redacted by the NTSB; we use it as released.

## Next
Exact spans picked from the files during choreography (step 8), logged in `media_manifest.csv` (`use` from
CANDIDATE to ON_SCREEN with the excerpt seconds).
