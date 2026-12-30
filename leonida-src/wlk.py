import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# every source link and video of the clothes section: does it open, and does the page talk about the item?
import json, re, subprocess, html
from concurrent.futures import ThreadPoolExecutor
B = _S + ''
UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36'
js = 'global.window={LEO:{}};for(const f of ["wr","of","hr"])require("' + B + '"+f+".js");const L=window.LEO,o=[];for(const x of [...L.wr,...L.of])for(const s of x.src)o.push([x.id,s[1]]);for(const h of L.hr){if(h.en!=="Goddess Box Braids")o.push([h.id,"https://www.dexerto.com/wikis/gta-6/hairstyles/"+(h.sg||h.im.replace(/^dx.hairstyles_/,""))+"/"]);for(const s of h.sr||[])o.push([h.id,s[1]])}for(const t of [...L.wrt,...L.oft,...L.hrt])o.push(["tip",t[2]]);console.log(JSON.stringify({u:o,v:L.wr.filter(x=>x.v).map(x=>[x.id,x.v])}))'
X = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True).stdout)
U = sorted(set(u for _, u in X['u'] if 'youtube.com' not in u))
V = sorted(set([v for _, v in X['v']] + [u.split('v=')[1] for _, u in X['u'] if 'youtube.com/watch' in u]))
def g(u):
    for _ in range(2):
        r = subprocess.run(['curl', '-sL', '-m', '20', '--compressed', '-A', UA, '-w', '\n%{http_code}', u], capture_output=True, text=True, errors='ignore').stdout
        code = r[-3:]
        if code == '200': break
    t = re.search(r'<title[^>]*>([^<]*)', r)
    return u, code, html.unescape(t[1].strip())[:70] if t else ''
def y(v):
    r = subprocess.run(['curl', '-s', '-m', '20', '-w', '\n%{http_code}', 'https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=' + v], capture_output=True, text=True).stdout
    return v, r[-3:], (re.search(r'"title":"([^"]*)', r) or ['', ''])[1][:80]
with ThreadPoolExecutor(10) as P: R = list(P.map(g, U)); W = list(P.map(y, V))
print(len(U), 'links', len(V), 'videos')
for r in R:
    if r[1] != '200' or re.search('not found|404', r[2], re.I): print('BAD', r, [i for i, u in X['u'] if u == r[0]])
for r in W:
    if r[1] != '200': print('BAD VIDEO', r, [i for i, v in X['v'] if v == r[0]])
