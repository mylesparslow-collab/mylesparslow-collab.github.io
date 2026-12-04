#!/bin/sh
# Shoot mockup-t with the artdesk shooter, served from the repo root so ../assets and ../<room>/ links resolve.
#   sh themed/t/shoot_t.sh round-1      -> themed/t/shots/round-1/
#   sh themed/t/shoot_t.sh final        -> themed/t/shots/final/
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/themed/t/shots/${1:-round-1}"
PORT=$(python3 -c 'import socket;s=socket.socket();s.bind(("127.0.0.1",0));print(s.getsockname()[1])')
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT" >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 0.8
python3 "$HOME/.claude/skills/artdesk/scripts/shoot.py" --url "http://127.0.0.1:$PORT/mockup-t/index.html" --format landing --out "$OUT" ${2:+--settle "$2"}
