# Picture gate, round 3 (720p, run 50943344793)

Full render after the cut-audit r2 fixes (`gemini_cut-audit_r2_check.md`).

- slide_audit: ALL PASS (card 1%, longest card run 7 s, first 60 s 0% cards, page 28%, longest page run 18 s, busiest minute 58%).
- Loudness: I −14.0 LUFS, LRA 2.3. Length 965.55 s. No black frames (blackdetect d=0.05).
- Stills from the render at 7:08, 7:12, 7:18, 9:12, 9:16, 9:25, 12:50, 14:15: the top band clears every page label; REQUEST 4 OF 4; A-24-18 in one form.

Found on the r3 contact sheet, fixed in r3b (block 52200 only):
1. 14:36 p. 61: the elision between two kept passages showed as a bare dark band across the page and read as a render glitch. It is now marked `[ … LINES OMITTED … ]` (the `masked()` helper, internal gaps only).
2. 14:42: the CAROL card sat empty for about 3 s before its first row. The rows now enter with the card; each FAA REPLY chip still lands on its word.
