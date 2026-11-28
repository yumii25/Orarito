set -e; S=/tmp/claude-0/-home-user-Yummi-brand-/d54e6de6-9a77-5872-b89a-92cdccd66abc/scratchpad; O=/home/user/Yummi-brand-/orarito-website/out
rm -rf $S/prev; cp -r $O $S/prev; cd $S/prev
BID=$(ls _next/static | grep -v -E '^(chunks|css|media)$'); N=b${BID#_}
[ "$BID" != "$N" ] && mv _next/static/$BID _next/static/$N || true; if [ -d _next/$BID ] && [ "$BID" != "$N" ]; then mv _next/$BID _next/$N; fi
mv _next/static/$N/_buildManifest.js _next/static/$N/bm.js; mv _next/static/$N/_ssgManifest.js _next/static/$N/sm.js
mv _next/static/chunks/app/_not-found _next/static/chunks/app/nf
for f in _next/static/chunks/pages/_*; do mv "$f" "$(dirname $f)/u$(basename $f | sed 's/^_//')"; done
mv _next nx
grep -rlI -e "_next" -e "$BID" -e "_not-found" -e "Manifest" -e "pages/_" . | while read f; do sed -i -e "s#/_next/static/$BID/_buildManifest#/nx/static/$N/bm#g; s#/_next/static/$BID/_ssgManifest#/nx/static/$N/sm#g; s#$BID#$N#g; s#/_next/#/nx/#g; s#\"_next/#\"nx/#g; s#app/_not-found#app/nf#g; s#pages/_error-#pages/uerror-#g; s#pages/_app-#pages/uapp-#g; s#_buildManifest#bm#g; s#_ssgManifest#sm#g" "$f"; done
echo "underscored left: $(find . -name '_*' | wc -l); files: $(find . -type f | wc -l)"
cd nx/static/chunks/app
for pair in "\[locale\]:L" "\[id\]:I" "\[slug\]:S" "\[category\]:C" "(root):R"; do src=${pair%%:*}; dst=${pair##*:}; find . -depth -type d -name "$(echo $src | sed 's/\\//g')" | while read d; do mv "$d" "$(dirname "$d")/$dst"; done; done
cd $S/prev
grep -rlI -e "app/%5B" -e "app/\[" -e "app/(root)" -e "app/%28root%29" nx . 2>/dev/null | sort -u | while read f; do sed -i -e 's#%5Blocale%5D#L#g; s#%5Bid%5D#I#g; s#%5Bslug%5D#S#g; s#%5Bcategory%5D#C#g; s#app/%28root%29#app/R#g; s#app/(root)#app/R#g' -e 's#\(app/[^"]*\)\[locale\]#\1L#g' "$f"; done
echo "brackets left: $(find . -name '*[\[(]*' | wc -l)"
