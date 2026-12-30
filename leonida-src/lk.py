import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
import json,re,sys,urllib.request,urllib.error,urllib.parse
from concurrent.futures import ThreadPoolExecutor
D=json.load(open(_A + 'data.json')); gl=open('gl.js').read()+open('pc.js').read()
V={}
for e in D['E']:
    for v in e['v']: V.setdefault(v[0],[]).append(e['n'])
for w in D['WK']: V.setdefault(w[0],[]).append('wk')
for v in re.findall(r"(?:watch\?v=|youtu\.be/|y: ?')([\w-]{11})",gl): V.setdefault(v,[]).append('gl')
U={}
for e in D['E']:
    for u in e['src']: U.setdefault(u,[]).append(e['n'])
for u in re.findall(r"https://[^'\"\s\]]+",gl):
    if 'youtu' not in u: U.setdefault(u,[]).append('gl')
def req(u):
    for i in range(2):
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as r: return r.status
        except urllib.error.HTTPError as x:
            if x.code in (429,503) and not i: continue
            return x.code
        except Exception as x: c=type(x).__name__
    return c
m=sys.argv[1]
if m=='v':
    ids=list(V)
    with ThreadPoolExecutor(28) as P: R=list(P.map(lambda v:req('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+v,safe='')),ids))
    c={}; [c.__setitem__(r,c.get(r,0)+1) for r in R]; print('videos',len(ids),c,[(v,V[v],r) for v,r in zip(ids,R) if r!=200][:40])
else:
    us=[u for u in U]
    with ThreadPoolExecutor(24) as P: R=list(P.map(req,us))
    c={}; [c.__setitem__(r,c.get(r,0)+1) for r in R]; print('sources',len(us),c); [print(r,u,U[u]) for u,r in zip(us,R) if r in (404,410)]; h={}; [h.setdefault((r,u.split('/')[2]),0) or h.__setitem__((r,u.split('/')[2]),h.get((r,u.split('/')[2]),0)+1) for u,r in zip(us,R) if r not in (200,404,410)]; print(h)
