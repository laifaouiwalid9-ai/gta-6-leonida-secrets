import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '..')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# content of the public edition: same guide, nothing about one player's machine
import json,subprocess,re,math,sys,os
def leo():
    r=subprocess.run(['node','-e','global.window={LEO:{}};for(const f of ["chars","gl","wr","of","hr","ev"])require("%s"+f+".js");console.log(JSON.stringify(window.LEO))'%_S],capture_output=True,text=True); assert r.returncode==0,r.stderr[-500:]
    L=json.loads(r.stdout); G={g['id']:g for g in L['gl']}
    L['vers']=[['1.0.2.1','النسخة الأولى','19 نوفمبر'],['1.0.2.2','','23 نوفمبر'],['1.0.3.0','','30 نوفمبر'],['1.0.3.1','آخر تحديث','8 ديسمبر']]
    L['glc']['o']=['قديمة','أغلقتها التحديثات. تعمل فقط إذا كانت لعبتك على نسخة أقدم']
    f=G['fpv']; f['i']='طريقتان لترى اللعبة من داخل عين الشخصية: بالهاتف، أو من المرآب.'; f['nd']=['سيارة، أو سيارتان مسجلتان ومرآب']
    assert 'PC' in f['s'][0][0]; f['s']=f['s'][1:]; f['w']=['إذا علقت في هذا المنظور افتح خزانة ملابس واخرج منها، أو عبّئ الوقود.','طريقة المرآب عليها تقارير متضاربة بعد التحديث.']
    f['src']=[['GTA BOOM','https://www.gtaboom.com/how-to-play-gta-6-in-first-person-with-the-camera-glitch-976b']]+f['src'][1:]
    G['apo']['i']='مستودع بلا حراس، والكوكايين فيه يرجع كلما ابتعدت. جرّبه Pro-Gamer على النسخة 1.0.2.1.'
    s=json.dumps(L,ensure_ascii=False); bad=[m for m in ('F7','F10','كيبورد','Vodka','Larp','vodka') if m in s]; assert not bad and not re.search(r'بورت(?! غيل|ات)|\bPC\b',s),(bad,re.findall(r'.{40}(?:بورت(?! غيل)|\bPC\b).{30}',s)[:4])
    return L
def places(L):
    """events keep only places that are on the openly licensed map (Open GTA 6 Map, CC BY 4.0)"""
    sys.path.insert(0,_S+'ev'); from emap import M; src=open(_S+'ev/ev_build.py').read(); ns={}
    exec(open(_S+'ev/ev_data.py').read(),ns); X=ns.get('EXTRA_RX',{})
    OG=[p for f in ('g_def.json','g_rest.json') for p in json.load(open(_S+'ev/'+f))['pts'] if p['c']=='random-events']; a=b=0; gone=[]
    for e in L['ev']['e']:
        rx=(X.get(e['id']) or M.get(e['id'],(0,r'^$',0)))[1]; P=[p for p in OG if re.search(rx,p['n'])]; out=[]
        for q in e['p']:
            n=min(P,key=lambda p:math.hypot(p['x']-q[0],p['y']-q[1]),default=None)
            if n and math.hypot(n['x']-q[0],n['y']-q[1])<175: P.remove(n); out.append([round(n['x']),round(n['y']),q[2],q[3]])
        a+=len(e['p']); b+=len(out)
        if out: e['p']=out
        else: gone.append(e['id'])
    return a,b,gone
def data():
    D=json.load(open(_A+'data.json')); sys.path.insert(0,_S+'n6')
    try: import priv; W={75:priv.W75,19:priv.W19}
    except ImportError: W={}
    for e in D['E']:
        if e['n'] in W: assert e['w'].startswith(W[e['n']]),e['w'][:200]; e['w']=e['w'][len(W[e['n']]):]
    for e in D['E']:
        if e['n']==35: assert 'الـPDF' in e['w']; e['w']=e['w'].replace('الـPDF وضعها في كابري','بعض القوائم وضعتها في كابري')
        if e['n']==55: assert ' كما في الـPDF' in e['w']; e['w']=e['w'].replace(' كما في الـPDF','')
    s=json.dumps([[e[k] for k in e if k!='im'] for e in D['E']],ensure_ascii=False); assert 'PDF' not in s
    s=json.dumps(D,ensure_ascii=False); assert '1.0.2.1' not in s and not re.search(r'\bPC\b',s),re.findall(r'.{50}(?:\bPC\b|1\.0\.2\.1).{30}',s)[:3]
    return D
if __name__=='__main__': L=leo(); print(places(L),len(L['gl'])); data()
