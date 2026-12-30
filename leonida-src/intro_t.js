// frames of the intro: node intro_t.js w h out
const {chromium}=require('playwright');(async()=>{const [,,W,H,out]=process.argv;const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:+W,height:+H},deviceScaleFactor:1,isMobile:+W<900,hasTouch:+W<900});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
await p.goto('http://localhost:8777/');await p.waitForFunction(()=>!document.querySelector('#go').disabled);await p.waitForTimeout(1500);await p.screenshot({path:`shots/i_s${process.pid}.png`});
await p.evaluate(()=>{window.__t=[];const o=document.querySelector('#intro');new MutationObserver(()=>{if(!o.hidden&&!window.__t0)window.__t0=performance.now();}).observe(o,{attributes:true});});
await p.click('#go');await p.waitForFunction(()=>window.__t0);const T=[.9,1.6,3.2,4.6,6.6,8.6,10.6,12.7,14.4,16];const S=[];
for(const t of T){const n=await p.evaluate(()=>(performance.now()-window.__t0)/1000);if(t>n)await p.waitForTimeout((t-n)*1000);const a=await p.evaluate(()=>(performance.now()-window.__t0)/1000);const f=`shots/i_${process.pid}_${S.length}.png`;await p.screenshot({path:f});S.push([f,a.toFixed(2)]);}
await p.waitForTimeout(4200);console.log(S.map(x=>x[1]).join(' '),'done:',await p.evaluate(()=>document.querySelector('#intro').hidden+' '+location.hash+' '+!!document.querySelector('#hero')),'ERR',er);await b.close();
require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image
L=sys.argv[2:];I=[Image.open(f).convert('RGB') for f in L];w,h=I[0].size;k=(250 if w<900 else 560)/w;w2,h2=int(w*k),int(h*k);C=10 if w<900 else 5
S=Image.new('RGB',(C*(w2+6),-(-len(I)//C)*(h2+6)),(90,90,90))
for i,m in enumerate(I): S.paste(m.resize((w2,h2)),(i%C*(w2+6),i//C*(h2+6)))
S.save(sys.argv[1])`,out,`shots/i_s${process.pid}.png`,...S.map(x=>x[0])]);})();
