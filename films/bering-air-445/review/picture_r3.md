# Picture gate, round 3 (720p, run 50943344793)

Full render after the cut-audit r2 fixes (`gemini_cut-audit_r2_check.md`).

- slide_audit: ALL PASS (card 1%, longest card run 7 s, first 60 s 0% cards, page 28%, longest page run 18 s, busiest minute 58%).
- Loudness: I −14.0 LUFS, LRA 2.3. Length 965.55 s. No black frames (blackdetect d=0.05).
- Stills from the render at 7:08, 7:12, 7:18, 9:12, 9:16, 9:25, 12:50, 14:15: the top band clears every page label; REQUEST 4 OF 4; A-24-18 in one form.

Found on the r3 contact sheet, fixed in r3b (block 52200 only):
1. 14:36 p. 61: the elision between two kept passages showed as a bare dark band across the page and read as a render glitch. It is now marked `[ … LINES OMITTED … ]` (the `masked()` helper, internal gaps only).
2. 14:42: the CAROL card sat empty for about 3 s before its first row. The rows now enter with the card; each FAA REPLY chip still lands on its word.

## r3b (run 50956977657, block 52200 over r3)
- slide_audit ALL PASS (unchanged figures); I −14.0 LUFS; 965.55 s.
- Checked on the render at 14:37–14:46: the elision reads `[ … LINES OMITTED … ]`; the CAROL rows are on the card within 0.5 s of its entry; the FAA REPLY chips land on their words.
- Drive: https://drive.google.com/file/d/1pkhNlcKlcb1Z3kp9Gmsv39ovW4ofu-p7/view
- This is the cut sent to the owner for approval.

## 4K master (runs 50963524511 + 50997171250, 22 DEC 2026)
- Blocks 0 and 1800 first failed the flash detector on the bottom of the opening's deliberate fades through black
  (frames 254 and 2944); the detector now skips a monotonic ramp (`scripts/render_shards.mjs`), and both blocks
  re-rendered clean.
- 965.55 s, 3840×2160, 60 fps, h264 + aac, 2.14 GB. I −14.0 LUFS, LRA 2.3, true peak −1.3 dBFS (r3b: −14.0).
- 12 spot frames against r3b: mean luma difference 0.8–4.1 (compression only). First 61 s: no isolated dips; the two
  3-frame blacks at 11.12 s and 21.82 s are in r3b at the same frames (the opening's cut-through-black beats).
- Drive: https://drive.google.com/file/d/1hQEEhahT4L3mWgyIpSRNxnYP6I-Vr8td/view
