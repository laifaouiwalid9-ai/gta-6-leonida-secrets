// screenshots of the clothes section: node wsh.js W H out route@y@tab ...
const {chromium}=require('playwright');(async()=>{const [,,W,H,out,...R]=process.argv;const b=await chromium.launch();const er=[],F=[];await Promise.all(R.map(async(r,i)=>{const [h,y,t]=r.split('@');const c=await b.newContext({viewport:{width:+W,height:+H},isMobile:W<900,hasTouch:W<900});const p=await c.newPage();p.on('pageerror',e=>er.push(r+' '+e.message.slice(0,300)));p.on('response',x=>{if(x.status()>=400&&/8777/.test(x.url()))er.push(x.status()+x.url());});await p.route(/youtube|ytimg/,r=>r.abort());
await p.goto('http://localhost:8777/#'+(h||'wear'));if(h==='home'){await p.goto('http://localhost:8777/');await p.waitForFunction(()=>!document.querySelector('#skip').disabled,null,{timeout:20000});await p.click('#skip');}await p.waitForTimeout(1800);if(t){await p.click(`[data-t=${t}]`);await p.waitForTimeout(500);}await p.evaluate(y=>scrollTo(0,y),+y||0);await p.waitForTimeout(1900);const f=`${out}.${i}.png`;await p.screenshot({path:f});F.push([i,f]);await c.close();}));await b.close();console.log(er);
F.sort((a,b)=>a[0]-b[0]);require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image
I=[Image.open(f).convert('RGB') for f in sys.argv[2:]];S=Image.new('RGB',(sum(i.width+12 for i in I),I[0].height),(90,90,90));x=0
for m in I: S.paste(m,(x,0)); x+=m.width+12
S.save(sys.argv[1],quality=90)`,out,...F.map(x=>x[1])]);F.forEach(f=>require('fs').unlinkSync(f[1]));})();
