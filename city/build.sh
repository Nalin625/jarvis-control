#!/bin/sh
# Bundles src/main.js (with three.js and the other src/ modules) into one classic script and copies the page
# into the app's assets. Needs Node 18+ and `npm install` once in this folder. Output: app/src/main/assets/city/
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../app/src/main/assets/city"
mkdir -p "$OUT"
"$HERE/node_modules/.bin/esbuild" "$HERE/src/main.js" --bundle --minify --format=iife --target=es2018 \
  --outfile="$OUT/city.js"
cp "$HERE/index.html" "$OUT/index.html"
cp "$HERE/faces.js" "$OUT/faces.js"
echo "built -> $OUT"
