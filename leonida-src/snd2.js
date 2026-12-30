// measures the sound that really leaves the app during the intro, and its sync with the title. node snd2.js case [port]
const { chromium } = require('playwright');
(async () => {
  const k = process.argv[2], pt = process.argv[3] || 8777, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: 300, height: 600 }, isMobile: true, hasTouch: true }), p = await c.newPage(), er = []; p.on('pageerror', e => er.push(e.message));
  await p.addInitScript(k => {
    window.__a = []; window.__s = []; window.__m = {}; const con = AudioNode.prototype.connect; let an;
    AudioNode.prototype.connect = function (d, ...r) { if (d instanceof AudioDestinationNode && !an && !(this.context instanceof OfflineAudioContext)) { an = this.context.createAnalyser(); an.fftSize = 2048; con.call(this, an); window.__c = this.context; } return con.call(this, d, ...r); };
    setInterval(() => { if (!an) return; const x = new Float32Array(2048); an.getFloatTimeDomainData(x); let q = 0; for (const v of x) q += v * v; window.__a.push([performance.now(), Math.sqrt(q / 2048)]); }, 100);
    const f = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer && this.buffer.duration > 3) window.__s.push({ at: a[0], from: a[1] || 0 }); return f.apply(this, a); };
    new MutationObserver(() => { const w = (s, n) => { if (!window.__m[n] && document.querySelector(s)) window.__m[n] = [performance.now(), window.__c ? window.__c.currentTime : 0]; }; w('.ia.on', 'ia'); w('.id.on', 'id'); }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    if (k === 'muted') localStorage.setItem('leonida.v1', JSON.stringify({ snd: 0 }));
    if (k === 'asleep') { let go = 0; const r = AudioContext.prototype.resume; setTimeout(() => { go = 1; }, 1e9); AudioContext.prototype.resume = function () { return window.__wake ? r.call(this) : new Promise(() => {}); }; const G = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'state').get; Object.defineProperty(BaseAudioContext.prototype, 'state', { get() { return !(this instanceof OfflineAudioContext) && !window.__wake ? 'suspended' : G.call(this); } }); }
  }, k);
  const s = await c.newCDPSession(p); if (k === 'slowcpu') await s.send('Emulation.setCPUThrottlingRate', { rate: 5 });
  if (k === 'slownet') { await s.send('Network.enable'); await s.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 250000, uploadThroughput: 100000 }); }
  let n = 0; if (k === 'late') await p.route('**/theme.mp3', async r => { await new Promise(x => setTimeout(x, 14000)); r.continue().catch(() => {}); }); if (k === 'fail1') await p.route('**/theme.mp3', r => n++ ? r.continue() : r.abort());
  await p.goto(`http://localhost:${pt}/`); await p.waitForFunction(() => !document.querySelector('#go').disabled, null, { timeout: 40000 }); await p.click('#go', { noWaitAfter: true });
  await p.waitForFunction(() => window.__m.ia || document.querySelector('.id.on'), null, { timeout: 30000 });
  if (k === 'muted') { await p.waitForTimeout(2500); await p.evaluate(() => document.querySelector('.sv').click()); } if (k === 'asleep') { await p.waitForTimeout(2500); await p.evaluate(() => { window.__wake = 1; document.querySelector('#intro').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }); }
  await p.waitForFunction(() => window.__m.id, null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const m = window.__m, t0 = (m.ia || m.id)[0], A = window.__a, f = A.find(x => x[0] > t0 - 500 && x[1] > .004), s = window.__s[window.__s.length - 1], q = (a, b) => { const L = A.filter(x => x[0] >= t0 + a * 1000 && x[0] < t0 + b * 1000); return L.length ? +(20 * Math.log10(L.reduce((z, x) => z + x[1], 0) / L.length + 1e-6)).toFixed(1) : null; }; return { first: f ? +((f[0] - t0) / 1000).toFixed(2) : 'لا صوت', db: { '0-1': q(0, 1), '1-2': q(1, 2), '3-5': q(3, 5), 'العنوان': m.id && m.ia ? q(12.6, 13.4) : null }, sync: s && m.id && m.ia ? +(m.id[1] - s.at + s.from - 13.7).toFixed(2) : null, n: window.__s.length, full: !!m.ia }; });
  console.log(k, '| أول صوت بعد', r.first, 'ث |', JSON.stringify(r.db), '| فرق الموسيقى عن الصورة', r.sync, 'ث | مرات التشغيل', r.n, '| فيلم كامل', r.full, er.join()); await b.close();
})();
