#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

# Workers Builds restores the framework cache before npm ci clears node_modules.
cache=$(mktemp -d)
for dir in assets og-canvas; do
  if [[ -d node_modules/.astro/$dir ]]; then
    mv "node_modules/.astro/$dir" "$cache/"
  fi
done
npm ci --no-audit --no-fund
mkdir -p node_modules/.astro
for dir in assets og-canvas; do
  if [[ -d $cache/$dir ]]; then
    mv "$cache/$dir" node_modules/.astro/
    echo "Restored Astro $dir cache"
  fi
done
rmdir "$cache"

npm run cf:install
npm run build:cloudflare
