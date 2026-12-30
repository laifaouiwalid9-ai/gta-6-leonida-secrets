# يطابق أسماء اللعبة (رقم الغرض <-> اسمه) مع أسرار التطبيق وملابسه وأكواده، ويكتب sv/ids.json
# python3 -I sv/match.py مجلد_الجداول   (جداول الأسماء من مشروع Save Garage المفتوح: نقرأ البيانات فقط ولا نشغل أي كود منه)
import ast, json, os, re, subprocess, sys, collections
H = os.path.dirname(os.path.abspath(__file__)) + '/'; B = H + '../'; T = sys.argv[1].rstrip('/') + '/'
def lits(f):
    out = {}
    for n in ast.parse(open(T + f).read()).body:
        if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name):
            try: out[n.targets[0].id] = ast.literal_eval(n.value)
            except Exception: pass
    return out
no = lambda s: re.sub(r'\s+', ' ', re.sub(r"[^a-z0-9$&.]+", ' ', s.lower().replace('’', "'").replace("'", ''))).strip()
D = json.load(open(B + '../leonida/data.json'))
L = json.loads(subprocess.run(['node', '-e', 'global.window={LEO:{}};for(const f of process.argv.slice(1))require(f);process.stdout.write(JSON.stringify(window.LEO))'] + [os.path.abspath(B + f) for f in ('chars.js', 'wr.js', 'of.js', 'hr.js')], capture_output=True, text=True).stdout)

# ---- الأسلحة والسيارات والمهمات
gear, side = collections.defaultdict(set), {}
for x in lits('itemcatalog.py')['ITEMS']:
    if x['k'] == 'weapon_kit' and x.get('t') and not x.get('b'): gear[no(x['t'])].add(x['id'])
for f in ('standoutdata.py', 'standoutplayers.py', 'garagevariants.py'):
    for v in lits(f).values():
        if isinstance(v, dict):
            for a, b in v.items():
                if isinstance(a, tuple) and isinstance(b, dict) and b.get('name'): gear[no(b['name'])].add('%08x' % a[1])
for a, b in lits('sidemissionsdata.py')['TASKS'].items():
    if b.get('title') and len(b['title']) > 12 and not b['title'].startswith(('Save for', 'Collect')): side[no(b['title'])] = '%08x' % a
SKIP = {54, 131, 132, 142}                                   # مجموعات أو أغراض مشتركة: تُكتب باليد في الأسفل
hit = {}
for e in D['E']:
    if e['n'] in SKIP: continue
    f = lambda t: [(k, v) for k, v in gear.items() if len(k) > 6 and f' {k} ' in f' {no(t)} ']
    a = f(e['en']); g0 = f(e['g'][0]) if e['g'] else []; g1 = [x for q in e['g'][1:] for x in f(q)]
    hit[e['n']] = (a or g0 or g1, 'title' if a else 'reward' if g0 or g1 else '')
claim = collections.defaultdict(list)
for n, (h, w) in hit.items():
    for k, v in h: claim[k].append((w != 'title', n))
E, why = {}, {}
for n, (h, w) in hit.items():
    k = [(a, b) for a, b in h if min(claim[a])[1] == n]
    if k: E[n] = sorted({i for _, b in k for i in b}); why[n] = [a for a, _ in k]
G = lambda t: sorted(gear[no(t)])
for n, t in {142: ['Convict Kalinga .50'], 54: ['Deadringer 1922', 'Money Bag 1922'], 287: ['Star Spangled 556', 'Honky Tonk Mustang .357']}.items(): E[n] = sorted({i for x in t for i in G(x)}); why[n] = t; assert E[n], n
R = {n: [side[no(t)]] for n, t in {160: 'Maritime Disputes', 200: 'Find the Lost Drugs'}.items()}      # سجل مهمة لا غرض

# ---- الملابس: الاسم واللون كما في اللعبة
N = collections.defaultdict(set)
for h, v in lits('garmentnames.py')['LABELS'].items():
    if v[0] and v[4] == 'game': N[v[0]].add(h)
for h, v in lits('gamenames.py')['ITEMS'].items():
    if v and v[0]: N[v[0] + (f' ({v[1]})' if v[1] else '')].add(h)
