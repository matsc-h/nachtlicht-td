#!/usr/bin/env bash
# Baut game.js (three.js, nur die genutzten Teile) aus src/.
# Braucht Node: npm i --no-save three@0.187.0 esbuild
# (liegen die Pakete woanders: NODE_PATH=/pfad/node_modules ESBUILD=/pfad/node_modules/.bin/esbuild)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
"${ESBUILD:-npx esbuild}" src/main.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=game.js
