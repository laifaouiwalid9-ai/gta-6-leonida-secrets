// the lift shaft on every desktop size: all floors reachable, nothing cut, the back button in reach
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), bad = [], o = [];
  await Promise.all([[980, 640], [1024, 600], [1280, 720], [1366, 768], [1440, 900], [1600, 900], [1920, 1080], [2560, 1300]].map(async ([W, H]) => {
    const p = await b.newPage({ viewport: { width: W, height: H } }); await p.goto('http://localhost:8777/#index'); await p.waitForSelector('.sh .flr a'); await p.waitForTimeout(900);
    for (const h of ['index', 'events', 's-31', 'home']) {
      await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(1100);
      const r = await p.evaluate(() => { const R = x => x.getBoundingClientRect(), S = document.querySelector('.sh'), s = R(S), a = [...S.querySelectorAll('.flr a')], f = S.querySelector('.flr'), v = R(document.querySelector('#view')), cut = a.filter(x => { const t = x.querySelector('span'); return t.scrollWidth > t.clientWidth + 1 || R(t).right > s.right + 1 || R(t).left < s.left - 1; }).length, B = R(S.querySelector('.bk2')), N = R(S.querySelector('.nx2')); f.scrollTop = 9999; S.scrollTop = 9999; const L = R(a[14]); const c = document.elementFromPoint(L.x + L.width / 2, L.y + L.height / 2); const last = L.bottom <= innerHeight + 1 && a[14].contains(c); f.scrollTop = 0; S.scrollTop = 0; return { n: a.length, cut, last, back: B.top >= 0 && B.bottom < innerHeight && B.height >= 34, tools: N.bottom <= innerHeight + 1, over: Math.round(v.right - s.left), row: Math.round(R(a[3]).height), small: Math.min(...a.map(x => parseFloat(getComputedStyle(x).fontSize))), bb: getComputedStyle(document.querySelector('.bb')).display, ov: document.documentElement.scrollWidth - innerWidth }; });
      o.push(`${W}x${H} ${h} ${JSON.stringify(r)}`); if (r.n !== 15 || r.cut || !r.last || !r.back || !r.tools || r.over > 1 || r.row < 26 || r.small < 14 || r.bb !== 'none' || r.ov > 0) bad.push(o[o.length - 1]);
    } await p.close();
  })); console.log('BAD', bad, 'OK', o.length - bad.length); await b.close();
})();
