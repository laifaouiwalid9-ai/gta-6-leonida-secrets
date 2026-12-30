// node test.js lang part w h : walks every page of the public app opened as a plain file. parts: 0..3 | flow
const { chromium } = require('playwright'); const [,, lang, part, w = 390, h = 844] = process.argv, A = require('path').resolve(__dirname, '../../public/app');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader'] }), c = await b.newContext({ viewport: { width: +w, height: +h }, isMobile: +w < 700, hasTouch: +w < 700 }), p = await c.newPage(), bad = [], say = (k, m) => bad.push(k + ': ' + m); let cur = '';
  await c.route(/^https?:/, r => r.fulfill({ status: 200, contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64') }));
  p.on('pageerror', e => say(cur, 'ERR ' + e.message)); p.on('requestfailed', r => /^file/.test(r.url()) && say(cur, 'MISS ' + r.url().split('/app/')[1])); p.on('console', m => m.type() === 'error' && say(cur, 'CON ' + m.text().slice(0, 120)));
  const U = 'file://' + A + '/index.html?lang=' + lang;
  if (part === 'flow') { await require('./flow.js')(p, U, lang, say, () => cur); }
  else {
    await p.goto(U + '#index'); await p.waitForSelector('#app:not([hidden])');
    const L = await p.evaluate(() => { const D = LEODATA.E.filter(e => !e.sx), I = [...LEODATA.E.filter(e => !e.sx).map(e => 's-' + e.n), ...LEO.ev.e.map(e => 'e-' + e.id), ...LEO.gl.map(g => 'x-' + g.id), ...[...LEO.wr, ...LEO.of, ...LEO.hr].map(w => 'w-' + w.id), ...['sec', 'chr', 'money', 'rob', 'gun', 'car', 'sea', 'egg', 'cre'].map(k => 'c-' + k), 'home', 'secrets', 'loot', 'map', 'events', 'codes', 'cheats', 'glitches', 'wear', 'chars', 'table', 'now', 'words', 'save', 'about', 'me', 'index']; return I; });
    const M = L.filter((_, i) => i % 4 === +part); let n = 0;
    for (const k of M) {
      cur = k; await p.evaluate(k => { location.hash = k; }, k); await p.waitForTimeout(90);
      const r = await p.evaluate(async lang => {
        const V = document.querySelector('#app'), out = []; if (document.querySelector('#view').childElementCount === 0) out.push('EMPTY');
        const im = [...V.querySelectorAll('img[src]')].filter(x => !/^http/.test(x.getAttribute('src'))); await Promise.all(im.map(x => { x.loading = 'eager'; return x.complete ? 0 : new Promise(r => { x.onload = x.onerror = r; setTimeout(r, 2500); }); })); im.forEach(x => { if (!x.naturalWidth) out.push('IMG ' + x.getAttribute('src')); });
        if (document.documentElement.scrollWidth > innerWidth + 1) { const e = [...V.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return (r.right > innerWidth + 2 || r.left < -2) && r.width > 0; }).slice(-1)[0]; out.push('WIDE ' + document.documentElement.scrollWidth + ' ' + (e ? e.className || e.tagName : '')); }
        const W = document.createTreeWalker(document.body, 4), ar = /[\u0600-\u06ff]/; let x; while ((x = W.nextNode())) { const t = x.data.trim(), P = x.parentElement; if (!t || !P || ['SCRIPT', 'NOSCRIPT', 'STYLE'].includes(P.tagName) || P.closest('[data-lang],[lang=ar]:not(html)')) continue; if (lang === 'en' && ar.test(t) && !P.closest('.who')) out.push('AR ' + t.slice(0, 60)); if (/undefined|NaN|\[object|\$\{/.test(t)) out.push('BAD ' + t.slice(0, 60)); }
        if (lang === 'en') V.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(e => { for (const a of ['aria-label', 'placeholder', 'title', 'alt']) { const t = e.getAttribute(a); if (t && ar.test(t) && !/Language/.test(t)) out.push('ARL ' + t.slice(0, 50)); } });
        if (location.hash !== '#home' && document.querySelector('#bk').hidden) out.push('NOBACK');
        V.querySelectorAll('h1,h2,h3,.btn,.chip,.tag').forEach(e => { if (e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).overflow !== 'visible' && e.clientWidth) out.push('CUT ' + (e.textContent || '').trim().slice(0, 40)); });
        return [...new Set(out)];
      }, lang); r.forEach(m => say(k, m)); n++;
    } console.log(lang, w, 'جزء', part, 'صفحات', n);
  }
  const G = {}; bad.forEach(m => { const t = m.replace(/^[^:]*: /, ''); (G[t] = G[t] || []).push(m.split(':')[0]); }); const E = Object.entries(G); console.log(lang, w, part, E.length ? '\n' + E.slice(0, 25).map(([t, k]) => `  ${t} × ${k.length} (${k.slice(0, 4)})`).join('\n') : 'سليم'); await b.close();
})();
