import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,fftconvolve
sr=44100; rng=np.random.default_rng(4)
_,x=wavfile.read('mus/new.wav'); x=x.astype(float).T/32768
L=19.0; N=int(L*sr); y=np.zeros((2,N)); fx=np.zeros((2,N)); rv=np.zeros((2,N))
S=lambda t:int(round(t*sr))
def put(b,s,t,g=1.0):
    s=np.atleast_2d(s); s=np.vstack([s,s]) if s.shape[0]==1 else s; i=S(t); n=min(s.shape[1],N-i); b[:,i:i+n]+=g*s[:,:n]
def seg(a,b,fi=.006,fo=.02):
    s=x[:,S(a):S(b)].copy(); n=s.shape[1]; i,o=S(fi),S(fo); s[:,:i]*=np.linspace(0,1,i); s[:,n-o:]*=np.linspace(1,0,o); return s
flt=lambda s,k,f,o=2: sosfilt(butter(o,f,k,fs=sr,output='sos'),s)
def sweep(s,f0,f1,kind,steps=48):
    n=len(s); out=np.zeros(n); e=np.linspace(0,n,steps+1).astype(int); w=S(.01)
    for a,b,k in zip(e[:-1],e[1:],range(steps)):
        f=f0*(f1/f0)**(k/(steps-1)); c=flt(s[max(0,a-4000):min(n,b+w)],kind,f)[a-max(0,a-4000):]; m=np.ones(len(c)); 
        if a: m[:w]=np.linspace(0,1,w)
        if b+w<=n: m[-w:]*=np.linspace(1,0,w)
        out[a:a+len(c)]+=c*m
    return out
# the tune, cut on bar lines so that the drop lands on 12.5
put(y,seg(0,2),0); put(y,seg(6,12,.004,.004),2); put(y,seg(12,16),8); put(y,seg(17,23,.001,.03),12.5)
# intro level: slightly forward build
g=np.ones(N); g[S(2):S(12)]=np.linspace(1.15,1.75,S(12)-S(2)); g[:S(2)]=1.15; y*=g
# dark open fifth under the opening (D A, no third: fits the tune)
n=S(6); t=np.arange(n)/sr; pad=np.zeros((2,n))
for m,a in ((38,1),(45,.8),(50,.6),(57,.35)):
    f=440*2**((m-69)/12)
    for d in (-.006,.004,-.002,.007):
        ph=2*np.pi*f*(1+d)*t+rng.random()*6; w=sum(np.sin(k*ph)/k for k in range(1,14)); pad[int(d>0)]+=a*w*.7; pad[int(d<=0)]+=a*w*.3
pad=np.stack([sweep(c,180,1500,'low') for c in pad]); pad*=np.minimum(1,t/1.6)*np.clip((6-t)/2.4,0,1); pad/=np.abs(pad).max(); put(fx,pad,0,.30); put(rv,pad,0,.22)
sea=flt(rng.standard_normal((2,S(4))),'low',900)*(0.5+.5*np.sin(2*np.pi*np.arange(S(4))/sr/3.4-1.2)); sea*=np.clip((4-np.arange(S(4))/sr)/1.6,0,1); put(fx,sea/np.abs(sea).max(),0,.05)
# a short air movement each time the camera jumps to the next picture
for k in range(8):
    d=.46; q=S(d); w=rng.standard_normal(q); w=sweep(w,500,5200 if k%2 else 3800,'low',24); w=flt(w,'high',260); e=np.sin(np.pi*np.linspace(0,1,q)**1.5)**2; w=w*e/np.abs(w).max(); p=np.linspace(.15,.85,q) if k%2 else np.linspace(.85,.15,q); put(fx,np.stack([w*(1-p),w*p]),4+k-.2,.24); put(rv,np.stack([w*(1-p),w*p]),4+k-.2,.10)
# riser into the silence
n=S(2.5); t=np.arange(n)/sr; w=rng.standard_normal((2,n)); r=np.stack([flt(sweep(c,300,9000,'low'),'high',250) for c in w]); r*=(t/2.5)**2.2; r/=np.abs(r).max(); tone=np.sin(2*np.pi*np.cumsum(146.8*2**(t/2.5*2))/sr)*(t/2.5)**2*.35; r+=tone; r[:,-S(.02):]*=np.linspace(1,0,S(.02)); put(fx,r,9.5,.26); put(rv,r,9.5,.16)
# the hit under the title
n=S(3.2); t=np.arange(n)/sr; bm=np.sin(2*np.pi*np.cumsum(36.7+70*np.exp(-t*16))/sr)*np.exp(-t*1.5); put(fx,np.tanh(1.8*bm),12.5,.42)
cr=flt(rng.standard_normal((2,n)),'high',3200)*np.exp(-t*2.1); put(fx,cr/np.abs(cr).max(),12.5,.17); put(rv,cr/np.abs(cr).max(),12.5,.08)
# room
n=S(2.6); t=np.arange(n)/sr; ir=flt(rng.standard_normal((2,n)),'high',250)*np.exp(-t*2.6); ir=np.stack([flt(c,'low',6500) for c in ir]); ir/=np.sqrt((ir**2).sum(1,keepdims=True))
rv+=.10*y; rv[:,S(18.45):]+=0; wet=np.stack([fftconvolve(rv[c],ir[c])[:N] for c in (0,1)])
z=y+fx+.9*wet
# duck everything but the room just before the hit
# master
e=np.ones(N); a=S(17.3); e[a:]=np.clip(1-(np.arange(N-a)/sr)/1.5,0,1)**1.4; z*=e
z=np.stack([flt(c,'high',26) for c in z]); z/=np.percentile(np.abs(z),99.9); z=np.tanh(.85*z)/np.tanh(.85)*.62
print('peak',np.abs(z).max(),'clip',(np.abs(z)>.999).sum())
wavfile.write('mus/theme2.wav',sr,(z.T*32767).astype(np.int16))
m=z.mean(0); print(' '.join(f'{i/2:.1f}:{np.sqrt((m[i*sr//2:(i+1)*sr//2]**2).mean()):.2f}' for i in range(int(L*2))))
