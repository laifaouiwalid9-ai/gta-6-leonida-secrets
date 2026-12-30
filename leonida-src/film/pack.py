import numpy as np,cv2,json,os
from multiprocessing import Pool
from PIL import Image
from prep import MAIN,FAST,K
A={**MAIN,**FAST}
ORD_M=dict(p=['sun','tower','bike','vault','gun','car','sea','fence'],l=['sun','sign','bike','vault','gun','car','sea','fence']); ORD_F=['glass','heli','buggy','punch','tunnel','ak','gang','aim']
SZ=dict(p=((760,1408),(544,1008)),l=((1536,864),(1152,648)))
def gf(I,p,r,e):
    b=lambda x:cv2.blur(x,(r,r)); mI,mp=b(I),b(p); a=(b(I*p)-mI*mp)/(b(I*I)-mI*mI+e); return b(a)*I+b(mp-a*mI)
def one(a):
    n,o,q=a; i,fx=A[n]; im=cv2.imread(K%i); h,w=im.shape[:2]; W,H=SZ[o][q]
    d=cv2.resize(np.load(f'film/{n}.npy'),(1920,1080),interpolation=cv2.INTER_CUBIC); g=cv2.resize(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(1920,1080),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    d=np.clip(gf(g,d.astype(np.float32),13,2e-3),0,1); d=cv2.dilate(d,np.ones((5,5),np.uint8)); d=cv2.GaussianBlur(d,(0,0),1.1)
    r=W/H; cw,ch=(int(h*r),h) if o=='p' else (w,int(w/r)); x=int(np.clip(w*fx-cw/2,0,w-cw)) if o=='p' else 0; y=(h-ch)//2
    c=cv2.resize(im[y:y+ch,x:x+cw],(W,H),interpolation=cv2.INTER_AREA); s=1920/w; dd=cv2.resize(d[int(y*s):int((y+ch)*s),int(x*s):int((x+cw)*s)],(W//2,H//2),interpolation=cv2.INTER_AREA)
    lo,hi=np.percentile(dd,[.5,99.5]); dd=np.clip((dd-lo)/(hi-lo+1e-6),0,1); return n,c,(dd*255).astype(np.uint8)
def grid(L,cols):
    h,w=L[0].shape[:2]; R=-(-len(L)//cols); S=np.zeros((R*h,cols*w)+L[0].shape[2:],np.uint8)
    for k,x in enumerate(L): S[k//cols*h:k//cols*h+h,k%cols*w:k%cols*w+w]=x
    return S
if __name__=='__main__':
    J=[(n,o,0) for o in 'pl' for n in ORD_M[o]]+[(n,o,1) for o in 'pl' for n in ORD_F]
    with Pool(4) as P: R=P.map(one,J)
    for o in 'pl':
        for q,t in ((0,'m'),(1,'f')):
            L=[r for r,j in zip(R,J) if j[1]==o and j[2]==q]; cols=4 if o=='p' else 2
            Image.fromarray(grid([r[1] for r in L],cols)[:,:,::-1]).save(f'film/out/{o}{t}.webp',quality=80 if q==0 else 74,method=5); Image.fromarray(grid([r[2] for r in L],cols)).convert('L').save(f'film/out/{o}{t}d.webp',quality=82,method=5)
    # poster layers
    a=np.load('film/pair_a.npy'); im=cv2.imread('film/pair_im.png'); a[520:930,1085:1160]*=(a[520:930,1085:1160]>.72)
    cut=lambda x0,x1:np.dstack([im[24:1080,x0:x1],(a[24:1080,x0:x1]*255).astype(np.uint8)])
    L,J2=cut(322,880),cut(1050,1736); gap=-70; W=L.shape[1]+J2.shape[1]+gap; F=np.zeros((1056,W,4),np.float32)
    for x,s in ((L.shape[1]+gap,J2),(0,L)):
        al=s[...,3:]/255.; t=F[:,x:x+s.shape[1]]; t[...,:3]=t[...,:3]*(1-al)+s[...,:3]*al; t[...,3:]=np.maximum(t[...,3:],al*255)
    al=F[...,3:]/255; F[...,:3]=np.where(al>0,F[...,:3],0); print('pair',F.shape)
    Image.fromarray(F.astype(np.uint8)[:,:,[2,1,0,3]]).save('film/out/duo.webp',quality=84,method=6)
    bg=cv2.GaussianBlur(cv2.imread('film/pair_bg.png'),(0,0),7).astype(np.float32)
    def ext(w,h,bh,fx,out):
        bw=int(1920*bh/1080); b=cv2.resize(bg,(bw,bh),interpolation=cv2.INTER_AREA); x=int(np.clip(bw*fx-w/2,0,bw-w)); b=b[:,x:x+w]; S=np.zeros((h,w,3),np.float32); top=h-bh; S[top:]=b
        if top>0: m=cv2.GaussianBlur(np.flipud(b)[bh-top-0:bh] if top<=bh else cv2.resize(np.flipud(b),(w,top)),(0,0),38); S[:top]=m
        y=np.linspace(0,1,h)[:,None,None]; dark=np.array([38,12,20],np.float32); k=np.clip((.52-y)/.5,0,1)**1.15*.86; S=S*(1-k)+dark*k
        sm=cv2.GaussianBlur(S,(0,0),26); z=np.exp(-((np.arange(h)-top)/70.)**2)[:,None,None]; S=S*(1-z)+sm*z; Image.fromarray(np.clip(S,0,255).astype(np.uint8)[:,:,::-1]).save(out,quality=78,method=6)
    ext(760,1560,1060,.505,'film/out/pb.webp'); ext(1536,864,864,.5,'film/out/lb.webp')
    # the city that lives inside the letters VI
    v=cv2.imread(K%60); v=v[:int(v.shape[0]*.82)]; Image.fromarray(cv2.resize(v,(1024,472),interpolation=cv2.INTER_AREA)[:,:,::-1]).save('film/out/vi.webp',quality=80,method=6)
    print({f:os.path.getsize('film/out/'+f)//1024 for f in sorted(os.listdir('film/out'))})
    S=np.hstack([cv2.resize(cv2.imread('film/out/pm.webp'),(1000,926)),cv2.resize(cv2.imread('film/out/pmd.webp'),(1000,926)),cv2.resize(cv2.imread('film/out/pb.webp'),(451,926))]); cv2.imwrite('shots/fp.jpg',S)
