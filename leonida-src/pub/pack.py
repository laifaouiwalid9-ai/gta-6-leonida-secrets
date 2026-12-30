# ملفات التحميل: python3 pub/pack.py مجلد_البرنامج مجلد_الخروج
import os,re,shutil,sys,zipfile,hashlib
H=os.path.dirname(os.path.abspath(__file__))+'/'; APP=os.path.abspath(H+'../../public/app'); WIN,OUT=sys.argv[1].rstrip('/'),sys.argv[2].rstrip('/')+'/'
os.makedirs(OUT,exist_ok=True)
DOC=[(H+'doc/'+f,f) for f in ('LICENSE.txt','READ-ME.txt','NOTICE-Save-Garage.txt','GPL-3.0.txt')]; FONT=[(H+f'doc/o_{f}.txt',f'fonts/{n}.txt') for f,n in dict(reemkufi='Reem-Kufi-OFL',ibmplexsans='IBM-Plex-Sans-OFL',ibmplexsansarabic='IBM-Plex-Sans-Arabic-OFL',limelight='Limelight-OFL',anton='Anton-OFL',yellowtail='Yellowtail-Apache-2.0').items()]
def walk(d):
    for r,_,F in os.walk(d):
        for f in sorted(F): p=os.path.join(r,f); yield p,os.path.relpath(p,d)
# لا شيء خاص يخرج مع التحميل
PRIV=H+'private.txt'; BAD=re.compile(('|'.join(x.strip() for x in open(PRIV) if x.strip()) if os.path.exists(PRIV) else 'BEGIN PRIVATE KEY').encode(),re.I)   # كلمات خاصة لا تخرج أبداً (ملف خارج المستودع)
def check(p,n):
    if re.search(r'\.(js|html|css|json|txt|webmanifest)$',n) and 'chromium' not in n.lower():
        m=BAD.search(open(p,'rb').read()); assert not m,(n,m[0])
def zipit(name,items,top):
    z=OUT+name; z in os.listdir(OUT) and os.remove(z)
    with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as Z:
        for p,n in items: check(p,n); Z.write(p,top+'/'+n,zipfile.ZIP_STORED if re.search(r'\.(webp|png|jpg|zip)$',n) else None)
    print(name,round(os.path.getsize(z)/1048576,1),'MB',hashlib.sha256(open(z,'rb').read()).hexdigest())
for p,n in walk(APP): check(p,n)
zipit('Leonida-Secrets-Web.zip',list(walk(APP))+DOC+FONT,'Leonida-Secrets-Web')
zipit('Leonida-Secrets-Windows.zip',list(walk(WIN))+DOC+FONT,'Leonida-Secrets')
