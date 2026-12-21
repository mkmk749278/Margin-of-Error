#!/data/data/com.termux/files/usr/bin/bash
# Download clips and files on the owner's phone and put them straight into Google Drive, in
# Margin-of-Error/<slug>/footage/, where a cloud session pulls them with scripts/gdrive_pull.sh (PLAYBOOK §11.1).
# Carried over from our earlier tooling): Drive folder Margin-of-Error, rclone
# remote "moe", a list file in this repo, and direct file links (images, PDFs, audio) fetched with curl.
# Why on the phone: YouTube refuses the cloud container; the phone's mobile IP works. Only footage we may use: short,
# credited excerpts of official or news footage, owner-cleared (PLAYBOOK §11.1).
#
# One command in Termux (the session that needs the clips writes it out for you):
#   curl -sL https://raw.githubusercontent.com/mkmk749278/Margin-of-Error/main/scripts/termux_fetch_to_drive.sh | bash -s -- four-missing-bolts --list films/four-missing-bolts/scenes/owner_fetch.txt
# or with URLs directly:  … | bash -s -- four-missing-bolts "https://www.youtube.com/watch?v=ID" "https://youtu.be/ID2@01:10-01:40"
#
# Arguments: <slug>, then URLs and/or --list <repo path>. List lines: "ID_NAME URL[@MM:SS-MM:SS]  # note"; blank and #
# lines are skipped. URL@MM:SS-MM:SS downloads only that range. Videos: max 1080p MP4. Links ending in a file extension
# (.jpg .png .tif .pdf .mp3 .wav .mp4 …) are fetched as files. Bare URLs are named yt_<id>, dvids_<id> or url_<hash>,
# so a file already in the folder is the same source and is skipped, so a re-run only
# fetches what failed.
# First run only: installs python, ffmpeg, nodejs, rclone and a pinned yt-dlp, then creates the rclone remote "moe"
# (Google Drive): a browser opens, sign in with the account that owns the Margin-of-Error folder, tap Allow.
set -uo pipefail
SLUG="${1:?usage: termux_fetch_to_drive.sh <slug> [--list repo/path.txt] [URL[@START-END] ...]}"; shift
MOE_FOLDER_ID=1-_G3XZkhZNlziKrdMrc3baMqOFcxjcfn   # the owner's Drive "Margin-of-Error" folder (created 2026-11-02)
RAW=https://raw.githubusercontent.com/mkmk749278/Margin-of-Error/${MOE_BRANCH:-main}   # MOE_BRANCH=<branch> to read a list not yet on main
OUT="$HOME/moe_fetch/$SLUG"
mkdir -p "$OUT" && cd "$OUT" || exit 1

