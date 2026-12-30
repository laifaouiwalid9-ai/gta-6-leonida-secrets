// card table (floor 10) + the lift: node tb.js m|d game|lift
const { chromium } = require('playwright');
(async () => {
  const [, , dv = 'm', part = 'game'] = process.argv, b = await chromium.launch(), bad = [], ok = [], T = (n, c, x) => c ? ok.push(n) : bad.push(n + ' ' + JSON.stringify(x ?? '')), U = 'http://localhost:8777/';
  await Promise.all([[390, 844, 1, 'm'], [1440, 900, 0, 'd']].filter(x => x[3] === dv).map(async ([W, H, m, k]) => {
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: !!m, hasTouch: !!m }), p = await c.newPage(); await p.route('**/app.js', async r => { const q = await r.fetch(), t = await q.text(), z = 'window.__L = {'; r.fulfill({ response: q, body: t.replace(z, `Object.assign(window, { S, FL, FLB, TH, TR, tcm, tdraw, trate, tid, st, sealed }); Object.defineProperties(window, { cur: { get: () => cur }, D: { get: () => D }, E: { get: () => E }, BY: { get: () => BY } }); ` + z) }); }); p.on('pageerror', e => bad.push(k + ' ' + e.message.slice(0, 200))); p.on('response', x => { if (x.status() >= 400 && /8777/.test(x.url())) bad.push(k + x.status() + x.url()); });
    const n = s => p.$$eval(s, e => e.length), txt = s => p.$eval(s, e => e.textContent), S = () => p.evaluate(() => JSON.parse(localStorage.getItem('leonida.v1'))), go = async h => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(450); };
    if (part === 'game') {
    // --- hands: the rules themselves, against an independent rater
    await p.goto(U + '#table'); await p.waitForSelector('#dl'); T(k + ' five backs', await n('#felt .pcd.back') === 5); T(k + ' nine hands', await n('.tcol>div') === 9);
    const R = await p.evaluate(() => {
      const o = { deck: {}, bad: [], seen: {}, cnt: 0, ch: 0, sol: 0 }, cm = tcm();
      for (const e of D.E) { const q = cm[e.n]; if (!q || q[1] < 0 || q[1] > 12) o.bad.push(e.n); else o.deck[q.join('')] = 1; }
      const rate = L => { const C = L.map(n => cm[n]), r = C.map(x => x[1]).sort((a, b) => a - b), f = C.every(x => x[0] === C[0][0]), u = [...new Set(r)], g = r.map(x => r.filter(y => y === x).length).sort().join(''), st = u.length === 5 && (r[4] - r[0] === 4 || r.join() === '0,1,2,3,12'); return st && f ? 8 : g === '14444' ? 7 : g === '22333' ? 6 : f ? 5 : st ? 4 : g === '11333' ? 3 : g === '12222' ? 2 : g === '11122' ? 1 : 0; };
      for (const reg of ['all', 'vice', 'south', 'north']) for (let i = 0; i < 1500; i++) { const L = tdraw(reg, 5); if (L.length < 5) { o.bad.push(reg + ' short'); break; } const w = rate(L), g = trate(L); o.seen[g] = 1; o.cnt++; if (w !== g) o.bad.push(L.join() + ' ' + w + '/' + g); if (new Set(L.map(tid)).size < 5) o.bad.push('same card ' + L); for (const x of L) { const e = BY[x]; if (e.cn > S.cp || st(e) || x === 75 || sealed(e) || !e) o.ch++; } }
      // fixed hands
      const f = (s) => s.split(' ').map(z => +Object.keys(cm).find(x => x !== 'ok' && cm[x][0] === z.slice(-1) && TR[cm[x][1]] === z.slice(0, -1)));
      o.fix = TH.map((h, i) => { const L = f(h[3]); return L.some(x => !x) ? 'miss' + h[3] : trate(L) === i; }); o.wheel = trate(f('As 2h 3d 4c 5s')); return o;
    });
    T(k + ' whole deck 52', Object.keys(R.deck).length === 52, Object.keys(R.deck).length); T(k + ' rater agrees ' + R.cnt, !R.bad.length, R.bad.slice(0, 5)); T(k + ' only playable', R.ch === 0, R.ch); T(k + ' examples match names', R.fix.every(x => x === true), R.fix); T(k + ' ace low straight', R.wheel === 4, R.wheel);
    // --- a full game with taps
    if (m) await p.click('#ts [data-r=vice]'); await p.click('#dl'); await p.waitForTimeout(1500); let s = await S(); T(k + ' dealt', s.tb.L.length === 5 && s.tb.ph === 'hold', s.tb); if (m) T(k + ' vice only', await p.evaluate(() => S.tb.L.every(x => ['vc', 'vb'].includes(BY[x].rg)))); T(k + ' backs gone', await n('#felt .pcd.back') === 0); T(k + ' rows', await n('.trw li') === 5);
    await p.waitForFunction(() => !document.querySelector('.felt [data-th],.trw [data-th]'), null, { timeout: 12000 }).catch(() => bad.push(k + ' pictures'));
    const L0 = s.tb.L; await p.click('.trw [data-h="0"]'); await p.click('.trw [data-h="4"]'); T(k + ' held', await n('.pcd.held') === 2); await p.click('.trw [data-h="4"]'); T(k + ' unheld', await n('.pcd.held') === 1); await p.click('.felt [data-h="4"]'); T(k + ' hold by card', await n('.pcd.held') === 2); T(k + ' button says 3', /بدّل 3 أوراق/.test(await txt('#sw')), await txt('#sw'));
    await p.reload(); await p.waitForSelector('#sw'); T(k + ' kept after reload', await n('.pcd.held') === 2);
    await p.click('#sw'); await p.waitForTimeout(900); s = await S(); T(k + ' swapped', s.tb.L[0] === L0[0] && s.tb.L[4] === L0[4] && [1, 2, 3].every(i => s.tb.L[i] !== L0[i]) && s.tb.ph === 'play', [L0, s.tb.L]); T(k + ' no second swap', await n('#sw') === 0 && await n('.trw [data-h]') === 0); T(k + ' map', await n('#tm canvas') > 0);
    await p.click('#jf'); await p.waitForTimeout(200); T(k + ' joker text', (await txt('.jk b')).length > 8); await p.click('[data-j="1"]'); s = await S(); T(k + ' joker on', s.tb.j.on === 1); const pts = await p.evaluate(() => TH[trate(S.tb.L)][1]); T(k + ' doubled', (await txt('.plq')).includes(String(pts * 2)), await txt('.plq'));
    // solving on the secret's own page counts here
    const first = s.tb.L[0]; await go('s-' + first); await p.waitForSelector('.inh'); T(k + ' badge on page', true); await p.click('#done'); await p.waitForTimeout(300); await go('table'); T(k + ' one won', await n('.pcd.won') === 1, await n('.pcd.won'));
    await go('home'); await p.waitForSelector('.felt.mini'); T(k + ' home hand', await n('.felt.mini .pcd') === 5 && /حللت 1 من 5/.test(await txt('.felt.mini')), await txt('.felt.mini')); await p.click('.felt.mini'); await p.waitForSelector('.trw');
    for (const i of [1, 2, 3, 4]) { await p.click(`.trw li:nth-child(${i + 1}) [data-ok]`); await p.waitForTimeout(120); } T(k + ' take shown', await n('#tk') === 1); await p.click('#tk'); await p.waitForTimeout(300); s = await S(); T(k + ' points', s.tp === pts * 2 && s.tn === 1 && Object.values(s.tw)[0] === 1 && !s.tb.L.length, [s.tp, s.tn, s.tw]); T(k + ' solved stay', Object.keys(s.done).length === 5); T(k + ' collection', await n('.tcol .got') === 1); T(k + ' board shows', (await txt('#tp')) === String(pts * 2)); T(k + ' new deal ready', await n('#dl') === 1);
    await p.click('#dl'); await p.waitForTimeout(300); for (let i = 0; i < 5; i++) await p.click(`.trw [data-h="${i}"]`); T(k + ' stand pat', /ثبّت/.test(await txt('#sw'))); await p.click('#sw'); await p.waitForTimeout(300); await p.click('#fo'); await p.waitForTimeout(200); s = await S(); T(k + ' fold', !s.tb.L.length && s.tp === pts * 2 && Object.keys(s.done).length === 5); T(k + ' plan gone', !('pl' in s) && !/خطة الجلسة/.test(await txt('body')));
    // no hand possible
    await p.evaluate(() => { D.E.forEach(e => { S.done[e.n] = 1; }); }); await p.click('#dl'); await p.waitForTimeout(200); T(k + ' all solved is handled', await n('#dl') === 1 && /لم يبق/.test(await txt('.toast')), await txt('.toast').catch(() => 0)); await p.evaluate(() => { S.done = {}; });
    } else {
    // --- lift
    await p.goto(U + '#words'); await p.waitForSelector('.bn');
    const F = await p.evaluate(() => FL.map(f => f[0])); T(k + ' 15 floors', F.length === 15);
    for (const f of F) { if (m) await p.click('.bb [data-lift]'); else { await go('home'); await p.click('.lby [data-lift]'); } await p.waitForSelector('.lift'); if (f === F[0]) T(k + ' lift lists all', await n('.lift .lbt a') === 15); const cr = await p.evaluate(() => cur || 'home'); await p.click(`.lift a[href="#${f}"]`); await p.waitForTimeout(260); const at = await p.evaluate(() => (location.hash.slice(1) || 'home')); if (at !== f) bad.push(`${k} lift ${f} -> ${at} from ${cr}`); else ok.push(k + ' lift ' + f); if (await n('.lift')) bad.push(k + ' lift stays ' + f); const lb = m ? await txt('#lfn') : await p.$eval('.sh [aria-current] i', e => e.textContent); if (lb !== await p.evaluate(f => FLB[f][1], f)) bad.push(`${k} label ${f} ${lb}`); }
    if (m) await p.click('.bb [data-lift]'); else { await go('home'); await p.click('.lby [data-lift]'); } await p.waitForSelector('.lift'); await p.keyboard.press('Escape'); T(k + ' esc closes', await n('.lift') === 0);
    await go('home'); await p.waitForTimeout(900); T(k + ' doors gone', await n('#drs') === 0); T(k + ' floors on home', await n('.fl') === 12, await n('.fl'));
    if (m) { await p.evaluate(() => document.querySelector('#f-glitches').scrollIntoView()); await p.waitForTimeout(400); T('m follows scroll', await txt('#lfn') === '7', await txt('#lfn')); }
    for (const f of await p.$$eval('.fl .flh a', e => e.map(x => x.getAttribute('href')))) { await go('home'); await p.click(`.fl .flh a[href="${f}"]`); await p.waitForTimeout(250); const h = await p.evaluate(() => location.hash); if (h !== f) bad.push(`${k} enter ${f} ${h}`); else ok.push(k + ' enter ' + f); }
    for (const w of [320, 344, 360, 412, 768, 1024, 1366, 1920]) { await p.setViewportSize({ width: w, height: 800 }); for (const h of ['home', 'table']) { await go(h); if (h === 'table' && await n('#dl')) { await p.click('#dl'); await p.waitForTimeout(200); } const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); T(`${k} overflow ${w} ${h}`, o <= 1, o); } }
    }
    await c.close();
  }).map(x => x.catch(e => bad.push(e.message.slice(0, 300)))));
  console.log('BAD', JSON.stringify(bad, null, 1), 'OK', ok.length); await b.close();
})();
