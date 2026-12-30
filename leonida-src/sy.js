// sync + desktop install with a mocked claude runtime: two devices share one document
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), ok = [], bad = [], T = (n, c) => (c ? ok : bad).push(n), U = 'http://localhost:8777/';
  let doc = null; const pages = new Set();
  const init = desk => {
    const snap = d => ({ exists: !!d, data: () => Object.freeze(d), metadata: { fromCache: false } });
    const db = { doc: () => ({ onSnapshot(f) { window.__push = d => f(snap(d)); window.__get().then(d => setTimeout(() => f(snap(d)), 300)); }, set: d => window.__set(d) }) };
    window.__req = 0;
    window.claude = { use: async n => { await new Promise(r => setTimeout(r, 150)); return n === 'db' ? db : n === 'desktop' && desk ? { install: { state: async () => 'available', request: async () => { window.__req++; return 'installed'; } } } : null; } };
  };
  const dev = async (name, desk, seed) => {
    const c = await b.newContext({ viewport: { width: 390, height: 800 } }), p = await c.newPage(); p.on('pageerror', e => bad.push(name + ' ' + e.message));
    if (seed) { await p.goto(U + 'data.json'); await p.evaluate(s => localStorage.setItem('leonida.v1', s), JSON.stringify(seed)); }
    await p.exposeFunction('__get', () => doc);
    await p.exposeFunction('__set', async d => { doc = JSON.parse(JSON.stringify(d)); for (const q of pages) await q.evaluate(d => window.__push && window.__push(d), doc).catch(() => {}); });
    await p.addInitScript(init, desk); await p.goto(U + '#s-31'); await p.waitForSelector('.steps'); pages.add(p); return p;
  };
  const done = (p, n) => p.evaluate(n => __L.S.done[n] === 1, n);
  const A = await dev('A'); await A.waitForTimeout(900); T('no write on load', doc === null);
  await A.click('#done'); await A.waitForTimeout(1900); T('saved', !!doc && JSON.parse(doc.j).done['31'] === 1);
  const B = await dev('B', 1); await B.waitForTimeout(900); T('B got it', await done(B, 31));
  await B.evaluate(() => { location.hash = 's-45'; }); await B.waitForTimeout(500); await B.click('#done'); await B.click('#fav'); await B.waitForTimeout(1900);
  T('A live', await done(A, 45) && await done(A, 31) && await A.evaluate(() => __L.S.fav['45'] === 1));
  await A.click('#done'); await A.waitForTimeout(1900); T('undo travels', !(await done(B, 31)) && await done(B, 45));
  const D = await dev('D', 0, { done: { 7: 1 }, fav: {}, st: {}, sp: 1 }); await D.waitForTimeout(1500);
  T('merge', await done(D, 7) && await done(D, 45) && JSON.parse(doc.j).done['7'] === 1); await A.waitForTimeout(300); T('merge reaches A', await done(A, 7));
  await D.evaluate(() => { location.hash = 's-8'; }); await D.waitForTimeout(600); T('old lock ignored', !(await D.$('.slp')) && !!(await D.$('.steps')));
  await B.evaluate(() => { location.hash = 'home'; }); await B.waitForTimeout(700); T('install button', await B.isVisible('#dsk [data-desk]')); await B.click('#dsk [data-desk]'); await B.waitForTimeout(200); T('install asked', await B.evaluate(() => window.__req === 1));
  await B.evaluate(() => { location.hash = 'me'; }); await B.waitForTimeout(500); T('sync text', (await B.textContent('#syn')).includes('متزامن'));
  console.log('BAD', bad, 'OK', ok.join(' | ')); await b.close();
})();
