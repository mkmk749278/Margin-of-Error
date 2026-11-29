# Gemini cut audit r04: checked (29 NOV 2026)

Source: Drive `lpt-goes-steel/handoff/from_gemini_cut_audit_r04.md` (verdict: approved for 4K). Each point checked here.

| Gemini's point | Our check | Verdict |
|---|---|---|
| Loudness -14.0 LUFS, TP -1.7 | `sound/mix_report.md`: master -14.00 LUFS, -1.90 dBTP; re-measured on the 4K master (`picture_gate_4k.md`) | CONFIRMED |
| 0 frozen frames, one intentional 0.33 s black at 05:12.8 | stillness_audit on r04: 0 runs; 05:12.8 is the Act III turn dissolve | CONFIRMED |
| Hearing clips 00:27, 10:39 synced | clip01/clip02 unchanged since r03, frames looked at | CONFIRMED |
| Zero ping-pong; four document cameras rotate | grep 0, `cam_monotone.py` 0; `assign` never repeats a camera | CONFIRMED |
| 02:27 grain HUD | stills 9000, 9240 | CONFIRMED |
| Cutaways land; 07:14 named "USACE Keystone Powerhouse" | **The strip said "A FEDERAL SWITCHYARD (SWPA)" over the powerhouse interior and its sign** (clip 0–7.6 s). Fixed with the owner's choice: both uses of the clip start at 7.7 s (the switchyard), timing unchanged | CONFIRMED (a defect it surfaced; fixed) |
| Fairness crops hold (05:13, 08:49, 09:08) | `cropH` 1400 both Cliffs shots; Howard window y 590–716 | CONFIRMED |
| Loupe travel drifts past the left edge at 06:00, 07:07, 09:10 | Not blocking (Gemini); left for the next film: clamp `x0` to the line's own left edge | PARTLY (deferred) |
| Render the 4K on Modal, no GitHub Actions | Superseded: owner, 28 NOV and 29 NOV 2026: GitHub Actions, ≤ 15 runners | NOT FOLLOWED (owner's rule) |
