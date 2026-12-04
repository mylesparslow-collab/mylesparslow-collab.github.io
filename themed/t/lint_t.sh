#!/bin/sh
# Lint the shipped mockup-t page with the artdesk linter.
# lint_design.py wants P/index.html, P/css, P/assets/manifest.json AND P/artdesk/brief.md + P/shots/*/layout.json.
# The records live in themed/t/ (kept out of the public folder), so link them into mockup-t for the run and remove the links after.
#   sh themed/t/lint_t.sh
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
P="$ROOT/mockup-t"
ln -s ../themed/t/artdesk "$P/artdesk"
ln -s ../themed/t/shots "$P/shots"
trap 'rm -f "$P/artdesk" "$P/shots"' EXIT
python3 "$HOME/.claude/skills/artdesk/scripts/lint_design.py" "$P"
