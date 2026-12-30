// functional test of the clothes section: node wt.js [m|d] [list|r|o|h|flow]
const { chromium } = require('playwright');
(async () => {
  const [, , dev = 'm', part = 'list'] = process.argv, W = dev === 'm' ? 390 : 1280, H = dev === 'm' ? 844 : 800, U = 'http://localhost:8777/';
  const b = await chromium.launch(), ok = [], bad = [], T = (n, v) => (v ? ok : bad).push(n);
  const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 900, hasTouch: W < 900 }), p = await c.newPage();
  p.on('pageerror', e => bad.push('error ' + e.message.slice(0, 200)));
  p.on('response', r => { if (r.status() >= 400 && /8777/.test(r.url())) bad.push(r.status() + r.url()); });
  await p.route(/youtube|ytimg/, r => r.abort());
  await p.goto(U + '#wear'); await p.waitForSelector('.wgrid .wc');
  if (part === 'list') {
    const N = await p.evaluate(() => ({ r: LEO.wr.length, o: LEO.of.length, h: LEO.hr.length }));
    const count = () => p.locator('.wgrid .wc').count();
    T('rare ' + N.r, await count() === N.r);
    const F = { r: ['j', 'l', 'm'], o: ['j', 'l', 'd', 'c'], h: ['j', 'l', 'b', 'm'] };
    for (const t of ['r', 'o', 'h']) {
      await p.click(`[data-t=${t}]`); await p.waitForTimeout(80); T('tab ' + t, await count() === N[t]);
      const bg = await p.evaluate(async () => { const f = [...new Set([...document.querySelectorAll('.wc .im,.hg .im')].map(x => getComputedStyle(x).backgroundImage.slice(5, -2)))]; const r = await Promise.all(f.map(u => new Promise(k => { const i = new Image(); i.onload = () => k(i.naturalWidth); i.onerror = () => k(0); i.src = u; }))); return r.every(x => x > 1000); });
      T('sheets ' + t, bg);
      for (const f of F[t]) { await p.click(`#wf [data-f=${f}]`); const n = await count(); T(`filter ${t}/${f} ${n}`, n > 0 && (n < N[t] || f === 'm' && t === 'r')); }
      await p.click('#wf [data-f=a]');
      const q = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth - innerWidth, un: /undefined|NaN|\[object|null/.test(document.querySelector('#view').textContent) }));
      T('layout ' + t, q.ov <= 0 && !q.un);
    }
    for (const w of [320, 360, 768, 1024, 1440, 1920]) { await p.setViewportSize({ width: w, height: 800 }); for (const t of ['r', 'o', 'h']) { await p.click(`[data-t=${t}]`); await p.waitForTimeout(60); T(`no overflow ${w} ${t}`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); } }
  } else if (part !== 'flow') {
    const ids = await p.evaluate(k => (k === 'r' ? LEO.wr : k === 'o' ? LEO.of : LEO.hr).map(x => x.id), part);
    let pics = 0;
    for (const id of ids) {
      await p.evaluate(i => { location.hash = 'w-' + i; }, id);
      await p.waitForFunction(() => document.querySelector('.wx h1') && location.hash.slice(3) && document.querySelector('.wpi .im'), null, { timeout: 8000 });
      await p.waitForFunction(i => { const x = [...LEO.wr, ...LEO.of, ...LEO.hr].find(y => y.id === i); return document.querySelector('.wx .en').textContent === x.en && document.querySelectorAll('.wx [data-g]').length === document.querySelectorAll('.wx [data-g] img').length && [...document.querySelectorAll('.wx [data-g] img')].every(m => m.complete && m.naturalWidth === 800); }, id, { timeout: 15000 }).catch(() => bad.push('pictures ' + id));
      const r = await p.evaluate(() => ({ ov: document.documentElement.scrollWidth - innerWidth, g: document.querySelectorAll('.wx [data-g] img').length, src: document.querySelectorAll('.wx .src a').length, un: /undefined|NaN|\[object|null/.test(document.querySelector('.wx').textContent), back: !document.querySelector('#bk').hidden || !!document.querySelector('.bk2:not([hidden])'), map: !!document.querySelector('.mm canvas'), pts: document.querySelectorAll('.pts button').length }));
      pics += r.g;
      if (r.ov > 0) bad.push('overflow ' + id); if (r.src < 2) bad.push('sources ' + id); if (r.un) bad.push('text ' + id); if (!r.back) bad.push('no back ' + id);
      const need = await p.evaluate(i => { const x = [...LEO.wr, ...LEO.of, ...LEO.hr].find(y => y.id === i); return x.p ? x.p.length > 0 : !x.all; }, id); if (need !== r.map) bad.push('map ' + id);
    }
    T(`${ids.length} pages ${part}, ${pics} pictures`, true);
  } else {
    // rare: own
    await p.goto(U + '#w-snake'); await p.waitForSelector('#wo1'); await p.click('#wo1'); await p.click('.wx [data-s="0"]'); await p.waitForSelector('.wx [data-g] img');
    await p.click('.wx [data-g]'); await p.waitForSelector('.lb img'); T('lightbox', true); await p.click('.lb [data-x]');
    await p.reload(); await p.waitForSelector('#wo1'); T('own kept', await p.getAttribute('#wo1', 'aria-pressed') === 'true'); T('step kept', await p.getAttribute('.wx [data-s="0"]', 'aria-pressed') === 'true');
    await p.goto(U + '#wear'); await p.waitForSelector('.wgrid .wc'); T('badge', await p.locator('.wc .gt').count() === 1); T('count', /1 \/ 36/.test(await p.textContent('.wgo'))); await p.click('#wf [data-f=m]'); T('missing filter', await p.locator('.wgrid .wc').count() === 35); await p.click('#wf [data-f=a]');
    // outfit: receipt
    await p.goto(U + '#w-o_kiryu'); await p.waitForSelector('.rec'); T('total', (await p.textContent('#rt')).trim() === '$2,807');
    await p.click('.rec [data-k=blzT]'); T('left', (await p.textContent('#rt')).trim() === '$2,238' && /باقي/.test(await p.textContent('#rl')));
    for (const k of ['chiT', 'shBu', 'loafS']) await p.click(`.rec [data-k=${k}]`); T('complete', /كامل/.test(await p.textContent('#rl')));
    await p.click('.rec [data-sh="1"]'); await p.waitForTimeout(300); T('shop on map', await p.getAttribute('.pts [data-p="1"]', 'class') === 'on');
    await p.reload(); await p.waitForSelector('.rec'); T('receipt kept', /كامل/.test(await p.textContent('#rl')));
    await p.click('.nx a:last-child'); await p.waitForFunction(() => location.hash === '#w-o_tommy'); T('next', true);
    await p.evaluate(() => [...document.querySelectorAll('[data-back]')].find(x => x.offsetParent || x.id === 'bk').click()); await p.waitForFunction(() => location.hash === '#w-o_kiryu', null, { timeout: 5000 }).then(() => T('back', true)).catch(() => T('back', false));
    await p.click('.wx .hd a[href="#wear"]'); await p.waitForSelector('.wtabs'); T('tab remembered', await p.getAttribute('[data-t=o]', 'aria-selected') === 'true');
    // hair: salon and magazine
    await p.goto(U + '#w-h_chb'); await p.waitForSelector('.wsl'); T('salons', await p.locator('.wsl li').count() === 8); await p.click('.wsl [data-sh="3"]'); await p.waitForTimeout(200); T('salon on map', await p.getAttribute('.pts [data-p="3"]', 'class') === 'on');
    await p.click('#big'); await p.waitForSelector('.mapv'); await p.waitForTimeout(900); T('map layer shops', await p.evaluate(() => document.querySelector('[data-l=wshop]').getAttribute('aria-pressed') === 'true'));
    await p.goto(U + '#w-snake'); await p.waitForSelector('#big'); await p.click('#big'); await p.waitForSelector('.mapv'); await p.waitForTimeout(900); T('map layer rare', await p.evaluate(() => document.querySelector('[data-l=wear]').getAttribute('aria-pressed') === 'true'));
    // home
    await p.goto(U); await p.waitForFunction(() => !document.querySelector('#skip').disabled, null, { timeout: 20000 }); await p.click('#skip'); await p.waitForSelector('.whm .hg'); T('home rail', await p.locator('.whm .hg').count() === 7); T('home floor', await p.locator('#f-wear .flh a').count() === 1); T('no phone', !/الهاتف الثاني|البرّاح/.test(await p.textContent('body')));
    await p.click('#f-wear .flh a'); await p.waitForSelector('.wh'); T('door opens', true);
    if (W > 900) for (const [q, h] of [['كيريو', 0], ['Kiryu', '#w-o_kiryu'], ['قناع', '#w-'], ['Goddess', '#w-h_gbb'], ['Nola', '#w-o_']]) { await p.fill('#nq', q); await p.waitForTimeout(150); const n = await p.locator('.ns .m-res a[href^="#w-"]').count(); if (h) T('search ' + q, n > 0); }
  }
  console.log(dev, part, 'BAD', bad, 'OK', ok.length, ok.join(' | ')); await b.close();
})();
