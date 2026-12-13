#!/bin/bash
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null; then
 for n in "$HOME"/.nvm/versions/node/*/bin; do export PATH="$n:$PATH"; done
fi
if ! command -v node >/dev/null; then echo 'ต้องใช้ Node.js'; exit 1; fi
if curl -fsS --max-time 1 http://127.0.0.1:8791/ 2>/dev/null | grep -q 'Sunshine Kids Adventure'; then open http://127.0.0.1:8791; exit; fi
(sleep 1; open http://127.0.0.1:8791/) &
exec node server.cjs
