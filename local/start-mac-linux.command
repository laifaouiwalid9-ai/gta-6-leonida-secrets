#!/bin/sh
cd "$(dirname "$0")/app" || exit 1
P=8790
( sleep 1; open "http://localhost:$P/" 2>/dev/null || xdg-open "http://localhost:$P/" 2>/dev/null ) &
echo "Open: http://localhost:$P/   (keep this window open)"
exec python3 -m http.server "$P" --bind 127.0.0.1
