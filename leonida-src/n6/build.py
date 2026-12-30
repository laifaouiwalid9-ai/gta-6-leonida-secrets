import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '../.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
import sys as _sys; _sys.path.insert(0, _S + 'n6')
try: import priv
except ImportError: priv = type('P', (), dict(W75='', W19=''))
# adds the 27 new secrets, joins small galleries so the app stays under 512 files. Always starts from data_pre6.json + bak_e6
import json,os,re,glob,shutil,sys
import numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageOps
B=_S + ''; L=_A + ''; sys.path.insert(0,B); sys.path.insert(0,B+'n6')
from data import N
from gpack import cell
W,H=960,540
def src(k): n=k.split('@')[0]; return B+('gl/im/' if n[:2]=='lc' else 'n6/yt/')+n
def pic(k,w=W,h=H):
    import gpack
    n,_,q=k.partition('@'); m=Image.open(src(k)).convert('RGB')
    if q: x,y,a,b=map(int,q.split(',')); m=m.crop((x,y,x+a,y+b))
    if q and not 1.6<m.width/m.height<2:
        from PIL import ImageFilter
        bg=ImageOps.fit(m,(w,h)).filter(ImageFilter.GaussianBlur(26)).point(lambda v:int(v*.5)); f=m.resize((round(h*m.width/m.height),h),Image.LANCZOS); bg.paste(f,((w-f.width)//2,0)); return gpack.lift(bg)
    return gpack.lift(ImageOps.fit(m,(w,h),Image.LANCZOS))
def gal(e):
    K=list(dict.fromkeys([k for _,k in e['s'] if k]+[e['cv']])); R=-(-len(K)//2); V=e['v'].split(); top=R*(H+4)
    S=Image.new('RGB',(2*W,top+225)); im=[]
    for i,k in enumerate(K): x,y=i%2*W,i//2*(H+4); S.paste(pic(k),(x,y)); im.append([x,y,W,H])
    vr=[]
    for i,v in enumerate(V):
        m=Image.open(B+f'n6/yt/{v}_h').convert('RGB'); w,h=m.size; m=ImageOps.fit(m.crop((0,round(h*.125),w,round(h*.875))),(400,225),Image.LANCZOS); S.paste(m,(i*400,top)); vr.append([i*400,top,400,225])
    return e['n'],K,im,vr,S
def join(P):
    a,b=P; A,C=(Image.open(B+f'bak_e6/e{x}.webp').convert('RGB') for x in P); y0=A.height+8; S=Image.new('RGB',(max(A.width,C.width),y0+C.height)); S.paste(A,(0,0)); S.paste(C,(0,y0)); S.save(L+f'img/e{a}.webp',quality=84,method=5); return a,b,y0
if __name__=='__main__':
    D=json.load(open(B+'data_pre6.json')); E={e['n']:e for e in D['E']}; Y={x['id']:x for v in json.load(open(B+'n6/yts.json')).values() for x in v}; EX=json.load(open(B+'n6/extra_v.json')) if os.path.exists(B+'n6/extra_v.json') else {}
    for f in glob.glob(L+'img/e*.webp'): os.remove(f)
    for f in glob.glob(B+'bak_e6/e*.webp'): shutil.copy(f,L+'img/')
    used={e['f'] for e in E.values() if e.get('f')}
    F=sorted((os.path.getsize(B+f'bak_e6/e{n}.webp'),n) for n,e in E.items() if not e.get('f') and n not in used)[:44]; Z=[n for _,n in F]; P=[tuple(sorted(p)) for p in zip(Z[:22],Z[22:][::-1])]
    M=json.load(open(B+'gl/lh/map.json')); T=np.load(B+'gl/lcM.npy')
    def lc(i): t=open(glob.glob(B+f'gl/h/libertycity_net_map_gta6_{i}*.txt')[0]).read(); c=re.search(r'Coordinates: (-?[\d.]+), (-?[\d.]+)',t); return [int(v) for v in np.round(np.array([float(c[1]),float(c[2]),1])@T)]
    with ProcessPoolExecutor() as ex:
        for a,b,y0 in ex.map(join,P):
            for r in E[b]['im']: r[1]+=y0
            for v in E[b]['v']: v[5][1]+=y0
            E[b]['f']=a; os.remove(L+f'img/e{b}.webp')
        G=list(ex.map(gal,N))
    # covers of the new secrets: one sheet
    S=Image.new('RGB',(4*560,-(-len(N)//4)*352))
    for i,e in enumerate(N): S.paste(pic(e['cv'],560,350),(i%4*560,i//4*352))
    S.save(L+'img/c_n.webp',quality=78,method=5)
    groups=[[0,1],[2,3],[4,5],[6,7],[8,9],[10,11],[12,13],[14,15],[16,17],[18,19],[20,21],[22,23],[24,25,26]]
    for e in D['E']: e.pop('new',None)
    for g in groups:
        first=N[g[0]]['n']; H0=sum(G[i][4].height+8 for i in g)-8; J=Image.new('RGB',(2*W,H0)); y0=0
        for i in g:
            e=N[i]; n,K,im,vr,pg=G[i]; J.paste(pg,(0,y0)); st=[k for _,k in e['s']]
            lab=[f'الخطوة {st.index(k)+1}' if k in st else 'لقطة من الفيديو' for k in K]
            x,y=e['x'],e['y']; p=[list(q) for q in e.get('p',[])]
            if e.get('enc'):
                Q=[r[1:3] for r in M['layers']['encounters'] if len(r)>5 and (r[5] or {}).get('k')==e['enc']]; Q.sort(key=lambda q:(q[0]+1000)**2+(q[1]-200)**2); x,y=Q[0]; pick=[Q[0]]
                for q in Q[1:]:
                    if all((q[0]-r[0])**2+(q[1]-r[1])**2>500**2 for r in pick) and len(pick)<5: pick.append(q)
                p=[[f'مكان {j+2}',*q,0] for j,q in enumerate(pick[1:])]
            if e.get('lc'): x,y=lc(e['lc'])
            for t,i2 in e.get('plc',[]): p.append([t,*lc(i2),0])
            def vid(v,r):
                q=Y.get(v) or EX.get(v) or {}; ln=q.get('len') or ''; sec=sum(int(a)*60**j for j,a in enumerate(reversed(ln.split(':')))) if ln else 0; return [v,0,q.get('t',''),q.get('ch',''),sec,[r[0],r[1]+y0,r[2],r[3]]]
            o=dict(n=n,c=e['c'],ar=e['ar'],en=e['en'],rg=e['rg'],x=x,y=y,r=e['r'],t=e['t'],ch=e.get('ch',''),cn=e['cn'],d=e['d'],i=e['i'],s=[a for a,_ in e['s']],nd=e['nd'],g=e['g'],k=[],w=e['w'],p=p,im=[[r[0],r[1]+y0,r[2],r[3],lab[j],'yt'] for j,r in enumerate(im)],cv=['n',i%4*560,i//4*352,560,350],ci=K.index(e['cv']),v=[vid(v,r) for v,r in zip(e['v'].split(),vr)],src=e['src'],sm=[K.index(k) if k else -1 for k in st],new=1)
            for k in ('pl','win','layer'):
                if e.get(k): o[k]=e[k]
            if n!=first: o['f']=first
            D['E'].append(o); y0+=pg.height+8
        J.save(L+f'img/e{first}.webp',quality=76,method=5)
    D['L'].append(dict(id='street-art',ar='فن القمامة Ahol',c='#c6ff3d',p=[[r[1],r[2],''] for r in M['layers']['street-art'] if 'trash' in r[0]]))
    e=E[75]; e['w']=priv.W75+e['w']
    e=E[19]; e['w']=priv.W19+e['w']
    json.dump(D,open(L+'data.json','w'),ensure_ascii=False,separators=(',',':'))
    print('secrets',len(D['E']),'files',sum(len(f) for _,_,f in os.walk(L)),'no title',[v[0] for e in D['E'][277:] for v in e['v'] if not v[2]]); print({e['n']:(e['x'],e['y'],e['p']) for e in D['E'] if e['n'] in (289,293)}); print(sorted((os.path.getsize(L+f'img/e{N[g[0]]["n"]}.webp')//1024) for g in groups),os.path.getsize(L+'img/c_n.webp')//1024)
