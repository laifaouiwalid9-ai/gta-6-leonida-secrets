import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '../.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
_os.chdir(_os.path.dirname(_os.path.abspath(__file__)))
# merge the places of every event from three maps; name each place; count independent sources
import json,re,math,collections,random,sys,numpy as np
sys.path.insert(0,'.'); from emap import M
G=[q for f in ('g_def.json','g_rest.json') for q in json.load(open(f))['pts']]; OG=[p for p in G if p['c']=='random-events']; E=json.load(open('enc_mf.json')); DX0=json.load(open('dx.json')); D=json.load(open(_A + 'data.json'))
# dexerto pixels -> game: robust fit on events that exist on the other maps
cand=[]
for k,(mf,rx,dx) in M.items():
    P=[s[0] for s in E.get(mf,[])]+[(p['x'],p['y']) for p in OG if re.search(rx,p['n'])]
    for m in DX0:
        if m['title'] in dx: cand.append(((m['coordinates']['x'],m['coordinates']['y']),P))
random.seed(3); best=(0,None)
flat=[(a,q) for a,P in cand if len(P)<=4 for q in P]
for _ in range(60000):
    (a,p),(b,q)=random.sample(flat,2)
    if abs(a[0]-b[0])<300 or abs(a[1]-b[1])<300: continue
    sx=(p[0]-q[0])/(a[0]-b[0]); sy=(p[1]-q[1])/(a[1]-b[1])
    if not(2<sx<20 and 2<abs(sy)<20 and .93<abs(sx/sy)<1.07): continue
    ox=p[0]-sx*a[0]; oy=p[1]-sy*a[1]; n=sum(min((math.hypot(sx*c[0]+ox-w[0],sy*c[1]+oy-w[1]) for w in P),default=9e9)<150 for c,P in cand)
    if n>best[0]: best=(n,(sx,ox,sy,oy))
sx,ox,sy,oy=best[1]
for _ in range(5):
    A=[(c,min(P,key=lambda w:math.hypot(sx*c[0]+ox-w[0],sy*c[1]+oy-w[1]))) for c,P in cand if P]; A=[(c,w) for c,w in A if math.hypot(sx*c[0]+ox-w[0],sy*c[1]+oy-w[1])<150]
    sx,ox=np.polyfit([c[0] for c,_ in A],[w[0] for _,w in A],1); sy,oy=np.polyfit([c[1] for c,_ in A],[w[1] for _,w in A],1)
