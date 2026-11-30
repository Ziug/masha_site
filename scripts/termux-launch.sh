#!/data/data/com.termux/files/usr/bin/bash
set -e

# Masha Tattoo Site — Termux Zero-Port Web Launcher (Cloudflare Quick Tunnel)
# Serves the static dist/ folder locally and exposes it over HTTPS with no open ports or public IP.

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
PORT="${PORT:-8080}"

if [ ! -d "$PROJECT_DIR/dist" ]; then
  echo "dist/ not found. Building or copy dist/ first."
  exit 1
fi

# Prevent Android from sleeping while hosting
if command -v termux-wake-lock >/dev/null 2>&1; then
  termux-wake-lock || true
fi

# Ensure python3 and cloudflared are installed in Termux
if ! command -v python3 >/dev/null 2>&1; then
  pkg update -y && pkg install -y python
fi

if ! command -v cloudflared >/dev/null 2>&1; then
  pkg update -y && pkg install -y cloudflared
fi

# Stop any previous local server on this port
pkill -f "http.server $PORT" 2>/dev/null || true

echo "Starting static server for $PROJECT_DIR/dist on http://127.0.0.1:$PORT ..."
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$PROJECT_DIR/dist" >/tmp/masha-http.log 2>&1 &
SERVER_PID=$!

cleanup() {
  kill "$SERVER_PID" 2>/dev/null || true
}
trap cleanup EXIT

echo "Opening Cloudflare Tunnel (no open ports or public IP required)..."
cloudflared tunnel --no-autoupdate --url "http://127.0.0.1:$PORT"
