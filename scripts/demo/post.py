import re
S='/tmp/claude-0/-home-user-Yummi-brand-/d54e6de6-9a77-5872-b89a-92cdccd66abc/scratchpad'; PV='/home/user/orarito-pv'
import sys
h=open(S+'/'+(sys.argv[1] if len(sys.argv)>1 else 'snap.html')).read()
h=re.sub(r'<script\b[^>]*>.*?</script>','',h,flags=re.S)
h=re.sub(r'<link[^>]+rel="(preload|modulepreload|prefetch)"[^>]*>','',h)
def inl(m):
    css=open(PV+m.group(1)).read()
    for a,b in [('url(/nx/','url(nx/'),('url("/nx/','url("nx/'),('url(/img/','url(img/'),('url("/img/','url("img/'),('url(/textures/','url(textures/'),('url("/textures/','url("textures/')]: css=css.replace(a,b)
    return '<style>'+css+'</style>'
h=re.sub(r'<link[^>]+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>',inl,h)
h=re.sub(r'<link[^>]+href="([^"]+\.css)"[^>]*rel="stylesheet"[^>]*>',inl,h)
for a in ['src','href','poster','srcset','srcSet']: h=re.sub(a+r'="/(img|video|nx|js)/',a+r'="\1/',h)
h=h.replace('url(/textures/','url(textures/').replace('url(/img/','url(img/').replace('url(&quot;/img/','url(&quot;img/')
h=re.sub(r'(srcset="[^"]*")',lambda m:m.group(1).replace(' /img/',' img/'),h)
h=h.replace('class="fx fx-in','class="fx')
h=re.sub(r'<video ',r'<video autoplay muted loop playsinline ',h)
h=h.replace('</body>',open(S+'/demo-tail.html').read()+'</body>')
open(PV+'/'+(sys.argv[2] if len(sys.argv)>2 else 'index.html'),'w').write(h)
print(len(h),'abs:',len(re.findall(r'(src|href|poster)="/(img|video|nx|js)',h)),'data-init:',h.count('data-init'))
