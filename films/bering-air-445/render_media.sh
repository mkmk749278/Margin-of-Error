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
# Act III desk pages (media_manifest.csv): report pages at 150 dpi (PDF page numbers), the docket's W&B sheet for 445
# (Ops Att 15 p. 2) and the flight report for flight 830 (Ops Att 14 p. 2), and the four NTSB recommendation letters
# (ntsb.gov, page 1); the operator's hangar at Nome (Commons, public domain) on a mount
mkdir -p "$OUT/docs"
for p in 11 40 42 48 49 50 51 53 65 68 69 70 73 74 80 81 82; do pdftoppm -r 150 -f $p -l $p -png -singlefile "$R" "$OUT/docs/air_p$p"; done; echo air_pages
pdftoppm -r 150 -f 2 -l 2 -png -singlefile "$REC/Ops_Att15_weight_balance.pdf" "$OUT/docs/att15_445"; echo att15_445
pdftoppm -r 230 -f 2 -l 2 -png -singlefile "$REC/Ops_Att14_pilot_flight_reports_06FEB.pdf" "$OUT/docs/pfr_830"; echo pfr_830
L=$REC/letters; mkdir -p "$L"
for x in A89_135:rec_1989 A99_59_63:rec_2000 A-15-029:rec_2015 A-24-017-019:rec_2024 A-26-064-065:rec_2026; do
  u=${x%%:*}; [[ -s $L/$u.pdf ]] || [[ ! -s $REC/$u.pdf ]] || cp "$REC/$u.pdf" "$L/$u.pdf"; [[ -s $L/$u.pdf ]] || curl -fsSL -o "$L/$u.pdf" "https://www.ntsb.gov/safety/safety-recs/recletters/$u.pdf"
  pdftoppm -r 150 -f 1 -l 1 -png -singlefile "$L/$u.pdf" "$OUT/docs/${x##*:}"; echo "${x##*:}"
done
cp "$FT/footage/clip10.jpg" "$OUT/hangar_nome.jpg"; echo hangar_nome
# Act V: the 2026 letter's pages 2-3 (the reiteration, the chair's signature); the FAA party submission (docket)
for p in 2 3; do pdftoppm -r 150 -f $p -l $p -png -singlefile "$L/A-26-064-065.pdf" "$OUT/docs/rec_2026_p$p"; echo rec_2026_p$p; done
for p in 1 5; do pdftoppm -r 150 -f $p -l $p -png -singlefile "$REC/FAA_party_submission.pdf" "$OUT/docs/faa_sub_p$p"; echo faa_sub_p$p; done
