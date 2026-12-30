import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '..')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# pictures of the public edition. inside the download: GTA BOOM (CC BY-NC-SA 4.0) + official Rockstar art.
# YouTube frames are never copied: the page asks YouTube's own server for them, with the channel named.
import json,os,re,sys,shutil,subprocess
from concurrent.futures import ProcessPoolExecutor,ThreadPoolExecutor
import numpy as np
from PIL import Image
O=_os.path.abspath(_S+'../public/app')+'/'; T=os.environ.get('PUBTMP','/tmp/leonida')+'/'
D=json.load(open(_A+'data.json')); P=json.load(open(_S+'paths.json')); VI=json.load(open(_S+'vinfo.json'))
def key(im):
    a=np.asarray(im.convert('L').resize((32,18),Image.BILINEAR),float).ravel(); a-=a.mean(); return a/(np.linalg.norm(a)+1e-6)
def wide(im):
    w,h=im.size; c=round(w*9/16); return im.crop((0,(h-c)//2,w,(h+c)//2)) if h>c else im
def fr(v,k):
    f=T+f'fr/{v}_{k}.jpg'
    if not os.path.exists(f): subprocess.run(['curl','-s','-m','20','-o',f,f'https://i.ytimg.com/vi/{v}/'+(f'hq{k}.jpg' if k else 'hqdefault.jpg')])
    try: return key(wide(Image.open(f)))
    except Exception: return None
def frac(b,W,H): return [round(v,4) for v in (b[0]/W,b[1]/H,(b[0]+b[2])/W,(b[1]+b[3])/H)]
def ytk(k,d):                       # "ID_3@x,y,w,h" -> [[ID,3],x0,y0,x1,y1]
    n,_,q=k.partition('@'); i,s=n[:11],int(n[12:]); 
    if not q: return [[i,s]]
    W,H=Image.open(d+n if os.path.exists(d+n) else d+n+'.jpg').size; b=[int(v) for v in q.split(',')]; f=frac(b,W,H)
    if abs(W/H-4/3)<.02: c=lambda y:round(min(1,max(0,(y-.125)/.75)),4); f[1],f[3]=c(f[1]),c(f[3])
    return [[i,s]]+f
def one(e):
    n=e['n']; sh=Image.open(_A+f"img/e{e.get('f') or n}.webp").convert('RGB'); ids=list(dict.fromkeys([x[0] for x in e['v']]+[m for p in P.get(str(n),[]) for m in re.findall(r'yt/([\w-]{11})_',str(p))])); im=[]; mp={}; th=None
    F={}
    for j,r in enumerate(e['im']):
        c=sh.crop((r[0],r[1],r[0]+r[2],r[1]+r[3]))
        if r[5]=='gb':
            f=f'img/s/{n}_{j}.webp'; c.save(O+f,quality=80,method=4); mp[j]=len(im); im.append([f,0,0,0,r[4],'gb'])
            if th is None or j==e['ci']: th=(j,c)
        elif r[5]=='yt':
            a=key(c); best=(0,None)
            for v in ids:
                for k in (1,2,3,0):
                    if (v,k) not in F: F[v,k]=fr(v,k)
                    if F[v,k] is not None and (s:=float(a@F[v,k]))>best[0]: best=(s,(v,k))
            if best[0]>.93: mp[j]=len(im); im.append([list(best[1]),0,0,0,r[4],'yt'])
    if not im: im.append([[e['v'][0][0],1],0,0,0,'لقطة من الفيديو','yt'])
    if th: t=th[1]; w,h=t.size; k=max(560/w,350/h); t=t.resize((round(w*k),round(h*k)),Image.LANCZOS); x,y=(t.width-560)//2,(t.height-350)//2; t.crop((x,y,x+560,y+350)).save(O+f'img/t/{n}.webp',quality=78,method=4)
    art=sorted({re.sub(r'__\d+\.\w+$','',str(p)[4:]) for p in P.get(str(n),[]) if str(p).startswith('gbi/')})
    ci=mp.get(e['ci']); ci=mp[th[0]] if th and ci is None else ci or 0
    return n,dict(im=im,sm=[mp.get(g,-1) if g>=0 else -1 for g in e['sm']],ci=ci,th=bool(th),art=art,lost=len(e['im'])-len(mp))
if __name__=='__main__':
    shutil.rmtree(O+'img',ignore_errors=True)
    for d in ('s','t','x','e','w','film'): os.makedirs(O+'img/'+d,exist_ok=True)
    with ProcessPoolExecutor(4) as ex: R=dict(ex.map(one,D['E'],chunksize=8))
    print('أسرار',len(R),'محذوف',sum(r['lost'] for r in R.values()),'بلا غلاف محلي',sum(not r['th'] for r in R.values()),'صور داخلية',sum(1 for r in R.values() for q in r['im'] if q[5]=='gb'),'من يوتيوب',sum(1 for r in R.values() for q in r['im'] if q[5]=='yt'))
    json.dump(R,open(T+'sec.json','w'),ensure_ascii=False)
