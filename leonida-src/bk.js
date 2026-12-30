// the back button on every page, phone and desktop; also inside a frame where history.back() is dead
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), ok = [], bad = [], T = (n, c) => (c ? ok : bad).push(n), U = 'http://localhost:8777/', P = ['index', 'map', 'chars', 'codes', 'cheats', 'now', 'words', 'me', 'c-money', 's-108', 's-149'];
  const go = async (W, H, tag, dead) => {
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 900, hasTouch: W < 900, deviceScaleFactor: W < 900 ? 2 : 1 }), p = await c.newPage(); p.on('pageerror', e => bad.push(tag + ' ' + e.message));
    if (dead) await p.addInitScript(() => { History.prototype.back = () => {}; });
    await p.goto(U); await p.waitForFunction(() => !document.querySelector('#go').disabled); await p.click('#skip'); await p.waitForTimeout(900);
    const B = W < 900 ? '#bk' : '.bk2', h = () => p.evaluate(() => location.hash.slice(1) || 'home');
    T(tag + ' hidden on home', !(await p.isVisible(B)));
    for (const r of P) { await p.evaluate(r => { location.hash = r; }, r); await p.waitForTimeout(r === 'map' ? 900 : 420); const v = await p.isVisible(B); await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(160); const v2 = await p.isVisible(B), hit = await p.evaluate(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!t && (t === e || e.contains(t)); }, B); await p.click(B); await p.waitForTimeout(420); const at = await h(); if (!v || !v2 || !hit || at !== 'home') bad.push(`${tag} ${r} ${v} ${v2} ${hit} ${at}`); else ok.push(tag + ' ' + r); }
    // a chain: home > category > secret > another secret, then three times back
    for (const r of ['c-car', 's-31', 's-32']) { await p.evaluate(r => { location.hash = r; }, r); await p.waitForTimeout(450); } const L = []; for (let i = 0; i < 3; i++) { await p.click(B); await p.waitForTimeout(450); L.push(await h()); } T(tag + ' chain ' + L, L.join() === 's-31,c-car,home');
    // opened directly on a secret: back goes home, never out of the app
    await p.goto(U + '#s-45'); await p.reload(); await p.waitForSelector('.steps'); await p.waitForTimeout(400); await p.click(B); await p.waitForTimeout(450); T(tag + ' direct link', await h() === 'home');
    if (!dead) { // the phone's own back closes a window first and keeps the page
      await p.evaluate(() => { location.hash = 's-108'; }); await p.waitForSelector('.steps .sp img'); await p.click('#film'); await p.waitForTimeout(500); await p.goBack(); await p.waitForTimeout(400); T(tag + ' gesture closes film', !(await p.$('.film')) && await h() === 's-108');
      await p.click('.steps .sp'); await p.waitForTimeout(500); T(tag + ' picture open', !!(await p.$('.lb'))); await p.click('.lb [data-x]'); await p.waitForTimeout(400); T(tag + ' closed by hand', !(await p.$('.lb')) && await h() === 's-108'); await p.click(B); await p.waitForTimeout(450); T(tag + ' then back home', await h() === 'home');
    }
    await c.close();
  };
  await Promise.all([go(390, 844, 'phone'), go(1280, 800, 'pc'), go(390, 844, 'frozen', 1)].map(x => x.catch(e => bad.push(e.message.slice(0, 200)))));
  console.log('BAD', bad, 'OK', ok.length); await b.close();
})();
