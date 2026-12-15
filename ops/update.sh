#!/bin/bash
set -euo pipefail
cd /var/www/office
tmp=$(mktemp -d .stage.XXXXXX)
trap 'rm -f "$tmp/index.html" "$tmp/office-life.html"; rmdir "$tmp"' EXIT
sha=$(git ls-remote --exit-code https://github.com/0ung/Office_Life.git refs/heads/live | cut -f1)
fetch() { curl --max-time 30 -fsSL --proto "=https" "$1"; }
[[ "$sha" =~ ^[a-f0-9]{40}$ ]]
if grep -qs "<!-- $sha -->" index.html; then exit 0; fi
for page in office-life.html index.html; do
fetch "https://raw.githubusercontent.com/0ung/Office_Life/$sha/$page" > "$tmp/$page"
grep -q '</html>' "$tmp/$page"
echo "<!-- $sha -->" >> "$tmp/$page"
chmod 644 "$tmp/$page"
done
mv -f "$tmp/office-life.html" office-life.html
mv -f "$tmp/index.html" index.html
