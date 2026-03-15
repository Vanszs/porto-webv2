#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVICE_NAME="porto-web"
NGINX_SERVICE="nginx"
DOMAIN="https://bevansatria.my.id"

cd "$APP_DIR"

echo "[1/5] Building Next.js app..."
bun run build

echo "[2/5] Syncing standalone runtime assets..."
mkdir -p .next/standalone/.next
cp -r .next/static .next/standalone/.next/static
if [[ -d public ]]; then
  cp -r public .next/standalone/public
fi

echo "[3/5] Restarting app service: $SERVICE_NAME"
sudo systemctl restart "$SERVICE_NAME"

echo "[4/6] Testing and reloading Nginx..."
sudo nginx -t
sudo systemctl reload "$NGINX_SERVICE"

echo "[5/6] Checking app service status..."
sudo systemctl status "$SERVICE_NAME" --no-pager -n 20

echo "[6/6] Checking domain health..."
curl -I -s "$DOMAIN" | head -n 1

echo "Deployment completed."
