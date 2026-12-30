"""galleries from the reviewed map (rev.txt + rev2.txt): picture k really belongs to step k"""
import json,os,re
from multiprocessing import Pool
from PIL import Image
import pack2
from pack2 import enc,atlas,OUT
from imgs import ah,lab,ok
from parse import load
OLD=json.load(open('paths_old.json')); EX=json.load(open('extras.json')); g=json.load(open('gb.json')); V=json.load(open('vlist.json')); E=load()
IM0=json.load(open('imeta_live.json'))
alt={}
for k,v in g.items():
    for i,(u,a) in enumerate(v['img']): alt[f'gbi/{k[:60]}__{i}.jpg']=a
REV={}
for f in ('rev.txt','rev2.txt'):
    for l in open(f):
        if l.strip(): REV[int(l.split()[0])]=l.strip()
def gk(e,q): return [k for k in g if q in k][0]
def path(e,t):
    n=e['n']
    if t.startswith('y:'): v,j=t[2:].rsplit(':',1); return f'yt/{v}_maxres{j}.jpg'
    if t[0]=='@': a,i=t[1:].split(':'); return OLD[a][int(i)]
    if t[0]=='g' and t[1:].isdigit(): return f"gbi/{gk(e,e['G'][0])[:60]}__{t[1:]}.jpg"
    if t[0]=='h' and t[1:].isdigit(): return f"gbi/{gk(e,e['G'][1])[:60]}__{t[1:]}.jpg"
    if t[0]=='e': return EX[str(n)][int(t[1:])][0]
    return OLD[str(n)][int(t)]
CARD={17:'شكل السكين',31:'شكل السيارة',40:'شكل السيارة',42:'شكل السيارة',45:'شكل السلاح',49:'شكل السلاح',50:'شكل السلاح',155:'شكل السكين'}
def plan(e):
    n=e['n']; l=REV[n]; old=OLD.get(str(n),[])
    x=re.search(r' x=(\S+)',l); x=x[1] if x else ''; rm=set(range(len(old))) if x=='*' else {int(i) for i in x.split(',') if i}
    S=re.search(r' s=(\S+)',l)[1].split(','); c=re.search(r' c=(\S+)',l)[1]; ad=re.search(r' \+(\S+)',l); ad=ad[1].split(',') if ad else []
    assert len(S)==len(e['steps']),n
    P=[]; H=[]; sm=[]
    def add(p,force=False):
        if p in P: return P.index(p)
        if not ok(p): 
            if force: raise Exception((n,p))
            return None
        h=ah(Image.open(p))
        if not force:
            for i,q in enumerate(H):
                if sum(a!=b for a,b in zip(h,q))<9: return i
        P.append(p); H.append(h); return len(P)-1
    for t in S: sm.append(-1 if t=='-' else add(path(e,t),True))
    cv=add(path(e,c),True)
    for t in ad: add(path(e,t),True)
    if n in CARD: P.append(f"gbi/{gk(e,e['G'][0])[:60]}__0.jpg"); H.append(None); card=len(P)-1
    else: card=None
    for i,p in enumerate(old):
        if i not in rm and not any(p==q for q in P):
            h=ah(Image.open(p)) if ok(p) else None
            if h and not any(q and sum(a!=b for a,b in zip(h,q))<9 for q in H): P.append(p); H.append(h)
    # a picture we decided to remove must not come back through another door
    L=[]
    for i,p in enumerate(P):
        st=[k+1 for k,v in enumerate(sm) if v==i]
        if st: t='الخطوة '+str(st[0]) if len(st)==1 else 'الخطوات '+' و'.join(map(str,st)) if len(st)>2 else f'الخطوتان {st[0]} و{st[1]}'
        elif i==card: t=CARD[n]
        elif p in alt: t=lab(alt[p])
        elif p.startswith('pdf'): t='من ملفك'
        else: t='لقطة من الفيديو'
        L.append((p,t,'gb' if p in alt else 'pdf' if p.startswith('pdf') else 'map' if p.startswith('map') else 'yt'))
    return L,sm,cv
def do(e):
    import hashlib,pickle
    n=e['n']; pf=f'pk/{n}.pkl'; key=hashlib.md5(json.dumps([REV[n],OLD.get(str(n)),V[str(n)],e['G'],len(e['steps']),sorted(EX.get(str(n),[]))],ensure_ascii=False).encode()).hexdigest()
    if os.path.exists(pf) and os.path.exists(OUT+f'e{n}.webp'):
        r=pickle.load(open(pf,'rb'))
        if r[0]==key: return r[1]
    r=do1(e); pickle.dump((key,r),open(pf,'wb')); return r
def do1(e):
    n=e['n']; L,sm,cv=plan(e); A=[]; big=[]
    for p,l,k in L:
        b,s=enc(p,960,66); A.append((b,2)); big.append([0,0,s[0],s[1],l,k])
    vt=[]
    for a,b0 in V[str(n)]:
        try:
            im=Image.open(f'yt/{a}_hqdefault.jpg').convert('RGB'); w,h=im.size; im=im.crop((0,int(h*.125),w,int(h*.875))); im.thumbnail((400,225)); A.append((im,4)); vt.append(len(A)-1)
        except Exception: vt.append(None)
    R,sz=atlas(A,0,OUT+f'e{n}.webp',68 if len(L)<20 else 60)
    for i,b in enumerate(big): b[:4]=R[i]
    vt=[None if t is None else R[t] for t in vt]; th,_=enc(L[cv][0],0,68,(560,350))
    return n,big,vt,th,cv,os.path.getsize(OUT+f'e{n}.webp'),[x[0] for x in L],sm
def refs(e):
    l=REV[e['n']]; S=re.search(r' s=(\S+)',l)[1].split(','); c=re.search(r' c=(\S+)',l)[1]; ad=re.search(r' \+(\S+)',l); return [t for t in S+[c]+(ad[1].split(',') if ad else []) if t!='-']
if __name__=='__main__':
    import sys
    a=sys.argv[1:]
    if a:
        with Pool() as P: P.map(do,[e for e in E if int(a[0])<=e['n']<=int(a[1])],chunksize=2)
        print('part',a); sys.exit()
    with Pool() as P: R=P.map(do,E,chunksize=6)
    json.dump({r[0]:r[6] for r in R},open('paths.json','w')); cats={}; M={}
    for (n,big,vt,th,ci,sz,cp,sm),e in zip(R,E):
        c=e['cat']; cats.setdefault(c,[]).append((th,4)); M[n]=dict(img=big,vt=vt,cov=[c,len(cats[c])-1],ci=ci,sm=sm)
    CR={c:atlas(b,0,OUT+f'c_{c}.webp',72) for c,b in cats.items()}; print({c:r[1] for c,r in CR.items()})
    for m in M.values(): c,i=m['cov']; m['cov']=[c]+CR[c][0][i]
    json.dump(M,open('imeta.json','w'),ensure_ascii=False)
    print(round(sum(r[5] for r in R)/1e6,1),'MB',sum(len(r[1]) for r in R),'pics; biggest',sorted([(r[5]//1024,r[0],len(r[1])) for r in R])[-6:],'few',[(r[0],len(r[1])) for r in R if len(r[1])<3])
