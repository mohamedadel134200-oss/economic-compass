#!/bin/sh
# تحقق محلي بعد النشر الداخلي — يتطلب curl عند المشغّل
set -eu
HOST="${1:-localhost}"
PORT="${2:-8080}"
case "$HOST" in
  *[!A-Za-z0-9.-]*|"") echo "invalid host" >&2; exit 2 ;;
esac
case "$PORT" in
  *[!0-9]*|"") echo "invalid port" >&2; exit 2 ;;
esac
[ "$PORT" -ge 1 ] && [ "$PORT" -le 65535 ] || { echo "port out of range" >&2; exit 2; }
curl -fsS --max-time 10 "http://$HOST:$PORT/healthz"
curl -fsSI --max-time 10 "http://$HOST:$PORT/" | grep -i "x-content-type-options"
curl -fsSI --max-time 10 "http://$HOST:$PORT/" | grep -i "content-security-policy"
curl -fsS --max-time 10 "http://$HOST:$PORT/data/forecast-core.json" >/dev/null
curl -fsS --max-time 10 "http://$HOST:$PORT/data/data.json" | grep -Eq '"approved_forecasts"[[:space:]]*:[[:space:]]*0'
echo "verify ok: static site up, zero approved forecasts"
