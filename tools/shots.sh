#!/usr/bin/env bash
# Take the four screenshots with headless Chrome against the local server.
#   1. cover: the first plate live, part hunted
#   2. codex: every named kind
#   3. atlas: every plate
#   4. a second hunt on a different plate, further along
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$(pwd -W 2>/dev/null || pwd)"
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
OUT="screenshots"
mkdir -p "$OUT"
SERVER=$(bash tools/serve-bg.sh)
trap 'kill $SERVER 2>/dev/null || true' EXIT
sleep 2
shoot() {
  local name="$1" query="$2"
  local profile
  profile=$(mktemp -d)
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars \
    --user-data-dir="$(cygpath -w "$profile" 2>/dev/null || echo "$profile")" \
    --disk-cache-dir="$(cygpath -w "$profile/cache" 2>/dev/null || echo "$profile/cache")" \
    --window-size=1024,640 --force-device-scale-factor=1 \
    --virtual-time-budget=8000 \
    --screenshot="$ROOT/$OUT/$name.png" \
    "http://localhost:8080/tools/shot.html?$query" >/dev/null 2>&1
  rm -rf "$profile"
  echo "shot $OUT/$name.png"
}
shoot "01-cover-hunt"  "screen=cover&plate=3&found=6"
shoot "02-codex"       "screen=codex"
shoot "03-atlas"       "screen=atlas"
shoot "04-second-hunt" "screen=hunt&plate=777&found=9"
# A fifth shot, not one of the four required: the plate-cleared overlay.
shoot "05-plate-cleared" "screen=hunt&plate=777&found=11&over=1"
