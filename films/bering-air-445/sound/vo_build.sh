#!/usr/bin/env bash
# Rebuilds films/bering-air-445/assets/vo/film_vo.wav from the enhanced takes (Drive bering-air-445/vo/enhanced), the
# same chain the session ran on 21 DEC 2026: block 1 = b01_enh to 456.25 s joined to the re-take (take b) from 50.71 s
# with a 30 ms triangular crossfade; block 2 = b02_enh; then scripts/vo_timing.py and scripts/film_timing.py.
# Checked bit-identical in the session (film_vo.wav md5 2a7724c62b5ff9a211c18662a955de1e).
# Usage: films/bering-air-445/sound/vo_build.sh DIR_WITH_ENHANCED_WAVS
set -euo pipefail
E=$1
F=films/bering-air-445
T=$F/assets/vo/takes
mkdir -p "$T"
retake=$(ls "$E"/*Marcus*_enh.wav "$E"/bering-air-445_vo_b01_retake2b_enh.wav 2>/dev/null | head -1 || true)
[[ -s $retake && -s $E/bering-air-445_vo_b01_enh.wav && -s $E/bering-air-445_vo_b02_enh.wav ]] || { echo "missing enhanced takes in $E" >&2; exit 1; }
ffmpeg -hide_banner -y -loglevel error -i "$E/bering-air-445_vo_b01_enh.wav" -i "$retake" -filter_complex \
  "[0:a]atrim=0:456.25,asetpts=PTS-STARTPTS[a];[1:a]atrim=start=50.71,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.03:c1=tri:c2=tri" \
  -c:a pcm_s16le "$T/b01.wav"
cp "$E/bering-air-445_vo_b02_enh.wav" "$T/b02.wav"
python3 scripts/vo_timing.py "$F" | tail -2
python3 scripts/film_timing.py "$F" | tail -2
md5sum "$T/b01.wav" "$F/assets/vo/film_vo.wav"
