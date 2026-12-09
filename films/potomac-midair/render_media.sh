#!/usr/bin/env bash
# Builds public/films/potomac-midair/ (the render media) from Drive: NTSB footage pulled to films/potomac-midair/assets/footage
# (scripts/gdrive_pull.sh potomac-midair/footage …), the report from assets/records/AIR2602.pdf (claims.csv URL).
# Excerpts only, muted, 1920x1080 30 fps, bitrate-capped. Pages 1870 px wide (scripts/page_phrases.py's default).
# All NTSB material is a US government work (public domain): media_manifest.csv.
set -euo pipefail
cd "$(dirname "$0")/../.."
SRC=${FOOTAGE_SRC:-films/potomac-midair/assets/footage}; OUT=public/films/potomac-midair/footage; mkdir -p "$OUT"
enc() { # name src start end
  [[ -s $OUT/$1.mp4 ]] && { echo "$1 (kept)"; return; }
  [[ $SRC == http* || -e $SRC/$2 ]] || { echo "$1 (no $2 here: skipped)"; return; }
  ffmpeg -v error -y -ss "$3" -to "$4" -i "$SRC/$2" -an -vf "scale=1920:1080:flags=lanczos,fps=30" \
    -c:v libx264 -preset medium -b:v 8M -maxrate 10M -bufsize 16M -pix_fmt yuv420p "$OUT/$1.mp4"; echo "$1"; }
# NTSB animation with released ATC audio (clip04, SQm-fRrNMjM): picture only, the mix lays the released audio
enc c04_intro   clip04.mp4 0 60
enc c04_routes  clip04.mp4 125 250
enc c04_approach clip04.mp4 262 378
enc c04_profile clip04.mp4 378 600
# the shoreline surveillance camera: cut on the crossing, before the flash (owner, 03 DEC 2026: impact never shown)
enc c04_shore   clip04.mp4 600 671.6
# visibility studies: PAT25 and flight 5342 seats (clip02), the tower (clip03)
enc c02_vis     clip02.mp4 0 530
enc c03_tower   clip03.mp4 0 162
# Act IV: the NTSB board-meeting overview animation's traffic map, 20:45:54-20:46:26 (clip01, 2H_A6mHsHk0)
enc c01_traffic clip01.mp4 548 600
# the board meeting, 27 JAN 2026 (clip05, uR3CPcesQqM): the Chair, framed above the desk placard (fairness: role only)
enc c05_board clip05.mp4 15030 15062
# sworn hearing lines (Act III; holds.json clips), 3 s of picture either side of the audio cut. clip06/clip08 are
# 1.7-2.5 GB: FOOTAGE_SRC=http://127.0.0.1:8099 with `rclone serve http gd:potomac-midair/footage` reads only the span.
enc h06_charting clip06.mp4 13765.97 13786.05
enc h08_coo      clip08.mp4 26417.5  26430.45
enc h08_adsb     clip08.mp4 14580.9  14602.45
# r3 cutaways (09 DEC 2026, review/gemini_cut-audit_r2_check.md B1): the overview animation (clip01) and the board
# meeting (clip05): its staff (framed above the desk placards: role only) and its presentation graphics (cropped)
enc c01_alt   clip01.mp4 186 216
enc c01_r4    clip01.mp4 216 262
enc c01_tfc2  clip01.mp4 448 520
enc c01_circ  clip01.mp4 560 586
enc c01_tfc3  clip01.mp4 598 650
enc b_staff   clip05.mp4 13521 13555
enc b_tcas    clip05.mp4 12226 12254
enc b_cas     clip05.mp4 11890 11928
enc b_tablet  clip05.mp4 11862 11888
enc b_helmet  clip05.mp4 11420 11456
enc b_runway  clip05.mp4 4763 4807
PG=public/films/potomac-midair/pages; mkdir -p "$PG"
for p in ${PAGES:-1 23 62 77 79 81 83 84 105 108 109 117 152 230 274 300 324 175 176 177 231 232 238 246 247 273 279 280 303 306 330 58 80 100 101 104 105 259 296 322 327 328 329 133 81 24 39 239 251 277 289 323 324 325 330 331 343}; do
  [[ -s $PG/p$(printf %03d $p).jpg ]] || pdftoppm -f $p -l $p -scale-to-x 1870 -scale-to-y -1 -jpeg -jpegopt quality=90 -singlefile films/potomac-midair/assets/records/AIR2602.pdf "$PG/p$(printf %03d $p)"
done
# the docket's combined CVR/ATC transcript (DCA25MA108 Exhibit 23-A; Drive potomac-midair/src/), landscape pages
TX=films/potomac-midair/assets/records/DCA25MA108_ex23A_combined_transcript.pdf
for p in 30 33; do
  [[ -s $PG/t$(printf %03d $p).jpg ]] || pdftoppm -f $p -l $p -scale-to-x 1870 -scale-to-y -1 -jpeg -jpegopt quality=90 -singlefile "$TX" "$PG/t$(printf %03d $p)"
done
echo done
