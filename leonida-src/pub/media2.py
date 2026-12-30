# the other sections: events, glitches, clothes, official art, map tiles, film and music (as .js so the page opens with a double click)
import sys,os,json,re,subprocess,shutil,base64,importlib.util
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from media import _S,_A,O,T,Image,frac,ytk
GBF=T+'gb/'; J={}
def node(js): r=subprocess.run(['node','-e','global.window={LEO:{}};for(const f of ["chars","gl","wr","of","hr","ev"])require("%s"+f+".js");const L=window.LEO;console.log(JSON.stringify(%s))'%(_S,js)],capture_output=True,text=True); assert r.returncode==0,r.stderr[-500:]; return json.loads(r.stdout)
def fit(m,w,h):
    k=max(w/m.width,h/m.height); m=m.resize((round(m.width*k),round(m.height*k)),Image.LANCZOS); x,y=(m.width-w)//2,(m.height-h)//2; return m.crop((x,y,x+w,y+h))
def save(m,p,q=80): m.convert('RGB').save(O+p,quality=q,method=4); return p
def gb(n,p,w=960,h=540): return save(fit(Image.open(GBF+n+'.jpg').convert('RGB'),w,h),p)
# events
spec=importlib.util.spec_from_file_location('pick',_S+'ev/pick.py'); cwd=os.getcwd(); os.chdir(_S+'ev'); pk=importlib.util.module_from_spec(spec); spec.loader.exec_module(pk); os.chdir(cwd)
BOX=eval(re.search(r'BOX=(\{.*?\})\n',open(_S+'ev/evpack.py').read(),re.S)[1]); ev={}
for k,p in pk.P.items():
    m=re.match(r'yt2?/(.{11})_(\d)\.jpg$',p)
    if not m: continue
    x0,y0,x1,y1=BOX.get(k,(0,0,1,1)); w,h=(x1-x0)*16,(y1-y0)*9; a=600/338
    if w/h>a: d=(w-h*a)/2/16; x0+=d; x1-=d
    else: d=(h-w/a)/2/9; y0+=d; y1-=d
    ev[k]=[[m[1],int(m[2])]]+[round(v,4) for v in (x0,y0,x1,y1)]
for k,n in dict(hunter='laird_4',ghost='gho_5',dog='dog_3').items(): ev[k]=[gb(n,f'img/e/{k}.webp',600,338)]
J['ev']=ev
# glitches
GX=dict(lad=({4:'lad_1'},'lad_2'),cro=({2:'lad_0',3:'lad_1',5:'lad_3'},'lad_3'),apo=({1:'apo_1',2:'apo_5',3:'apo_4'},'apo_2'),fpv=({4:'fpv_1',5:'fpv_2'},'fpv_5'),swa=({1:'swa_0',3:'swa_1',4:'swa_4',5:'swa_2'},'swa_4'),thr=({1:'anx_0'},'anx_0'),tan=({1:'rid_0'},'rid_0'),slo=({},'trk_1'),rel=({},'rel_2'),foc=({},'foc_1'),man=({},None))
ART=dict(yas='k_money',hot='k_money',pas='k_rob',chu='h_loot',dup='k_car',hnr='h_events',gas='h_loot',god='k_rob',arm='k_gun',dro='h_secrets',rst='k_rob'); gl={}
from content import leo; LL=leo()
for g in [dict(id=g['id'],cv=g['cv'],s=[x[1] for x in g['s']]) for g in LL['gl']]:
    over,cov=GX.get(g['id'],({},None)); im=[]; sm=[]
    for i,k in enumerate(g['s'],1):
        q=None
        if i in over: q=[gb(over[i],f"img/x/{g['id']}_{i}.webp"),'gb']
        elif k and re.match(r'[\w-]{11}_\d\d(@|$)',k): q=[ytk(k,_S+'gl/im/'),'yt']
        if q and q in im: sm.append(im.index(q))
        elif q: im.append(q); sm.append(len(im)-1)
        else: sm.append(-1)
    if cov: c=[gb(cov,f"img/x/{g['id']}_c.webp"),'gb']
    elif re.match(r'[\w-]{11}_\d\d(@|$)',g['cv']): c=[ytk(g['cv'],_S+'gl/im/'),'yt']
    elif g['id'] in ART: c=[f"img/{ART[g['id']]}.webp",'rs']
    else: c=im[-1]
    gl[g['id']]=dict(im=im,sm=sm,cv=c)