# A bare URL is named after what it points to, never its position in the job: positional names (clip01, clip02…)
# collided with files from earlier jobs and a whole job was skipped as "already here" (21 DEC 2026).
name_for() {
  local u="${1%@*}" id
  if [[ "$u" =~ (youtube\.com/watch\?(.*&)?v=|youtu\.be/|youtube\.com/shorts/)([A-Za-z0-9_-]{11}) ]]; then id="yt_${BASH_REMATCH[3]}"
  elif [[ "$u" =~ dvidshub\.net/(video|image)/([0-9]+) ]]; then id="dvids_${BASH_REMATCH[2]}"
  else id="url_$(printf '%s' "$u" | md5sum | cut -c1-10)"; fi
  [[ "$1" == *@*:*-* ]] && id="${id}_$(printf '%s' "${1##*@}" | tr -c 'A-Za-z0-9' '-')"
  printf '%s' "$id"
}
entries=()
while [[ $# -gt 0 ]]; do
  if [[ "$1" == --list ]]; then
    curl -sfL "$RAW/$2" -o list.txt || { echo "could not read the list $2" >&2; exit 2; }
    while read -r name url _; do
      [[ -z "${name:-}" || "$name" == \#* ]] && continue
      entries+=("$name $url")
    done < list.txt
    shift 2
  else
    entries+=("$(name_for "$1") $1"); shift
  fi
done
[[ ${#entries[@]} -ge 1 ]] || { echo "give at least one URL or --list" >&2; exit 2; }

command -v rclone >/dev/null && command -v node >/dev/null && command -v python3 >/dev/null \
  || { pkg update -y && pkg install -y python ffmpeg nodejs rclone; }
# ffmpeg must actually run, not just exist: a stale Termux library set leaves a binary yt-dlp cannot use, and then
# ranges fail ("ffmpeg is not installed") and full videos arrive as unmerged .fNNN streams (16 NOV 2026).
if ! ffmpeg -hide_banner -version >/dev/null 2>&1; then
  echo "ffmpeg does not run; repairing it (pkg upgrade + reinstall)"
  pkg update -y && yes | pkg upgrade -y && pkg reinstall -y ffmpeg
  ffmpeg -hide_banner -version >/dev/null 2>&1 || { echo "ffmpeg still does not run: send Claude the output of: ffmpeg -version" >&2; exit 4; }
fi
python3 -m pip show yt-dlp 2>/dev/null | grep -q "^Version: 2026.8.19" || python3 -m pip install -q "yt-dlp==2026.8.19"

if ! rclone listremotes | grep -q "^moe:$"; then
  echo "One-time Google Drive sign-in: a browser opens; choose the account that owns the Margin-of-Error folder and tap Allow."
  rclone config create moe drive scope=drive root_folder_id="$MOE_FOLDER_ID" || { echo "rclone sign-in failed" >&2; exit 3; }
fi

[[ -f fetched.csv ]] || echo "name,file,url,section,title,uploader,duration_s" > fetched.csv
n=0; ok=0
for e in "${entries[@]}"; do
  n=$((n + 1)); name="${e%% *}"; entry="${e#* }"; url="${entry%@*}"; sec=""
  [[ "$entry" == *@*:*-* ]] && sec="${entry##*@}"
  echo "== $n/${#entries[@]} $name $entry"
  done_file=$(ls "$name".* 2>/dev/null | grep -v -E '\.(part|ytdl)$|\.f[0-9]+\.|\.info\.json$' | head -1)
  if [[ -n "$done_file" ]]; then echo "   already here ($done_file), skipped"; ok=$((ok + 1)); continue; fi
  if [[ "$url" =~ \.(jpe?g|png|tiff?|webp|pdf|mp3|wav|flac|m4a|mp4|mov|webm)(\?.*)?$ ]]; then
    ext="${BASH_REMATCH[1]}"
    if curl -sfL --retry 3 --connect-timeout 20 -m 300 -A "Mozilla/5.0 (Linux; Android 14) Mozilla" -o "$name.$ext" "$url"; then
      echo "$name,$name.$ext,$url,,,,"  >> fetched.csv; ok=$((ok + 1))
    else
      rm -f "$name.$ext"; echo "$name,,$url,,FAILED,," >> fetched.csv; echo "   failed" >&2
    fi
    continue
  fi
  args=(--js-runtimes node --no-playlist --restrict-filenames --no-progress -q --no-warnings
        -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080]/b" --merge-output-format mp4
        --write-info-json --print-to-file "%(title)s|%(uploader)s|%(duration)s" meta.txt -o "$name.%(ext)s")   # .info.json carries the licence (PLAYBOOK §11.1)
  [[ -n "$sec" ]] && args+=(--download-sections "*$sec" --force-keyframes-at-cuts)
  rm -f meta.txt
  if yt-dlp "${args[@]}" "$url"; then
    IFS='|' read -r title upl dur < meta.txt
    echo "$name,$name.mp4,$url,$sec,\"${title//\"/\'}\",\"$upl\",$dur" >> fetched.csv
    ok=$((ok + 1))
  else
    echo "$name,,$url,$sec,FAILED,," >> fetched.csv
    echo "   failed (run the same command again later or on Wi-Fi: finished files are skipped)" >&2
  fi
done
echo "$ok of $n ready. Uploading to Drive: Margin-of-Error/$SLUG/footage/"
# A Drive sign-in can expire with no refresh token (20 DEC 2026: every upload failed with "token expired and there's
# no refresh token"). Check before copying and reconnect once (a browser opens: same account, tap Allow).
if ! rclone lsd moe: --max-depth 1 >/dev/null 2>&1; then
  echo "Drive sign-in has expired: reconnecting (a browser opens; choose the account that owns the Margin-of-Error folder, tap Allow)."
  rclone config reconnect moe: || { echo "Drive reconnect failed: run  rclone config reconnect moe:  then this command again (finished files are kept)." >&2; exit 3; }
fi
rclone copy --drive-chunk-size 64M --retries 4 --stats-one-line --stats 20s \
  --exclude "list.txt" --exclude "meta.txt" --exclude "*.part" --exclude "*.ytdl" . "moe:$SLUG/footage" && {
  echo "Done. Tell Claude: footage is in Drive, Margin-of-Error/$SLUG/footage ($ok of $n)."
  rclone link "moe:$SLUG/footage" 2>/dev/null || true
}
