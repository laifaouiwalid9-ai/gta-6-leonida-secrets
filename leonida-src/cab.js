// الذهبي في القائمة الجانبية على القسم المختار وحده، بالضغط الحقيقي وبكل طول شاشة. node cab.js [رابط]
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), U = process.argv[2] || 'http://localhost:8777/'; let bad = 0, n = 0;
  const look = p => p.evaluate(() => { const L = [...document.querySelectorAll('.flr a')], G = L.filter(a => /gradient/.test(getComputedStyle(a).backgroundImage)), x = document.querySelector('.flr').getBoundingClientRect(), r = G[0] && G[0].getBoundingClientRect(); return [G.map(a => a.getAttribute('href').slice(1)), L.length, !!r && r.top >= x.top - 1 && r.bottom <= x.bottom + 1, !document.querySelector('.cab')]; });
  await Promise.all([[1280, 560], [1366, 768], [1536, 730], [1920, 1080], [2560, 1440]].map(async ([w, h]) => { const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); await p.route(/^https:/, r => r.abort()); await p.goto(U + '#secrets'); await p.waitForSelector('.flr a', { timeout: 20000 });
    const T = async (want, how) => { n++; const r = await look(p); if (r[0].join() !== want || !r[2] || !r[3]) { bad++; console.log('خطأ', w, h, how, want, r); } };
    const F = await p.$$eval('.flr a', L => L.map(a => a.getAttribute('href').slice(1)));
    for (const f of F) { await p.click(`.flr a[href="#${f}"]`); await p.waitForFunction(f => document.querySelector('.flr [aria-current]').getAttribute('href') === '#' + f, f, { timeout: 9000 }).catch(() => {}); await T(f, 'ضغطة'); }
    for (const [f, k] of [['x-lad', 'glitches'], ['s-31', 'loot'], ['s-1', 'secrets'], ['e-bear', 'events'], ['w-snake', 'wear']]) { await p.evaluate(f => { location.hash = f; }, f); await p.waitForTimeout(80); await T(k, f); }
    await p.setViewportSize({ width: w, height: h - 90 }); await p.waitForTimeout(150); await T('wear', 'بعد تغيير الحجم'); }));
  console.log('الخانة الذهبية: فحص', n, 'خطأ', bad); await b.close(); })();
