const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const R=[];const go=async(W,H,tag)=>{const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:W<900?2:1,isMobile:W<900,hasTouch:W<900});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('http://localhost:8777/#cheats');await p.waitForSelector('.trn, [data-tr]');
await p.click('.ex [data-tr]');await p.waitForTimeout(250);const st=[];const S=[];const snap=async()=>{const f=`shots/tr_${tag}_${S.length}.png`;await p.screenshot({path:f});S.push(f);};await snap();
await p.click('.trn [data-n]');st.push(await p.textContent('.st0'));await snap();const code='URDLULDR';await p.click('.dpad .D');st.push('خطأ: '+await p.textContent('.hint'));for(const x of code){await p.click('.dpad .'+x);await p.waitForTimeout(40);st.push(await p.textContent('.st0'));if(st.length===5)await snap();}await snap();
await p.keyboard.press('Escape');st.push('مغلق '+!(await p.$('.trn')));
// auto mode on a long code
await p.evaluate(()=>document.querySelector('[data-tr="Body Armor"]').click());await p.click('.trn [data-a]');await p.waitForTimeout(6800);st.push('تلقائي '+await p.textContent('.st0'));await snap();await p.click('.trn [data-x]');
const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await p.click('#endb');const e1=await p.textContent('.lock0 h2');await p.click('#endb');const e2=await p.textContent('.lock0 h2');await p.fill('#q','مال');const n1=await p.$$eval('#res .ch',x=>x.map(y=>y.querySelector('h3').textContent));await p.fill('#q','دبابة');const n2=await p.$$eval('#res .ch',x=>x.length);await p.fill('#q','');await p.click('#wt [data-t=v]');const n3=await p.$$eval('#res .ch',x=>x.length);
console.log(tag,'ERR',er,'over',over,st.join(' | '),'|',e1,'|',e2,'|',n1,n2,n3);R.push([tag,S]);await c.close();};
await Promise.all([go(390,844,'m'),go(1440,900,'d')]);await b.close();
for(const [t,S] of R)require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image
I=[Image.open(f).convert('RGB') for f in sys.argv[2:]];k=500/I[0].width if I[0].width<1000 else 700/I[0].width;I=[i.resize((int(i.width*k),int(i.height*k))) for i in I];w,h=I[0].size
S=Image.new('RGB',(len(I)*(w+8),h),(90,90,90))
for i,m in enumerate(I): S.paste(m,(i*(w+8),0))
S.save(sys.argv[1],quality=88)`,`shots/tr_${t}.jpg`,...S]);})();
