#!/bin/bash
# Run as root from a staged release with npm ci --omit=dev --ignore-scripts.
set -euo pipefail
test -x /usr/local/bin/office-node
test -s /etc/office-api.env
test -s /etc/office-db-ca.pem
install -d /opt/office-api/src
cp -r api node_modules /opt/office-api/
install -m644 src/engine.mjs /opt/office-api/src/
install -m644 ops/office-api.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable office-api
systemctl restart office-api
curl -fsS --retry 5 --retry-connrefused -H 'X-Office: 1' http://127.0.0.1:3100/api/game
install -m644 ops/office-tls.conf /etc/nginx/sites-available/office
nginx -t
systemctl reload nginx
