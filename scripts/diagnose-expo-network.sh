#!/usr/bin/env bash
# Expo / Metro connectivity checks (especially WSL2 + physical device).
set -uo pipefail

echo "========== Environment =========="
uname -a
echo

echo "========== This machine’s IPs (what Expo might advertise) =========="
hostname -I 2>/dev/null | tr ' ' '\n' | sed '/^$/d' || true
echo

echo "========== WSL: Windows host from /etc/resolv.conf =========="
grep -E '^nameserver' /etc/resolv.conf 2>/dev/null || echo "(not WSL or no nameserver line)"
echo

LISTENERS=""
if command -v ss >/dev/null 2>&1; then
  LISTENERS=$(ss -tlnp 2>/dev/null | grep -E ':19000|:8081|:19001' || true)
fi

echo "========== Who is listening on 19000 / 19001 / 8081 =========="
if [[ -n "${LISTENERS}" ]]; then
  echo "${LISTENERS}"
else
  echo "(nothing on those ports — start Expo in this folder: npm start)"
fi
echo

HAS_19000=0
echo "${LISTENERS}" | grep -q ':19000' && HAS_19000=1 || true

if [[ "${HAS_19000}" -eq 0 ]]; then
  echo ">>> PROBLEM: Nothing is listening on port 19000."
  echo ">>> Expo CLI (SDK 42) normally starts Metro on 19000 for Expo Go. If you only see 8081, you may have:"
  echo ">>>   - run Metro alone, or an old partial process, or"
  echo ">>>   - Expo failed to bind 19000 (crash, port busy, or wrong command)."
  echo ">>> Fix: stop Node processes for this project, then from frontend/ run:"
  echo ">>>   npm run clear   # optional: clears expo/metro cache"
  echo ">>>   npm start"
  echo ">>> Watch the terminal for the Metro URL (exp://…:19000). Run this script again."
  echo
fi

echo "========== Reachability from inside this shell =========="
for url in "http://127.0.0.1:19000/" "http://127.0.0.1:8081/" "http://127.0.0.1:8081/status"; do
  code=$(curl -sS -m 3 -o /dev/null -w '%{http_code}' "$url" 2>/dev/null || echo "ERR")
  echo "  $url  ->  HTTP $code"
done
echo

LAN_IP=$(hostname -I 2>/dev/null | awk '{print $1}')
if [[ -n "${LAN_IP:-}" ]]; then
  echo "========== LAN IP from hostname -I: $LAN_IP =========="
  code=$(curl -sS -m 3 -o /dev/null -w '%{http_code}' "http://${LAN_IP}:19000/" 2>/dev/null || echo "ERR")
  echo "  http://${LAN_IP}:19000/  ->  HTTP $code"
  echo
fi

echo "========== What to run next (after 19000 shows LISTEN in ss) =========="
echo "1) Windows PowerShell:"
echo "     Test-NetConnection -ComputerName $LAN_IP -Port 19000"
echo "     curl.exe -m 3 http://${LAN_IP}:19000/"
echo
echo "2) Phone browser (same Wi‑Fi):  http://${LAN_IP}:19000/"
echo
echo "3) If LAN blocked:  npm run start:tunnel"
echo
