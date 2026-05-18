#!/usr/bin/env bash
# Kill stale Metro/Expo listeners, then start Expo with Metro on 19000 (Expo SDK 42 + Expo Go).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

WRAP="$ROOT/scripts/with-lan-host.js"
if [[ ! -f "$WRAP" ]]; then
  echo "error: $WRAP missing"
  exit 1
fi
if [[ ! -f "$ROOT/node_modules/expo/package.json" ]]; then
  echo "error: expo not installed — run: npm install"
  exit 1
fi

kill_tcp_port() {
  local port="$1"
  if command -v fuser >/dev/null 2>&1; then
    fuser -k "${port}/tcp" 2>/dev/null && echo "  freed TCP ${port}" && return 0
  fi
  if command -v lsof >/dev/null 2>&1; then
    local pids
    pids="$(lsof -ti ":${port}" -sTCP:LISTEN 2>/dev/null || true)"
    if [[ -n "${pids}" ]]; then
      # shellcheck disable=SC2086
      kill -9 ${pids} 2>/dev/null || true
      echo "  freed TCP ${port}"
    fi
  fi
}

echo "Stopping listeners on 19000, 19001, 8081 (if any)..."
for port in 19000 19001 8081; do
  kill_tcp_port "${port}" || true
done
sleep 1

export NODE_OPTIONS=--openssl-legacy-provider
exec node "$WRAP" start --clear --lan -p 19000
