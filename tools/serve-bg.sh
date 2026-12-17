#!/usr/bin/env bash
# Start the static server on 8080 for the screenshot scripts, killing whatever
# stale server still holds the port from an earlier run. Prints the new PID.
set -euo pipefail
cd "$(dirname "$0")/.."
STALE=$(netstat -ano | grep ":8080" | grep LISTENING | awk '{print $5}' | head -1 || true)
if [ -n "${STALE:-}" ]; then
  taskkill //PID "$STALE" //F >/dev/null 2>&1 || true
  sleep 1
fi
node serve.ts >/tmp/serve.log 2>&1 &
echo $!
