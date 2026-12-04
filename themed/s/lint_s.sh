#!/bin/sh
# Lint the shipped mockup-s page with the artdesk linter.
# lint_design.py wants P/index.html, P/css, P/assets/manifest.json AND P/artdesk/brief.md + P/shots/*/layout.json.
# The records live in themed/s/ (kept out of the public folder), so link them into mockup-s for the run and remove the links after.
#   sh themed/s/lint_s.sh
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
P="$ROOT/mockup-s"
ln -s ../themed/s/artdesk "$P/artdesk"
ln -s ../themed/s/shots "$P/shots"
trap 'rm -f "$P/artdesk" "$P/shots"' EXIT
python3 "$HOME/.claude/skills/artdesk/scripts/lint_design.py" "$P"
