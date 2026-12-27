#!/usr/bin/env bash
# Publish the Realtime Database rules for guessmynum, then prove they work.
#
#   npm run rules:publish
#
# Needs a browser once, for the Google sign-in. Everything after is automatic.
set -euo pipefail

PROJECT=guessmynum
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo
echo "About to publish database.rules.json to project: $PROJECT"
echo "Top-level paths in this ruleset:"
ROOT="$ROOT" node -e "
  const r = require(process.env.ROOT + '/database.rules.json').rules
  for (const k of Object.keys(r)) if (typeof r[k] === 'object') console.log('  - ' + k)
"
echo
echo "NOTE: a rules deploy replaces the WHOLE project ruleset."
echo "rooms/ and groupRooms/ above are CineGuess's and are carried forward"
echo "unchanged, so publishing this will not break it."
echo

if [ "${DRY_RUN:-}" = "1" ]; then
  echo "DRY_RUN=1 — stopping before sign-in. The ruleset above is what would go up."
  exit 0
fi

if ! npx --yes firebase-tools@13 login:list 2>/dev/null | grep -qi "logged in"; then
  echo "Signing in to Firebase (a browser window will open)…"
  npx --yes firebase-tools@13 login
fi

echo "Deploying rules…"
npx --yes firebase-tools@13 deploy --only database --project "$PROJECT"

echo
echo "Verifying…"
node scripts/check-db.mjs
