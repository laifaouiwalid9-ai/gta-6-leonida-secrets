// the real intro inside the app at chosen seconds: node ia.js w h out cols t...
const {chromium}=require('playwright');(async()=>{const [,,W,H,out,cols,ts]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:+W,height:+H}});const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&er.push(m.text()));
await p.clock.install();await p.goto('http://localhost:8777/');await p.waitForFunction(()=>!document.querySelector('#go').disabled);await p.clock.runFor(300);await p.waitForFunction(()=>window.LEOFILM);await new Promise(r=>setTimeout(r,2500));const T0=await p.evaluate(()=>Date.now());await p.clock.pauseAt(T0+200);await p.evaluate(()=>document.querySelector('#go').click());for(let i=0;i<40&&!(await p.$('#intro canvas'));i++){await p.clock.runFor(16);await new Promise(r=>setTimeout(r,150));}
let c=0;const S=[],T=ts.split(',');for(const t of T){await p.clock.fastForward(Math.round((+t-c)*1000));c=+t;await p.clock.runFor(17);await new Promise(r=>setTimeout(r,+t>13.6?2600:900));const f=`shots/ia_${process.pid}_${S.length}.png`;await p.screenshot({path:f});S.push(f);}
await p.clock.fastForward(20000);await new Promise(r=>setTimeout(r,300));await p.clock.fastForward(2000);console.log('ended',await p.evaluate(()=>document.querySelector('#intro').hidden&&!!document.querySelector('#view').innerHTML),'ERR',er);await b.close();
require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image,ImageDraw
L=sys.argv[4:];C=int(sys.argv[2]);T=sys.argv[3].split(',');I=[Image.open(f).convert('RGB') for f in L];w,h=I[0].size;S=Image.new('RGB',(C*(w+6),-(-len(I)//C)*(h+6)),(90,90,90))
for i,m in enumerate(I): ImageDraw.Draw(m).text((6,6),T[i],fill=(255,255,0)); S.paste(m,(i%C*(w+6),i//C*(h+6)))
S.save(sys.argv[1],quality=90)`,out,cols,ts,...S]);})();
