#!/usr/bin/env bash
# One-time setup of the newsletter endpoint's Zoho key. The OWNER runs this himself in a terminal:
#   ssh -t mahshid bash ~/wt-newsletter/tools/newsletter-zoho-key.sh
# It asks for the Client ID, Client Secret and the one-time code from https://api-console.zoho.eu ("Self Client",
# scope ZohoCampaigns.contact.UPDATE), swaps the code for a refresh token at Zoho (EU) and stores the three values as
# encrypted secrets of the Cloudflare Pages project. Nothing is shown on screen, written to a file or logged.
set -euo pipefail
PROJECT=starkllm-website
. "$HOME/.nvm/nvm.sh" >/dev/null
cd "$(mktemp -d)"
trap 'cd /; rm -rf -- "$PWD"' EXIT

read -r -p 'Client ID: ' CID
read -r -s -p 'Client Secret (hidden): ' CSECRET; echo
read -r -s -p 'Code from "Generate Code" (hidden): ' CODE; echo
[ -n "$CID" ] && [ -n "$CSECRET" ] && [ -n "$CODE" ] || { echo 'All three are needed.'; exit 1; }

RT=$(printf 'grant_type=authorization_code&client_id=%s&client_secret=%s&code=%s' "$CID" "$CSECRET" "$CODE" \
  | curl -sS -m 30 -X POST https://accounts.zoho.eu/oauth/v2/token --data-binary @- -H 'Content-Type: application/x-www-form-urlencoded' \
  | python3 -I -c 'import json,sys; d=json.load(sys.stdin); print(d.get("refresh_token","")) if d.get("refresh_token") else sys.exit("Zoho said: "+str(d.get("error","no refresh token")))')
[ -n "$RT" ] || { echo 'No refresh token. Generate a new code (it is valid only a few minutes) and run this again.'; exit 1; }

put() { printf '%s' "$2" | npx -y wrangler@4 pages secret put "$1" --project-name "$PROJECT" >/dev/null 2>&1 && echo "saved: $1" || { echo "could not save $1"; exit 1; }; }
put ZOHO_CLIENT_ID "$CID"
put ZOHO_CLIENT_SECRET "$CSECRET"
put ZOHO_REFRESH_TOKEN "$RT"
unset CID CSECRET CODE RT
echo 'Done. The secrets take effect with the next deployment of the site.'
