# clothes: the picture is shown from the site that took it (no copy in the download). every link is checked against the picture we chose by eye
import sys,os,json,re,subprocess,io
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from media import _S,T,Image,key,ytk
from content import leo
C=_S+'cl/'; L=leo(); TXT=open(os.environ['CLURLS']).read().split('\n') if os.environ.get('CLURLS') else []; CF=T+'cloth_ok.json'; OK=json.load(open(CF)) if os.path.exists(CF) else {}
def cands(k):
    d,n=k.split('/',1); M='https://media.dexerto.com/media/'; b=re.sub(r'\.(jpg|webp|png)$','',n)
    if d=='dx': return [M+'gta-6-'+n[11:]+'.jpg']
    if d=='pc':
        a,_,c=n.partition('_'); s=['gta-6-'+a+('-'+c if c else '')]; s+=[x+'-v2' for x in s]+['gta-6-'+a]; return [M+x+'.jpg' for x in s]+[u for u in TXT if a in u and 'dexerto' in u]
    if d=='ol': return [M+n+'.jpg',M+'gta-6-'+n+'.jpg',M+n.replace('-','%20')+'.jpg']+[u for u in TXT if n in u or n.replace('-','%20') in u]
    q=re.sub(r'-\d+x\d+$','',b); return sorted({u.replace('&amp;','&') for u in TXT if q in u},key=lambda u:(q+'-1024x576' not in u,len(u)))
def fetch(u):
    r=subprocess.run(['curl','-sL','-m','25','-A','Mozilla/5.0',u],capture_output=True).stdout
    try: return Image.open(io.BytesIO(r)).convert('RGB')
    except Exception: return None
def find(k):
    if OK.get(k): return
    a=Image.open(C+k).convert('RGB'); ka=key(a); best=(0,None)
    for u in cands(k):
        v=u.split('?')[0]; w=v+'?width=700&quality=80' if 'dexerto' in v else v+'?w=1024' if 'beebom' in v else v; m=fetch(w)
        if m is None or abs(m.width/m.height-a.width/a.height)>.03: continue
        s=float(ka@key(m))
        if s>best[0]: best=(s,w)
        if s>.985: break
    OK[k]=best[1] if best[0]>.97 else None
def keys(k): return [x.split('@')[0] for x in re.split(r'\+|/ ',k)]
K=set()
for w in L['wr']: K|={x for k in [w['cv']]+[s[1] for s in w['s']] if k and k[:3]=='tw/' for x in keys(k)}
for o in L['of']: K|={x for k in [o['cv']]+o['im'] if k[:3] in('ol/','of/','pc/') for x in keys(k)}
for v in L['opc'].values():
    if v[5]: K|=set(keys(v[5] if '/' in v[5] else 'pc/'+v[5]))
for h in L['hr']:
    if h['im'][:3]=='dx/': K.add(h['im'].split('@')[0])
K={k for k in K if k[:3]!='yt/'}
with ThreadPoolExecutor(10) as ex: list(ex.map(find,sorted(K)))
json.dump(OK,open(CF,'w'),indent=0)
def one(k,crop=None):                                  # -> link, [link,x0,y0,x1,y1] or a YouTube frame
    n,_,q=k.partition('@')
    if n[:3]=='yt/':
        return ytk(k[3:],_S+'cl/yt/')
    if n[:3] in('gb/','mg/') or not OK.get(n): return None
    W,H=Image.open(C+n).size
    if crop: q=crop(W,H)
    if not q: return OK[n]
    x,y,a,b=map(int,q.split(',')) if isinstance(q,str) else q; return [OK[n]]+[round(v,4) for v in (x/W,y/H,(x+a)/W,(y+b)/H)]
R=dict(o={},h={},p={},big={},tw={})
for o in L['of']:
    P=re.split(r'\+|/ ',o['cv']); q=[one(x if '/' in x else 'pc/'+x) for x in P]; R['o'][o['id']]=(q[0] if len(q)==1 else ['v' if '/ ' in o['cv'] else 'h']+q) if all(q) else None
    R['big'][o['id']]=[q for k in o['im'] for q in [one(k)] if q]
for h in L['hr']: R['h'][h['id']]=one(h['im'],None if '@' in h['im'] or h['im'][:3]=='yt/' else lambda W,H,i=h['id']:((196 if i in('h_lsb','h_wsb','h_usb','h_sup','h_bbc') else 98)*W//768,0,570*W//768,570*H//768))
for k,v in L['opc'].items():
    if v[5]: R['p'][k]=one(v[5] if '/' in v[5] else 'pc/'+v[5])
for k in K:
    if k[:3]=='tw/': R['tw'][k]=OK.get(k)
json.dump(R,open(T+'cloth.json','w')); bad=[k for k in sorted(K) if not OK.get(k)]
print('صور',len(K),'بلا رابط',len(bad),bad); print({a:f'{sum(bool(x) for x in v.values())}/{len(v)}' for a,v in R.items()})
