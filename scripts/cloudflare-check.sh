#!/usr/bin/env bash
set -euo pipefail
# Run only in a disposable checkout; no deployment or authentication.
npm ci
npm run build
npm install --save-exact @opennextjs/cloudflare
npm install --save-dev --save-exact wrangler
npx --no-install opennextjs-cloudflare build
npx --no-install wrangler deploy --dry-run --outdir .wrangler/dry-run
printf "\nLocal build and dry-run completed. No deployment performed. Review package and lockfile changes before committing.\n"
