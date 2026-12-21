#!/usr/bin/env bash
# Builds public/films/bering-air-445/ (the render media) from the records: the NTSB report AIR-26-05 (ntsb.gov,
# claims.csv URL), the docket's pilot flight report (Ops Attachment 14, Drive bering-air-445/records/), the Coast
# Guard's wreck photo (Commons, PD-USGov; Drive records/USCG_wreck_photo.jpg). Every source is in media_manifest.csv.
# REC defaults to the local records folder; on a runner, pull Drive bering-air-445/records there first.
set -euo pipefail
cd "$(dirname "$0")/../.."
REC=${REC:-assets/bering-air-445/records}; OUT=public/films/bering-air-445; mkdir -p "$OUT"
R=$REC/AIR-26-05.pdf
[[ -s $R ]] || curl -fsSL -o "$R" https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR-26-05.pdf
# report figures as embedded (no re-render): Fig. 1 ground track (PDF p. 14), Fig. 9 the fin with ice (p. 36)
img() { local p=$1 name=$2 t; t=$(mktemp -d); pdfimages -f "$p" -l "$p" -png "$R" "$t/i"; mv "$t/i-000.png" "$OUT/$name.png"; rm -rf "$t"; echo "$name"; }
img 14 fig01_track
img 36 fig09_fin_ice
# Fig. 5, the accident airplane's autopilot mode controller (PDF p. 25 holds three images: Textron's Fig. 4, the
# panel inset, then the NTSB's photograph of the controller, the third)
t=$(mktemp -d); pdfimages -f 25 -l 25 -png "$R" "$t/i"; mv "$t/i-002.png" "$OUT/fig05_ap.png"; rm -rf "$t"; echo fig05_ap
# pages as scans for the desk (white paper, 2000 px wide): the report cover; the flight report for flight 445
page() { pdftoppm -f "$2" -l "$2" -r "$4" -png -singlefile "$1" "$OUT/$3"; echo "$3"; }
page "$R" 1 air2605_cover 200
page "$REC/Ops_Att14_pilot_flight_reports_06FEB.pdf" 3 pfr_445 230
# the Coast Guard's photograph of the site, 07 FEB 2025
P=$REC/USCG_wreck_photo.jpg; [[ -s $P ]] || P=assets/bering-air-445/footage/termux/footage/clip13.jpg
cp "$P" "$OUT/uscg_wreck.jpg"; echo uscg_wreck
# Act II footage (media_manifest.csv): FT holds Drive bering-air-445/footage and clips (the phone's fetches); spans as
# logged: NASA Glenn's SLD animation 0:34.0+8.5 s and 0:58.5+5.6 s; the FAA training film's ice, clip 1435-1485 from 24 s
FT=${FT:-assets/bering-air-445/footage/termux}; mkdir -p "$OUT/clips"
cp "$FT/footage/clip09.jpg" "$OUT/n215ba.jpg"; echo n215ba
enc() { ffmpeg -v error -y -ss "$2" -t "$3" -i "$1" -an -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x0a0d12,fps=30" -c:v libx264 -preset slow -crf 18 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -movflags +faststart "$OUT/clips/$4.mp4"; echo "$4"; }
enc "$FT/footage/yt_8ZcRFmlSoSY.mp4" 34 8.5 sld_small
enc "$FT/footage/yt_8ZcRFmlSoSY.mp4" 58.5 5.6 sld_large
enc "$FT/clips/faa_ice_stall_1435-1485.mp4" 24 8 faa_ice
