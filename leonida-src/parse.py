import re,json,glob
def load():
    E=[]
    for f in sorted(glob.glob('data/a*.txt')):
        cur=None
        for ln,l in enumerate(open(f),1):
            l=l.rstrip('\n')
            if not l.strip(): continue
            k,v=l[0],l[2:].strip()
            if k=='#':
                h,ar,en,rg=[x.strip() for x in v.split('|')]; n,cat=h.split()
                cur=dict(n=int(n),cat=cat,ar=ar,en=en,rg=rg,pts=[],need=[],rew=[],codes=[],steps=[],G=[],I=None); E.append(cur)
            elif k=='@':
                p=[float(x) for x in v.split(',')]; cur['x'],cur['y']=p[0],p[1]; cur['r']=p[2] if len(p)>2 else 0
            elif k=='+':
                m=re.match(r'(.*?)\s(-?[\d.]+),(-?[\d.]+)(?:,(\d+))?$',v); assert m,(f,ln,l)
                cur['pts'].append([m[1].strip(),float(m[2]),float(m[3]),int(m[4] or 0)])
            elif k=='*': cur['layer']=v
            elif k=='t': cur['time']=v
            elif l[:2]=='ch': cur['ch']=l[3:].strip()
            elif k=='c':
                for c in v.split(';'):
                    if c.strip(): a,b=c.split('=',1); cur['codes'].append([a.strip(),b.strip()])
            elif k=='n': cur['need']=[x.strip() for x in v.split(';') if x.strip()]
            elif k=='g': cur['rew']=[x.strip() for x in v.split(';') if x.strip()]
            elif k=='d': cur['d']=int(v)
            elif k=='i': cur['intro']=v
            elif k=='s': cur['steps'].append(v)
            elif k=='w': cur['warn']=v
            elif k=='G': cur['G']=v.split(';')
            elif k=='M': cur['M']=v
            elif k=='S': cur['src']=v
            elif k=='V': cur['V']=[x.split(':') for x in v.split(';')]
            elif k in 'P': pass
            else: raise Exception((f,ln,l))
    E.sort(key=lambda e:e['n']); return E
if __name__=='__main__':
    E=load(); print(len(E))
    from collections import Counter
    print(Counter(e['cat'] for e in E),Counter(e['rg'] for e in E))
    for e in E:
        for k in ('x','time','d','intro'): assert e.get(k) is not None,(e['n'],k)
        assert e['steps'] and e['rew'],e['n']
