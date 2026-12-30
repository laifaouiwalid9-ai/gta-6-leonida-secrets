import numpy as np,cv2,onnxruntime as ort
s=ort.InferenceSession('mdl/isnet.onnx',providers=['CPUExecutionProvider'])
im=cv2.imread('kart/m/201.img'); h,w=im.shape[:2]
x=cv2.resize(im,(1024,1024),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255-.5
m=s.run(None,{s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0].squeeze(); m=(m-m.min())/(m.max()-m.min())
sm=cv2.resize(im,(1920,1080),interpolation=cv2.INTER_AREA); a=cv2.resize(m,(1920,1080),interpolation=cv2.INTER_LINEAR)
# refine the edge with the picture itself (guided filter)
g=cv2.cvtColor(sm,cv2.COLOR_BGR2GRAY).astype(np.float32)/255
def gf(I,p,r,e):
    b=lambda x:cv2.blur(x,(r,r)); mI,mp=b(I),b(p); A=(b(I*p)-mI*mp)/(b(I*I)-mI*mI+e); B=mp-A*mI; return b(A)*I+b(B)
a2=np.clip(gf(g,a.astype(np.float32),9,1e-4),0,1); a2=np.clip((a2-.25)/.6,0,1); np.save('film/pair_a.npy',a2)
cv2.imwrite('film/pair_im.png',sm)
hole=(cv2.dilate((a>.06).astype(np.uint8),np.ones((25,25),np.uint8))*255).astype(np.uint8)
s2=cv2.resize(sm,(480,270),interpolation=cv2.INTER_AREA); h2=cv2.resize(hole,(480,270),interpolation=cv2.INTER_NEAREST)
f=cv2.inpaint(s2,h2,9,cv2.INPAINT_TELEA); f=cv2.GaussianBlur(f,(0,0),5); f=cv2.resize(f,(1920,1080),interpolation=cv2.INTER_CUBIC); k=cv2.GaussianBlur(hole.astype(np.float32)/255,(0,0),12)[...,None]; bg=sm*(1-k)+f*k
cv2.imwrite('film/pair_bg.png',bg.astype(np.uint8))
chk=np.full_like(sm,(200,60,200)); o=(sm*a2[...,None]+chk*(1-a2[...,None])).astype(np.uint8)
cv2.imwrite('shots/cut.jpg',np.hstack([cv2.resize(o,(1100,619)),cv2.resize(bg.astype(np.uint8),(1100,619))]))
print([ (np.where((a2>.5).any(0))[0].min(),np.where((a2>.5).any(0))[0].max())],[ (np.where((a2>.5).any(1))[0].min())], (a2[:,900:1100]>.3).any(0).astype(int).tolist()[:0])
c=(a2>.4).sum(0); print('gap columns',[i for i in range(700,1200,20) if c[i]<30])
