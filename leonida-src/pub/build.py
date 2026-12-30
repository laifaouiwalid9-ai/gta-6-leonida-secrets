# public edition: public/app (opens with a double click), Arabic + English, licensed pictures only
import sys,os,json,re,subprocess,shutil,collections
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from content import leo,data,places,_S,_A
import app_ar
O=os.path.abspath(_S+'../public/app')+'/'; T=os.environ.get('PUBTMP','/tmp/leonida')+'/'; REPO='https://github.com/laifaouiwalid9-ai/gta-6-leonida-secrets'
J=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')); A=re.compile('[\u0600-\u06ff]')
L=leo(); D=data(); SEC=json.load(open(T+'sec.json')); R=json.load(open(T+'rest.json')); CL=json.load(open(T+'cloth.json')); WHO=json.load(open(T+'who.json')); GBI=json.load(open(T+'../lic/gbimg.json')); GBL=json.load(open(T+'gb/list.json'))
print('أماكن الأحداث',places(L))
# ---- pictures into the content
arts=[]; ai={}
def art(slug):
    if slug not in ai: ai[slug]=len(arts); arts.append(slug)
    return ai[slug]
page={i[1]:i[0].replace('https://www.gtaboom.com/','') for i in GBI}; byname={}
for i in GBI: byname.setdefault(i[1].split('/')[-1],i[0].replace('https://www.gtaboom.com/',''))
where={}
for e in D['E']:
    s=SEC[str(e['n'])]; e['im']=s['im']; e['sm']=s['sm']; e['ci']=s['ci']; e['art']=s['art']; e['v']=[v[:5] for v in e['v']]; e['cv']=[e['cv'][0]]
    q=e['im'][e['ci']][0]; e['th']=f"img/t/{e['n']}.webp" if s['th'] else f"https://i.ytimg.com/vi/{q[0]}/"+('hq720_%d.jpg'%q[1] if q[1] else 'hq720.jpg'); e.pop('f',None)
    if s['art']: where[f"s/{e['n']}"]=art(s['art'][0])
    for a in s['art']: art(a)
D.pop('P',None); D['WK']=[v[:5] for v in D['WK']]
src=open(H+'/media2.py').read(); GX=eval('dict('+re.search(r'GX=dict\((.*?)\)\nART',src,re.S)[1]+')')
for g,(st,cv) in GX.items():
    for k,n in list(st.items())+[('c',cv)]:
        if n: where[f'x/{g}_{k}']=art(page[GBL[n]])
for k,n in dict(hunter='laird_4',ghost='gho_5',dog='dog_3').items(): where[f'e/{k}']=art(page[GBL[n]])
def cl(k,f):
    if k and k[:3] in('gb/','mg/'):
        n=k.split('@')[0][3:]; where[f]=art(byname[n] if n in byname else byname['style-magazine-'+n])
for w in L['wr']:
    for i,x in enumerate(w['s']): cl(x[1],f"w/{w['id']}_{i}")
    cl(w['cv'],f"w/{w['id']}"); cl(w['cv'],f"w/{w['id']}_f")
for g,v in L['hmg'].items():
    for i,x in enumerate(v[3]): cl(x[1],f'w/m_{g}{i}')
L['ev']['im']=R['ev']; L['glx']=R['gl']; L['wrim']=dict(c={**{k:v['cv'][0] for k,v in R['wr'].items() if v['cv']},**{k:q for k,q in {**CL['o'],**CL['h']}.items() if q}},p=CL['p'],r={k:dict(im=v['im'],sm=v['sm']) for k,v in R['wr'].items()},m=R['mg'],o=CL['big'])
for g in L['gl']: g.pop('cv',None); g['s']=[[x[0]] for x in g['s']]
for w in L['wr']: w.pop('cv',None); w['s']=[[x[0],1 if x[1] else 0] for x in w['s']]
for v in L['hmg'].values(): v[3]=[[x[0],1] for x in v[3]]
for o in L['of']: o.pop('cv',None); o.pop('im',None)
for h in L['hr']:
    if h['im'].startswith('dx/hairstyles_') and '@' not in h['im']: h['sg']=h.get('sg') or h['im'][14:]