r=sorted(math.hypot(sx*c[0]+ox-w[0],sy*c[1]+oy-w[1]) for c,w in A); print('Dexerto: من',len(cand),'نقطة تطابقت',len(A),'خطأ وسيط',round(r[len(r)//2],1),'م', [round(v,3) for v in (sx,ox,sy,oy)])
fix={'Vice Decor District':'Decor District','Vice Sity':'Balsero','Gellhorn International Raceway':'Gellhorn Raceway','Vice City International Airport':'VC Airport','Kelly County (near the Starlet Motel)':'Kelly County','Catalan Bay':'Catalan Key'}; bad={'','Vickery Dr','SW 4th St','Leonida','Vice City','Mariana County','Vice-Dale County','Redhill'}
AR=[(p['x'],p['y'],fix.get(a,a)) for p in G for a in [(p.get('a') or '').split(',')[-1].strip()] if a not in bad]+[(p['x'],p['y'],fix.get(a,a)) for p in G if 'Ocean Beach' in (p.get('a') or '') for a in ['Ocean Beach']]
XY=np.array([(a[0],a[1]) for a in AR])
def area(x,y):
    d=np.hypot(XY[:,0]-x,XY[:,1]-y); i=np.argsort(d)[:7]; c=collections.Counter()
    for j in i: c[AR[j][2]]+=1/(40+d[j])
    return c.most_common(1)[0][0], float(d[i[0]])
SE=[(e['x'],e['y'],e['rg']) for e in D['E'] if e['rg']!='sea']; SXY=np.array([(s[0],s[1]) for s in SE])
def rg(x,y):
    d=np.hypot(SXY[:,0]-x,SXY[:,1]-y); c=collections.Counter()
    for j in np.argsort(d)[:5]: c[SE[j][2]]+=1/(60+d[j])
    return c.most_common(1)[0][0]

from ev_data import *
O={}; tab=collections.defaultdict(collections.Counter); raw={}
for e in EV:
    k=e[0]; mf,rx,dx=M.get(k,(None,r'^$',[])); 
    if k in EXTRA_RX: mf,rx=EXTRA_RX[k]
    dx=DX.get(k,dx) if k in EXTRA_RX and k in DX else dx
    P=[(s[0][0],s[0][1],'m') for s in E.get(mf,[])]+[(p['x'],p['y'],'o') for p in OG if re.search(rx,p['n'])]+[(sx*m['coordinates']['x']+ox,sy*m['coordinates']['y']+oy,'d') for m in DX0 if m['title'] in dx]
    C=[]
    for x,y,s in sorted(P,key=lambda q:'mod'.index(q[2])):
        n=min(C,key=lambda c:math.hypot(c[0]-x,c[1]-y),default=None)
        if n and math.hypot(n[0]-x,n[1]-y)<(170 if s=='d' else 110): n[2].add(s)
        else: C.append([x,y,{s}])
    raw[k]=(C,{s for *_,s in P},[m for m in DX0 if m['title'] in dx])
    for x,y,s in C: tab[area(x,y)[0]][rg(x,y)]+=1
over={'Catalan Key':'vb','Peacock Bay':'vc','Bluegrass':'ham','Gellhorn Raceway':'kel','Hamlet':'ham','Watson Bay':'gra','Key Lento':'key','Ambrosia':'amb','Bobcat Key':'gra','Millport':'lum','Yorktown':'lum','Buckskin':'kel','Gloriana Key':'vb','Leaf Links':'vc'}
AREA={a:over.get(a) or c.most_common(1)[0][0] for a,c in tab.items()}
U={'m':['MetaForge','https://metaforge.app/gta-6/gta-6-random-encounters-carjacker-dumpster-lawyer'],'o':['Open GTA 6 Map (GTA6Info)','https://gta6info.com/pages/gta-6-random-events-map.html'],'c':['GTA Culture','https://gtaculture.com/guides/gta-6-random-events'],'k':['RankedBoost','https://rankedboost.com/gta/random-events/']}
AL=sorted(AREA); RL=['vc','vb','gel','kel','amb','lum','leo','gra','ham','key','cap']; out=[]; bad=[]
for e in EV:
    k,cat,ar,en,h,ch,who,see,do,opt,get,warn,fl,sec,ex=e; C,src,dm=raw[k]
    srcs=[U[s] for s in 'mo' if s in src]+([['Dexerto Wiki','https://www.dexerto.com'+dm[0]['item']['path']]] if dm else [])+[U[s] for s in ex]
    if len(srcs)<2: bad.append((k,len(srcs)))
    if not C: bad.append((k,'بلا مكان'))
    if not do or not get: bad.append((k,'ناقص'))
    S=[]
    for x,y,s in C: a=area(x,y)[0]; S.append([round(x),round(y),len(s),AL.index(a)])
    S.sort(key=lambda s:(-s[2],AL[s[3]])); t=W.get(k) or ('أي وقت' if not h else ('نهاراً' if h[0]<12<h[1] and h[1]<=20 else 'ليلاً' if h[0]>=17 else 'من')+f'، من {h[0]}:00 إلى {h[1]}:00'); t=t.replace('من، ','')
    o=dict(id=k,c=cat,t=ar,en=en,h=h,w=t,i=see,s=do,g=get,p=S,src=srcs)
    for q,v in (('ch',ch if ch>1 else 0),('who',who),('o',opt),('n',warn),('f',fl),('sec',sec)):
        if v: o[q]=v
    out.append(o)
print('مشاكل',bad)
js='/* أحداث الطريق: المحتوى. يُبنى من ev/ev_data.py */\nwindow.LEO.ev = '+json.dumps(dict(a=[[a,RL.index(AREA[a])] for a in AL],r=RL,e=out),ensure_ascii=False,separators=(',',':'))+';\n'
open('../ev.js','w').write(js); print('حجم',len(js.encode())//1024,'KB','أحداث',len(out),'أماكن',sum(len(o['p']) for o in out),'مؤكدة',sum(s[2]>1 for o in out for s in o['p']))
for o in out: print(o['id'],len(o['p']),sum(s[2]>1 for s in o['p']),len(o['src']),o['w'],'|',', '.join(f'{a}×{n}' for a,n in collections.Counter(AL[s[3]] for s in o['p']).most_common(5)))
