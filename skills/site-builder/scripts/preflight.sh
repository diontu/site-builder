#!/bin/sh
# Prints READY when node and python3 are present, and reports the optional browser for render checks.
ok=1
command -v node >/dev/null 2>&1 && echo "node $(node -v)" || { echo "MISSING node (https://nodejs.org)"; ok=0; }
command -v python3 >/dev/null 2>&1 && echo "python3 $(python3 -V 2>&1 | cut -d' ' -f2)" || { echo "MISSING python3"; ok=0; }
if [ -d "/Applications/Google Chrome.app" ] || command -v google-chrome >/dev/null 2>&1 || command -v chromium >/dev/null 2>&1; then
  echo "browser: Chrome found (render checks use it)"
else
  echo "browser: none found; render checks need: npx playwright install chromium"
fi
[ $ok = 1 ] && echo READY || exit 1
