#!/bin/bash
# Gives গীতি a public web address through a Cloudflare tunnel. Run start.command first.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if ! command -v cloudflared >/dev/null; then echo "Install cloudflared first. Its page is opening."; open "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/"; read -n1 -p "Press any key to close"; exit 1; fi
echo "Anyone with the https://....trycloudflare.com address below can open গীতি. Close this window to go offline."
exec cloudflared tunnel --url http://localhost:8080
