//@@save
/* ---------- قارئ ملف الحفظ: قراءة فقط، على هذا الجهاز وحده. لا يُكتب في الملف شيء ولا يُرسل إلى أي مكان ---------- */
const SVR = (() => {
  const hx = s => Uint8Array.from(s.match(/../g), h => parseInt(h, 16)), bad = c => Object.assign(Error(c), { code: c });
  /* قيمتا التشفير ليستا في هذا الكود: يعطيهما المستخدم مرة واحدة من الملف المنشور، وتبقيان على جهازه */
  const kv = () => { if (window.LEO.svk) return window.LEO.svk; try { return JSON.parse(localStorage.getItem('leonida.k')); } catch (e) { return null; } };
  let K0, IV;
  let A = null;
  /* AES-256 بجداول محسوبة هنا: يعمل حتى لو فُتح التطبيق من ملف بلا خادم */
  const aes = () => {
    if (A) return A; const kk = kv(); if (!kk) throw bad('need'); K0 = hx(kk[0]); IV = hx(kk[1]); const sb = new Uint8Array(256), T = [0, 1, 2, 3].map(() => new Uint32Array(256)), rl = (x, n) => (x << n | x >> 8 - n) & 255; let p = 1, q = 1;
    do { p = (p ^ p << 1 ^ (p & 128 ? 0x11b : 0)) & 255; q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 255; if (q & 128) q ^= 9; sb[p] = (q ^ rl(q, 1) ^ rl(q, 2) ^ rl(q, 3) ^ rl(q, 4) ^ 99) & 255; } while (p !== 1); sb[0] = 99;
    for (let i = 0; i < 256; i++) { const s = sb[i], d = (s << 1 ^ (s & 128 ? 0x11b : 0)) & 255, t = (d << 24 | s << 16 | s << 8 | (d ^ s)) >>> 0; T[0][i] = t; T[1][i] = (t >>> 8 | t << 24) >>> 0; T[2][i] = (t >>> 16 | t << 16) >>> 0; T[3][i] = (t >>> 24 | t << 8) >>> 0; }
    const w = new Uint32Array(60), v = new DataView(K0.buffer), sw = t => (sb[t >>> 24] << 24 | sb[t >>> 16 & 255] << 16 | sb[t >>> 8 & 255] << 8 | sb[t & 255]) >>> 0; for (let i = 0; i < 8; i++) w[i] = v.getUint32(i * 4);
    for (let i = 8, rc = 1; i < 60; i++) { let t = w[i - 1]; if (i % 8 === 0) { t = (sw((t << 8 | t >>> 24) >>> 0) ^ rc << 24) >>> 0; rc = (rc << 1 ^ (rc & 128 ? 0x11b : 0)) & 255; } else if (i % 8 === 4) t = sw(t); w[i] = (w[i - 8] ^ t) >>> 0; }
    return A = { sb, T, w };
  };
  const ctr = d => {
    const { sb, T: [T0, T1, T2, T3], w } = aes(), o = new Uint8Array(d.length), c = new DataView(IV.buffer), n = [0, 4, 8, 12].map(i => c.getUint32(i)); let [c0, c1, c2, c3] = n;
    for (let i = 0; i < d.length; i += 16) {
      let a = c0 ^ w[0], b = c1 ^ w[1], e = c2 ^ w[2], f = c3 ^ w[3], k = 4;
      for (let r = 0; r < 13; r++, k += 4) { const x = T0[a >>> 24] ^ T1[b >>> 16 & 255] ^ T2[e >>> 8 & 255] ^ T3[f & 255] ^ w[k], y = T0[b >>> 24] ^ T1[e >>> 16 & 255] ^ T2[f >>> 8 & 255] ^ T3[a & 255] ^ w[k + 1], z = T0[e >>> 24] ^ T1[f >>> 16 & 255] ^ T2[a >>> 8 & 255] ^ T3[b & 255] ^ w[k + 2]; f = T0[f >>> 24] ^ T1[a >>> 16 & 255] ^ T2[b >>> 8 & 255] ^ T3[e & 255] ^ w[k + 3]; a = x; b = y; e = z; }
      const R = [[a, b, e, f], [b, e, f, a], [e, f, a, b], [f, a, b, e]];
      for (let j = 0; j < 4; j++) { const g = R[j], v = (sb[g[0] >>> 24] << 24 | sb[g[1] >>> 16 & 255] << 16 | sb[g[2] >>> 8 & 255] << 8 | sb[g[3] & 255]) ^ w[56 + j]; for (let m = 0; m < 4 && i + j * 4 + m < d.length; m++) o[i + j * 4 + m] = d[i + j * 4 + m] ^ v >>> 24 - m * 8 & 255; }
      c3 = c3 + 1 >>> 0; if (!c3) { c2 = c2 + 1 >>> 0; if (!c2) { c1 = c1 + 1 >>> 0; if (!c1) c0 = c0 + 1 >>> 0; } }
    }
    return o;
  };
  const lz4 = (s, N) => {
    const o = new Uint8Array(N); let i = 0, p = 0; const n = s.length;
    while (i < n) {
      const t = s[i++]; let l = t >> 4, b; if (l === 15) do { b = s[i++]; l += b; } while (b === 255);
      if (p + l > N || i + l > n) throw bad('cut'); o.set(s.subarray(i, i + l), p); i += l; p += l; if (i >= n) break;
      const f = s[i] | s[i + 1] << 8; i += 2; let m = t & 15; if (m === 15) do { b = s[i++]; m += b; } while (b === 255); m += 4;
      if (!f || f > p || p + m > N) throw bad('cut'); for (let k = p - f, e = p + m; p < e;) o[p++] = o[k++];
    }
    if (p !== N) throw bad('cut'); return o;
  };
  const is = (u, m) => u.length > 16 && [...m].every((c, i) => u[i] === c.charCodeAt(0));
  /* رأس الملف واضح بلا تشفير: الخانة والوقت والنسبة */
  const head = u => {
    if (!is(u, 'ASAV') || u.length < 0x190) throw bad('not'); const v = new DataView(u.buffer, u.byteOffset, u.byteLength), g = o => v.getUint32(o, true); if (g(8) !== 1) throw bad('kind');
    return { fl: g(16), clear: g(24), dec: g(28), t: g(32) + g(36) * 4294967296, s: [...u.subarray(0x128, 0x138)].filter(x => x > 31 && x < 127).map(x => String.fromCharCode(x)).join(''), p: v.getFloat32(0x158, true), end: g(0x168) };
  };
  const open = u => {
    const h = head(u), end = h.end > 0x190 && h.end <= u.length ? h.end : 0; if (!end || h.clear < 0x171 || h.clear > end) throw bad('cut');
    const c = u.subarray(0x170, end - (h.fl & 0x180 ? 32 : 0)), p = h.fl & 0x80 ? ctr(c) : c, j = lz4(p.subarray(0, h.clear - 0x170), h.dec - 0x170); if (!is(j, 'JSAV')) throw bad('key');
    const v = new DataView(j.buffer), n = v.getUint32(8, true) + v.getUint32(12, true), S = new Map(), td = new TextDecoder(); for (let i = 0; i < n; i++) { const o = 16 + 20 * i; S.set(v.getUint32(o, true), [v.getUint32(o + 12, true), v.getUint32(o + 16, true)]); }
    return { h, text: k => { const e = S.get(k); return e ? td.decode(j.subarray(e[0], e[0] + e[1])) : ''; } };
  };
  /* كل الأرقام المكتوبة في قسم، بأي شكل كتبتها اللعبة: موجب أو سالب أو 0x */
  const nums = (t, want) => { const o = new Set(), R = /(\$?)(0x[0-9a-fA-F]{1,8}|-?\d{4,10})(?![\d.])/g; let m; while ((m = R.exec(t))) { if (m[1]) continue; const n = Number(m[2]) >>> 0; if (want.has(n)) o.add(n); } return o; };
  const id = v => v && typeof v === 'object' ? parseInt(v.$data, 16) >>> 0 : v >>> 0, data = x => Array.isArray(x) ? x : x && x.$data || [];
  const CODE = '$0x7a47cb05', key = n => '$0x' + n.toString(16).padStart(8, '0');
  const read = u => {
    const f = open(u), M = window.LEO.sv, H = s => parseInt(s, 16) >>> 0, any = (L, S) => L.some(x => S.has(H(x))), r = { t: f.h.t, p: Math.round(f.h.p * 10) / 10, s: f.h.s, c: 0, end: 0, e: [], w: [], k: [], h: [], g: [] };
    const want = new Set([...Object.values(M.e), ...Object.values(M.w).flat(), ...Object.values(M.p), ...Object.values(M.h)].flat().map(H)), inv = f.text(0xd3f59a5e); if (!inv) throw bad('cut'); const own = nums(inv, want);
    const rec = nums(f.text(0x5299e475), new Set(Object.values(M.r).flat().map(H)));
    r.e = [...Object.keys(M.e).filter(n => any(M.e[n], own)), ...Object.keys(M.r).filter(n => any(M.r[n], rec))].map(Number); r.w = Object.keys(M.w).filter(k => M.w[k].every(g => any(g, own))); r.k = Object.keys(M.p).filter(k => any(M.p[k], own)); r.h = Object.keys(M.h).filter(k => any(M.h[k], own));
    try { const T = new Set((JSON.parse(f.text(0x8496351d))[CODE][key(0x8496351d)]['$0x87fcfc4b'] || []).map(x => id(x['$0x964561c1']))), a = Object.keys(M.ch).filter(c => T.has(H(M.ch[c]))).map(Number), d = Object.keys(M.cd).filter(c => T.has(H(M.cd[c]))).map(Number); r.c = a.length ? Math.max(...a) : d.length ? Math.min(5, Math.max(...d) + 1) : 0; } catch (e) {}
    const U = new Map(); for (const s of [0x6df5d2cf, 0x7f587594, 0x038b7dfc, 0x84ca8078]) try { const o = JSON.parse(f.text(s))[CODE][key(s)], a = data(o['$0xc17a88eb']), b = data(o['$0xd681b464']); a.forEach((x, i) => U.set(x >>> 0, +b[i])); } catch (e) {}
    r.g = Object.keys(M.c).filter(n => (U.get(H(M.c[n])) || 0) & 2); r.end = (U.get(0xca39875f) || 0) === 15 ? 1 : 0; return r;
  };
  /* نقرأ السطرين نصاً. الملف لا يُشغَّل */
  const learn = t => { const g = (n, l) => (new RegExp('^' + n + '\\s*=\\s*bytes\\.fromhex\\(\\s*"([0-9a-fA-F]{' + l + '})"', 'm').exec(t) || [])[1], a = g('SAVE_KEY', 64), b = g('INITIAL_COUNTER', 32); if (!a || !b) return false; localStorage.setItem('leonida.k', JSON.stringify([a, b])); A = null; return true; };
  return { read, head, open, learn, need: () => !kv() };
})();
/* ما يعرفه ملف الحفظ، جاهزاً للسؤال السريع */
const SV = { at: -1, x: null, get() { const v = S.sv; if (!this.x || this.at !== (v ? v.at : 0)) { this.at = v ? v.at : 0; this.x = Object.fromEntries(['e', 'w', 'k', 'h', 'g'].map(k => [k, new Set(v && v[k] || [])])); } return this.x; }, has(k, i) { return this.get()[k].has(i); } };
/* ---------- المتابعة المباشرة ---------- */
const Live = {
  fs: null, root: null, tm: 0, busy: 0, last: '', on: 0, err: '',
  /* مجلد الحفظ على هذا الجهاز: برنامج الحاسوب يعطينا قراءته */
  near() {
    const a = window.leoApp; if (a) return { fs: a, ok: async () => true, roots: a.roots, pick: a.pick };
    /*@claude*/ const f = Desk.d && Desk.d.fs; if (f) return { ask: 1, ok: async () => await Desk.d.permissions.state('full-access').catch(() => '') === 'granted', fs: { ls: async p => (await f.readdir(p)).map(x => ({ name: x.name, dir: x.isDirectory, node: p + '/' + x.name })), stat: async p => { const s = await f.stat(p); return { m: s.mtimeMs, z: s.size }; }, read: p => f.readFile(p) }, roots: async () => { const o = []; for (const [, p] of window.LEO.svp) { const d = p.replace('%LOCALAPPDATA%', '~/AppData/Local').replace('%APPDATA%', '~/AppData/Roaming').replace(/\\/g, '/'); if (await f.exists(d)) o.push(d); } return o; } }; /*@*/
    return null;
  },
  /* مجلد اختاره المستخدم في Chrome أو Edge */
  pickFs: { ls: async h => { const o = []; for await (const [name, node] of h.entries()) o.push({ name, dir: node.kind === 'directory', node }); return o; }, stat: async h => { const f = await h.getFile(); return { m: f.lastModified, z: f.size }; }, read: async h => new Uint8Array(await (await h.getFile()).arrayBuffer()) },
  /* نبحث عن خانات الحفظ وحدها: SARC0000 حتى SARC0015، وآخر نسخة من كل خانة */
  async find(fs, root) {
    const out = []; let n = 0;
    const go = async (node, dep, slot) => {
      if (dep > 9 || n > 4000) return; const L = await fs.ls(node), V = L.filter(x => x.dir && /^v\d+$/.test(x.name)).sort((a, b) => b.name.slice(1) - a.name.slice(1));
      if (slot && V.length) { for (const v of V.slice(0, 3)) { const f = (await fs.ls(v.node)).find(x => !x.dir && x.name === '0'); if (f) return void out.push({ slot, node: f.node }); } return; }
      for (const x of L) { n++; const m = /^(SARC\d{4})/.exec(x.name); if (x.dir) { if (!/^(storage|cache|shaders?|logs?|mods?|Player|Settings)/i.test(x.name)) await go(x.node, dep + 1, m ? m[1] : slot); } else if (m || slot && /^(0|memory\.dat)$/.test(x.name)) out.push({ slot: m ? m[1] : slot, node: x.node }); }
    };
    await go(root, 0, ''); for (const x of out) Object.assign(x, await fs.stat(x.node)); return out.sort((a, b) => b.m - a.m);
  },
  /* أحدث حفظ يُقرأ. إذا كانت اللعبة تكتبه الآن نرجع إليه بعد ثوانٍ */
  async tick(force) {
    if (this.busy || !this.fs) return; this.busy = 1;
    try { const L = await this.find(this.fs, this.root); if (!L.length) throw Object.assign(Error(), { code: 'none' }); const k = L[0].slot + '|' + L[0].m + '|' + L[0].z; if (k !== this.last || force) { let er; for (const x of L.slice(0, 4)) try { const r = SVR.read(await this.fs.read(x.node)); this.last = k; this.err = ''; saveTake(r, 1); er = 0; break; } catch (e) { er = e; } if (er) throw er; } }
    catch (e) { this.err = e.code || 'x'; if (force) throw e; } finally { this.busy = 0; }
  },
  run(fs, root) { this.fs = fs; this.root = root; this.on = 1; clearInterval(this.tm); this.tm = setInterval(() => this.tick().catch(() => {}), 5000); return this.tick(1); },
  stop() { clearInterval(this.tm); this.on = 0; this.fs = null; this.last = ''; },
  db(m, f) { return new Promise((ok, no) => { const r = indexedDB.open('leonida-save', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction('k', m), q = f(t.objectStore('k')); t.oncomplete = () => { r.result.close(); ok(q.result); }; t.onerror = () => no(t.error); }; }); },
  /* يرجع إلى المتابعة وحده حين تفتح التطبيق من جديد */
  async back() {
    if (!S.svl) return; if (S.svl === 'desk') { let n; for (let i = 0; i < 20 && !(n = this.near()); i++) await new Promise(r => setTimeout(r, 500)); if (!n || !await n.ok()) return; return this.run(n.fs, S.svp).then(saveDraw, saveDraw); }
    const h = await this.db('readonly', s => s.get('dir')).catch(() => null); if (!h) return; this.wait = h; if (await h.queryPermission({ mode: 'read' }) === 'granted') return this.run(this.pickFs, h).then(saveDraw, saveDraw); saveDraw();
  }
};
const saveDraw = () => { if (cur === 'save') { const y = scrollY; route(); scrollTo(0, y); } };
/* نتيجة القراءة تدخل في التقدم. ما علّمته بيدك يبقى كما هو */
function saveTake(r, live) {
  const o = S.sv, was = o ? new Set(o.e) : null, add = was ? r.e.filter(n => !was.has(n) && !S.done[n]).length : 0; S.sv = { ...r, at: Date.now() }; if (r.end) { S.cp = 6; S.end = 1; if (!S.all) S.all = S.sva = 1; } else { if (r.c) S.cp = r.c; S.lt = 0; if (S.sva) { S.all = 0; S.sva = 0; } if (o && o.end) S.end = 0; }
  save(); if (add) { Snd.hit(); toast(add === 1 ? 'سر جديد وصل من حفظك' : add === 2 ? 'سرّان جديدان وصلا من حفظك' : `${num(add)} وصلت من حفظك`); }
  if (live && o && !add && o.t === r.t) return; if (document.body.classList.contains('boot') || $('.film,.lb,.trn,.lift') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || cur === 'map') return; const y = scrollY; route(); scrollTo(0, y);
}
/* كود غش مفتوح: علّمته بيدك، أو وجدناه مفتوحاً في الحفظ */
const cho = n => !!(S.ch0 && S.ch0[n]) || SV.has('g', n);
const SVE = { need: 'اختر ملف المفتاح أولاً، في الخطوة 1.', not: 'هذا ليس ملف حفظ GTA VI. اختر المجلد saves كاملاً.', kind: 'هذا ملف إعدادات وليس حفظاً. اختر المجلد saves كاملاً.', cut: 'الملف ناقص أو تكتبه اللعبة الآن. احفظ من جديد ثم أعد المحاولة.', key: 'هذه نسخة لا نعرف قراءتها بعد.', none: 'لا يوجد حفظ في هذا المجلد. اختر المجلد الذي فيه SARC0000 أو الذي فوقه.', x: 'تعذرت القراءة. جرّب المجلد saves كاملاً.' };
const svAgo = t => { const m = Math.round((Date.now() / 1000 - t) / 60); return m < 1 ? 'الآن' : m < 60 ? `قبل ${m} دقيقة` : m < 1440 ? `قبل ${Math.round(m / 60)} ساعة` : `قبل ${Math.round(m / 1440)} يوم`; };
const svIn = () => { try { return window.self !== window.top; } catch (e) { return true; } };
/* شريط الحفظ في الرئيسية */
/* في الهاتف: الحفظ يبقى في الحاسوب، فلا مجلد هنا */
const DROID = /LeonidaAndroid|iP(hone|od)|Android.*Mobile/.test(navigator.userAgent); if (DROID) document.documentElement.classList.add('droid');
const phN = () => {
    /*@claude*/ if (window.claude) return 'افتح هذا الرابط في الحاسوب واربط حفظك هناك. كل ما يعرفه التطبيق من حفظك يصل إلى هاتفك وحده.'; /*@*/
  return 'حفظك في الحاسوب؟ انقل ملف الحفظ إلى الهاتف، ثم اختره بزر «ملف واحد». المتابعة المباشرة في برنامج Windows.'; };
