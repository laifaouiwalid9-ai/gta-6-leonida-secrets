import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
import json,re
from parse import load
E=load(); M=json.load(open('imeta.json')); V=json.load(open('vlist.json')); I=json.load(open('vinfo.json')); T=sorted(f[:-5] for f in __import__('os').listdir(_A + 'map'))
PR=[t[1:] for t in T if t[0]=='p']; T=sorted([t for t in T if t[0]!='p']+[f"{t[0]}_{2*int(t.split('_')[1])+i}_{t.split('_')[2]}" for t in PR for i in (0,1)])
I['zuRxxNzPXSU']['ch']='LunarGaming'
g=json.load(open('gb.json')); P=json.load(open('web/places.json')); C=[c['id'] for c in P['cats']]
WIN={1:[20.5,5],2:[23,5],4:[20,5],5:[20,5],10:[1,4],12:[7,19],71:[19,6],72:[0,5],74:[20,5],76:[20,5],77:[21,5],79:[20,5],80:[7,19],84:[7,19],87:[12,14],90:[7,19],93:[20,5],94:[7,19],96:[20,5],146:[21,5],154:[20,5],169:[20,5],173:[7,19],177:[20,5],178:[7,19],179:[7,19],185:[20,5],208:[7,19],228:[7,19],229:[7,19],235:[7,19],243:[3.5,4.5],244:[20,5],247:[20,5],249:[21,5],263:[20,5],265:[20,5],264:[7,19],251:[7,19]}
for e in E:
    if e['cat']=='sea' and 'نهار' in e['time']: WIN[e['n']]=[7,19]
def chn(c):
    if not c: return 1
    m=re.search(r'الفصل\s*(\d)',c); return int(m[1]) if m else 1
SX={149}
MISS={18,41,150,93,239}
out=[]
gen=set()
for e in E:
    n=e['n']; m=M[str(n)]
    src=[]
    for q in e['G']:
        k=[k for k in g if q in k][0]; src.append('https://www.gtaboom.com/'+k.replace('weapons_','weapons/').replace('vehicles_','vehicles/'))
    if e.get('src') and e['src'] not in src: src.append(e['src'])
    if e.get('M'): src.append(f"https://gta6map.page/secrets/{e['M']}/")
    src=list(dict.fromkeys(src))[:4]
    vids=[]
    for (a,b),vt in zip(V[str(n)],m['vt']): vids.append([a,b,I[a]['t'],I[a]['ch'],I[a]['s'],vt])
    o=dict(n=n,c=e['cat'],ar=e['ar'],en=e['en'],rg=e['rg'],x=round(e['x']),y=round(e['y']),r=round(e['r']),t=e['time'],ch=e.get('ch',''),cn=chn(e.get('ch')),d=e['d'],i=e['intro'],s=e['steps'],nd=e['need'],g=e['rew'],k=e['codes'],w=e.get('warn',''),p=[[a,round(x),round(y),r] for a,x,y,r in e['pts']],im=m['img'],cv=m['cov'],ci=m['ci'],v=vids,src=src,sm=m['sm'])
    if n in WIN: o['win']=WIN[n]
    if n>164: o['new']=1
    if n in MISS: o['miss']=1
    if n in SX: o['sx']=1
    if n in gen: o['vg']=1
    if e.get('layer'): o['layer']={'watch':'luxury-watch','meteorite':'meteorite','curiosity':'curiosity','magazine':'magazine'}[e['layer']]
    out.append(o)
LY=[('safe','خزنات','#ffd166'),('unique-weapon','أسلحة فريدة','#ff6b6b'),('standout-vehicle','سيارات نادرة','#7bdff2'),('luxury-watch','ساعات فاخرة','#f7aef8'),('yellow-loot-box','صناديق لوت صفراء','#ffe600'),('kenton-s-treasure','كنوز كينتون','#5ee6c8'),('meteorite','نيازك','#b388ff'),('underwater-discovery','اكتشافات بحرية','#4dabf7'),('hunting-spot','أماكن صيد','#a3d977'),('ammu-nation','محلات سلاح','#ff9e5e'),('pay-n-spray','Pay ’n’ Spray','#ff5fa2'),('pawn-shop','محلات رهن','#e0b07a'),('curiosity','أعاجيب WAiNK','#d4f24a'),('jewel','محلات مجوهرات','#ffd9f3'),('card','بطاقات تُجمع وتُباع','#c9a3ff'),('cocaine-flamingo','فلامنغو الكوكايين','#ff86c8'),('atm-towable','صرافات تُسحب بالشاحنة','#7fe3a2'),('helipad','مهابط مروحيات','#9fd0ff'),('magazine','مجلات','#ffb27d'),('fishing-hotspot','أفضل أماكن الصيد','#66d0e8'),('base-jump','قفزات بالمظلة','#ffe08a'),('stunt-jump','قفزات السيارات','#ff9d9d'),('arcade-machine','أجهزة أركيد','#b6f06a')]
GR={'high-end-jewelry-store':'jewel','low-end-jewelry-store':'jewel'}; GR.update({c:'card' for c in 'backyard-wrestling ed-comics-universe liberty-city-penetrators liberty-city-swingers liberty-city-wrath los-santos-corkers los-santos-panic los-santos-pounders right-wing-america-s-hero the-legends-of-ratface vice-city-club-de-futbol vice-city-flamingos vice-city-manatees vice-city-narcos america-s-next-top-hooker delights jack-of-hearts nineinine'.split()})
ly=[]
for i,a,c in LY:
    pts=[[round(q[2]),round(q[3]),(q[4] or '').replace('_',' ')] for q in P['items'] if GR.get(C[q[1]],C[q[1]])==i]; ly.append(dict(id=i,ar=a,c=c,p=pts))
