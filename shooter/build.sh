#!/bin/sh
# Bundles src/game.js (with three.js) into one classic script and copies the page into the app's assets.
# Needs Node 18+ and `npm install` once in this folder. Output: app/src/main/assets/shooter/
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../app/src/main/assets/shooter"
mkdir -p "$OUT"
"$HERE/node_modules/.bin/esbuild" "$HERE/src/game.js" --bundle --minify --format=iife --target=es2018 \
  --outfile="$OUT/shooter.js"
cp "$HERE/index.html" "$OUT/index.html"
cp "$HERE/faces.js" "$OUT/faces.js"
echo "built -> $OUT"