const saveHm = () => { const v = S.sv; if (DROID && !v) return ''; return v ? `<a class="svs on" href="#save">${ic('save')}<span><b>${Live.on ? 'حفظك متصل مباشرة' : 'حفظك'}</b><small>${v.end ? 'أنهيت القصة' : v.c ? `الفصل ${v.c}` : ''}${v.p ? `، ${v.p}%` : ''}. آخر حفظ ${svAgo(v.t)}</small></span>${ic('next')}</a>` : `<a class="svs" href="#save">${ic('save')}<span><b>اربط حفظك</b><small>التطبيق يعرف وحده أين وصلت، وماذا أكملت، وماذا بقي لك</small></span>${ic('next')}</a>`; };
function saveP() {
  const v = S.sv, M = window.LEO.sv, auto = new Set([...Object.keys(M.e), ...Object.keys(M.r)].map(Number)), nr = Live.near(), desk = !!nr, pick = !desk && !DROID && !!window.showDirectoryPicker && !svIn(), dn = E.filter(e => SV.has('e', e.n)), open = v ? E.filter(e => auto.has(e.n) && !st(e) && !sealed(e) && !lost(e) && e.cn <= S.cp).sort((a, b) => a.d - b.d || a.n - b.n) : [], later = v ? E.filter(e => !st(e) && !sealed(e) && e.cn > S.cp).length : 0, mis = v ? E.filter(e => e.miss && !st(e) && !lost(e) && e.cn <= S.cp && !sealed(e)) : [];
  const row = (a, b, c) => `<div><b class="ltr">${a}</b><span>${b}</span><small>${c}</small></div>`;
  const sn = n => n === 1 ? 'سر واحد' : n === 2 ? 'سرّان' : num(n);
  const kst = SVR.need() ? `<div class="svw svk"><h3>الخطوة 1: ملف المفتاح</h3><p>اللعبة تقفل ملف الحفظ، والمفتاح ليس داخل هذا التطبيق. نزّل الملف <bdi>gta6_save_tool.py</bdi> من <a href="https://github.com/alfizari/GTA-6-Save-decrypt" target="_blank" rel="noopener">صفحة صاحبه على GitHub</a> ثم اختره هنا. نقرأ منه سطرين ولا نشغّله. مرة واحدة فقط.</p><button class="btn hot" data-sv="key">${ic('lock')}اختر ملف المفتاح</button></div>` : '';
  const way = `<section class="sec"><div class="hd"><div><h2>${v ? 'غيّر الملف أو حدّثه' : 'اربطه مرة واحدة'}</h2><p>نقرأ فقط. لا نكتب في ملفك شيئاً، ولا يخرج من جهازك.</p></div></div>
  ${kst}
  ${desk ? `<div class="svw"><h3>متابعة مباشرة</h3><p>نجد مجلد الحفظ وحدنا ونتبعه: كلما حفظت في اللعبة تغيّر التطبيق.${nr.ask ? ' ستُسأل مرة واحدة عن إذن الملفات، ونستعمله لقراءة مجلد الحفظ فقط.' : ''}</p><div class="row"><button class="btn hot" data-sv="desk">${ic('save')}اربط حفظي الآن</button>${nr.pick ? `<button class="btn" data-sv="own">مجلد آخر</button>` : ''}</div></div>` : ''}
  ${pick ? `<div class="svw"><h3>متابعة مباشرة من المتصفح</h3><p>اختر المجلد <bdi>saves</bdi> مرة واحدة، ثم يتبعك التطبيق وحده. إذا رفض المتصفح المجلد لأنه داخل AppData، فاستعمل برنامج الحاسوب: يقرأه مباشرة.</p><button class="btn hot" data-sv="dir">${ic('save')}${Live.wait && !Live.on ? 'أكمل المتابعة' : 'اختر المجلد'}</button></div>` : ''}
  ${DROID ? `<p class="note">${phN()}</p>` : ''}<div class="svw"><h3>قراءة مرة واحدة</h3><p class="sdf">اختر المجلد <bdi>saves</bdi>. نأخذ أحدث حفظ فيه. بعد كل جلسة لعب اختره من جديد.</p><div class="row"><button class="btn${desk || pick ? '' : ' hot'}" data-sv="files">${ic('bag')}اختر مجلد saves</button><button class="btn" data-sv="one">ملف واحد</button></div></div>
  <input type="file" id="svk" accept=".py,.txt" hidden><input type="file" id="svd" webkitdirectory hidden><input type="file" id="svf" multiple hidden><p class="svm" id="svm" role="status"></p>
  <h3 class="fh">أين يوجد المجلد</h3><div class="pths">${window.LEO.svp.map(([a, p]) => `<button data-copy="${esc(p)}"><b>${bi0(a)}</b><code class="ltr">${esc(p)}</code>${ic('copy')}</button>`).join('')}</div><p class="note">الصق المسار في شريط العنوان داخل نافذة اختيار المجلد. المجلد المطلوب اسمه saves، وهو داخل data ثم 7952987A.</p></section>`;
  V.innerHTML = `${bn('', 'حفظك', v ? 'التطبيق يتبع ملف حفظك.' : 'اربط ملف الحفظ، والتطبيق يعرف وحده أين وصلت وماذا بقي لك.')}<div class="wrap svp">
  ${v ? `<section class="svc${Live.on ? ' live' : ''}"><p class="svl"><i></i>${Live.on ? 'متصل مباشرة' : S.svl ? 'غير متصل الآن' : 'قراءة مرة واحدة'}</p><h2>${v.end ? 'أنهيت القصة' : v.c ? `أنت في الفصل ${v.c}` : 'قرأنا حفظك'}</h2><p>آخر حفظ ${svAgo(v.t)}${v.p ? `. اللعبة ${v.p}%` : ''}</p>
  <div class="svn">${row(dn.length, 'سراً أكملته', `من ${auto.size} يعرفها الملف`)}${row(v.w.length, 'قطعة نادرة', `من ${Object.keys(M.w).length}`)}${row(v.k.length, 'قطعة من الأطقم', `من ${Object.keys(M.p).length}`)}${row(v.g.length, 'كود غش مفتوح', `من ${Object.keys(M.c).length}`)}</div>
  ${!Live.on && Live.wait ? `<button class="btn hot" data-sv="dir">أكمل المتابعة المباشرة</button>` : ''}</section>` : ''}
  ${v ? '' : way}
  ${mis.length ? `<section class="sec"><div class="hd"><div><h2>خذها قبل أن تكمل القصة</h2><p>${sn(mis.length)}. قد يضيع إذا تقدمت في القصة</p></div></div><div class="rail">${mis.slice(0, 14).map(card).join('')}</div></section>` : ''}
  ${open.length ? `<section class="sec"><div class="hd"><div><h2>بقي لك، وتقدر عليه الآن</h2><p>${sn(open.length)}. لا يحتاج فصلاً قادماً</p></div></div><div class="rail">${open.slice(0, 18).map(card).join('')}</div></section>` : ''}
  ${v && later ? `<p class="note svz">${ic('shield')}ينتظر فصلاً لم تصل إليه: ${sn(later)}. رقم الفصل مكتوب على كل بطاقة، وما يحرق القصة مخفي.</p>` : ''}
  ${dn.length ? `<section class="sec"><div class="hd"><div><h2>أكملته حسب حفظك</h2><p>وجدنا الجائزة نفسها عندك</p></div></div><div class="rail">${dn.slice(0, 24).map(card).join('')}</div></section>` : ''}
  ${v ? way : ''}
  <section class="sec"><h2>ماذا يعرف الملف؟</h2><dl class="bgs"><div><dt>يعرف وحده</dt><dd>${num(auto.size)} جائزتها سلاح أو سيارة أو مهمة باسمها، والملابس النادرة، وقطع الأطقم، وأكواد الغش المفتوحة، وفصلك في القصة.</dd></div><div><dt>تعلّمه بيدك</dt><dd>${num(E.length - auto.size)} لا تترك شيئاً باسمها: نقود، لقاءات، مشاهد. وكذلك سيارة أخذتها ثم بعتها.</dd></div></dl>${v ? `<button class="btn sm" data-sv="off">افصل الحفظ</button>` : ''}</section></div>`;
  const say = t => { const m = $('#svm'); if (m) m.textContent = t; }, fail = e => say(e && e.name === 'AbortError' ? '' : SVE[e && e.code] || SVE.x), got = async F => {
    say('جارٍ القراءة…'); const L = [...F].map(f => { const p = f.webkitRelativePath || f.name, m = /(SARC\d{4})[^/]*(?:\/v(\d+))?\/(?:0|memory\.dat)$/.exec(p) || /(?:^|\/)(SARC\d{4})[^/]*$/.exec(p); return { f, ok: !!m, v: m ? +m[2] || 0 : 0, m: f.lastModified }; }), C = L.some(x => x.ok) ? L.filter(x => x.ok) : L.length < 40 ? L : []; if (!C.length) return fail({ code: 'none' });
    C.sort((a, b) => b.m - a.m || b.v - a.v); let er; for (const x of C.slice(0, 12)) try { const r = SVR.read(new Uint8Array(await x.f.arrayBuffer())); Live.stop(); S.svl = ''; saveTake(r); toast('قرأنا حفظك'); return saveDraw(); } catch (e) { if (!er || er.code === 'not') er = e; } fail(er); };
  $('#svk').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (f.size < 400000 && SVR.learn(await f.text())) { toast('حفظنا المفتاح على جهازك'); saveDraw(); } else say('ليس هذا الملف. نزّل gta6_save_tool.py من الرابط واختره.'); };
  $('#svd').onchange = $('#svf').onchange = e => { const F = [...e.target.files]; e.target.value = ''; if (F.length) got(F); };
  $('.svp').onclick = async e => {
    const b = e.target.closest('[data-sv]'); if (!b) return; const k = b.dataset.sv;
    if (k === 'key') return $('#svk').click(); if (SVR.need() && k !== 'off') { say(SVE.need); return $('.svk').scrollIntoView({ block: 'center' }); } if (k === 'files') return $('#svd').click(); if (k === 'one') return $('#svf').click();
    if (k === 'off') { Live.stop(); Live.wait = null; Live.db('readwrite', s => s.delete('dir')).catch(() => {}); delete S.sv; S.svl = ''; if (S.sva) { S.all = 0; S.sva = 0; } save(); toast('فصلنا الحفظ. ما علّمته بيدك بقي كما هو'); return saveDraw(); }
    if (k === 'dir') try { let h = Live.on ? null : Live.wait; if (h && await h.requestPermission({ mode: 'read' }) !== 'granted') h = null; if (!h) h = await window.showDirectoryPicker({ id: 'leonida', mode: 'read' }); say('جارٍ البحث…'); await Live.run(Live.pickFs, h); S.svl = 'dir'; save(); Live.wait = h; await Live.db('readwrite', s => s.put(h, 'dir')).catch(() => {}); toast('المتابعة المباشرة تعمل'); saveDraw(); } catch (x) { Live.stop(); fail(x); }
    if (k === 'desk' || k === 'own') try { say('جارٍ البحث…'); const n = Live.near(), L = k === 'own' ? [await n.pick()] : await n.roots(); if (k === 'own' && !L[0]) return say(''); let ok = 0, er = { code: 'none' }; for (const d of L) try { await Live.run(n.fs, d); S.svl = 'desk'; S.svp = d; ok = 1; break; } catch (x) { Live.stop(); er = x; } if (!ok) return k === 'desk' && !L.length && n.pick ? say('لم نجد مجلد الحفظ في الأماكن المعروفة. اضغط «مجلد آخر» واختره.') : fail(er); save(); toast('المتابعة المباشرة تعمل'); saveDraw(); } catch (x) { Live.stop(); /^EPERM/.test(x && x.message) ? say('لم تعطِ إذن الملفات. اختر المجلد بيدك من الأسفل.') : fail(x); }
  };
}
//@@end
