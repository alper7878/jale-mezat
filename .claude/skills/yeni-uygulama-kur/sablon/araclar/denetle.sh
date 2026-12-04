#!/usr/bin/env bash
# Yayın öncesi denetim: sayfa içi betiklerin sözdizimi ve JSON dosyaları. Kullanım: bash araclar/denetle.sh
set -e; cd "$(dirname "$0")/.."
node -e 'const fs=require("fs");const h=fs.readFileSync("index.html","utf8");let i=0;for(const m of h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)){i++;new Function(m[1])}console.log("betik",i,"OK")'
for f in manifest.webmanifest vercel.json surum.json; do node -e "JSON.parse(require('fs').readFileSync('$f','utf8'))" && echo "$f OK"; done
