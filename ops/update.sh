#!/bin/bash
set -euo pipefail
cd /var/www/office
tmp=$(mktemp .stage.XXXXXX)
trap 'rm -f "$tmp"' EXIT
sha=$(git ls-remote --exit-code https://github.com/0ung/Office_Life.git refs/heads/live | cut -f1)
fetch() { curl --max-time 30 -fsSL --proto "=https" "$1"; }
[[ "$sha" =~ ^[a-f0-9]{40}$ ]]
if grep -qs "<!-- $sha -->" index.html; then exit 0; fi
fetch "https://raw.githubusercontent.com/0ung/Office_Life/$sha/index.html" > "$tmp"
grep -q '</html>' "$tmp"
echo "<!-- $sha -->" >> "$tmp"
chmod 644 "$tmp"
mv -f "$tmp" index.html