for p in L['opc'].values(): p[5]=None
# ---- owners
used=set(re.findall(r'\["([\w-]{11})",\d\]',J([D['E'],L['ev']['im'],L['glx'],L['wrim']])))|{re.search(r'vi/([\w-]{11})',e['th'])[1] for e in D['E'] if e['th'].startswith('http')}
vids=used|{v[0] for e in D['E'] for v in e['v']}|{v[0] for v in D['WK']}|{w['v'] for w in L['wr'] if w.get('v')}; miss=[v for v in vids if not WHO.get(v)]; assert not miss,miss
L['who']={v:[WHO[v][0]] for v in sorted(used)}; ch={}
for v in used: ch[WHO[v][1]]=WHO[v][0]
txt=J([D,L]); fr=len(set(re.findall(r'\["([\w-]{11}",\d)\]',J([D['E'],L['ev']['im'],L['glx'],L['wrim']])))); hosts=collections.Counter(u.split('/')[2].replace('www.','') for u in re.findall(r'https?://[^"\s]+',J([[e['src'] for e in D['E']],[g['src'] for g in L['gl']],L['gltip'],[w['src'] for w in L['wr']],[o['src'] for o in L['of']],[h.get('sr') for h in L['hr']],[e['src'] for e in L['ev']['e']]])))
for h in ('youtube.com','youtu.be'): hosts.pop(h,None)
for h in ('gta6info.com','rankedboost.com','gta6.house','dexerto.com'): hosts.setdefault(h,1)
gbn=sum(1 for d,_,F in os.walk(O+'img') for f in F if re.search(r'/(s|x|e|w)$',d) or re.match(r'(p\d|g\d)\.webp',f))
L['abt']=dict(cl=len(set(re.findall(r'https://(?:media\.dexerto|static\.beebom|techwiser)\.com/[^"]+',J(L['wrim'])))),gb=gbn,fr=fr,art=sorted(arts),ch=sorted(([n,u] for u,n in ch.items()),key=lambda c:c[0].lower()),src=sorted(set(hosts)|{'heistatlas.com','powerpyx.com'}),font=[['Reem Kufi','https://github.com/aliftype/reem-kufi','Khaled Hosny, Santiago Orozco'],['IBM Plex Sans / Arabic','https://github.com/IBM/plex','IBM, Bold Monday, Mike Abbink, Khajag Apelian, Wael Morcos'],['Limelight','https://fonts.google.com/specimen/Limelight','Nicole Fally, Sorkin Type'],['Anton','https://github.com/googlefonts/AntonFont','Vernon Adams'],['Yellowtail (Apache 2.0)','https://fonts.google.com/specimen/Yellowtail','Astigmatic']])
PT=json.load(open(_S+'paths.json')); slug=lambda p:re.sub(r'__\d+\.\w+$','',str(p)[4:]) if str(p).startswith('gbi/') else None; per={}
for e in D['E']:
    F=[int(re.search(r'_(\d+)\.webp',q[0])[1]) for q in e['im'] if isinstance(q[0],str)]
    if not F: continue
    p=[slug(x) for x in PT[str(e['n'])]]; assert all(j<len(p) and p[j] for j in F),(e['n'],F,p); per[str(e['n'])]=[ai[y] if y else None for y in p[:max(F)+1]]
