set -e
S=/tmp/claude-0/-home-user-Orarito/2645de72-9719-5ea6-ade7-6c3600b037dc/scratchpad
pkill -f "next-server|next dev -p" || true; sleep 1
cd /home/user/Orarito && timeout 590 bash scripts/build-preview.sh > $S/build.log 2>&1
bash $S/mkprev.sh >/dev/null
python3 -c "
import os
r='$S/prev/nx/static/chunks/app';m={'[locale]':'L','[id]':'I','[slug]':'S','[category]':'C','(root)':'R'}
for d,ds,fs in os.walk(r,topdown=False):
  for x in ds:
    if x in m: os.rename(os.path.join(d,x),os.path.join(d,m[x]))"
pkill -f "http.server 3300" || true; pkill -f "http.server 3400" || true
rm -rf /home/user/orarito-pv && cp -r $S/prev /home/user/orarito-pv
cd /home/user/orarito-pv && (nohup python3 -m http.server 3300 >/dev/null 2>&1 &)
ln -sfn /home/user/orarito-pv $S/sub/deep; cd $S/sub && (nohup python3 -m http.server 3400 >/dev/null 2>&1 &)
sleep 1.5; cd $S
while read path out; do node snap.js http://localhost:3300/$path snap-$out && python3 post.py snap-$out $out; done <<LIST
en/ index.html
en/health/ oral-lab.html
en/rituals/ rituals.html
en/rituals/toothpaste/ r-toothpaste.html
en/rituals/toothbrush-gum-line-method/ r-toothbrush-gum-line-method.html
en/rituals/the-space-between/ r-the-space-between.html
en/rituals/mouthwash-and-hyaluronic-acid/ r-mouthwash-and-hyaluronic-acid.html
en/rituals/miswak/ r-miswak.html
en/rituals/natural-oils/ r-natural-oils.html
en/health/glp1-weight-loss-and-your-mouth/ lab-glp1.html
en/health/sensitivity/ lab-sensitivity.html
en/awareness/ awareness.html
en/boutique/ boutique.html
en/boutique/toothpaste-fluoride/ b-toothpaste-fluoride.html
en/boutique/between-teeth-brushes/ b-between-teeth-brushes.html
en/boutique/mouthwash/ b-mouthwash.html
en/guide/ guide.html
en/ritual/ ritual21.html
en/guide/manual-brushes/ g-manual-brushes.html
en/guide/electric-brushes/ g-electric-brushes.html
en/guide/mouthwash/ g-mouthwash.html
en/guide/tool-hygiene/ g-tool-hygiene.html
en/guide/braces-aligners/ g-braces-aligners.html
LIST
cd /home/user/orarito-pv && python3 - <<'PY'
import glob,re
mp={'/en/awareness/':'awareness.html','/en/boutique/':'boutique.html','/en/boutique/toothpaste-fluoride/':'b-toothpaste-fluoride.html','/en/boutique/between-teeth-brushes/':'b-between-teeth-brushes.html','/en/boutique/mouthwash/':'b-mouthwash.html','/en/health/glp1-weight-loss-and-your-mouth/':'lab-glp1.html','/en/health/sensitivity/':'lab-sensitivity.html','/en/health/':'oral-lab.html','/en/rituals/':'rituals.html','/en/':'index.html','/en/guide/':'guide.html','/en/ritual/':'ritual21.html'}
for c in ['manual-brushes', 'electric-brushes', 'mouthwash', 'tool-hygiene', 'braces-aligners']: mp['/en/guide/'+c+'/']='g-'+c+'.html'
for s in ['toothpaste','toothbrush-gum-line-method','the-space-between','mouthwash-and-hyaluronic-acid','miswak','natural-oils']: mp['/en/rituals/'+s+'/']='r-'+s+'.html'
for f in glob.glob('b-*.html')+glob.glob('g-*.html')+['guide.html','ritual21.html']+['boutique.html','awareness.html','index.html','oral-lab.html','rituals.html','lab-glp1.html','lab-sensitivity.html']+glob.glob('r-*.html'):
    h=open(f).read()
    for k in sorted(mp,key=len,reverse=True): h=h.replace('href="'+k+'"','href="'+mp[k]+'"').replace('href="'+k+'#','href="'+mp[k]+'#')
    h=h.replace('href="/en"','href="index.html"')
    h=re.sub(r'href="/(en|ar)(/[^"#]*)?(#[^"]*)?"', 'href="coming-soon.html"', h)
    if f=='index.html': h=h.replace('loading="lazy"','loading="eager"')
    open(f,'w').write(h)
PY
echo done

