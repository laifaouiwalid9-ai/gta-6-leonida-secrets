import json,re,os,io,subprocess,concurrent.futures as cf
from PIL import Image
from parse import load
E=load(); g=json.load(open('gb.json')); V=json.load(open('vlist.json'))
PICK={100:[0,2,3,1],101:[4,5,6],102:[7,8,9],56:[0,1,2,9],58:[3,4],60:[4,0,5],61:[1,2,3],62:[6,7,8,9],48:[2,1,3,4],135:[7,5,6,8,9,10],131:[3,1,4,7,10,13,17,20,23,27,28,33,36,39,42,45,48,51],34:[0,1,2,4,10,14,23,24,25,26,27],71:[0,2,3,4,5,10,11,12,13,14,15,16,17,18,19,20,21,22,23,26,27,28,30,32]}
rel=re.compile(r'^(How to |Where to |GTA 6 |All \d+|Every |Spiderweb Coquette Location|\d+ Free|How GTA|Is |Can )')
LAB=[('الخريطة داخل اللعبة',r'\bmap\b|location of|marker|locations? on the map'),('لوحة الكود',r'keypad'),('الخزنة',r'\bsafe\b'),('خصائص السلاح',r'weapon wheel|stat |stats|weapon card'),('السلاح',r'pistol|rifle|sniper|smg|shotgun|revolver|launcher|knife|bat\b|w-1|nipper|kalinga|lmg|1922|vf5|mustang|\bgun\b'),('السيارة',r'\bcar\b|coupe|vehicle card|phoenix|chino|schafter|emerus|vitello|toros|jugular|jubilee|paragon|hellfire|growler|thrax|skyline|elegy|coquette|parkland|akane|kamacho|gauntlet|vamos|suv|truck'),('ورقة أو دليل',r'note\b|notepad|clipboard|document|file|photo|poster|book|scrapbook|laptop|computer|screen|message|text'),('المدخل',r'door|entrance|hatch|gate|fence|opening|shutter'),('السلم والصعود',r'ladder|stairs|staircase|climb'),('الغنيمة',r'cash|cocaine|loot|stash bag|watch|\$|crystal|money'),('الغوص',r'diver|underwater|seabed|wreck'),('المكان',r'building|house|motel|cabin|yard|garage|tower|island|beach|road|shop|warehouse|boat|lake')]
def lab(a):
    a=a.lower()
    for l,r in LAB:
        if re.search(r,a): return l
    return 'لقطة من الدليل'
pdf={}
rows=[l.split() for l in open('pdf/list.txt')] if os.path.exists('pdf/list.txt') else []
for r in rows:
    pg,num,w,h=int(r[0]),int(r[1]),int(r[3]),int(r[4])
    if pg>=3 and w!=730 and w>=700: pdf[pg-2]=f'pdf/im/i-{num:03d}.jpg'
def ah(im):
    s=im.convert('L').resize((12,12)); p=list(s.getdata()); m=sum(p)/len(p); return [x>m for x in p]
def fetch(v,k):
    o=f'yt/{v}_{k}.jpg'
    if not os.path.exists(o):
        subprocess.run(['curl','-s','-m','25','-o',o,f'https://i.ytimg.com/vi/{v}/{k}.jpg'])
    return o
def ok(o):
    try:
        im=Image.open(o); im.load(); return im.size[0]>=600
    except Exception: return False
if __name__=='__main__':
    need=[]
    for e in E:
        for a,b in V[str(e['n'])]: need.append((a,'hqdefault'))
        for k in ('maxres1','maxres2','maxres3','hq720'): need.append((V[str(e['n'])][0][0],k))
        if len(V[str(e['n'])])>1 : need.append((V[str(e['n'])][1][0],'maxres2'))
    need=sorted(set(need)); print(len(need))
    with cf.ThreadPoolExecutor(12) as ex: list(ex.map(lambda t:fetch(*t),need))
    print(sum(ok(f'yt/{a}_{k}.jpg') for a,k in need if k!='hqdefault'))