L['art']={'s':per,'o':{k:v for k,v in where.items() if k[:2]!='s/'},'l':arts}; L['repo']=REPO; L['sv']=json.load(open(_S+'sv/ids.json')); L['svp']=[['AppData Local','%LOCALAPPDATA%'],['AppData Roaming','%APPDATA%']]; L['svk']=None
# ---- tailor colours
base={'Black':'#17171a','White':'#eee9df','Taupe':'#8b7d6b','Silver':'#c3c7cc','Gold':'#d3a43b','Brown':'#5c3b22','Red':'#b3202a','Beige':'#d8c3a0','Midnight Blue':'#1b2445','Pale Blue':'#b9d3ea','Light Pink':'#f1bcc8','Muted Brown':'#76604c','Dark Brown':'#3b2415','Pale Gold':'#e6cf92','Stained Black':'#26241f','Stained White':'#ddd4c1','Stained Burgundy':'#5e1a28','Stained Light Tan':'#c2a578','Brown Suede':'#7a5232','Brown Leather':'#6b4125','Raw Indigo':'#232c4a','Black Overdye':'#1d1e22','Medium Faded Indigo':'#50688f','Dark Faded Indigo':'#2f4061','Medium Sand Wash':'#a39474','Light Sand Wash':'#c7bb9f','Light Gray Wash':'#b6bac0','Light Gray Heather Melange':'#b9bbbf'}
sh=lambda a,b,c:f'linear-gradient(115deg,{a} 0 30%,{b} 48%,{c} 70%)'; st=lambda a,b,w=6:f'repeating-linear-gradient(90deg,{a} 0 {w}px,{b} {w}px {w*2}px)'; sp=lambda bg,*c:','.join(f'radial-gradient(ellipse {r}px {q}px at {x}% {y}%,{k} 98%,transparent)' for k,r,q,x,y in c)+f',{bg}'
half=lambda a,b:f'linear-gradient(135deg,{a} 50%,{b} 50%)'; cam=lambda a,b,c,d:sp(a,(b,26,12,20,25),(c,22,13,60,40),(d,20,9,85,20),(b,24,12,80,80),(c,26,10,30,75),(d,18,12,50,90))
COL={**base,'Black Satin':sh('#101013','#4a4a52','#101013'),'Burgundy Satin':sh('#54101f','#9c3348','#54101f'),'Oyster Satin':sh('#cfc5b3','#f3ecdf','#cfc5b3'),'Black Patent Leather':sh('#0b0b0d','#8d8f98','#0b0b0d'),'Black Patent Crocodile':sh('#0b0b0d','#6a6d75','#0b0b0d'),'Brown & White Snakeskin':sp('#e9dcc6',('#6b4125',16,7,15,20),('#6b4125',16,7,55,35),('#6b4125',16,7,85,60),('#6b4125',16,7,30,75),('#6b4125',16,7,70,90)),'Brown Snakeskin':sp('#a27a50',('#4d2f1a',16,7,15,20),('#4d2f1a',16,7,55,35),('#4d2f1a',16,7,85,60),('#4d2f1a',16,7,30,75)),'Teal Palms':sp('#1c93a0',('#0d5a66',20,8,20,30),('#e9f3dc',16,5,60,25),('#0d5a66',20,8,80,70),('#e9f3dc',16,5,35,80)),'Red Tiger Print':sp('#b3202a',('#f0a23c',20,8,25,30),('#1a0d0c',18,4,55,50),('#f0a23c',18,7,80,75)),'Baby Blue Pinstripe':'repeating-linear-gradient(90deg,#bcd6ee 0 9px,#fff 9px 11px)','Black Camo':cam('#2b2c2b','#161716','#43453f','#0f100f'),'Gray Camo':cam('#8b8f90','#5f6466','#b4b8b7','#3f4445'),'Black & White Stripe':st('#16161a','#f2efe8'),'Leopard Print':sp('#d6a458',('#2a170b',9,7,15,20),('#2a170b',9,7,45,35),('#2a170b',9,7,78,22),('#2a170b',9,7,28,70),('#2a170b',9,7,62,78),('#2a170b',9,7,90,62)),'Snow Leopard':sp('#ebe7df',('#55514d',9,7,15,20),('#55514d',9,7,45,35),('#55514d',9,7,78,22),('#55514d',9,7,28,70),('#55514d',9,7,62,78),('#55514d',9,7,90,62)),'Russet Crochet':'repeating-linear-gradient(45deg,#a24f2c 0 5px,#c9764d 5px 8px)','Warm Brown Glitter':sh('#5d3a22','#c89a6b','#5d3a22'),'Fuchsia Lace':'repeating-linear-gradient(45deg,#c81f7d 0 5px,#ee74b4 5px 8px)','Fuchsia Rhinestone':sh('#b5126c','#ffb0db','#b5126c'),
'Almond & White':half('#e4d2b5','#f7f3ea'),'Silver & Black':half('#c3c7cc','#17171a'),'Black & Silver':half('#17171a','#c3c7cc'),'Gold & Black':half('#d3a43b','#17171a'),'White & Black':half('#eee9df','#17171a'),'Red & White':half('#b3202a','#f2efe8'),'Rose Gold & Brown':half('#d99c85','#5c3b22'),'Silver & Brown':half('#c3c7cc','#5c3b22'),'Gold & Brown':half('#d3a43b','#5c3b22'),'Black, Blue & White':'linear-gradient(135deg,#17171a 34%,#2f63b8 34% 67%,#f2efe8 67%)'}
need={p[2] for p in L['opc'].values()}; assert need<=set(COL),need-set(COL); L['col']={k:COL[k] for k in sorted(need)}
L['hcol']=dict(h_wcp='#4b4f5c',h_ssb='#6b4a33',h_red='#c4382f',h_bbc='#e2bd72',h_pum='#ece4cf',h_wpb='#c5352c',h_stb='#de93a8',h_lsl='#a9a2dd',h_bfc='#ecdcbb',h_lil='#b79ad6',h_ros='#e99bb3',h_flo='#c8895c')
# ---- the app in Arabic, then in English
app=app_ar.patch(open(_A+'app.js').read()); film=app_ar.film(open(_A+'film.js').read()); mp=app_ar.mapjs(open(_A+'map.js').read())
def one(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:80]); return s.replace(a,b)
app=one(app,"LEO.art[u] || 'https://www.gtaboom.com', BYC]","artOf(u), BYC]"); app=one(app,"const RSA = ","const artOf = u => { const a = LEO.art, m = /^img\\/(s)\\/(\\d+)_(\\d+)|^img\\/(.+)\\.webp$/.exec(u), i = m && (m[1] ? (a.s[m[2]] || [])[m[3]] : a.o[m[4]]); return 'https://www.gtaboom.com/' + (i === undefined || i === null ? '' : a.l[i]); };\nconst RSA = ")
app=one(app,"المحتوى مأخوذ من ملفك ومن أدلة اللاعبين: GTABOOM","المحتوى مجموع من أدلة اللاعبين: GTA BOOM")
app=one(app,"/^#(s|c|x|w|e)-|","BACK || /^#(s|c|x|w|e)-|"); app=one(app,"const FLB = Object","const BACK = (() => { try { const b = sessionStorage.getItem('leonida.in'); sessionStorage.removeItem('leonida.in'); return b; } catch (e) { return 0; } })();\nconst FLB = Object")
UI=json.load(open(H+'/en/ui.json')); UI.update({"المحتوى مجموع من أدلة اللاعبين: GTA BOOM"+k.split('GTABOOM',1)[1]:v for k,v in list(UI.items()) if k.startswith('المحتوى مأخوذ من ملفك')})
TR={**UI,**json.load(open(H+'/en/data.json')),**json.load(open(H+'/en/leo.json')),**json.load(open(H+'/en/more.json'))}; lost=[]
def tr(x):
    if isinstance(x,str):
        if not A.search(x): return x
        if x in TR: return TR[x]
        lost.append(x); return x
    if isinstance(x,list): return [tr(y) for y in x]
    if isinstance(x,dict): return {k:tr(v) for k,v in x.items()}
    return x
