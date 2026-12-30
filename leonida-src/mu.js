// the user's own song: pick, auto-align, preview, save, survives reload, used by the intro, back to the app tune
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), ok = [], bad = [], T = (n, c) => (c ? ok : bad).push(n), U = 'http://localhost:8777/';
  const go = async (W, H, tag) => {
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 900, hasTouch: W < 900, deviceScaleFactor: W < 900 ? 2 : 1 }), p = await c.newPage(); p.on('pageerror', e => bad.push(tag + ' ' + e.message));
    await p.addInitScript(() => { window.__st = []; const f = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer.duration > 3) window.__st.push([+this.buffer.duration.toFixed(1), a[1] || 0, Math.max(...this.buffer.getChannelData(0).slice(44100 * 11, 44100 * 12)).toFixed(2), Math.max(...this.buffer.getChannelData(0).slice(44100 * 13, 44100 * 14)).toFixed(2)]); return f.apply(this, a); }; });
    await p.goto(U); await p.waitForFunction(() => !document.querySelector('#go').disabled); await p.click('.mus0'); await p.waitForTimeout(300); T(tag + ' opens from start', await p.isVisible('.musb')); await p.screenshot({ path: `shots/mu_${tag}0.png` });
    await p.setInputFiles('#mfl', 'shots/song.wav'); await p.waitForFunction(() => !document.querySelector('#own').hidden, null, { timeout: 9000 }); await p.waitForTimeout(200);
    const at = await p.textContent('#mft'); T(tag + ' auto start ' + at, ['0:17', '0:18'].includes(at)); await p.screenshot({ path: `shots/mu_${tag}1.png` });
    await p.click('[data-pl]'); await p.waitForTimeout(300); T(tag + ' preview', (await p.textContent('[data-pl]')).includes('أوقف')); await p.click('[data-pl]');
    await p.click('[data-ok]'); await p.waitForFunction(() => !document.querySelector('.musb')); await p.reload(); await p.waitForFunction(() => !document.querySelector('#go').disabled); await p.waitForTimeout(1500);
    await p.click('#go'); await p.waitForFunction(() => window.__st.length, null, { timeout: 9000 }); const s = await p.evaluate(() => window.__st[0]); T(tag + ' intro plays my song, drop on the title ' + s, s[0] === 18 && +s[2] < .2 && +s[3] > .5);
    await p.dispatchEvent('.sk', 'click'); await p.waitForTimeout(900); await p.evaluate(() => { location.hash = 'me'; }); await p.waitForTimeout(700); await p.click('#view [data-music]'); await p.waitForTimeout(1200); T(tag + ' remembers', (await p.textContent('#mnm')).includes('song.wav') && await p.getAttribute('[data-m=own]', 'aria-pressed') === 'true');
    await p.setInputFiles('#mfl', 'th.js'); await p.waitForTimeout(500); T(tag + ' bad file', (await p.textContent('#mnm')).includes('لا يُقرأ'));
    await p.click('[data-m=app]'); await p.click('[data-ok]'); await p.waitForTimeout(900); T(tag + ' back to app tune', await p.evaluate(() => __L.S.mus === 'app')); T(tag + ' overflow', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) < 1); await c.close();
  };
  await Promise.all([go(390, 844, 'm').catch(e => bad.push('m ' + e.message.slice(0, 200))), go(1280, 720, 'd').catch(e => bad.push('d ' + e.message.slice(0, 200)))]);
  console.log('BAD', bad, 'OK', ok.join(' | ')); await b.close();
})();
