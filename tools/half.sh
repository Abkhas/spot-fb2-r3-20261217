#!/usr/bin/env bash
# The 50% eye-check: the same four screens at half size (512 by 320), to see
# which labels stay legible when the plates are shown small.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$(pwd -W 2>/dev/null || pwd)"
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
mkdir -p screenshots/half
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
    --window-size=512,320 --force-device-scale-factor=1 \
    --virtual-time-budget=8000 \
    --screenshot="$ROOT/screenshots/half/$name.png" \
    "http://localhost:8080/tools/shot.html?half=1&$query" >/dev/null 2>&1
  rm -rf "$profile"
  echo "half $name"
}
shoot "01-cover-hunt"  "screen=cover&found=6"
shoot "02-codex"       "screen=codex"
shoot "03-atlas"       "screen=atlas"
shoot "04-second-hunt" "screen=hunt&plate=777&found=9"
