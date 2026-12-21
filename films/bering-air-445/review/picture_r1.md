# Picture gate, round 1 (720p, run 50876203136 + rescue 50888909717)

`bering-air-445_r1_720p.mp4`, 965.55 s (57,933 frames at 60 fps), 1280×720, mixed at −14.0 LUFS, −1.4 dBTP.
Drive: `bering-air-445/renders/`. Internal only (polished only: this round is not sent to the owner).

## Render gate

- Shard dark-flash gate failed three blocks on the first pass: 979 and 1473 (cold-open fades), 5463 (Act I → II),
  44079 (Act IV → V). Cause: each act's first shot faded in from the desk colour. Fix: every act's first shot now
  cuts straight in (`shotO`, `from === CUT.start`); the open's two dissolves became straight cuts. The rescue run
  passed all three blocks; luma across 5461–5465 goes 131.6 → 149.6 with no dip.

## slide_audit (PLAYBOOK §6.8)

| Measure | r1 | Gate | |
|---|---|---|---|
| card share, whole film | 3% | ≤ 30% | pass |
| longest card run | 14 s (0:31–0:45) | ≤ 12 s | FAIL |
| card share, first 60 s | 23% | ≤ 25% | pass |
| page share, whole film | 37% | ≤ 45% | pass |
| longest page run | 149 s (12:15–14:44) | ≤ 20 s | FAIL |
| page share, busiest minute | 100% (minute 13) | ≤ 60% | FAIL |

**What a viewer would see:** two and a half minutes of report pages back to back at the verdict, the same pattern
that lost an earlier cut's viewer (the gate's origin). The audit is right, not a false alarm.

## Fixes for round 2

1. **Open, 0:31–0:45:** the Table 3 ledger sat over the Coast Guard photo at 20% opacity and read as a dark card.
   The photo now sits at 55%, lighter blur (frame: 68% dark, under the card threshold).
2. **Act V, sentences 136–155:** re-staged so the record appears as a mounted page plus a loupe on the exact
   line being read (the real scan, magnified, never retyped), beside the 3D airplane or the Nome hangar photo:
   - 136–139 findings 4, 9, 11, 1: in flight, the page changes p. 67 → p. 68 → p. 67 with the line read.
   - 142 "also causal", the weight: on the ramp, the load rising in the cutaway.
   - 143 contributing, operator then FAA: the Bering Air hangar photo (cropped as in Act III).
   - 148–150 since the crash (p. 36): ramp, high camera. No highlight on "manipulate" (fairness v2 kept).
   - 151 the FAA submission's cover (date, then title); 152–153 p. 5 stays full page.
   - 154–155 the 2026 letter: date, A-26-64, A-26-65, A-24-18 reiterated, each on its own line.
   Full pages kept where the page *is* the beat: the probable cause whole (140–141, and its three parts 144–146),
   the chair's letter (147), p. 5 of the submission, p. 61's "entitled".
   Predicted runs: none over 18.3 s; minutes 12/13/14 at about 28% / 30% / 33%.
3. Loupe crops measured from the scans' own line positions (ink row profile), so no loupe cuts a line in half.
   Every inset frame measured at 8–20% page pixels (gate counts a page frame above 25%).

Gates after the edit: `tsc` clean; sync_audit 171/171; unused cues 0; cues re-exported (251); mix re-run.

## Round 2

Blocks 0, 1800, 43200–52200 re-rendered over rounds 1 and 1-rescue (run 50900165172); re-mix 50900161215.
Round 2 is checked with the same measures before the Gemini cut-audit.