AR={'Vice Beach':'فايس بيتش','Vice City':'فايس سيتي','Hamlet':'هاملت','Key Lento':'كي لينتو','Port Gellhorn':'بورت غيلهورن','Ambrosia':'أمبروزيا','Capri':'كابري','Kelly County':'كيلي كاونتي','Lummox County':'لوموكس كاونتي','Leonard County':'ليونارد كاونتي','Mariana County':'ماريانا كاونتي','Belville':'بيلفيل','Waning Sands':'وانينغ ساندز','Watson Bay':'واتسون باي','Starfish Island':'جزيرة ستارفيش','Ocean Beach':'أوشن بيتش','Little Cuba':'ليتل كوبا','Balsero':'بالسيرو','Downtown':'وسط المدينة','La Perle':'لا بيرل','Rialto Islands':'جزر ريالتو','Dalton Island':'جزيرة دالتون','Vice City International Airport':'مطار فايس سيتي','Gellhorn International Raceway':'حلبة غيلهورن','Port Vice City':'ميناء فايس سيتي','Gloriana Key':'غلوريانا كي','Catalan Key':'كاتالان كي','Abismo Key':'أبيسمو كي','Emerald Springs':'إميرالد سبرينغز','Buckskin':'باكسكين','Millport':'ميلبورت','Moreau':'مورو','Washington Beach':'واشنطن بيتش','Tequesta Retreat':'تيكويستا ريتريت','Vice Decor District':'حي الديكور','Crosstown':'كروستاون','Stockyard':'ستوكيارد','Bayside':'بايسايد','Shoreline':'شورلاين','Rockridge':'روكريدج','Salton':'سالتون','Tequesta':'تيكويستا','Peacock Bay':'بيكوك باي','Southside':'ساوث سايد'}
seen=set(); lab=[]
extra=[('Mount Kalaga','جبل كالاغا',-3500,6000,60),('Lake Tallaloko','بحيرة تالالوكو',-1650,7130,30),('Grassrivers','غراس ريفرز',-4100,-4300,90),('Mile Zero Air Station','قاعدة مايل زيرو',-6950,-6900,60),('Hyde Island','جزيرة هايد',-2850,8900,50),('Frampton Islands','جزر فرامبتون',-1600,8350,50),('Lake Leonida','بحيرة ليونيدا',-1500,4700,60),('Draper Island','جزيرة درايبر',-7600,4950,40),('Bobcat Key','بوبكات كي',-6500,-1950,40),('Belpoint Island','جزيرة بيلبوينت',-8400,-150,40),('Little Hardin Island','ليتل هاردن',560,6050,40),('Bonanza','بونانزا',-4000,8450,40),('Manifest Canyon','مانيفست كانيون',-5600,5500,40),('Grayson','غرايسون',-5550,6750,30),('Permit Keys','بيرميت كيز',-5900,-6050,30)]
for l in json.load(open('web/labels.json')):
    if l['t'] in('Leonida','Peregrine Bay','SW 4th St','Allied Crystal','Route 1','Yorktown','Leaf Links','Maroon Key','Vice-Dale County','Bluegrass') or l['t'] in seen: continue
    seen.add(l['t']); lab.append([l['t'],AR.get(l['t'],''),round(l['x']),round(l['y']),l['n'],1 if l['k']=='hood' else 0])
for t,a,x,y,n in extra: lab.append([t,a,x,y,n,0])
W=[l.rstrip('\n').split('|') for l in open('data/words.txt') if l.strip()]; assert all(len(w)==4 for w in W)
import math
for o in out:
    if o['rg']=='sea' or o['r']>400: continue
    c=sorted((math.hypot(b[2]-o['x'],b[3]-o['y'])*(1 if b[5] else 1.0),b[0]) for b in lab if b[0] not in ('Vice City','Vice Beach','Leonard County','Mariana County','Kelly County','Lummox County'))
    if c[0][0]<1250: o['pl']=c[0][1]
WK=json.load(open('week.json'))
D=dict(WK=WK,E=out,L=ly,B=lab,W=W,T=T,PR=PR,P=json.load(open('prects.json')))
json.dump(D,open(_A + 'data.json','w'),ensure_ascii=False,separators=(',',':'))
import os; print(os.path.getsize(_A + 'data.json')//1024,'KB',[ (l['id'],len(l['p'])) for l in ly], sum(bool(o['k']) for o in out),'with codes')
