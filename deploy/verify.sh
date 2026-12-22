#!/bin/sh
# تحقق محلي بعد النشر الداخلي — يتطلب curl عند المشغّل
set -eu
HOST="${1:-localhost}"
PORT="${2:-8080}"
curl -fsS "http://$HOST:$PORT/healthz"
curl -fsSI "http://$HOST:$PORT/" | grep -i "x-content-type-options"
curl -fsS "http://$HOST:$PORT/data/data.json" | grep -Eq '"approved_forecasts"[[:space:]]*:[[:space:]]*0'
echo "verify ok: static site up, zero approved forecasts"
