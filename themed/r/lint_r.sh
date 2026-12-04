#!/bin/sh
# Lint the shipped mockup-r page with the artdesk linter.
# lint_design.py wants P/index.html, P/css, P/assets/manifest.json AND P/artdesk/brief.md + P/shots/*/layout.json.
# The records live in themed/r/ (kept out of the public folder), so link them into mockup-r for the run and remove the links after.
#   sh themed/r/lint_r.sh
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
P="$ROOT/mockup-r"
ln -s ../themed/r/artdesk "$P/artdesk"
ln -s ../themed/r/shots "$P/shots"
trap 'rm -f "$P/artdesk" "$P/shots"' EXIT
python3 "$HOME/.claude/skills/artdesk/scripts/lint_design.py" "$P"
