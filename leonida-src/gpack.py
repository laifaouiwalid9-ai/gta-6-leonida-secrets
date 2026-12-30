import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# glitch pictures: one file per glitch (960x540 cells, two columns) + one sheet of covers
import subprocess,json,os,math
import numpy as np
from PIL import Image,ImageFilter
B=_S + ''; L=_A + 'img/'
G=[] if __name__!='__main__' else json.loads(subprocess.run(['node','-e','global.window={LEO:{}};require("%sgl.js");console.log(JSON.stringify(window.LEO.gl))'%B],capture_output=True,text=True).stdout)
W,H=960,540
def lift(m):
    a=np.asarray(m.convert('L'),np.float32); v=float(a.mean())
    if v>=66: return m
    g=max(.62,math.log(78/255)/math.log(max(v,8)/255)); t=[round(255*(i/255)**g) for i in range(256)]; return m.point(t*3)
def cell(k,w=W,h=H):
    n,_,q=k.partition('@'); p=B+'gl/im/'+n; m=Image.open(p if os.path.exists(p) else p+'.jpg').convert('RGB')
    if q:
        x,y,a,b=map(int,q.split(',')); m=m.crop((x,y,x+a,y+b)); bg=m.resize((w,round(w*b/a))); bg=bg.crop((0,(bg.height-h)//2,w,(bg.height-h)//2+h)).filter(ImageFilter.GaussianBlur(26)).point(lambda v:int(v*.55)); f=m.resize((round(h*a/b),h),Image.LANCZOS); bg.paste(f,((w-f.width)//2,0)); return bg
    s=max(w/m.width,h/m.height); r=m.resize((round(m.width*s),round(m.height*s)),Image.LANCZOS); x,y=(r.width-w)//2,(r.height-h)//2; return lift(r.crop((x,y,x+w,y+h)))
if __name__=='__main__':
    O={}; T=0
    for g in G:
        K=list(dict.fromkeys([x[1] for x in g['s'] if x[1]]+[g['cv']])); R=-(-len(K)//2); S=Image.new('RGB',((2 if len(K)>1 else 1)*W,R*H+(R-1)*4)); im={}
        for i,k in enumerate(K): x,y=i%2*W,i//2*(H+4); S.paste(cell(k),(x,y)); im[k]=[x,y,W,H]
        p=L+f"x_{g['id']}.webp"; S.save(p,quality=76,method=5); T+=os.path.getsize(p); O[g['id']]=dict(cv=K.index(g['cv']),im=[im[k] for k in K],sm=[K.index(x[1]) if x[1] else -1 for x in g['s']]); print(g['id'],len(K),os.path.getsize(p)//1024,end=' | ')
    w,h=600,400; S=Image.new('RGB',(4*w,-(-len(G)//4)*h)); 
    for i,g in enumerate(G): S.paste(cell(g['cv'],w,h),(i%4*w,i//4*h)); O[g['id']]['th']=[i%4*w,i//4*h,w,h]
    S.save(L+'x.webp',quality=76,method=5); print('\nsheet',os.path.getsize(L+'x.webp')//1024,'KB total',T//1024)
    json.dump(O,open(B+'gl_im.json','w'),separators=(',',':'))
