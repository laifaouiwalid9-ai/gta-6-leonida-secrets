// intro edge cases: skip, no webgl2, rotate, replay, missing pictures, reduced motion
const {chromium}=require('playwright');(async()=>{const GL=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];const out=[];const b=await chromium.launch({args:GL});
const run=async(name,opt,fn)=>{const c=await b.newContext({viewport:{width:360,height:640},...opt});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));try{const r=await fn(p,c);out.push([name,r,er.join('|')||'ok']);}catch(e){out.push([name,'FAIL '+e.message.slice(0,160),er.join('|')]);}await c.close();};
const go=async p=>{await p.goto('http://localhost:8777/');await p.waitForFunction(()=>!document.querySelector('#go').disabled);await p.waitForTimeout(1500);await p.click('#go');};
const home=p=>p.waitForFunction(()=>document.querySelector('#intro').hidden&&document.querySelector('.lby')&&!document.querySelector('#intro canvas'),null,{timeout:9000});
await Promise.all([
run('skip',{},async p=>{await go(p);await p.waitForSelector('#intro canvas',{timeout:9000});await p.click('.sk');await home(p);return 'home';}),
run('nogl',{},async p=>{await p.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:g.call(this,t,...a);};});await go(p);await p.waitForSelector('#intro.no3 .id.on',{timeout:12000});await p.waitForTimeout(2600);await p.screenshot({path:'shots/nogl.png'});await home(p);return 'fallback then home';}),
run('nopics',{},async p=>{await p.route('**/img/film/**',r=>r.abort());await go(p);await p.waitForSelector('#intro.no3 .id.on',{timeout:12000});await home(p);return 'fallback then home';}),
run('rotate',{},async p=>{await go(p);await p.waitForSelector('#intro canvas',{timeout:9000});await p.setViewportSize({width:640,height:360});await p.waitForTimeout(900);const r=await p.evaluate(()=>{const c=document.querySelector('#intro canvas');return [c.width/c.height,c.clientWidth,c.clientHeight];});await p.screenshot({path:'shots/rot.png'});await p.click('.sk');await home(p);return r;}),
run('reduced',{reducedMotion:'reduce'},async p=>{await go(p);await home(p);return 'home';})]);
console.log(JSON.stringify(out,null,0));await b.close();})();
