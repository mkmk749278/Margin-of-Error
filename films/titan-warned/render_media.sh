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
for p in 1093 1099; do echo cg082 $p 4; done > "$REC/list"
for p in 303 315 317 318 321 1451; do echo cg112 $p 4; done >> "$REC/list"
for p in 1 8 67; do echo mir $p 3; done >> "$REC/list"
for p in 1 8 68 91 146 148 149 150 151 157 161 212 284 285 296 298 299 300 330 331 334; do echo roi $p 3; done >> "$REC/list"
export REC OUT; export -f page
xargs -P 4 -L 1 bash -c 'page "$@"' _ < "$REC/list"
# The email (Figure 117), cut above the line that shows an office phone number. roi_p151 itself never goes on screen.
python3 - <<'PY'
from PIL import Image
im = Image.open('public/films/titan-warned/pages/roi_p151.jpg')
im.crop((350, 130, 1586, 584)).save('public/films/titan-warned/pages/email_fig117.jpg', quality=93)
PY
