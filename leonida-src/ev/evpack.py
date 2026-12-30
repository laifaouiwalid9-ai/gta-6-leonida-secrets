import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '../.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# one sheet with the picture of every event: img/ev.webp + ev_im.json
import sys,json,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); os.chdir(os.path.dirname(os.path.abspath(__file__)))
from pick import P
from PIL import Image
W,H,C=600,338,8
BOX={'atm':(0,.306,.5,.755),'caleb':(.13,.06,.92,.85),'jewel':(0,0,1,.94),'bud':(0,.1,1,1),'letme':(0,.02,.9,.92),'ceo':(.1,.02,.85,.77),'deck':(.08,.02,.98,.87),'selfie':(.08,.02,.98,.92),'sober':(.12,.02,.92,.80),'trunk':(.12,.22,.80,.90),'tow':(.15,.05,1,.9),'tiger':(.05,.05,.95,.95),'status':(0,.05,1,.95),'python':(0,0,.94,.94),'choke':(.05,.05,.9,.9),'getaway':(.08,.02,.96,.88),'atv':(.1,.05,1,.9),'manny':(0,.13,1,1),'tattoo':(0,.13,1,.98),'advice':(.02,.02,.9,.9),'girl':(.05,.02,.95,.9),'hammer':(.05,.02,.92,.9),'wendy':(.2,.12,.86,.86),'wife':(.1,.05,.98,.9),'fin':(.15,.05,.98,.88)}
K=sorted(P); R=(len(K)+C-1)//C; S=Image.new('RGB',(W*C,H*R),(10,30,24)); im={}
for i,k in enumerate(K):
    m=Image.open(P[k]).convert('RGB'); w,h=m.size
    if abs(w/h-4/3)<.02: m=m.crop((0,h//8,w,h-h//8)); w,h=m.size
    if k in BOX: a,b,c,d=BOX[k]; m=m.crop((round(a*w),round(b*h),round(c*w),round(d*h))); w,h=m.size
    q=max(W/w,H/h); m=m.resize((round(w*q),round(h*q)),Image.LANCZOS); x,y=(m.width-W)//2,(m.height-H)//2; m=m.crop((x,y,x+W,y+H)); S.paste(m,(i%C*W,i//C*H)); im[k]=[i%C*W+1,i//C*H+1,W-2,H-2]
S.save(_A + 'img/ev.webp',quality=74,method=6); json.dump(dict(sz=S.size,im=im),open('../ev_im.json','w')); print(len(K),S.size,os.path.getsize(_A + 'img/ev.webp')//1024,'KB'); S.resize((S.width*2//5,S.height*2//5)).save('evsheet.jpg',quality=82); print(' '.join(K))
