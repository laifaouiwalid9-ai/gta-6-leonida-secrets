import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
import json,os,io,sys
from multiprocessing import Pool
from PIL import Image,ImageOps
from imgs import *
OUT=_S + 'new_img/'
EXC=set(json.load(open('exc.json')))
COV=json.load(open('cov.json'))
ADD={250:'HXP-vSvHGQc2 PJ8f7frd3Iw1 HXP-vSvHGQc1',255:'ZaGmhdKeFmQ3 ZaGmhdKeFmQ1 ZaGmhdKeFmQ2',257:'zejyBso-1jw3 3vZYsfJ1oek3 3vZYsfJ1oek2 uVW7SY98uFk1',264:'PRmZAKJv8UU2 PRmZAKJv8UU1 X_Rs9cu08MQ1',252:'q01Eh0ctfOY1 q01Eh0ctfOY2 49eHRiC_nLQ2 49eHRiC_nLQ1',238:'WZ9EM_i_W381 WZ9EM_i_W382 WZ9EM_i_W383',167:'BDOmLSjChmo2 nzvj79cjQnE3 nzvj79cjQnE1 nzvj79cjQnE2',168:'i1Bmr7EdjsM1 i1Bmr7EdjsM3',181:'9tVq78djdRw2 9tVq78djdRw3 gs_66AXjGes3 9tVq78djdRw1',245:'TcCrTOJZ5743 -NVWgFahF6Q3 Qdm9h3G-LUY3 qQ5ZTn7YbRk2 TcCrTOJZ5742',209:'VakYWQK7IP02 xMniruCwAB01 xMniruCwAB02 VakYWQK7IP03',180:'3jDM5a8sHPE2',166:'MpGhrDFFS2s1 poDzir15d341 MpGhrDFFS2s3 poDzir15d343 MpGhrDFFS2s2',203:'g_7Rx_X-L9k3 g_7Rx_X-L9k1 g_7Rx_X-L9k2 muCFaIQbpYs2 xeba4_1-ftI2',178:'kOyqvGuT_402 kOyqvGuT_403 HZHhBsVhaD81 HZHhBsVhaD82 csBB_BQ4kU01'}
def lift(im,lo,to):
    g=im.convert('L').resize((48,27)); d=list(g.getdata()); m=sum(d)/len(d)
    if m>=lo or m<2: return im
    k=max(.42,__import__('math').log(to/255)/__import__('math').log(m/255)); return im.point([round(255*(i/255)**k) for i in range(256)]*3)
def enc(p,W,q,crop=None):
    im=Image.open(p).convert('RGB'); im=lift(im,74,80) if crop else lift(im,46,58)
    if crop: im=ImageOps.fit(im,crop,Image.LANCZOS)
    elif im.size[0]>W: im=im.resize((W,round(im.size[1]*W/im.size[0])),Image.LANCZOS)
    return im,im.size
def atlas(L,cols,out,q):
    """L: images; cols: cells per row (by image) -> one real WebP; returns [x,y,w,h]"""
    R=[]; x=y=rh=n=0; W=0; prev=None
    for im,c in L:
        if n and (c!=prev or n==c): x=0; y+=rh; rh=n=0
        cw=(im.width+15)//16*16; ch=(im.height+15)//16*16
        R.append([x,y,im.width,im.height]); x+=cw; rh=max(rh,ch); n+=1; prev=c; W=max(W,x)
    S=Image.new('RGB',(W,y+rh))
    for (im,c),(x,y,w,h) in zip(L,R):
        if h%16: S.paste(im.crop((0,h-1,w,h)).resize((w,16-h%16)),(x,y+h))
        if w%16: S.paste(im.crop((w-1,0,w,h)).resize((16-w%16,h)),(x+w,y))
        S.paste(im,(x,y))
    assert max(S.size)<16383; S.save(out,'WEBP',quality=q,method=4); return R,S.size
def black(p):
    im=Image.open(p).convert('L').resize((32,18)); d=list(im.getdata()); return sum(d)/len(d)<14