J['gl']=gl
# clothes (links checked by media3.py, which runs first)
WEB=json.load(open(T+'cloth_ok.json'))
def cl(k,p,w=800,h=450):
    if not k: return None
    n,_,q=k.partition('@')
    if n[:3]=='yt/': return [ytk(k[3:],_S+'cl/yt/'),'yt']
    if n[:3] in('gb/','mg/'):
        m=Image.open(_S+'cl/'+n).convert('RGB')
        if q: x,y,a,b=map(int,q.split(',')); m=m.crop((x,y,x+a,y+b))
        return [save(fit(m,w,h),p),'gb']
    if n[:3]=='tw/' and WEB.get(n):
        if not q: return [WEB[n],'web']
        W,H=Image.open(_S+'cl/'+n).size; return [[WEB[n]]+frac([int(v) for v in q.split(',')],W,H),'web']
    return None
wr={}; X=node('{wr:L.wr.map(w=>({id:w.id,cv:w.cv,s:w.s.map(x=>x[1])})),mg:L.hmg}')
for w in X['wr']:
    im=[]; sm=[]
    for i,k in enumerate(w['s']):
        q=cl(k,f"img/w/{w['id']}_{i}.webp")
        if q and q in im: sm.append(im.index(q))
        elif q: im.append(q); sm.append(len(im)-1)
        else: sm.append(-1)
    c=cl(w['cv'],f"img/w/{w['id']}.webp",420,560)
    full=cl(w['cv'].split('@')[0],f"img/w/{w['id']}_f.webp") if c else None
    if full and full not in im: im.append(full)
    wr[w['id']]=dict(im=im,sm=sm,cv=c)
J['wr']=wr; J['mg']={g:[cl(s[1],f'img/w/m_{g}{i}.webp') for i,s in enumerate(v[3])] for g,v in X['mg'].items()}
# characters page + cheat menu (GTA BOOM), official art, film
im=Image.open(_A+'img/p.webp').convert('RGB'); D=json.load(open(_A+'data.json'))
J['p']=[save(im.crop((x,y,x+w,y+h)),f'img/p{i}.webp') for i,(x,y,w,h) in enumerate(D['P'])]
for n in ('g1','g2'): shutil.copy(_A+f'img/{n}.webp',O+'img/')
for f in os.listdir(_A+'img'):
    if re.match(r'(k|h|s)_\w+\.webp$|hm_[dp]\.webp$',f): shutil.copy(_A+'img/'+f,O+'img/')
os.makedirs(O+'map',exist_ok=True)
for f in os.listdir(_A+'map'): shutil.copy(_A+'map/'+f,O+'map/')
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
F=sorted(os.listdir(_A+'img/film')); os.makedirs(O+'js',exist_ok=True)
open(O+'js/film.js','w').write('window.LEOPIC='+json.dumps({f[:-5]:b64(_A+'img/film/'+f) for f in ('duo.webp','lb.webp','pb.webp','vi.webp')})+';')
for f in ('js/film-p.js','js/film-l.js'):                      # the old long film
    if os.path.exists(O+f): os.remove(O+f)
open(O+'js/theme.js','w').write('window.LEOTHEME='+json.dumps(b64(_A+'theme.mp3'))+';')
# every remote frame must exist: maxres -> hq (4:3, black bars)
S=json.load(open(T+'sec.json')); N=set()
def walk(x):
    if isinstance(x,list):
        if len(x)==2 and isinstance(x[0],str) and len(x[0])==11 and isinstance(x[1],int): N.add(tuple(x))
        for y in x: walk(y)
    elif isinstance(x,dict):
        for y in x.values(): walk(y)
walk(J); walk({k:v['im'] for k,v in S.items()}); CF=T+'yt_ok.json'; OK=json.load(open(CF)) if os.path.exists(CF) else {}
def ok(t):
    v,k=t; key=f'{v}/{k}'
    if key in OK: return
    c=subprocess.run(['curl','-s','-o','/dev/null','-m','20','-w','%{http_code}',f'https://i.ytimg.com/vi/{v}/'+(f'maxres{k}.jpg' if k else 'maxresdefault.jpg')],capture_output=True,text=True).stdout; OK[key]=1 if c=='200' else 0
with ThreadPoolExecutor(16) as ex: list(ex.map(ok,sorted(N)))
json.dump(OK,open(CF,'w')); J['hq']=sorted(k for k in (f'{v}/{i}' for v,i in N) if not OK[k])
json.dump(J,open(T+'rest.json','w'),ensure_ascii=False); print('أحداث',len(ev),'جليتشات',len(gl),'ملابس',sum(1 for w in wr.values() if w['cv']),'/',len(wr),'لقطات يوتيوب',len(N),'منها بدقة أقل',len(J['hq']))