def code(s,name):
    open(T+name,'w').write(s); json.dump(UI,open(T+'ui_all.json','w'),ensure_ascii=False)
    js="""const fs=require('fs'),{runs}=require(%s),c=fs.readFileSync(process.argv[1],'utf8'),D=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));let o='',p=0;const m=[];for(const[a,b,t]of runs(c)){if(!(t in D)){m.push(t);continue}const q=c.slice(0,a).match(/[`'"][^`'"]*$/);o+=c.slice(p,a)+D[t].replace(/\\\\/g,'\\\\\\\\').replace(/'/g,"\\\\'").replace(/`/g,'\\\\`');p=b}if(m.length){console.error(JSON.stringify(m));process.exit(1)}process.stdout.write(o+c.slice(p))"""%json.dumps(H+'/strings.js')
    r=subprocess.run(['node','-e',js,T+name,T+'ui_all.json'],capture_output=True,text=True,env={**os.environ,'ACORN':os.environ.get('ACORN',T+'../nm/node_modules/acorn')}); assert r.returncode==0,r.stderr[-1500:]; return r.stdout
def english(s):
    s=re.sub(r"const num = n => \{.*?\n?.*?\};\n",lambda m:"const num = n => n + (n === 1 ? ' secret' : ' secrets');\n",s,count=1)
    s=re.sub(r"const evPl = n => .*?;\n",lambda m:"const evPl = n => n + (n === 1 ? ' place' : ' places');\n",s,count=1)
    s,k=re.subn(r"const bi0 = s => .*?;\n",lambda m:"const bi0 = s => esc(s);\n",s,count=1); assert k==1
    s=one(s,"varc = c => /[؀-ۿ]/.test(c)","varc = c => /[a-z]{3}/.test(c) && !/^Muffins/.test(c)"); s=one(s,"/مال|دولار/.test(c[1])","/250,000/.test(c[2])"); s=one(s,"/^ar/i.test(v.lang)","/^en/i.test(v.lang)")
    s=re.sub(r'<p class="en">\$\{esc\((\w)\.en\)\}</p>',lambda m:'${twin(%s) ? \'\' : `<p class="en">${esc(%s.en)}</p>`}'%(m[1],m[1]),s)
    s=one(s,'<h3>${s[1]}<bdi>${s[2]}</bdi></h3>','<h3>${s[1]}</h3>'); s=one(s,'<h3>${c[1]}<bdi>${c[0]}</bdi>','<h3>${c[1]}')
    s=one(s,"const evPl = n =>","const twin = x => { const f = t => norm(t).replace(/^the /, ''); return f(x.t || x.ar) === f(x.en); };\nconst evPl = n =>")
    s=one(s,"<small>${REGA[k]}</small><i class=\"pn\">","<i class=\"pn\">")
    return s
