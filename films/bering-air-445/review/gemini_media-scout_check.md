# Gemini media-scout: our check (20 DEC 2026)

Gemini's reply (`gemini_media-scout.md`) gives 18 sources. Each one was opened or fetched by us before being counted. Labels follow the treatment: footage of anything other than 445 is shown as **FILE FOOTAGE** and never implies it shows the flight, the search or the crash site.

| # | Source | Verdict | Our note |
|---|---|---|---|
| 1 | DVIDS 996283, Kodiak inland SAR exercise (4K, 3:02) | CONFIRMED | Downloaded in the cloud from DVIDS' own file link; public domain; credit PO2 Ransom / PO3 Snell. A Jayhawk over snowy hills. The search beat can use it, labelled as an exercise and as FILE FOOTAGE. |
| 2 | DVIDS 9497959, HC-130J on a snowy JBER ramp (2000 px) | CONFIRMED | Public domain; photo by Alejandro Pena, 28 JAN 2026. Good still for the "a Coast Guard HC-130 found the wreck" beat, labelled FILE PHOTO. |
| 3 | DVIDS 1002629, Chefornak ice rescue (1080p, 4:00) | NOT CONFIRMED for use | The footage is real and public domain, but it is a night hoist of four **living** survivors. Shown next to 445, where all ten died, it implies a rescue that never happened. Rejected. |
| 4 | DVIDS 600027, Kivalina hunters (576p, 0:41) | NOT CONFIRMED for use | Spring tundra, living people, low resolution. Rejected. |
| 5–12 | 8 YouTube videos (USCG iSIa2qE9ufs, 6-WDstwZZQI; NASA 8ZcRFmlSoSY, TDyeJ3hcCZY, TjYgPNWqNDo; FAA OmgiZVOSgI8, bVhpNf3uxIg, wyq2SJ3CoFI) | PARTLY | YouTube is blocked from the cloud, so they go to the owner's Termux line, whole videos. Each licence is checked again in its `.info.json` and each file is looked at before use. A government channel does not by itself make a video public domain: a licence or channel line that says otherwise rules the clip out. |
| 13 | NTSB vhBLCKfWdQw (St. Mary's briefing) | NOT CONFIRMED for use | A different accident. Even labelled ARCHIVE, putting Homendy's face over a 445 beat suggests she is talking about 445. Left out: the treatment's 0:20 beat uses her documented 445 words over the report's own photos. |
| 14–17 | Commons: N215BA at Nome (CC BY 4.0), Nome_Airport.jpg, OME-d.jpg, Unalakleet BLM | PARTLY | Commons refuses this container (429), so these go to Termux too. Licence and author are read again on each file page before use. N215BA is a different airframe from 445 (N321BA, per the report): if used, it is labelled as a Bering Air Caravan, never as the accident aircraft. |
| 18 | AIR-26-05 figures and photos | CONFIRMED | Already in hand, and the first choice for every 445 picture. |

**Gemini did not answer** the round-1 add-on about the five blocked records (FAA letter of 04 NOV 2024; NTSB letters A-89-135, A-99-61, A-15-29 and the 2024 SIR; Bering Air's public response in two outlets; the USCG photo licence; docket passages). Re-asked in round 2.

**Lesson:** a scout's "public domain" is a lead too. A real, licence-clean clip can still mislead (survivors, a different crash, a different airframe), so every clip is judged against what the film's beat would make a viewer believe.

## The owner's Termux fetch (20 DEC 2026, 17:19 IST): what came back
11 of 13 arrived (YouTube refused clip01, the Nome pack-ice video, and clip03, NASA's SLD tunnel; both stay listed
for a later re-run). Every file was opened and looked at; rows in `media_manifest.csv`.
- **Kept, pending its licence: clip13, the Coast Guard's photo of the 445 wreck** on the ice pack (N321BA legible, two
  responders). It is the opening's consequence shot at 0:24 once the file page's licence is read (Gemini round 2
  item 4; Commons still refuses us). The dark objects in its lower third are cropped out.
- **Kept, pending its licence: clip09**, a Bering Air Caravan (N215BA) on a snowy ramp, labelled as not the accident
  aircraft.
- **Rejected:** the FAA's three videos (slides, a cartoon, a web-portal screen recording: PLAYBOOK §6.8); NASA's
  intern feature; the 320x240 Coast Guard C-130 clip; the airport aerial (Alaska DOT credit, text overlay); the
  summer river photo. **On hold:** the hangar photo (its "public domain" is doubtful).
- **Licences:** every YouTube `.info.json` has an empty licence field (YouTube's standard licence). The federal
  agencies' own works are public domain by law, but each span used is checked for third-party material first.
**Lesson:** Gemini's list was 18 sources; 3 survive for the film so far. A scout's list is where looking starts.
