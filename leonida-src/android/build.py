# تطبيق أندرويد من public/app: python3 android/build.py مجلد_الخروج
# الأدوات من مستودع Ubuntu: aapt apksigner zipalign dalvik-exchange android-sdk-platform-23
# مفتاح التوقيع في android/sign (خارج المستودع). إذا ضاع لا يمكن تحديث التطبيق عند الناس.
import os,re,shutil,subprocess,sys,glob
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))+'/'; R=H+'../../'; OUT=os.path.abspath(sys.argv[1])+'/'; B=OUT+'build/'; J='/usr/lib/android-sdk/platforms/android-23/android.jar'
def run(*a):
    r=subprocess.run(a,capture_output=True,text=True); t='\n'.join(l for l in (r.stdout+r.stderr).splitlines() if 'JAVA_TOOL_OPTIONS' not in l and '_JAVA_OPTIONS' not in l); assert r.returncode==0,(a[0],t[-1800:]); return t
shutil.rmtree(B,ignore_errors=True); os.makedirs(B+'gen'); os.makedirs(B+'cls'); shutil.copytree(H+'res',B+'res'); shutil.copytree(R+'public/app',B+'assets/app')
for f in ('LICENSE.txt','NOTICE-Save-Garage.txt','GPL-3.0.txt'): shutil.copy(H+'../pub/doc/'+f,B+'assets/'+f)
I=Image.open(H+'../icon/i1024.png').convert('RGBA')
for d,k in dict(mdpi=1,hdpi=1.5,xhdpi=2,xxhdpi=3,xxxhdpi=4).items():
    os.makedirs(B+f'res/mipmap-{d}'); n=round(48*k); I.resize((n,n),Image.LANCZOS).save(B+f'res/mipmap-{d}/ic.png')
    n=round(108*k); m=round(86*k); F=Image.new('RGBA',(n,n)); F.paste(I.resize((m,m),Image.LANCZOS),((n-m)//2,(n-m)//2)); F.save(B+f'res/mipmap-{d}/ic_f.png')
V=re.search(r'versionName="([\d.]+)"',open(H+'AndroidManifest.xml').read())[1]; AP=('aapt','package','-f','-M',H+'AndroidManifest.xml','-S',B+'res','-I',J)
run(*AP,'-m','-J',B+'gen')
run('javac','-nowarn','-Xlint:-options','-encoding','UTF-8','-source','8','-target','8','-bootclasspath',J,'-d',B+'cls',*glob.glob(H+'java/**/*.java',recursive=True),*glob.glob(B+'gen/**/*.java',recursive=True))
run('dalvik-exchange','--dex','--min-sdk-version=24','--output='+B+'classes.dex',B+'cls')
Z=[x for e in ('webp','png','jpg','woff2','arsc') for x in ('-0',e)]; run(*AP,'-A',B+'assets',*Z,'-F',B+'u.apk')
subprocess.run(['aapt','add',B+'u.apk','classes.dex'],cwd=B,check=True,stdout=subprocess.DEVNULL); run('zipalign','-p','-f','4',B+'u.apk',B+'a.apk')
S=H+'sign/'
if not os.path.exists(S+'leonida.jks'):
    import secrets; os.makedirs(S,exist_ok=True); p=secrets.token_urlsafe(18); open(S+'password.txt','w').write(p)
    run('keytool','-genkeypair','-keystore',S+'leonida.jks','-storetype','PKCS12','-alias','leonida','-keyalg','RSA','-keysize','3072','-validity','14600','-storepass',p,'-keypass',p,'-dname','CN=Walid Laifaoui, O=Leonida Secrets, C=DZ')
N=OUT+f'Leonida-Secrets-{V}.apk'; run('apksigner','sign','--ks',S+'leonida.jks','--ks-key-alias','leonida','--ks-pass','file:'+S+'password.txt','--min-sdk-version','24','--v1-signing-enabled','true','--v2-signing-enabled','true','--v3-signing-enabled','true','--out',N,B+'a.apk')
for x in glob.glob(N+'.idsig'): os.remove(x)
print(N,round(os.path.getsize(N)/1e6,1),'MB'); print('\n'.join(run('apksigner','verify','--verbose','--min-sdk-version','24',N).splitlines()[:5])); print('\n'.join(l for l in run('aapt','dump','badging',N).splitlines() if re.match(r"package|sdkV|target|application-label|uses-perm|launch",l))[:900])
run('zipalign','-c','-p','4',N); shutil.rmtree(B)
