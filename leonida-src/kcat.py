import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
"""category art + official pictures for home and intro"""
import json,os
from PIL import Image,ImageOps,ImageEnhance
L=_A + 'img/'
u=open('kart/m/list.txt').read().split('\n')
def src(n): return Image.open(f'kart/m/{next(i for i,x in enumerate(u) if x.endswith(n)):03d}.img').convert('RGB')
W=lambda k,im,w=1280,h=720,q=78: ImageOps.fit(im,(w,h),Image.LANCZOS).save(L+k,quality=q,method=6)
a=src('vintage_vice_city_weapon_pattern_01.jpg'); w,h=a.size; m=a.crop((int(w*.07),int(h*.37),int(w*.07)+int(w*.5),int(h*.37)+int(h*.5))); W('k_money.webp',m.point([min(255,round(255*(i/255)**.62*1.06)) for i in range(256)]*3))
W('k_rob.webp',src('gta-6-robberies-loot-and-money-6.jpg'))
W('k_gun.webp',src('ultimate_edition_hawk_and_little_morgan_revolvers_02.jpg'))
W('k_car.webp',src('ultimate_edition_grotti_cheetah_01.jpg'))
W('k_sea.webp',src('gtavi-screenshot-places-leonida-keys-04.jpg'))
W('k_cre.webp',src('gtavi-screenshot-places-leonida-keys-06.jpg'))
W('k_egg.webp',src('vintage_vice_city_pack_01.jpg'))
W('k_chr.webp',src('gtavi-screenshot-people-jason-and-lucia-01.jpg'))
g=Image.open(_S + ''+json.load(open('paths_old.json'))['2'][json.load(open('imeta_live.json'))['2']['ci']]).convert('RGB'); w,h=g.size; print(g.size); W('k_sec.webp',g.crop((int(w*.2),int(h*.28),int(w*.92),h)))
S=Image.new('RGB',(5*480,2*270))
for i,k in enumerate(('sec','money','rob','gun','car','sea','egg','cre','chr')): S.paste(Image.open(L+f'k_{k}.webp').resize((478,269)),(i%5*480,i//5*270))
S.save('shots/ka.jpg',quality=88); print([(k,os.path.getsize(L+f'k_{k}.webp')//1024) for k in ('sec','money','rob','gun','car','sea','egg','cre','chr')])
# official art for the start screen, the home header and the intro
a=src('gtavi-wallpaper-artwork-jason-and-lucia-01-with-logos-landscape.jpg'); w,h=a.size
W('s_d.webp',a,1920,1080,80)
cw=int(h*.56); x0=int(w*.505-cw/2); a.crop((x0,0,x0+cw,h)).resize((1008,1800),Image.LANCZOS).save(L+'s_p.webp',quality=80,method=6)
b=src('ultimate_edition_01.jpg'); w,h=b.size; W('hm_d.webp',b,1920,1080,78)
x0=int(w*.14); cw=int(h*.8); b.crop((x0,0,x0+cw,h)).resize((1080,1350),Image.LANCZOS).save(L+'hm_p.webp',quality=78,method=6)
#W('i0.webp',src('gtavi-screenshot-places-vice-city-01.jpg'),1280,720,76)
print([(k,os.path.getsize(L+k)//1024) for k in ('s_d.webp','s_p.webp','hm_d.webp','hm_p.webp')])
S=Image.new('RGB',(1500,620)); x=0
for k in ('s_p.webp','hm_p.webp','s_d.webp'):
    im=Image.open(L+k); im.thumbnail((900,600)); S.paste(im,(x,0)); x+=im.width+8
S.save('shots/ks.jpg',quality=86)