nn = collections.defaultdict(set)
for k, v in N.items(): nn[no(k)] |= v
W = {'snake': 'Bucket Hat (Taupe Snakeskin)', 'dino': 'Dino Golf Cap (Forest Green)', 'cone': 'Cone Castle Cap (Red & White)|Cone Castle T-Shirt (White)|Cherry Popper T-Shirt (White & Red)', 'bucks': 'Big Bucks Cap (Stone)', 'helmet': 'Final Chapter Biker Helmet (Black Fiberglass)',
     'resp': 'Half Respirator (Black Paint Stained)', 'surg': 'Surgical Mask (Light Blue)', 'flag': 'US Flag Aviators (Gold Polarized)', 'verd': 'Verdant Shades (Gold, Silver & Black)', 'hollow': 'Hollow Earth Cap (Faded Black)', 'scar': 'Hawaiian Shirt (Red Tiger Print)',
     'doncap': "Donnie's Cap (Faded Red)", 'cover': 'Scared Shit Coveralls (Red)', 'luch': 'Luchador Mask (Navy, Red & Silver)', 'tommy': 'Hawaiian Shirt (Teal Palms)', 'hell': 'Circles of Hell Top (Faded Black & White)', 'enigma': 'Mr Enigma x Peewees T-Shirt (White & Red)|Mr Enigma x Peewees Cap (White & Red)',
     'bunny': 'Pajama T-Shirt (Cream Bunny Print)|Pajama Shorts (Cream Bunny Print)', 'clive': "Clive's Bucket Hat (Blue Animal Print)", 'sahara': 'Sahara Mirage Cap (Black & Yellow)', 'senator': 'Senator Mask (Peach Beige)', 'faile': 'FAILE Crop Top (White)|FAILE T-Shirt (Storm Gray)|FAILE T-Shirt (Charcoal)',
     'cow': 'Genuine Cowboy Hat (Brown Leather)', 'dimez': 'Real Dimez Bucket Hat (Yellow & Pink)', 'sharl': 'Gator Howling Moon T-Shirt (Black)', 'donavi': "Donnie's Aviators (Gold & Yellow)", 'andy': "Andy's Biker Jacket (Black Distressed Leather)", 'anchor': 'Rusty Anchor T-Shirt (Aquamarine)|Rusty Anchor Cap (White & Red)'}
wr = {}
for k, t in W.items():
    wr[k] = [sorted(nn[no(x)]) for x in t.split('|')]; assert all(wr[k]), (k, t)
if True: wr['faile'] = [sorted(set(sum(wr['faile'], [])))]                                              # قطعة واحدة تكفي
opc, miss = {}, []
for k, v in L['opc'].items():
    h = nn.get(no(f'{v[0]} ({v[2]})')) or (nn.get(no(v[0])) if not v[2] else None)
    if h: opc[k] = sorted(h)
    else: miss.append(f'{k}: {v[0]} ({v[2]})')
hr, hm = {}, []
for h in L['hr']:
    q = nn.get(no(h['en']))
    if q: hr[h['id']] = sorted(q)
    else: hm.append(h['id'] + ': ' + h['en'])
# ---- أكواد الغش المفتوحة
ch, cm = {}, []
CH = {no(r[0]): r for r in lits('cheatdata.py')['CHEATS']}; AR = {'U': 'UP', 'D': 'DOWN', 'L': 'LEFT', 'R': 'RIGHT'}
BY = {tuple(r[3]): r for r in CH.values()}
for c in L['cheats']:
    r = BY.get(tuple(AR[x] for x in c[3]))
    if r: ch[c[2]] = '%08x' % r[1]
    else: cm.append(c[2])
# ---- الفصل: علامة الفصل الجاري والمنتهي
S = lits('socialposts.py'); chap = {str(v): '%08x' % k for k, v in S['CHAPTER_TAGS'].items()}; chd = {str(v): '%08x' % k for k, v in S['CHAPTER_DONE_TAGS'].items()}
json.dump(dict(e=E, r=R, w=wr, p=opc, h=hr, c=ch, ch=chap, cd=chd), open(H + 'ids.json', 'w'), indent=0, sort_keys=True)
print('أسرار', len(E) + len(R), 'ملابس نادرة', len(wr), '/', len(L['wr']), 'قطع', len(opc), '/', len(L['opc']), 'تسريحات', len(hr), '/', len(L['hr']), 'أكواد', len(ch), '/', len(L['cheats']))
print('ناقص قطع', miss); print('ناقص تسريحات', hm); print('ناقص أكواد', cm)
if '-v' in sys.argv:
    for e in D['E']:
        if e['n'] in why: print(e['n'], e['en'], '|', e['g'][0][:50], '=>', why[e['n']])
