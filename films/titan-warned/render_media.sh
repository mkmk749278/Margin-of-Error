#!/usr/bin/env bash
# Rebuilds the record pages the film shows (public/films/titan-warned/pages, gitignored) from the source PDFs.
# Page numbers are PDF pages; output names match media_manifest.csv. Rendered at 220 dpi, unaltered.
# A copy of the result is in Drive titan-warned/render-media/pages/.
set -euo pipefail
cd "$(dirname "$0")/../.."
REC=films/titan-warned/assets/records; OUT=public/films/titan-warned/pages; mkdir -p "$REC" "$OUT"
pull() { # Drive file name (titan/records), local name
  [[ -f "$REC/$2" ]] && return
  GDRIVE_INCLUDE="$1" scripts/gdrive_pull.sh titan/records "$REC" >/dev/null; mv "$REC/$1" "$REC/$2"; }
pull "CG 112 MBI Formal Hearing and Post Hearing Transcripts Combined-Rel.pdf" cg112.pdf
pull "TITAN PRELIMINARY INTERVIEW TRANSCRIPTS COMBINED REDACTED.PDF" cg082.pdf
pull "SUBMERSIBLE TITAN MBI REPORT (04AUG2025).PDF" roi.pdf
[[ -f "$REC/mir.pdf" ]] || curl -fsSL -m 180 -o "$REC/mir.pdf" https://www.ntsb.gov/investigations/AccidentReports/Reports/MIR2536.pdf
page() { pdftoppm -f "$2" -l "$2" -r 220 -jpeg -jpegopt quality=90 -singlefile "$REC/$1.pdf" "$OUT/$1_p$(printf "%0$3d" "$2")"; }
for p in 1093 1099 1104; do echo cg082 $p 4; done > "$REC/list"
for p in 303 315 317 318 321 1451; do echo cg112 $p 4; done >> "$REC/list"
for p in 1 8 67; do echo mir $p 3; done >> "$REC/list"
for p in 1 8 68 89 91 146 148 149 150 151 157 161 162 168 212 284 285 296 298 299 300 329 330 331 332 334; do echo roi $p 3; done >> "$REC/list"
export REC OUT; export -f page
xargs -P 4 -L 1 bash -c 'page "$@"' _ < "$REC/list"
# The email (Figure 117), cut above the line that shows an office phone number. roi_p151 itself never goes on screen.
python3 - <<'PY'
from PIL import Image
im = Image.open('public/films/titan-warned/pages/roi_p151.jpg')
im.crop((350, 130, 1586, 584)).save('public/films/titan-warned/pages/email_fig117.jpg', quality=93)
PY
# Transcript lines cut out so the caseworker's name, a witness's name and a family member's name stay off screen (picture_plan.md, trap 3).
python3 - <<'PY'
from PIL import Image
P = 'public/films/titan-warned/pages/'
for src, out, y0, y1 in (('cg112_p0303', 'tr_notified', 540, 1000), ('cg112_p0315', 'tr_eleven', 545, 775), ('cg112_p0317', 'tr_august', 1450, 1830),
                         ('cg112_p1451', 'tr_bahamas', 465, 925), ('cg112_p0321', 'tr_settle', 1230, 1535)):
    Image.open(f'{P}{src}.jpg').crop((180, y0, 1810, y1)).save(f'{P}{out}.jpg', quality=93)
# Three lines of ROI p. 143 on their own: the page also shows an office phone number, which stays off screen (trap 2).
Image.open(f'{P}roi_p151.jpg').crop((300, 1535, 1680, 1682)).save(f'{P}roi_never.jpg', quality=93)
PY
# Cuts added for round 3 (28 DEC 2026); the other clips are copied from Drive titan-warned/render-media/footage/.
A=films/titan-warned/assets/footage; V=public/films/titan-warned/footage; mkdir -p "$V"
cut() { [[ -f "$A/$1" ]] || return 0; ffmpeg -v error -y -ss "$2" -t "$3" -i "$A/$1" -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,fps=30" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -movflags +faststart "$V/$4.mp4"; }
cut yt_tXXvL2OPz04.mp4 382 14 everett_boats
cut dvids_992846.mp4 121.17 4.7 cg_cutter
# The first film's cut of this clip has 5:4 pixels, which a browser shows with black bars: made square, sides cropped.
[[ -f "$V/atl_surface.mp4" ]] && ffmpeg -v error -y -i "$V/atl_surface.mp4" -an -vf "scale=2400:1080,setsar=1,crop=1920:1080:240:0" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -movflags +faststart "$V/atl_passage.mp4"