# English word order and plurals that a word list cannot give
EN=json.load(open(H+'/en/code.json')); en=english(code(app,'app_ar.js'))
for a,b in EN: en=one(en,a,b)
Den,Len=tr(D),tr(L); Den['B']=[[b[0],'',*b[2:]] for b in D['B']]
if lost: json.dump(sorted(set(lost)),open(T+'lost.json','w'),ensure_ascii=False,indent=0); sys.exit(f'بلا ترجمة: {len(set(lost))} '+J(sorted(set(lost))[:30]))
filmen=code(film,'film_ar.js').replace("x.direction = 'rtl'","x.direction = 'ltr'"); mapen=code(mp,'map_ar.js')
os.makedirs(O+'js',exist_ok=True); os.makedirs(O+'css',exist_ok=True)
for k,(d,l,m,f,a) in dict(ar=(D,L,mp,film,app),en=(Den,Len,mapen,filmen,en)).items():
    open(O+f'js/{k}.js','w').write('/* Leonida Secrets, a free, unofficial guide made by Walid Laifaoui. CC BY-NC-SA 4.0, see LICENSE.txt and the credits page. */\nwindow.LEO='+J(l)+';\nwindow.LEODATA='+J(d)+';\n'+m+'\n'+f+'\n'+a)
    r=subprocess.run(['node','--check',O+f'js/{k}.js'],capture_output=True,text=True); assert r.returncode==0,r.stderr[:800]
left=re.findall(r'[^\n"\'`<>]{0,30}[\u0600-\u06ff]+[^\n"\'`<>]{0,20}',re.sub(r'/\*.*?\*/','',open(O+'js/en.js').read(),flags=re.S)); left=[x for x in left if not re.search('العربية|اللغة',x)]; print('عربية باقية في الإنجليزية',len(left),left[:12])
# ---- style: one file per direction
c=open(_A+'app.css').read()+'\n'+open(H+'/pub.css').read(); c=c.replace('url(img/','url(../img/').replace('url(map/','url(../map/'); fonts=open(T+'fonts.css').read()
open(O+'css/ar.css','w').write(fonts+'\n'+c); open(T+'flip.css','w').write(c)
r=subprocess.run(['node',H+'/flip.js',T+'flip.css'],capture_output=True,text=True,cwd=T+'../nm'); assert r.returncode==0,r.stderr[-800:]
open(O+'css/en.css','w').write(fonts+'\n'+r.stdout+'\n'+open(H+'/en.css').read())
shutil.copytree(T+'fonts',O+'fonts',dirs_exist_ok=True)
json.dump(dict(name='Leonida Secrets',short_name='Leonida',description='A free, unofficial guide made by Walid Laifaoui',start_url='index.html',display='standalone',background_color='#071512',theme_color='#071512',icons=[dict(src=f'img/icon{n}.png',sizes=f'{n}x{n}',type='image/png') for n in (256,512)]),open(O+'app.webmanifest','w'),ensure_ascii=False,indent=1)
shutil.copy(_S+'icon/i256.png',O+'img/icon.png'); shutil.copy(_S+'icon/i256.png',O+'img/icon256.png'); shutil.copy(_S+'icon/i512.png',O+'img/icon512.png')
for f in ('x_h.webp',): shutil.copy(_A+'img/'+f,O+'img/')
shutil.copy(H+'/index.html',O+'index.html')
print('أسرار',len(D['E']),'صور مرخصة',gbn,'لقطات',fr,'قنوات',len(ch),'مقالات',len(arts),'مواقع',len(hosts)); print({f:os.path.getsize(O+f)//1024 for f in ('js/ar.js','js/en.js','css/ar.css','css/en.css')})
