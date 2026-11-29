# Picture gate, 4K60 master (29 NOV 2026)

File: Drive `lpt-goes-steel/renders/lpt-goes-steel_master_4k60.mp4` (1,940,116,502 bytes; Drive size matches).
Rendered by run 46222816768 from `main` at `4093a03` (29 blocks of 30 s, at most 15 at once); joined by run
46243940196 (`join_from`), whose Drive upload was rate-limited, so the film was taken from that run's `film` artifact
and uploaded from the session with the paced settings of PR #143.

| Check | Result | |
|---|---|---|
| Format | 3840×2160, 60 fps, H.264 yuv420p, AAC 48 kHz stereo, 17.9 Mb/s | pass |
| Length | 867.617 s = 52,057 frames = `vo/timing.json` | pass |
| Loudness (ffmpeg ebur128) | integrated -14.0 LUFS, LRA 2.4 LU | pass |
| True peak | -1.7 dBTP (limit -1.5) | pass |
| Pure-black frames | none; see the dips below | pass |
| Frozen frames | none: two near-still holds of 1.1 s (below) still change ~5% of pixels | pass |

## Dark dips (blackdetect, pix_th 0.10, at 480 px)
The desk colour `#0a0d12` counts as "black" at that threshold. Measured at full frame: 0% pure-black pixels, mean ~15/255.
- 0:47.9 (0.27 s), 5:12.8 (0.35 s, the Act II→III turn Gemini named), 5:36.4 (0.1 s), 8:48.2 (0.3 s), 10:05.9 (0.27 s,
  Act III→IV), 12:25.7 (0.42 s, Act IV→V), 13:40.5 (0.07 s): dissolves through the desk, as designed.
- **14:05.0 (0.07 s, 4 frames, mean 5/255, 49% pure-black pixels):** the Fort Randall footage's own 12-frame fade-out
  crosses the closing coil shot's 14-frame fade-in. It is in the approved r04 720p cut frame for frame (same luma
  curve), so it was left as approved (owner: do not touch the r04 timeline). Fix if wanted: overlap the two fades
  (re-render the last block only, ~45 min, then re-join).

## Near-still holds (freezedetect, n 0.001, d 1 s)
10:08.4 (1.12 s) and 10:18.9 (1.07 s): the Act IV imports chart between its bars landing; 5.3% and 5.9% of pixels change
across each hold. Not frozen frames; the stillness audit (3 s) found none in r04.

## Looked at
0:00.5, 2:28, 5:56, 7:15, 9:12, 11:43.5, 14:24 from the master: cold open, grain HUD, cutaways (7:15 now the SWPA
switchyard, as captioned), Howard window, insulators with the study named, end card.