def do(e):
    n=e['n']; L=[]; H=[]
    def add(p,l,kind):
        if p in EXC or f'{n}|{p}' in EXC or not ok(p): return
        h=ah(Image.open(p))
        if any(sum(a!=b for a,b in zip(h,x))<9 for x in H): return
        H.append(h); L.append((p,l,kind))
    multi=len(e['G'])
    for q in e['G']:
        k=[k for k in g if q in k][0]; im=g[k]['img']
        idx=PICK.get(n) if multi==1 and n in PICK else None
        if idx is None:
            idx=[i for i,(u,a) in enumerate(im) if not rel.match(a)]
            cap=11 if multi==1 else 8 if multi==2 else 5
            if len(idx)>cap:
                first=idx[:4]; rest=idx[4:]; m=cap-4; step=len(rest)/m; idx=first+[rest[int(i*step)] for i in range(m)]
        for i in idx:
            u,a=im[i]; add(f'gbi/{k[:60]}__{i}.jpg',lab(a),'gb')
    m=e.get('M')
    if m: add(f'stills/{m}.webp','لقطة من فيديو','yt')
    if n in pdf and len(L)<6: add(pdf[n],'من ملف الـPDF','pdf')
    v=V[str(n)]
    for w in ADD.get(n,'').split(): add(f'yt/{w[:-1]}_maxres{w[-1]}.jpg','لقطة من الفيديو','yt')
    if len(L)<6 and n not in ADD:
        for a,k in [(v[0][0],'maxres1'),(v[0][0],'maxres2'),(v[0][0],'maxres3')]+[(x[0],'maxres2') for x in v[1:]]+[(x[0],'maxres1') for x in v[1:]]:
            p=f'yt/{a}_{k}.jpg'
            if ok(p) and not black(p) and len(L)<7: add(p,'لقطة من الفيديو','yt')
    if len(L)<2:
        p=f'yt/{v[0][0]}_hq720.jpg'; add(p,'غلاف الفيديو','yt')
    if n in (21,22,158):
        L.clear(); H.clear(); add(f'map/m{n}a.png','موقع البحث على الخريطة','map'); add(f'map/m{n}b.png','الخريطة من بعيد','map')
    if not L:
        p=f'yt/{v[0][0]}_hqdefault.jpg'; L.append((p,'غلاف الفيديو','yt'))
    # cover choice
    order=[x for x in L if x[1] not in('الخريطة داخل اللعبة','لوحة الكود','خصائص السلاح','ورقة أو دليل')] or L
    cov=next((x for x in L if x[0]==COV.get(str(n))),None) or next((x for x in order if x[2]=='gb'),None) or next((x for x in order if x[2]=='pdf'),None) or order[0]
    big=[]; A=[]
    for p,l,k in L:
        b,s=enc(p,960,66); A.append((b,2)); big.append([0,0,s[0],s[1],l,k])
    vt=[]
    for a,b0 in v:
        p=f'yt/{a}_hqdefault.jpg'
        try:
            im=Image.open(p).convert('RGB'); w,h=im.size; im=im.crop((0,int(h*.125),w,int(h*.875))); im.thumbnail((400,225)); A.append((im,4)); vt.append(len(A)-1)
        except Exception as x: vt.append(None)
    R,sz=atlas(A,0,OUT+f'e{n}.webp',68)
    for i,b in enumerate(big): b[:4]=R[i]
    vt=[None if t is None else R[t] for t in vt]
    th,_=enc(cov[0],0,68,(560,350))
    return n,big,vt,th,L.index(cov),os.path.getsize(OUT+f'e{n}.webp'),[x[0] for x in L]
if __name__=='__main__':
    with Pool() as P: R=P.map(do,E)
    cats={}
    M={}
    json.dump({r[0]:r[6] for r in R},open('paths.json','w'))
    for (n,big,vt,th,ci,sz,cp),e in zip(R,E):
        c=e['cat']; cats.setdefault(c,[]).append((th,4)); M[n]=dict(img=big,vt=vt,cov=[c,len(cats[c])-1],ci=ci)
    CR={c:atlas(b,0,OUT+f'c_{c}.webp',72) for c,b in cats.items()}; print({c:r[1] for c,r in CR.items()})
    for m in M.values(): c,i=m['cov']; m['cov']=[c]+CR[c][0][i]
    json.dump(M,open('imeta.json','w'),ensure_ascii=False)
    print(sum(r[5] for r in R)/1e6,'MB', 'few',[ (r[0],len(r[1])) for r in R if len(r[1])<3])
    # contact sheet
    S=Image.new('RGB',(14*200,12*125))
    for i,r in enumerate(R): S.paste(r[3].resize((200,125)),(i%14*200,i//14*125))
    S.save('map/covers.jpg',quality=80)
