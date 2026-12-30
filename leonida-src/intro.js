//@@theme
  /* موسيقى الدخولية تُفك قبل الضغط على ابدأ */
  gain: 1.4,
  load() { const go = () => Mus.load().then(b => { this.buf = b; }); return this.ld = go().catch(() => new Promise(r => setTimeout(r, 900)).then(go)).catch(() => {}); },
  /* الجهاز قد يبقي الصوت نائماً بعد اللمس: ننتظره قليلاً حتى تبدأ الصورة والموسيقى معاً */
  wake() { const c = this.on(); if (!c || c.state === 'running') return Promise.resolve(); return Promise.race([c.resume().catch(() => {}), new Promise(r => setTimeout(r, 900))]); },
  /* آيفون يسكت صوت الصفحات مع زر الصامت، إلا إذا قلنا له إنها موسيقى */
  loud() { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; else if (/iP(hone|ad|od)/.test(navigator.userAgent) && !this.el) { const n = 8820, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((x, i) => { b[o + i] = x.charCodeAt(0); }); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 44100, true); v.setUint32(28, 44100, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); const a = this.el = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' }))); a.loop = true; a.setAttribute('playsinline', ''); a.play().catch(() => {}); } } catch (e) {} },
  theme(from = 0) {
    const c = this.on(); if (!c || !this.buf || c.state !== 'running' || Math.min(18, this.buf.duration) - from < .4) return 0; if (this.bus) this.stop(); const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + .06, n = Math.min(18, this.buf.duration) - from; g.gain.setValueAtTime(this.gain, t); g.gain.setValueAtTime(this.gain, t + Math.max(.1, n - 1.6)); g.gain.linearRampToValueAtTime(.0001, t + n); s.buffer = this.buf; s.connect(g); g.connect(this.out); this.bus = g; s.start(t, from, n); return 60;
  },
//@@intro
/* ---------- الدخولية: إعلان سينمائي بلقطات اللعبة (120 ضربة في الدقيقة) ---------- */
const I3 = {
  p: null, port: () => innerWidth / innerHeight < .85,
  js: u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s); }),
  /* نجهّز الفيلم كاملاً قبل الضغط على ابدأ */
  load() {
    return this.p || (this.p = (async () => {
      const port = this.port(); if (!window.LEOFILM) await this.js('film.js'); const [A] = await Promise.all([window.LEOFILM.load('img/film/', port), document.fonts.load('700 200px "Reem Kufi"', 'أموال').catch(() => {})]);
      const h = document.createElement('div'); h.className = 'i3h'; const g = window.LEOFILM.make(h, A, ['أموال', 'أسلحة', 'سيارات', 'كنوز']); g.h = h; g.port = port; g.warm(); return g;
    })().catch(() => { this.p = null; return null; }));
  }
};
function runIntro() {
  return new Promise(async end => {
    const o = $('#intro'), wait = t => new Promise(r => setTimeout(r, t, null)); o.hidden = false; let tm = [], fin = false, raf;
    o.innerHTML = `<div class="flat"></div><div class="ia"><h2 class="ltr">${[...'LEONIDA'].map(x => `<span>${x}</span>`).join('')}</h2><p>الولاية التي تخفي كل شيء</p></div><div class="iv ltr">Vice City</div><div class="id"><h2><b class="ltr">GTA VI</b><span>أسرار ليونيدا</span></h2><p>${num(E.length)} ولوت، وكل خطوة بصورتها</p><p class="by">تصميم <b>وليد العيفاوي</b></p></div><button class="btn ghost sm sk">تخطي</button><button class="icb sv" aria-label="صوت الدخولية"></button>`;
    let [g] = await Promise.all([Promise.race([I3.load(), wait(9000)]), Promise.race([Snd.ld, wait(9000)]), Snd.wake()]); if (fin) return;
    if (g && g.port !== I3.port()) { g.dispose(); I3.p = null; g = await Promise.race([I3.load(), wait(4000)]); }
    const b0 = g ? 0 : 12.4, d0 = Snd.theme(b0), t0 = performance.now() + d0, at = (t, f) => tm.push(setTimeout(f, t * 1000 + d0)), rs = () => g && g.size();
    const done = () => { if (fin) return; fin = true; o.onpointerdown = null; if (Snd.ctx) Snd.ctx.onstatechange = null; tm.forEach(clearTimeout); Snd.stop(); ride('L', 1); setTimeout(() => { end(); o.classList.add('cut'); }, reduce ? 0 : 340); setTimeout(() => { cancelAnimationFrame(raf); removeEventListener('resize', rs); if (g) { g.dispose(); I3.p = null; } o.hidden = true; o.innerHTML = ''; o.className = 'intro'; }, reduce ? 60 : 420); };
    $('.sk', o).onclick = done;
    /* إذا تأخرت الموسيقى أو نام الصوت تدخل في الثانية الصحيحة، ولا تبقى الدخولية ساكتة */
    const sv = $('.sv', o), join = () => { if (!fin && S.snd && !Snd.bus) Snd.theme(b0 + (performance.now() - t0) / 1000 + .06); sv.innerHTML = ic(S.snd ? 'vol' : 'mute'); }, poke = () => { if (fin || !S.snd || Snd.bus && Snd.ctx.state === 'running') return; Snd.wake().then(join); };
    join(); Snd.ld.then(join); if (Snd.ctx) Snd.ctx.onstatechange = () => { if (Snd.ctx.state === 'running') join(); }; o.onpointerdown = poke;
    sv.onclick = () => { S.snd = S.snd ? 0 : 1; save(); if (S.snd) { Snd.loud(); Snd.wake().then(join); } else Snd.stop(); sv.innerHTML = ic(S.snd ? 'vol' : 'mute'); };
    if (!g) { o.classList.add('no3'); $('.id', o).classList.add('on'); at(5, done); return; }
    o.classList.toggle('po', g.port); o.prepend(g.h); g.size(); addEventListener('resize', rs); let last = 0, sum = 0, n = 0;
    const loop = now => { const t = (now - t0) / 1000; g.render(Math.max(0, t)); if (last && !document.hidden) { sum += now - last; if (++n === 16) { if (sum / n > 29) g.slow(); sum = n = 0; } } last = now; raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop);
    const on = (s, a, b) => { at(a, () => $(s, o).classList.add('on')); if (b) at(b, () => $(s, o).classList.add('bye')); }; on('.ia', .15, 1.85); on('.iv', 2.15, 3.8); on('.id', 13.7); at(18.2, done);
  });
}
//@@end
