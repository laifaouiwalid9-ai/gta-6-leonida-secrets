// start screen, opening titles, and the end of the film (lift doors open on the lobby): node endshot.js W H out
const { chromium } = require('playwright');
(async () => {
  const [, , W, H, out] = process.argv, b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: +W, height: +H }, isMobile: W < 900, hasTouch: W < 900 }), p = await c.newPage(), S = [], er = []; p.on('pageerror', e => er.push(e.message));
  const s = async n => { const f = `shots/en_${process.pid}_${n}.png`; await p.screenshot({ path: f }); S.push(f); };
  await p.goto('http://localhost:8777/'); await p.waitForFunction(() => !document.querySelector('#go').disabled, null, { timeout: 25000 }); await p.waitForTimeout(900); await s(0);
  await p.click('#go'); await p.waitForSelector('.ia.on', { timeout: 20000 }); await p.waitForTimeout(500); await s(1);
  await p.click('.sk'); await p.waitForTimeout(60); await s(2); await p.waitForTimeout(150); await s(3); await p.waitForTimeout(250); await s(4); await p.waitForTimeout(900); await s(5);
  console.log('ERR', er, await p.evaluate(() => [document.querySelector('#intro').hidden, !!document.querySelector('#drs'), !!document.querySelector('.lby')]));
  await b.close(); require('child_process').execFileSync('python3', ['mont.py', out, W < 900 ? '6' : '3', ...S]);
})();
