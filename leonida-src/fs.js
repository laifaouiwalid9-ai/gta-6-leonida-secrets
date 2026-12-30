// contact sheet of the film at exact times (no waiting): node fs.js W H out cols t1,t2,...
const { chromium } = require('playwright');
(async () => {
  const [, , W, H, out, cols, ts] = process.argv, L = ts.split(',').map(Number);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +W, height: +H } }), er = [];
  p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && er.push(m.text().slice(0, 300)));
  await p.route('**/film_t.html', r => r.fulfill({ contentType: 'text/html', body: '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@700&display=swap"><style>body{margin:0;background:#000;font-family:\"Reem Kufi\"}#e{position:fixed;inset:0}canvas{display:block;width:100%;height:100%}</style></head><body>أ<div id="e"></div><script src="film.js"></script></body></html>' }));
  await p.goto('http://localhost:8777/film_t.html');
  const ms = await p.evaluate(async () => { const t = performance.now(); await document.fonts.load('700 200px "Reem Kufi"', 'أموال'); const A = await LEOFILM.load('img/film/', innerWidth / innerHeight < .85); window.G = LEOFILM.make(document.querySelector('#e'), A, ['أموال', 'أسلحة', 'سيارات', 'كنوز']); return Math.round(performance.now() - t); });
  const S = [];
  for (const t of L) { await p.evaluate(t => G.render(t), t); const f = `shots/fs_${process.pid}_${S.length}.png`; await p.screenshot({ path: f }); S.push(f); }
  await b.close(); console.log('init', ms, 'ERR', er.slice(0, 4));
  require('child_process').execFileSync('python3', ['mont.py', out, cols, ...S]);
})();
