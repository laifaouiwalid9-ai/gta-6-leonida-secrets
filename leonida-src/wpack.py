import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# pictures of the clothes section. sheets are uniform grids:
#  w  rare covers 420x560 | wo outfit covers 420x560 | wp pieces 260x260 | wh hairstyles 420x420 | wa wb wc step pictures 800x450 | wq outfits and magazines 800x450
import subprocess,json,os,sys
from PIL import Image,ImageFilter
from gpack import lift
B=_S + ''; L=_A + 'img/'
def soft(m):  # gentle, so black clothes stay black
    import numpy as np,math
    v=float(np.asarray(m.convert('L'),np.float32).mean())
    if v>=52: return m
    g=max(.82,math.log(58/255)/math.log(max(v,8)/255)); return m.point([round(255*(i/255)**g) for i in range(256)]*3)
def crisp(m):  # night shots: open them, then give the contrast back
    from PIL import ImageOps
    return ImageOps.autocontrast(lift(m),cutoff=(1,.6),preserve_tone=True)
def src(k):
    n,_,q=k.partition('@'); m=Image.open(B+'cl/'+n)
    if m.mode=='RGBA': g=Image.new('RGB',(620,620),'#cbb9c0'); m=m.convert('RGBA'); g.paste(m,((620-m.width)//2,(620-m.height)//2),m); m=g
    m=m.convert('RGB')
    if q: x,y,a,b=map(int,q.split(',')); assert x+a<=m.width+1 and y+b<=m.height+1,(k,m.size); m=m.crop((x,y,min(x+a,m.width),min(y+b,m.height)))
    return m
def fit(m,w,h,blur=False,lift=lift):
    if blur and abs(m.width/m.height-w/h)>.25:
        s=max(w/m.width,h/m.height); g=m.resize((round(m.width*s),round(m.height*s))); x,y=(g.width-w)//2,(g.height-h)//2; g=g.crop((x,y,x+w,y+h)).filter(ImageFilter.GaussianBlur(28)).point(lambda v:int(v*.5)); s=min(w/m.width,h/m.height); f=lift(m.resize((round(m.width*s),round(m.height*s)),Image.LANCZOS)); g.paste(f,((w-f.width)//2,(h-f.height)//2)); return g
    s=max(w/m.width,h/m.height); r=m.resize((max(w,round(m.width*s)),max(h,round(m.height*s))),Image.LANCZOS); x,y=(r.width-w)//2,(r.height-h)//2; return lift(r.crop((x,y,x+w,y+h)))
def cover(k,w,h,lift=lift):
    if '/ ' in k: K=k.split('/ '); S=Image.new('RGB',(w,h),'#fff'); q=(h-6)//2; S.paste(fit(src(K[0]),w,q,lift=lift),(0,0)); S.paste(fit(src(K[1]),w,h-q-6,lift=lift),(0,q+6)); return S
    K=k.split('+')
    if len(K)==1: return fit(src(k),w,h,lift=lift)
    S=Image.new('RGB',(w,h),'#fff'); q=(w-6)//2; S.paste(fit(src(K[0]),q,h,lift=lift),(0,0)); S.paste(fit(src(K[1]),w-q-6,h,lift=lift),(q+6,0)); return S
def sheet(n,cells,w,h,C,q,rev=None):
    S=Image.new('RGB',(C*w,-(-len(cells)//C)*h),'#3d1431'); O=[]
    for i,c in enumerate(cells): x,y=i%C*w,i//C*h; S.paste(c,(x,y)); O.append([x,y,w,h])
    S.save(L+n+'.webp',quality=q,method=5); 
    if rev: S.save(B+'cl/'+rev,quality=80)
    print(n,len(cells),S.size,os.path.getsize(L+n+'.webp')//1024,'KB'); return O,[S.width,S.height]
def data():
    js='global.window={LEO:{}};for(const f of ["wr","of","hr"])require("'+B+'"+f+".js");const L=window.LEO;console.log(JSON.stringify({wr:L.wr,of:L.of,pc:L.opc,hr:L.hr,mg:L.hmg}))'
    r=subprocess.run(['node','-e',js],capture_output=True,text=True); assert r.returncode==0,r.stderr[-600:]; return json.loads(r.stdout)
if __name__=='__main__':
    X=data(); W=X['wr']; J=dict(sz={},c={},p={},r={},o={},m={}); part=sys.argv[1:] or ['w','s','o','p','h']
    if os.path.exists(B+'w_im.json'):
        old=json.load(open(B+'w_im.json')); J=old if 'sz' in old else J
    if 'w' in part:
        R,J['sz']['w']=sheet('w',[cover(e['cv'],420,560,crisp) for e in W],420,560,6,80,'covers.jpg')
        for e,r in zip(W,R): J['c'][e['id']]=['w']+r
    if 's' in part:
        sets=[]
        for e in W:
            K=list(dict.fromkeys([x[1] for x in e['s'] if x[1]])); c=e['cv'].split('@')[0]
            if c not in K: K.append(c)
            sets.append((e,K,c))
        tot=sum(len(K) for _,K,_ in sets); files=[[]]; n=0
        for t in sets:
            if n>=tot/3 and len(files)<3: files.append([]); n=0
            files[-1].append(t); n+=len(t[1])
        for f,P in zip('abc',files):
            R,_=sheet('w'+f,[fit(src(k),800,450,True) for _,K,_ in P for k in K],800,450,3,78); i=0
            for e,K,c in P: J['r'][e['id']]=dict(f='w'+f,im=R[i:i+len(K)],sm=[K.index(x[1]) if x[1] else -1 for x in e['s']],cv=K.index(c)); i+=len(K)
    if 'o' in part:
        R,J['sz']['wo']=sheet('wo',[cover(e['cv'],420,560,soft) for e in X['of']],420,560,6,82,'ocovers.jpg')
        for e,r in zip(X['of'],R): J['c'][e['id']]=['wo']+r
        K=[(e['id'],k) for e in X['of'] for k in e['im']]+[(g,s[1]) for g,v in X['mg'].items() for s in v[3]]
        R,_=sheet('wq',[fit(src(k),800,450,True,lift if i in X['mg'] else soft) for i,k in K],800,450,3,78,'obig.jpg'); J['o']={}; J['m']={}
        for (i,k),r in zip(K,R): (J['m'] if i in X['mg'] else J['o']).setdefault(i,[]).append(r)
    if 'p' in part:
        N=[(k,v[5]) for k,v in X['pc'].items() if v[5]]; R,J['sz']['wp']=sheet('wp',[fit(src(f if '/' in f else 'pc/'+f),260,260,lift=soft) for _,f in N],260,260,9,80,'pcs.jpg'); J['p']={k:r for (k,_),r in zip(N,R)}
    if 'h' in part:
        C=[]
        for h in X['hr']:
            m=src(h['im']); x=196 if h['id'] in ('h_lsb','h_wsb','h_usb','h_sup','h_bbc') else 98; C.append(fit(m.crop((x,0,x+570,570)) if '@' not in h['im'] and m.size==(768,768) else m,420,420,lift=soft))
        R,J['sz']['wh']=sheet('wh',C,420,420,6,82,'hairs.jpg')
        for h,r in zip(X['hr'],R): J['c'][h['id']]=['wh']+r
    json.dump(J,open(B+'w_im.json','w'),separators=(',',':'))
