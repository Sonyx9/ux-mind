#!/bin/bash
# Dočasný lokální náhled skryté stránky /v-mediich (+ díly). Po Ctrl+C vrátí vše zpět.
cd "$(dirname "$0")/.." || exit 1
M=src/data/media.ts
restore() {
  perl -pi -e 's/MEDIA_PAGE_LIVE = true/MEDIA_PAGE_LIVE = false/' "$M"
  perl -0pi -e "s/(slug: 'podcast-eye-tracking-filip-obornik',.*?placeholder: )false/\${1}true/s" "$M"
  [ -d src/pages/v-mediich ] && mv src/pages/v-mediich src/pages/_v-mediich
  echo; echo "✔ Vráceno: stránka zase skrytá."; git status --short src/pages src/data/media.ts
}
trap restore EXIT
perl -pi -e 's/MEDIA_PAGE_LIVE = false/MEDIA_PAGE_LIVE = true/' "$M"
perl -0pi -e "s/(slug: 'podcast-eye-tracking-filip-obornik',.*?placeholder: )true/\${1}false/s" "$M"
[ -d src/pages/_v-mediich ] && mv src/pages/_v-mediich src/pages/v-mediich
( sleep 5; open "http://localhost:4321/v-mediich/podcast-eye-tracking-filip-obornik/" ) &
npx astro dev --port 4321
