#!/usr/bin/env bash
# Builds public/films/west-reading/ (the render media) from the records, every one public domain (media_manifest.csv):
# the NTSB report PIR-25-01 (ntsb.gov) and the PA PUC enforcement bureau's complaint, docket C-2026-3061133 (PUC
# document 1918492, puc.pa.gov). REC defaults to the local records folder; on a runner the files download.
set -euo pipefail
cd "$(dirname "$0")/../.."
REC=${REC:-assets/west-reading/records}; OUT=public/films/west-reading; mkdir -p "$REC" "$OUT"
R=$REC/PIR2501.pdf; C=$REC/1918492.pdf; M=$REC/1946130.pdf
[[ -s $R ]] || curl -fsSL -o "$R" https://www.ntsb.gov/investigations/AccidentReports/Reports/PIR2501.pdf
[[ -s $C ]] || curl -fsSL -o "$C" https://www.puc.pa.gov/pcdocs/1918492.pdf
[[ -s $M ]] || curl -fsSL -o "$M" https://www.puc.pa.gov/pcdocs/1946130.pdf
# report figures as embedded (no re-render), by page and image index (pdfimages -p names: fig-PPP-NNN)
t=$(mktemp -d); pdfimages -png -p "$R" "$t/fig"
fig() { cp "$t/fig-$1.png" "$OUT/$2.png"; echo "$2"; }
fig 015-003 fig03_pipes      # Palmer-owned pipes: steam, condensate, chocolate conduits (NTSB)
fig 017-004 fig04_plan       # gas system and Palmer pipes, plan (NTSB)
fig 019-005 fig05_tees       # the retired 1982 tee and the 2021 replacement on the main (NTSB)
fig 026-006 fig06_valves    # valves involved in the response (NTSB)
fig 029-007 fig07_tee        # Aldyl A service tee components (NTSB)
fig 035-009 fig09_barhole    # bar hole readings (NTSB)
fig 038-010 fig10_smoke      # smoke from the conduit (NTSB)
fig 038-011 fig11_dig        # excavation at the accident location (NTSB)
fig 040-012 fig12_conduit    # chocolate pipe conduit from the basement (NTSB)
fig 042-013 fig13_crack      # the retired tee's longitudinal fracture (NTSB)
fig 043-014 fig14_tower      # tower interior, insert top missing (NTSB)
fig 044-016 fig15_scg        # slow crack growth region (NTSB)
fig 045-017 fig16_delrin     # Delrin insert fracture surface (NTSB)
fig 047-018 fig17_steam      # through-wall cracks in the steam pipe (NTSB)
rm -rf "$t"
# pages as scans for the desk (white paper): the report cover, the spec page (p. 28), the complaint's first page
page() { pdftoppm -f "$2" -l "$2" -r "$4" -png -singlefile "$1" "$OUT/$3"; echo "$3"; }
page "$R" 1 pir_cover 170
page "$R" 28 pir_p28_spec 200
page "$C" 1 complaint_p1 170
page "$R" 50 pir_p50_bulletin 200
page "$R" 23 pir_p23_alarm 200
page "$R" 75 pir_p75 200
page "$R" 76 pir_p76 200
page "$R" 78 pir_p78 200
page "$R" 17 pir_p17 200
page "$R" 65 pir_p65 200
page "$C" 8 complaint_p8 200
page "$C" 9 complaint_p9 200
page "$C" 30 complaint_p30 200
page "$M" 1 mediation_p1 200
page "$R" 92 pir_p92 200
page "$R" 70 pir_p70 200
page "$R" 71 pir_p71 200
page "$R" 72 pir_p72 200
page "$R" 24 pir_p24 200
page "$R" 25 pir_p25 200
page "$R" 33 pir_p33 200
page "$R" 95 pir_p95 200
page "$R" 9 pir_p9 200
page "$R" 10 pir_p10 200
page "$R" 73 pir_p73 200
page "$R" 74 pir_p74 200
page "$R" 60 pir_p60 200
page "$R" 58 pir_p58 200
page "$R" 110 pir_p110 200
page "$C" 37 complaint_p37 200
A=$REC/2026-01321.pdf; [[ -s $A ]] || curl -fsSL -o "$A" https://www.govinfo.gov/content/pkg/FR-2026-01-23/pdf/2026-01321.pdf
page "$A" 1 fr_adb_p1 200
# NTSB board meeting, 10 DEC 2024 (public domain; media_manifest.csv): the phone's fetch_clip spans in Drive west-reading/clips
CL=${CL:-assets/west-reading/clips}; mkdir -p "$OUT/clips"
clip() { ffmpeg -v error -y -i "$CL/$1" -an -vf "scale=1280:720,fps=30" -c:v libx264 -preset medium -crf 20 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -movflags +faststart "$OUT/clips/$2.mp4"; echo "$2"; }
clip ntsb_board_190-250.mp4 board_chair
clip ntsb_board_1990-2105.mp4 board_slides
clip ntsb_board_16140-16220.mp4 board_dais
clip ntsb_board_13865-13925.mp4 board_room
