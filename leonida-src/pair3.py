import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# join two small galleries in one file, so the app stays under 512 files. Runs once: joined entries carry "f"
import json,os
from PIL import Image
L=_A + ''; D=json.load(open(L+'data.json')); E={e['n']:e for e in D['E']}
F=sorted((os.path.getsize(L+f'img/e{n}.webp'),n) for n,e in E.items() if n<278 and not e.get('f') and os.path.exists(L+f'img/e{n}.webp') and not any(x.get('f')==n for x in E.values()))[:20]
N=[n for _,n in F]; P=list(zip(N[:10],N[10:][::-1])); print(len(P),'pairs, largest',F[-1][0]//1024,'KB')
for a,b in P:
    a,b=min(a,b),max(a,b); A,C=(Image.open(L+f'img/e{x}.webp').convert('RGB') for x in (a,b)); y0=A.height+8; S=Image.new('RGB',(max(A.width,C.width),y0+C.height)); S.paste(A,(0,0)); S.paste(C,(0,y0)); S.save(L+f'img/e{a}.webp',quality=84,method=5); e=E[b]
    for r in e['im']: r[1]+=y0
    for v in e['v']: v[5][1]+=y0
    e['f']=a; os.remove(L+f'img/e{b}.webp')
json.dump(D,open(L+'data.json','w'),ensure_ascii=False,separators=(',',':')); print('files',sum(len(f) for _,_,f in os.walk(L)))
