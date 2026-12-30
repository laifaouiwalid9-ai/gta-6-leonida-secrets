import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '../.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# corrections found in the full review. Runs after build.py, before apply.py. Safe to run twice.
import json, re, math
P = _A + 'data.json'; B = _S + ''
D = json.load(open(P)); E = {e['n']: e for e in D['E']}
# 1) places: checked against game data (map.json), LibertyCity and the map screenshots of the guides
for n, x, y, r in [(11, -6502, 351, 0), (12, -6518, 2958, 0), (53, -7507, -2416, 0), (84, -7221, 1466, 60), (120, -1909, -5451, 0), (218, -5529, 2210, 60), (222, -5388, 6977, 0)]: E[n].update(x=x, y=y, r=r)
# 2) the hat: exact street, price and buttons
E[12]['s'] = ['اذهب صباحاً إلى Orchard Avenue في أقصى جنوب Port Gellhorn: بيت أزرق عليه علم أمريكا، والأغراض في مدخله.', 'القبعة فوق حقيبة غيتار سوداء على الأريكة البيضاء بجانب السياج. اضغط △ لتفحصها.', 'اشترها: □ للشراء فقط، و✕ للشراء واللبس. اسمها Genuine Cowboy Hat، وسعرها $5 عند لاعب و$35 عند آخر.']
E[12]['w'] = 'البيع يبدأ في الفصل 2 ولا يُفتح كل يوم. إذا كان المدخل فارغاً فارجع صباحاً بعد أيام داخل اللعبة.'
E[12]['t'] = 'صباحاً'; E[12]['cn'] = 2
# 3) shop codes given by the clerk change from one player to another
E[189]['k'] = [['خزنة المكتب', 'يتغير من لاعب لآخر']]
E[189]['w'] = 'لا تنقل الكود من الإنترنت: ظهر 4768 و5107 و6943 عند ثلاثة لاعبين. كودك على الورقة الخضراء فوق التقويم بجانب باب المكتب. وكسر الزجاج يشغل الإنذار.'
E[190]['k'] = [['في مهمة ياسماني', '0104'], ['في السطو الحر', 'يتغير: اقرأه']]
E[190]['w'] = 'في السطو الحر يعطيك البائع كوداً مختلفاً (ظهر 1822 في تجربة منشورة). تجده أيضاً على ورقة خضراء تحت الرف الأبيض فوق المكتب.'
E[117]['w'] = 'مكان الساعة قد يختلف من لعبة لأخرى. وهذه الأكواد للمهمة: كودك مكتوب على بطاقة كل محل في الخريطة، فإذا اختلف فاتبع بطاقتك.'
if len(E[96]['v']) > 1: E[96]['v'] = [v for v in E[96]['v'] if v[0] != 'Qv0ySSJR1fo']  # cannot be opened inside the app
# 4) one device: PS5 buttons only; one way to write money
SUB = [(r'\(L2/LT\)', '(L2)'), (r'L2/LT', 'L2'), (r'L1/LB', 'L1'), (r'R2/RT', 'R2'), (r'L2 أو LT', 'L2'), (r'R1 أو RB', 'R1'), (r' ?\(أو LT مع RB\)', ''), (r'□ أو X\b', '□'), (r'(?<![A-Za-z0-9$,.])(\d[\d,]*)\$', r'$\1')]
cnt = {}
def fix(s):
    for a, b in SUB:
        s, k = re.subn(a, b, s)
        if k: cnt[a] = cnt.get(a, 0) + k
    return s
for e in D['E']:
    for f in ('ar', 't', 'w'):
        if isinstance(e.get(f), str): e[f] = fix(e[f])
    for f in ('s', 'g', 'nd'): e[f] = [fix(x) if isinstance(x, str) else x for x in e[f]]
# 4b) the storage-unit drink also gives a full outfit (two written sources)
if not any('Coveralls' in str(g) for g in E[85]['g']): E[85]['g'].append('بدلة Scared Shit Coveralls الحمراء')
json.dump(D, open(P, 'w'), ensure_ascii=False, separators=(',', ':'))
left = [e['n'] for e in D['E'] if re.search(r'\b(LB|RB|LT|RT)\b|\d\$', ' '.join([e['w'], *e['s'], *map(str, e['g']), *map(str, e['nd'])]))]
# 5) the twelve stations of the 2002 portal against an independent list
I = {o['id']: o for o in json.load(open(B + 'gl/aum/items.json'))}; far = []
for i in range(1, 13):
    o = I.get(f's-vice-city-portal-substation-{i:02d}')
    if o: d = min(math.hypot(o['x'] - p[1], o['y'] - p[2]) for p in E[71]['p']); far.append(round(d))
print('fixed', cnt, 'left', left, 'portal stations off by', far)
