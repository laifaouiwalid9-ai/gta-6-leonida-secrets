// full-page pictures of routes in one sheet: node pages.js W H(max) out route[@y] ...
const { chromium } = require('playwright');
(async () => {
  const [, , W, H, out, ...R] = process.argv, b = await chromium.launch(), S = [], er = [];
  await Promise.all(R.map(async (r, i) => {
    const [h, y] = r.split('@'), c = await b.newContext({ viewport: { width: +W, height: +H }, isMobile: W < 900, hasTouch: W < 900 }), p = await c.newPage();
    p.on('pageerror', e => er.push(r + ' ' + e.message.slice(0, 200))); p.on('response', x => { if (x.status() >= 400 && /8777/.test(x.url())) er.push(x.status() + x.url()); });
    await p.route(/youtube|ytimg/, x => x.abort());
    if (h === 'home') { await p.goto('http://localhost:8777/'); await p.waitForFunction(() => !document.querySelector('#skip').disabled, null, { timeout: 25000 }); await p.click('#skip'); } else await p.goto('http://localhost:8777/#' + h);
    await p.waitForTimeout(1800); if (+y) await p.evaluate(y => scrollTo(0, y), +y); await p.waitForTimeout(1700);
    const f = `shots/pg_${process.pid}_${i}.png`; await p.screenshot({ path: f }); S[i] = f; await c.close();
  }));
  await b.close(); console.log('ERR', er); require('child_process').execFileSync('python3', ['mont.py', out, String(R.length), ...S]);
})();
