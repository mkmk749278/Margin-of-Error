#!/usr/bin/env bash
# Upload files to the owner's Google Drive "Margin-of-Error" folder and print a view link for each.
# Carried over from our earlier tooling: only the default folder and headers changed.
#
# Usage: scripts/upload_gdrive.sh [--sub <subfolder>] FILE [FILE ...]
#   --sub four-missing-bolts    puts the files in Margin-of-Error/<subfolder>/ (created if missing).
#   Drive layout: Margin-of-Error/<slug>/ one folder per film, Margin-of-Error/_Channel/ for channel art (PLAYBOOK §1).
#   A single DIRECTORY argument copies its files in one resumable pass (8 at a time, files already there are skipped):
#   use it for frame sequences, where a per-file upload dies with the session's worker part-way.
#
# Needs the environment variable GDRIVE_RCLONE_TOKEN: the JSON line that `rclone authorize "drive"` prints
# (already set in this environment). Optional GDRIVE_FOLDER_ID (default: the
# Margin-of-Error folder at the top of My Drive, id pinned below, created 2026-11-02). rclone itself is a pinned binary fetched into .cache/ on first use.
# Small text files (description, SRT, review.md) can also go up through the Google Drive connector without a token;
# the connector cannot carry video-sized files.
set -euo pipefail
RCLONE_VER=v1.71.1
ROOT=$(cd "$(dirname "$0")/.." && pwd)
CACHE="$ROOT/.cache/rclone"
FOLDER_ID=${GDRIVE_FOLDER_ID:-1-_G3XZkhZNlziKrdMrc3baMqOFcxjcfn}   # Margin-of-Error, created 2026-11-02
PREFIX=""; [[ -n $FOLDER_ID ]] || PREFIX="Margin-of-Error/"
SUB=""
if [[ ${1:-} == --sub ]]; then SUB=$2; shift 2; fi
[[ $# -ge 1 ]] || { sed -n 2,12p "$0"; exit 2; }
[[ -n ${GDRIVE_RCLONE_TOKEN:-} ]] || { echo "GDRIVE_RCLONE_TOKEN is not set (see PLAYBOOK §1, Google Drive setup)" >&2; exit 3; }

RCLONE="$CACHE/rclone-$RCLONE_VER-linux-amd64/rclone"
if [[ ! -x $RCLONE ]]; then
  mkdir -p "$CACHE"
  # the same pinned release from two hosts; downloads.rclone.org is blocked in cloud sessions
  curl -fsSL -m 300 -o "$CACHE/rclone.zip" "https://downloads.rclone.org/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip" \
    || curl -fsSL -m 300 -o "$CACHE/rclone.zip" "https://github.com/rclone/rclone/releases/download/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip"
  (cd "$CACHE" && unzip -q -o rclone.zip && rm rclone.zip)
fi

# The Claude app's environment-variable field strips the JSON's leading `{"access_token":"` and the trailing
# `","expiry":"…"}` (seen 2026-10-13), leaving `ya29…","token_type":"Bearer","refresh_token":"1//…`. Rebuild the JSON;
# only the refresh token matters (rclone refreshes an expired access token with its default client).
TOKEN=$(python3 - <<'EOF'
import json, os, re
t = os.environ["GDRIVE_RCLONE_TOKEN"].strip()
try:
    json.loads(t); print(t)
except ValueError:
    rt = re.search(r'refresh_token"?\s*:\s*"?([^",}\s]+)', t)
    at = re.match(r'[{\s"]*(?:access_token"?\s*:\s*"?)?(ya29[^",}\s]*)', t)
    if not rt:
        raise SystemExit("GDRIVE_RCLONE_TOKEN has no refresh_token; run rclone authorize again")
    print(json.dumps({"access_token": at.group(1) if at else "", "token_type": "Bearer",
                      "refresh_token": rt.group(1), "expiry": "2000-01-01T00:00:00Z"}))
EOF
)
export RCLONE_CONFIG_GD_TYPE=drive RCLONE_CONFIG_GD_SCOPE=drive RCLONE_CONFIG_GD_TOKEN="$TOKEN"
export RCLONE_CONFIG_GD_ROOT_FOLDER_ID="$FOLDER_ID" RCLONE_CONFIG=/dev/null
# Our own Google Cloud client (06 DEC 2026, PLAYBOOK §1): a token minted with `termux_auth.py drive` only refreshes
# with the client that minted it, so the two secrets travel with it. Without them rclone uses its shared public client.
if [[ -n ${GDRIVE_CLIENT_ID:-} && -n ${GDRIVE_CLIENT_SECRET:-} ]]; then
  export RCLONE_CONFIG_GD_CLIENT_ID="$GDRIVE_CLIENT_ID" RCLONE_CONFIG_GD_CLIENT_SECRET="$GDRIVE_CLIENT_SECRET"
fi
DEST="gd:${PREFIX}${SUB}"
if [[ $# -eq 1 && -d $1 ]]; then
  "$RCLONE" copy --transfers 8 --drive-chunk-size 64M --retries 4 --low-level-retries 10 --stats-one-line --stats 60s \
    "$1" "$DEST" >&2
  echo "$(ls "$1" | wc -l) files in $SUB (folder copy; existing files skipped)"
  exit 0
fi
for f in "$@"; do
  name=$(basename "$f")
  # A 4K master is ~3 GB. rclone's shared default OAuth client has a per-minute query quota shared by every rclone
  # user, and at busy hours Drive answers 403 rateLimitExceeded (run 46222816768, 29 NOV 2026: four whole-file
  # restarts in 70 min). Bigger chunks mean fewer queries; a gentle pace and long, spaced retries ride out the quota.
  # On our own client (GDRIVE_CLIENT_ID set) the quota is ours alone: no pace limit, normal retries (06 DEC 2026).
  if [[ -n ${RCLONE_CONFIG_GD_CLIENT_ID:-} ]]; then PACE=(--retries 6 --retries-sleep 20s --low-level-retries 20)
  else PACE=(--tpslimit 2 --drive-pacer-min-sleep 250ms --drive-pacer-burst 20 --retries 10 --retries-sleep 90s --low-level-retries 30); fi
  "$RCLONE" copyto --drive-chunk-size 256M "${PACE[@]}" --stats-one-line --stats 30s \
    "$f" "$DEST/$name" >&2
  # a private link: opens for the owner (signed in to Drive on the phone); no public sharing is added
  # Drive can take a few seconds to list a just-uploaded file (a 78 MB WAV failed here on 02 DEC 2026 with the file safe)
  id=""; for try in 1 2 3 4 5 6; do
    id=$("$RCLONE" lsjson --stat --no-mimetype "$DEST/$name" 2>/dev/null | python3 -c 'import json,sys; print(json.load(sys.stdin)["ID"])' 2>/dev/null) && [[ -n $id ]] && break
    sleep 10; done
  [[ -n $id ]] || { echo "$name  uploaded; Drive has not listed it yet (open the folder)"; continue; }
  echo "$name  https://drive.google.com/file/d/$id/view"
done
