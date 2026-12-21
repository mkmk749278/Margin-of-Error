#!/usr/bin/env bash
# Pull a folder from the owner's Google Drive "Margin-of-Error" folder into the cloud session (Carried over from our earlier tooling;
# counterpart of the phone fetch script, which puts clips in Margin-of-Error/<slug>/footage/).
#
# Usage: scripts/gdrive_pull.sh <slug>/footage films/<slug>/assets/footage
#   GDRIVE_LS=1 scripts/gdrive_pull.sh <slug>/vo/enhanced -   lists the file names only (no download)
#   GDRIVE_INCLUDE=<name> scripts/gdrive_pull.sh <slug>/renders DIR   pulls that one file only
# Needs GDRIVE_RCLONE_TOKEN, exactly like scripts/upload_gdrive.sh (PLAYBOOK §1); reuses its pinned rclone.
set -euo pipefail
SRC="${1:?Drive path under Margin-of-Error/, e.g. <slug>/footage}"; DST="${2:?local folder}"
[[ $SRC == "." ]] && SRC=""   # "." = the root folder itself (pull-folder)
RCLONE_VER=v1.71.1
ROOT=$(cd "$(dirname "$0")/.." && pwd)
CACHE="$ROOT/.cache/rclone"
FOLDER_ID=${GDRIVE_FOLDER_ID-1-_G3XZkhZNlziKrdMrc3baMqOFcxjcfn}   # Margin-of-Error, created 2026-11-02
PREFIX=""; [[ -n $FOLDER_ID ]] || PREFIX="Margin-of-Error/"
PREFIX=${GDRIVE_PREFIX-$PREFIX}   # GDRIVE_FOLDER_ID= GDRIVE_PREFIX= reads from the top of My Drive (Studio-Queue)
[[ -n ${GDRIVE_RCLONE_TOKEN:-} ]] || { echo "GDRIVE_RCLONE_TOKEN is not set (see PLAYBOOK §1, Google Drive setup)" >&2; exit 3; }
RCLONE="$CACHE/rclone-$RCLONE_VER-linux-amd64/rclone"
if [[ ! -x $RCLONE ]]; then
  mkdir -p "$CACHE"
  # the same pinned release from two hosts; downloads.rclone.org is blocked in cloud sessions
  curl -fsSL -m 300 -o "$CACHE/rclone.zip" "https://downloads.rclone.org/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip" \
    || curl -fsSL -m 300 -o "$CACHE/rclone.zip" "https://github.com/rclone/rclone/releases/download/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip"
  (cd "$CACHE" && unzip -q -o rclone.zip && rm rclone.zip)
fi
# Same token repair as upload_gdrive.sh: the Claude app's environment field strips parts of the JSON.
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
mkdir -p "$DST"
if [[ -n ${GDRIVE_LS_RECURSIVE:-} ]]; then "$RCLONE" lsf -R --files-only --format "sp" --separator "  " "gd:$PREFIX$SRC" 2>/dev/null || true; exit 0; fi
if [[ -n ${GDRIVE_LS:-} ]]; then "$RCLONE" lsf --files-only "gd:$PREFIX$SRC" 2>/dev/null || true; exit 0; fi
INC=(); [[ -n ${GDRIVE_INCLUDE:-} ]] && INC=(--include "$GDRIVE_INCLUDE")   # one file name (or pattern) only
"$RCLONE" copy --retries 4 --stats-one-line --stats 30s "${INC[@]}" "gd:$PREFIX$SRC" "$DST"
ls -la "$DST"
