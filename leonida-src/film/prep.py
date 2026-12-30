import numpy as np,cv2,onnxruntime as ort,sys,os
from concurrent.futures import ThreadPoolExecutor
K='kart/m/%03d.img'
# name: (index, focus x for the phone, focus x of the wide crop)
MAIN=dict(sun=(25,.24),sign=(110,.5),tower=(0,.25),bike=(226,.63),vault=(109,.52),gun=(125,.23),car=(229,.66),sea=(176,.42),fence=(98,.56))
FAST=dict(glass=(155,.30),heli=(87,.52),buggy=(70,.42),punch=(61,.70),tunnel=(86,.50),ak=(24,.62),gang=(166,.56),aim=(100,.34))
s=ort.InferenceSession('mdl/da.onnx',ort.SessionOptions(),providers=['CPUExecutionProvider'])
def depth(im):
    H=W=518
    x=cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255; x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32)
    d=s.run(None,{s.get_inputs()[0].name:x})[0].squeeze(); return d
if __name__=='__main__':
    print([ (i.name,i.shape) for i in s.get_inputs()],[(o.name,o.shape) for o in s.get_outputs()])
    for n,(i,*_) in {**MAIN,**FAST}.items():
        im=cv2.imread(K%i); d=depth(im); lo,hi=np.percentile(d,[1,99]); d=np.clip((d-lo)/(hi-lo),0,1); np.save(f'film/{n}.npy',d.astype(np.float32))
    N=list({**MAIN,**FAST}); C=6; w,h=400,225; S=np.zeros((-(-len(N)*2//C)*h,C*w,3),np.uint8)
    for k,n in enumerate(N):
        i={**MAIN,**FAST}[n][0]
        for j,a in enumerate((cv2.imread(K%i),cv2.applyColorMap((np.load(f'film/{n}.npy')*255).astype(np.uint8),cv2.COLORMAP_INFERNO))):
            q=k*2+j; S[q//C*h:q//C*h+h,q%C*w:q%C*w+w]=cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA)
    cv2.imwrite('shots/dep.jpg',S)
