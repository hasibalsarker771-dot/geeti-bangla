#!/bin/bash
# Double-click to run গীতি on this Mac.
cd "$(dirname "$0")"; export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v node >/dev/null || ! node -e 'const[a,b]=process.versions.node.split(".");process.exit(a>22||(a==22&&b>=13)?0:1)'; then
  echo "গীতি needs Node.js 22.13 or newer. The download page is opening. Install it, then double-click start.command again."
  open "https://nodejs.org/en/download"; read -n1 -p "Press any key to close"; exit 1; fi
[ -d site ] || { echo "গীতির পাতাগুলো এখনো নামানো হয়নি। update.command চালাচ্ছি…"; bash ./update.command || exit 1; }
[ -f data/config.json ] || node setup.js || exit 1
(sleep 2; open "http://localhost:8080") &
echo "Keep this window open. Closing it stops গীতি."
exec caffeinate -i node server.js
