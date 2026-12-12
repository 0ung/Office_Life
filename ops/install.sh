#!/bin/bash
set -eu
cd "$(dirname "$0")"
command -v nginx
id officeweb >/dev/null 2>&1 || useradd -r -M -s /usr/sbin/nologin officeweb
install -d -o officeweb -m 755 /var/www/office
install -m 755 update.sh /usr/local/bin/office-update
cat >/etc/nginx/sites-available/office <<'NG'
server {
  listen 80 default_server;
  root /var/www/office;
  server_tokens off;
  add_header X-Content-Type-Options nosniff;
  add_header Cache-Control "no-cache";
  add_header Content-Security-Policy "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-ancestors 'none'";
  location = /health { try_files /index.html =503; }
  location = / { try_files /index.html =503; }
  location / { return 404; }
}
NG
ln -sfn /etc/nginx/sites-available/office /etc/nginx/sites-enabled/default
nginx -t
systemctl enable --now nginx
systemctl reload nginx
iptables -C INPUT -s 10.71.3.0/24 -p tcp --dport 80 -j ACCEPT 2>/dev/null || iptables -I INPUT -s 10.71.3.0/24 -p tcp --dport 80 -j ACCEPT
netfilter-persistent save
cat >/etc/systemd/system/office-update.service <<'UNIT'
[Service]
Type=oneshot
User=officeweb
ExecStart=/usr/local/bin/office-update
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=/var/www/office
PrivateTmp=true
ProtectHome=true
TimeoutStartSec=60
UNIT
cat >/etc/systemd/system/office-update.timer <<'UNIT'
[Timer]
OnBootSec=30s
OnUnitActiveSec=90s
AccuracySec=5s
[Install]
WantedBy=timers.target
UNIT
systemctl daemon-reload
systemctl enable --now office-update.timer
