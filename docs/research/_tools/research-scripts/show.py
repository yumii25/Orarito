import json,sys,re,io
sys.stdout.reconfigure(encoding='utf-8')
name,mode=sys.argv[1],sys.argv[2]
d=json.load(open(name+'.json',encoding='utf-8'))
if mode=='sizes':pass
if mode=='text':
    a=d['art'] if len(d['art'])>800 else d['body']
    a=re.sub(r'\n\s*\n+','\n',a); a=re.sub(r'\nAdvertisement\n','\n',a,flags=re.I)
    s=int(sys.argv[3]) if len(sys.argv)>3 else 0; n=int(sys.argv[4]) if len(sys.argv)>4 else 12000
    print(len(a)); print(a[s:s+n])
if mode=='heads':print('\n'.join(d['heads']))
if mode=='links':
    seen=set()
    for t,u in d['links']:
        if (t,u) in seen: continue
        seen.add((t,u)); 
        if t and (len(sys.argv)<4 or re.search(sys.argv[3],u)): print(t,'|',u)
