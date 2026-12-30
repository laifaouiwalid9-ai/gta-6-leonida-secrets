//@@sync
/* ---------- مزامنة التقدم بين الهاتف والحاسوب (خاصة بصاحب التطبيق وحده) ---------- */
const SK = ['done', 'fav', 'st', 'up', 'lv', 'ls', 'ch0', 'gl', 'gs', 'wr', 'wo', 'ev', 'pad', 'gv', 'tb', 'tp', 'tn', 'tw', 'sort', 'night', 'cp', 'lt', 'end', 'all'], MAPS = ['done', 'fav', 'st', 'up', 'lv', 'ls', 'ch0', 'gl', 'gs', 'wr', 'wo', 'ev', 'tw'];
const Sync = {
  ref: null, got: 0, busy: 0, again: 0, t: 0, st: '', j: '',
  pick() { const o = {}; SK.forEach(k => { if (S[k] !== undefined) o[k] = S[k]; }); o.st = Object.fromEntries(Object.entries(S.st || {}).filter(([, v]) => Object.keys(v).length)); return o; },
  put() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} },
  say(x) { this.st = x; const b = $('#syn'); if (b) b.textContent = this.txt(); },
  txt() { return { on: 'متزامن: ما تعلّمه هنا يظهر على كل أجهزتك.', go: 'جارٍ الحفظ…', off: 'التقدم محفوظ على هذا الجهاز. نزامنه حين يرجع الاتصال.' }[this.st] || 'التقدم محفوظ على هذا الجهاز.'; },
  async start() {
    this.j = JSON.stringify(this.pick()); if (!window.claude?.use) return; let db = null; try { db = await window.claude.use('db'); } catch (e) {} if (!db) return;
    try { this.ref = db.doc('state/main'); this.ref.onSnapshot(s => this.on(s), () => this.say('off')); } catch (e) { this.ref = null; }
  },
  /* تغيّر شيء محلياً */
  touch() { const j = JSON.stringify(this.pick()); if (j === this.j) return; this.j = j; S.dy = 1; S.m = Date.now(); this.put(); if (this.got) this.later(); },
  later(ms = 1200) { clearTimeout(this.t); this.t = setTimeout(() => this.push(), ms); },
  on(s) {
    if (!this.got && s.metadata && s.metadata.fromCache) return; const first = !this.got; this.got = 1; let r = null, m = 0;
    if (s.exists) { const d = s.data(); m = +d.m || 0; try { r = JSON.parse(d.j); } catch (e) { r = null; } }
    if (!r) { this.say('on'); if (this.has()) { S.dy = 1; this.later(200); } return; }
    if (m === S.syn) { if (S.dy) this.later(first ? 200 : 1200); else this.say('on'); return; }
    if (this.busy) return;
    if (S.dy || (first && !S.syn && this.has())) { this.merge(r, m); S.syn = m; S.dy = 1; this.after(); this.later(200); }
    else { SK.forEach(k => { if (r[k] !== undefined) S[k] = r[k]; else if (MAPS.includes(k)) S[k] = {}; }); S.syn = m; S.dy = 0; this.after(); this.say('on'); }
  },
  has() { const o = this.pick(); return MAPS.some(k => o[k] && Object.keys(o[k]).length); },
  merge(r, m) { SK.forEach(k => { if (!MAPS.includes(k)) { if (r[k] !== undefined && m > (S.m || 0)) S[k] = r[k]; return; } const a = S[k] || {}, b = r[k] || {}, o = { ...b, ...a }; if (k === 'lv' || k === 'tw') Object.keys(o).forEach(x => { o[x] = Math.max(a[x] || 0, b[x] || 0); }); if (k === 'st' || k === 'gs' || k === 'wo') Object.keys(o).forEach(x => { o[x] = { ...b[x], ...a[x] }; }); S[k] = o; }); },
  after() { this.j = JSON.stringify(this.pick()); this.put(); if (document.body.classList.contains('boot') || $('.film,.lb,.trn') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || cur === 'map') return; const y = scrollY; route(); scrollTo(0, y); },
  async push() {
    if (!this.ref || !this.got) return; if (this.busy) { this.again = 1; return; } this.busy = 1; this.say('go'); const m = Date.now(), j = JSON.stringify(this.pick());
    try { await this.ref.set({ m, j }); S.syn = m; if (JSON.stringify(this.pick()) === j) S.dy = 0; else this.again = 1; this.put(); this.say('on'); } catch (e) { this.say('off'); }
    this.busy = 0; if (this.again) { this.again = 0; this.later(400); }
  }
};
/* ---------- برنامج الحاسوب ---------- */
const Desk = {
  d: null, st: '', app: 0,
  icon() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), l = g.createLinearGradient(0, 0, 0, 256); [[0, '#1f6a50'], [.5, '#0f4131'], [1, '#071512']].forEach(([a, b]) => l.addColorStop(a, b)); g.beginPath(); g.roundRect ? g.roundRect(8, 8, 240, 240, 54) : g.rect(8, 8, 240, 240); g.clip(); g.fillStyle = l; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#e9bf78'; g.lineWidth = 3; for (let i = 0; i <= 14; i++) { const a = Math.PI + i * Math.PI / 14; g.beginPath(); g.moveTo(128 + Math.cos(a) * 58, 186 + Math.sin(a) * 58); g.lineTo(128 + Math.cos(a) * 170, 186 + Math.sin(a) * 170); g.stroke(); } g.fillStyle = '#071512'; g.fillRect(0, 186, 256, 70); g.fillStyle = '#e9bf78'; g.fillRect(0, 184, 256, 4); g.lineWidth = 8; g.strokeRect(16, 16, 224, 224);
    g.font = '400 118px Anton, Impact, sans-serif'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#071512'; g.strokeText('VI', 128, 168); const m = g.createLinearGradient(0, 70, 0, 170); m.addColorStop(0, '#fff6dc'); m.addColorStop(.6, '#e9bf78'); m.addColorStop(1, '#b57e3a'); g.fillStyle = m; g.fillText('VI', 128, 168); g.font = '700 40px "Reem Kufi", "IBM Plex Sans Arabic", sans-serif'; g.fillStyle = '#e9bf78'; g.fillText('أسرار', 128, 230); return c.toDataURL('image/png');
  },
  async start() {
    if (!window.claude?.use) return; try { this.d = await window.claude.use('desktop'); } catch (e) {} if (!this.d) return;
    if (this.d.fs) { this.app = 1; try { await document.fonts.load('400 118px Anton', 'VI'); await this.d.app.dock.setIcon(this.icon()); } catch (e) {} }
    try { this.st = await this.d.install.state(); } catch (e) {} this.show();
  },
  box() { return this.app || !['available', 'installed'].includes(this.st) ? '' : `<div class="dskb">${ic('full')}<div><h3>${this.st === 'installed' ? 'التطبيق مثبت على هذا الحاسوب' : 'ثبّته كبرنامج على حاسوبك'}</h3><p>نافذة وأيقونة خاصة به، وتقدمك ينتقل معك.</p></div><button class="btn hot sm" data-desk>${this.st === 'installed' ? 'افتح البرنامج' : 'ثبّت الآن'}</button></div>`; },
  show() { $$('#dsk,#dsk2').forEach(x => { x.innerHTML = this.box(); }); }
};
document.addEventListener('click', e => { if (!e.target.closest('[data-desk]') || !Desk.d) return; const I = Desk.d.install, f = Desk.st === 'installed' && I.open ? I.open() : I.request(); f.then(r => { if (r === 'installed') { Desk.st = r; Desk.show(); toast('يثبّت Claude البرنامج الآن'); } else if (r === 'failed' || r === 'unavailable') toast('لم يكتمل. جرّب من قائمة التطبيق داخل Claude'); }).catch(() => toast('لم يكتمل. جرّب من قائمة التطبيق داخل Claude')); });
//@@end
