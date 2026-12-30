'use strict';
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bi0 = s => esc(s).replace(/(?:&#39;)?[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9’&;#.,:!?'+\/\- ]*[A-Za-zÀ-ÿ0-9$!?]|[A-Za-zÀ-ÿ]/g, m => /[A-Za-zÀ-ÿ]{2}|^[A-Z]$/.test(m.replace(/&[a-z]+;|&#\d+;/g, '')) ? `<bdi>${m}</bdi>` : m);
/* كل زر في أي شرح يظهر بزر الجهاز الذي اختاره اللاعب: PS5 أو Xbox. △ أو [△] أو «△ أو Y» كلها زر واحد */
const pkey = k => (S.pad === 'xb' ? window.LEO.btn : S.pad === 'kb' ? window.LEO.btnkb : window.LEO.btnps)[k] || k;
/* على الكيبورد لا توجد عصا: اليسرى WASD واليمنى الفأرة */
const nost = t => S.pad !== 'kb' ? t : String(t ?? '').replace(/العصوين معاً /g, '').replace(/(?:the )?left stick/gi, 'WASD').replace(/العصا اليسرى/g, 'أزرار WASD').replace(/(?:the )?right stick/gi, 'the mouse').replace(/العصا اليمنى/g, 'الفأرة').replace(/العصا(?!ب)/g, 'أزرار WASD').replace(/\bthe stick\b/gi, 'WASD').replace(/\bD-pad\b/gi, 'arrow keys').replace(/\[?△\]?(?: \/ Y)?(?= (?:مرتين عند النزول|قرب السيارة|twice when you get out|next to the car))/g, '[CAR]').replace(/\[R1\](?= (?:حتى تصل إلى Progress|until you reach Progress))/g, '[TAB]');
const btok = t => String(t ?? '').replace(/\[?([△□○✕])\]?\s*(?:أو|or|\/)\s*[ABXY](?![A-Za-z])/g, '[$1]').replace(/(^|[^A-Za-z])X\/A(?![A-Za-z])/g, '$1[✕]').replace(/([LR][123]) ?\/ ?[LR][BTS](?![A-Za-z])/g, '$1').replace(/(^|[^\[])([△□○✕])/g, '$1[$2]').replace(/(^|[^\[])([△□○✕])/g, '$1[$2]').replace(/(^|[^A-Za-z0-9\[])([LR][123])(?![A-Za-z0-9\]])/g, '$1[$2]');
const bi = t => { const k = btok(nost(t)); return k.indexOf('[') < 0 ? bi0(k) : bi0(k.replace(/\[([^\]]{1,12})\]/g, '§$1¦')).replace(/§([^¦]+)¦/g, (m, k) => { k = k.replace(/<\/?bdi>/g, ''); return kb1(pkey(k)); }); };
/* نفس الشيء كلاماً، للقراءة الصوتية */
const bsay = t => btok(nost(t)).replace(/\[([^\]]{1,12})\]/g, (m, k) => S.pad === 'xb' || S.pad === 'kb' ? pkey(k) : { '△': 'مثلث', '□': 'مربع', '○': 'دائرة', '✕': 'إكس' }[k] || pkey(k));
const I = {
  home: 'M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6', map: 'M9 4 3 6.5v13L9 17l6 3 6-2.500v-13L15 7 9 4zM9 4v13M15 7v13', list: 'M8 6h13M8 12h13M8 18h13M3.500 6h.01M3.500 12h.01M3.500 18h.01', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 15v2', more: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
  save: 'M12 3v11M7.500 10l4.500 4.500 4.500-4.500M4 15v5h16v-5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2', book: 'M5 4h10a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11', trophy: 'M7 4h10v6a5 5 0 0 1-10 0zM7 6H3.500c0 3 1.500 4.500 3.700 4.700M17 6h3.500c0 3-1.500 4.500-3.700 4.700M12 15v3M8 20.500h8', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.500 20.500 16 16', play: 'M7 4.500v15l12.500-7.500z', back: 'M9 5l7 7-7 7', next: 'M15 5l-7 7 7 7', x: 'M6 6l12 12M18 6 6 18', check: 'M4.500 12.500 10 18 20 6.500', heart: 'M12 20.500S4 15.500 4 9.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500c0 6-8 11-8 11z', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', pin: 'M12 21.500s7-6.300 7-12a7 7 0 1 0-14 0c0 5.700 7 12 7 12zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', bag: 'M5 8h14l1.200 12.500H3.800zM8.500 8V7a3.500 3.500 0 0 1 7 0v1', tool: 'M14.500 6.500a4 4 0 0 0-5 5L3.500 17.500l3 3 6-6a4 4 0 0 0 5-5l-2.500 2.500-3-3z', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', layers: 'M12 3.500 3 8.500l9 5 9-5zM3 13l9 5 9-5', moon: 'M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', warn: 'M12 4 2.500 20h19zM12 10v5M12 17.500v.01', film: 'M4 5h16v14H4zM8 5v14M16 5v14M4 10h4M4 14h4M16 10h4M16 14h4', dice: 'M5 5h14v14H5zM9 9v.01M15 15v.01M12 12v.01M15 9v.01M9 15v.01', vol: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', mute: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 10l5 5M21 10l-5 5', pause: 'M8 5v14M16 5v14', cam: 'M4 7.500h4L9.500 5h5L16 7.500h4V19H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', link: 'M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6-.500l-3 3a4 4 0 0 0 6 6l1-1',
  sec: 'M12 3a7 7 0 0 1 4 12.500V18H8v-2.500A7 7 0 0 1 12 3zM9 21h6', egg: 'M12 3c4 0 6.500 5.500 6.500 10a6.500 6.500 0 0 1-13 0C5.500 8.500 8 3 12 3zM6 12l3-2 3 2 3-2 3 2', cre: 'M12 12.500c-3 0-5.500 3-5.500 5.200 0 1.800 1.500 2.300 3 2 1.700-.4 3.300-.4 5 0 1.500.3 3-.2 3-2 0-2.200-2.500-5.200-5.500-5.200zM5 11.500v.01M19 11.500v.01M9 6.500v.01M15 6.500v.01', money: 'M3 7h18v11H3zM12 15a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM6 10v.01M18 15v.01', rob: 'M4 12c0-5 3.500-8 8-8s8 3 8 8c0 4-3.500 8-8 8s-8-4-8-8zM4.500 10h15M8 10.500c0 2 3 2 3 0M13 10.500c0 2 3 2 3 0', car: 'M3 16v-3.500l2.500-1L7.500 7h9l2.500 4.500 2 1V16zM7 18.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 18.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', gun: 'M3 7h17v4h-7l-1 2.500H9.500L8 19H4l2-8H3zM13 11v2.500', sea: 'M12 7.500a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7.500V20.500M8 10.500h8M4 13c0 4.500 3.500 7.500 8 7.500s8-3 8-7.500'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const CAT = {
  sec: ['أسرار وألغاز', '#b79cff', 'أشباح وملاجئ وألغاز متسلسلة', 3], money: ['أموال وخزائن', '#ffd45c', 'خزنات مخفية وغنائم سريعة', 29], rob: ['بيوت وأوكار اللوت', '#ff9152', 'سطو هادئ بالأكواد والمداخل', 112],
  car: ['سيارات نادرة', '#6fc7ff', 'ذهبية ومخبأة ومجانية', 43], gun: ['أسلحة فريدة', '#ff7474', 'نسخ واحدة لا تُشترى', 47], sea: ['كنوز البحر', '#3fe0cf', 'حطام ومختبرات ونيازك', 67], egg: ['مراجع وإيستر إيغ', '#ff8fd0', 'تحيات لألعاب وأفلام', 87], cre: ['مخلوقات وحيوانات', '#a5e36b', 'نادرة وغريبة ولطيفة', 94]
};
const REG = { vc: 'فايس سيتي', vb: 'فايس بيتش والجزر', gel: 'بورت غيلهورن', kel: 'كيلي كاونتي', amb: 'أمبروزيا', lum: 'لوموكس وجبل كالاغا', leo: 'ليونارد وبيلفيل', gra: 'غراس ريفرز وماريانا', ham: 'هاملت', key: 'جزر Keys', cap: 'كابري والغرب', sea: 'أعماق البحر' };
const DIF = ['', 'سهل', 'متوسط', 'صعب'];
const TIPS = ['اضغط العصوين معاً لتشغيل Focus: كل الغنائم حولك ستلمع.', 'احفظ اللعبة يدوياً قبل أي سطو أو لغز طويل.', 'السلاح الفريد يبقى لك حتى لو مت. خذه من خزانة أي محل سلاح.', 'إذا نسيت الكود فانظر إلى Notes أسفل شاشة الخزنة.', 'بعض الألغاز لا تبدأ إلا إذا كنت وحدك: اختر Split Up من قائمة الشريك.', 'النقود المعلّمة لا تُصرف قبل بيعها لمشترٍ.', 'السيارة المسروقة تختفي إذا لم تسجّلها.'];

/* ---------- الحفظ ---------- */
const KEY = 'leonida.v1';
let S = { done: {}, fav: {}, st: {}, ch: 5, snd: 1, night: 0, last: 0, seen: 0 };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {} delete S.ph; delete S.pl;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
let D, E, BY = {}, map = null, mini = null, filmStop = null, cleanup = [];
const inApp = !!window.claude || window.self !== window.top || /claude/.test(location.hostname);
const canEmbed = !inApp && /^http/.test(location.protocol);
const toast = t => { const o = $('#toast'); o.textContent = t; o.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => o.classList.remove('on'), 2200); };
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- الصور ---------- */
const thumbs = {}, tl = {};
/* كل ملف WebP لوحة فيها عدة صور: نقصّ منها المستطيلات المطلوبة */
async function cut(url, rects, first = -1, onFirst) {
  const r = await fetch(url); if (!r.ok) throw Error(r.status);
  const im = await MapCore.decode(await r.blob());
  const one = async q => {
    if (!q) return '';
    const c = document.createElement('canvas'); c.width = q[2]; c.height = q[3];
    c.getContext('2d').drawImage(im, q[0], q[1], q[2], q[3], 0, 0, q[2], q[3]);
    const b = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .92)); c.width = c.height = 0;
    if (!b) throw Error('blob'); return URL.createObjectURL(b);
  };
  let head; if (first >= 0) { head = await one(rects[first]); onFirst(head); }
  const out = await Promise.all(rects.map((q, i) => i === first ? head : one(q)));
  im.close && im.close(); return out;
}
const loadThumbs = c => tl[c] || (tl[c] = (L => cut(`img/c_${c}.webp`, L.map(e => e.cv.slice(1))).then(u => { L.forEach((e, i) => thumbs[e.n] = u[i]); paint(); }))(E.filter(e => e.c === c)).catch(() => { delete tl[c]; }));
function paint(root = document) { for (const el of $$('[data-th]', root)) { const u = thumbs[el.dataset.th]; if (u) { el.style.backgroundImage = `url(${u})`; el.removeAttribute('data-th'); } } }
const io = 'IntersectionObserver' in window ? new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); const e = BY[x.target.dataset.th]; if (e) loadThumbs(e.c).then(() => paint()); } }), { rootMargin: '400px' }) : null;
const watch = (root = document) => { paint(root); for (const el of $$('[data-th]', root)) io ? io.observe(el) : loadThumbs(BY[el.dataset.th].c); };
const packs = new Map();
function pack(n) {
  if (packs.has(n)) return packs.get(n);
  const e = BY[n], k = e.im.length, p = cut(`img/e${n}.webp`, [...e.im, ...e.v.map(v => v[5])], e.ci, u => p.cover(u)).then(u => ({ img: u.slice(0, k), vt: u.slice(k) }));
  p.first = new Promise(ok => p.cover = ok);
  packs.set(n, p); p.catch(() => packs.delete(n));
  if (packs.size > 7) { const k = [...packs.keys()].find(k => k !== n && k !== S.last); if (k !== undefined) { packs.get(k).then(q => [...q.img, ...q.vt].forEach(x => x && URL.revokeObjectURL(x))).catch(() => {}); packs.delete(k); } }
  return p;
}
let hero = [];

/* ---------- الصوت: لحن إلكتروني مولّد ---------- */
const Snd = {
  ctx: null, out: null,
  on() { if (!S.snd) return null; try { if (!this.ctx) { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.out = this.ctx.createGain(); this.out.gain.value = .5; const c = this.ctx.createDynamicsCompressor(); this.out.connect(c); c.connect(this.ctx.destination); } if (this.ctx.state === 'suspended') this.ctx.resume(); return this.ctx; } catch (e) { return null; } },
  tone(f, t, d, type, g, cut, to) { const c = this.ctx, o = c.createOscillator(), a = c.createGain(), l = c.createBiquadFilter(); o.type = type; o.frequency.value = f; l.type = 'lowpass'; l.frequency.setValueAtTime(cut, t); if (to) l.frequency.exponentialRampToValueAtTime(to, t + d); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + Math.min(.03, d / 4)); a.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(l); l.connect(a); a.connect(this.bus || this.out); o.start(t); o.stop(t + d + .05); },
  noise(t, d, g, hp) { const c = this.ctx, b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 2); const s = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = hp; a.gain.value = g; s.connect(f); f.connect(a); a.connect(this.bus || this.out); s.start(t); },
  kick(t) { const c = this.ctx, o = c.createOscillator(), a = c.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .16); a.gain.setValueAtTime(.95, t); a.gain.exponentialRampToValueAtTime(.001, t + .32); o.connect(a); a.connect(this.bus || this.out); o.start(t); o.stop(t + .35); },
  theme() {
    const c = this.on(); if (!c) return; const T = c.currentTime + .08, b = 60 / 104; this.bus = c.createGain(); this.bus.gain.value = .75; this.bus.connect(this.out);
    this.tone(55, T, 2.2, 'sawtooth', .22, 90, 1400); this.noise(T + 1.35, .9, .12, 5000);
    const ch = [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]], hz = m => 440 * Math.pow(2, (m - 69) / 12), s = T + 1.75;
    for (let r = 0; r < 5; r++) { const q = ch[r % 4], t = s + r * b * 4;
      if (r === 4) { q.forEach(m => { this.tone(hz(m), t, 3, 'sawtooth', .07, 3200, 200); this.tone(hz(m + 12) * 1.004, t, 3, 'triangle', .06, 4000); }); this.tone(hz(q[0] - 24), t, 3, 'sawtooth', .3, 500, 60); this.kick(t); this.noise(t, 1.2, .3, 3000); break; }
      q.forEach(m => { this.tone(hz(m), t, b * 4, 'sawtooth', .045, 700, 2600); this.tone(hz(m) * 1.006, t, b * 4, 'sawtooth', .04, 700, 2600); });
      for (let i = 0; i < 16; i++) { const u = t + i * b / 4; if (i % 2 === 0) this.tone(hz(q[0] - 24 + (i % 8 === 6 ? 12 : 0)), u, b * .42, 'sawtooth', .2, 520, 130); if (r > 0) this.tone(hz(q[[0, 2, 1, 3, 2, 3, 1, 2][i % 8]] + 12), u, .22, 'square', .035, 2600, 700); if (i % 4 === 0) this.kick(u); if (i % 8 === 4) this.noise(u, .2, .3, 1500); if (i % 2) this.noise(u, .05, .1, 8000); }
    }
  },
  stop() { if (this.el) { this.el.pause(); this.el = null; } if (this.bus) { const g = this.bus.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + .5); this.bus = null; } },
  hit() { const c = this.on(); if (!c) return; const t = c.currentTime, k = this.bus; this.bus = null; [72, 76, 79, 84].forEach((m, i) => this.tone(440 * Math.pow(2, (m - 69) / 12), t + i * .07, .5, 'triangle', .13, 5000)); this.bus = k; }
};

/* ---------- مشهد الغروب ---------- */
function scene() {
  const palm = (x, y, k, f, c) => `<g transform="translate(${x} ${y}) scale(${k * f} ${k})"><g class="pl ${c}"><path d="M-7 0C-4-120 4-210 30-300l12 3C22-210 14-120 14 0z" fill="#1b0933"/><g fill="none" stroke="#1b0933" stroke-width="13" stroke-linecap="round"><path d="M36-298c-34-46-88-54-134-22"/><path d="M36-298C2-318-56-300-84-246"/><path d="M36-298c-14-54-66-86-114-80"/><path d="M36-298c2-60 44-98 96-100"/><path d="M36-298c36-40 92-42 132-6"/><path d="M36-298c40-14 90 12 108 62"/><path d="M36-298c-14 22-30 54-28 92"/></g><g fill="none" stroke="#1b0933" stroke-width="30" stroke-dasharray="4 9" opacity=".9"><path d="M28-304c-34-38-80-40-118-14"/><path d="M28-292c-34-10-74 8-98 44"/><path d="M34-308c-16-42-60-68-102-66"/><path d="M42-306c6-50 42-80 84-86"/><path d="M46-302c36-30 80-30 112-2"/><path d="M48-292c36-6 74 18 90 56"/></g></g></g>`;
  const tw = [[60, 210, 54], [122, 300, 42], [170, 170, 66], [244, 250, 48], [300, 360, 40], [348, 230, 70], [426, 150, 60], [494, 290, 46], [1010, 190, 60], [1078, 280, 46], [1130, 370, 38], [1174, 240, 66], [1248, 170, 54], [1310, 300, 50], [1366, 210, 72], [1446, 260, 48], [1500, 180, 60]];
  let win = ''; for (const [x, h, w] of tw) for (let a = 0; a < h / 22 - 1; a++) for (let b = 0; b < w / 13 - 1; b++) if ((a * 7 + b * 13 + x) % 5 < 2) win += `<rect x="${x + 6 + b * 13}" y="${640 - h + 10 + a * 22}" width="6" height="9"/>`;
  let refl = ''; for (let i = 0; i < 13; i++) refl += `<rect x="${800 - 190 + i * 9 + (i % 3) * 22}" y="${652 + i * 13}" width="${380 - i * 18 - (i % 3) * 44}" height="${4 + i * .35}" rx="3"/>`;
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1160"/><stop offset=".32" stop-color="#8a2b8f"/><stop offset=".62" stop-color="#ff5c8d"/><stop offset=".86" stop-color="#ffab6b"/><stop offset="1" stop-color="#ffd59a"/></linearGradient><linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".55" stop-color="#ffb35f"/><stop offset="1" stop-color="#ff4f8b"/></linearGradient><linearGradient id="s3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d1477f"/><stop offset=".4" stop-color="#6a2586"/><stop offset="1" stop-color="#1e0b40"/></linearGradient></defs><rect width="1600" height="642" fill="url(#s1)"/><circle cx="800" cy="500" r="190" fill="url(#s2)"/><g fill="#ff6f8f" opacity=".55"><path d="M0 330c190-40 330-6 470 0 90 5 150-22 260-14 60 5 40 22-40 24-220 6-420 30-690 14zM1600 250c-160-34-300 4-430 2-70 0-120-18-200-8-40 6-16 20 44 22 190 6 390 32 586 14z"/><path d="M1600 392c-120-22-250 0-390-2-60 0-90 16-10 20 140 6 280 12 400 6zM0 440c110-16 230 0 330 2 60 2 50 16-10 18-110 4-220 6-320-2z" opacity=".7"/></g><g fill="#3a1766">${tw.map(([x, h, w]) => `<rect x="${x}" y="${642 - h}" width="${w}" height="${h}"/>`).join('')}<path d="M196 472V430h4v42zM1200 402v-50h4v50zM456 492v-44h4v44z"/></g><g fill="#ffd59a" opacity=".85">${win}</g><rect y="640" width="1600" height="360" fill="url(#s3)"/><g fill="#ffc68a" opacity=".6">${refl}</g><g fill="none" stroke="#4b1a63" stroke-width="4" stroke-linecap="round"><path d="M560 262q14-13 26 0q13-13 26 0M640 300q11-10 20 0q10-10 20 0M1010 232q13-12 24 0q12-12 24 0"/></g><path d="M0 846c260-22 560-26 800-26s560 6 800 30v150H0z" fill="#1b0933"/><path d="M0 872c300-16 1300-18 1600 4" stroke="#ff7fae" stroke-width="3" fill="none" opacity=".55"/><g class="carr"><g transform="translate(0 800)"><path d="M0 48c4-22 20-26 62-30 30-26 60-30 112-28 34 2 52 14 76 30 44 4 66 8 70 26v14H0z" fill="#0e0520"/><path d="M84 18c22-16 44-20 72-20v20zM166-2c26 0 44 8 62 20h-62z" fill="#ff8fb0" opacity=".7"/><circle cx="66" cy="60" r="19" fill="#0e0520"/><circle cx="258" cy="60" r="19" fill="#0e0520"/><circle cx="66" cy="60" r="8" fill="#ff5c9e"/><circle cx="258" cy="60" r="8" fill="#ff5c9e"/><path d="M0 42h13v9H0z" fill="#ffe9b0"/><path d="M308 42h12v9h-12z" fill="#ff2f5f"/></g></g>${innerWidth < innerHeight * .9 ? palm(596, 905, 1.12, 1, '') + palm(1012, 890, 1.2, -1, 'b') : palm(150, 960, 1.55, 1, '') + palm(330, 990, 1.05, -1, 'b') + palm(1450, 960, 1.6, -1, 'b') + palm(1290, 990, 1, 1, '')}</svg>`;
}
const badge = `<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="8" y="8" width="184" height="184" rx="34" fill="#ff5c9e"/><circle cx="100" cy="112" r="56" fill="#ffd45c"/><path d="M8 140h184v18a34 34 0 0 1-34 34H42a34 34 0 0 1-34-34z" fill="#5d1c6b"/><path class="dr" pathLength="1" stroke-dasharray="1" d="M92 168c0-44 4-74 16-98M108 70c-16-24-40-26-58-10M108 70c-24-8-46 4-52 26M108 70c-8-26 6-44 28-46M108 70c18-18 42-16 54 4M108 70c20 0 36 14 38 36" fill="none" stroke="#1b0933" stroke-width="13" stroke-linecap="round"/></svg>`;

/* ---------- الدخولية ---------- */
const SL = [[71, 'أسرار', 'بوابات وأشباح وأكواد', 'linear-gradient(120deg,#6a2bd9,#ff4f93)'], [43, 'سيارات', 'نادرة ومجانية ومخبأة', 'linear-gradient(120deg,#ff7a3d,#ff2f7f)'], [5, 'ألغاز', 'خطوة بخطوة حتى النهاية', 'linear-gradient(120deg,#ff2f5f,#5d1c9b)'], [53, 'أعماق', 'حطام وكنوز تحت الماء', 'linear-gradient(120deg,#0fb9b1,#3a3fd0)'], [109, 'لوت', 'أوكار وخزائن بأكوادها', 'linear-gradient(120deg,#ffb03d,#d9267c)']];
function runIntro() {
  return new Promise(end => {
    const o = $('#intro'); o.hidden = false; let tm = [], fin = false;
    o.innerHTML = `<div class="emb">${badge}<b>ملفات ليونيدا</b></div><div class="bars">${SL.map((s, i) => { const u = hero.find(h => h.n === s[0])?.u || ''; return `<div class="sl" style="--tint:${s[3]}"><div class="bk" style="background-image:url(${u})"></div><div class="sh"></div><div class="fr" style="background-image:url(${u})"></div><div class="tx">${s[1]}<small>${s[2]}</small></div></div>`; }).join('')}</div><div class="tip" style="opacity:0"><i class="spin"></i><span></span></div><div class="fin"><h2>أسرار ليونيدا</h2><p>كل سر له مكان، وكل مكان له مفتاح</p></div><div class="flash"></div><button class="btn ghost sm sk">تخطي</button>`;
    const at = (t, f) => tm.push(setTimeout(f, t)), fl = () => { const f = $('.flash', o); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); };
    const done = () => { if (fin) return; fin = true; tm.forEach(clearTimeout); Snd.stop(); o.style.transition = 'opacity .5s'; o.style.opacity = 0; setTimeout(() => { o.hidden = true; o.innerHTML = ''; o.style.opacity = ''; }, 520); end(); };
    $('.sk', o).onclick = done;
    $('.fin h2', o).style.backgroundImage = `linear-gradient(180deg,rgba(255,246,226,.72),rgba(255,122,160,.5)),url(${hero.find(h => h.n === 120)?.u || ''})`;
    at(60, () => $('.emb', o).classList.add('on'));
    const T0 = 2150, st = 1390, sl = $$('.sl', o), tip = $('.tip', o); let k = Math.floor(Math.random() * TIPS.length);
    SL.forEach((_, i) => at(T0 + i * st, () => { sl.forEach(x => x.classList.remove('on')); sl[i].classList.add('on'); if (i) fl(); tip.style.opacity = 1; if (i % 2 === 0) $('span', tip).textContent = TIPS[(k + i) % TIPS.length]; }));
    at(T0 + SL.length * st, () => { sl.forEach(x => x.classList.remove('on')); tip.style.opacity = 0; $('.fin', o).classList.add('on'); fl(); });
    at(T0 + SL.length * st + 3000, done);
  });
}

/* ---------- أجزاء مشتركة ---------- */
const st = e => S.done[e.n] || SV.has('e', e.n);
const cdone = c => E.filter(e => e.c === c && st(e)).length, ccount = c => E.filter(e => e.c === c).length;
const card = e => `<a class="cd${st(e) ? ' done' : ''}" href="#s-${e.n}" style="--c:${CAT[e.c][1]}"><div class="im" data-th="${e.n}"></div><span class="no">${e.n}</span><div class="fl">${st(e) ? `<span class="tag ck">${ic('check')}</span>` : ''}${S.fav[e.n] ? `<span class="tag" style="color:#ff8fbf">${ic('heart')}</span>` : ''}${e.miss ? '<span class="tag m">قد يضيع</span>' : ''}${e.k.length ? `<span class="tag k">كود</span>` : ''}${e.new && !e.miss ? '<span class="tag n">جديد</span>' : ''}</div><div class="bx"><h3>${esc(e.ar)}</h3><div class="en">${esc(e.en)}</div></div></a>`;
const long = c => c.length > 11, varc = c => /[؀-ۿ]/.test(c);
const key = ([a, b], c) => `<button class="key${varc(b) ? ' var' : long(b) ? ' long' : ''}" style="--c:${c}" data-copy="${varc(b) ? '' : esc(b)}"><span>${esc(a)}${varc(b) ? '' : ic('copy')}</span><b>${esc(b)}</b></button>`;
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const yt = v => `https://www.youtube.com/watch?v=${v[0]}${v[1] ? '&t=' + v[1] + 's' : ''}`;
const SRC = { 'gtaboom.com': 'GTABOOM', 'gta6map.page': 'Leonida Routes', 'videogameschronicle.com': 'VGC', 'gamesradar.com': 'GamesRadar', 'kpm.gg': 'KPM', 'pushsquare.com': 'Push Square', 'powerpyx.com': 'PowerPyx', 'gamerguides.com': 'Gamer Guides', 'heisthomie.com': 'Heist Homie', 'beebom.com': 'Beebom', 'leonidamotorclub.com': 'Leonida Motor Club', 'rarethief.com': 'Rare Thief', 'gtaculture.com': 'GTA Culture', 'lootandmoneymap.com': 'Loot and Money Map', 'insider-gaming.com': 'Insider Gaming' };
const host = u => u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0];
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };
document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]');
  if (c && c.dataset.copy) { const t = c.dataset.copy; (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast('تم نسخ الكود ' + t), () => toast('الكود: ' + t)); }
});

/* ---------- الصفحات ---------- */
const NAV = [['home', 'الرئيسية', 'home'], ['map', 'الخريطة', 'map'], ['index', 'الفهرس', 'list'], ['codes', 'الأكواد', 'lock'], ['more', 'المزيد', 'more']];
function nav(cur) { $('#nav').innerHTML = `<a class="brand" href="#home" aria-label="الرئيسية">أسرار<br>ليونيدا</a>` + NAV.map(([h, t, i]) => `<a href="#${h}"${cur === h ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join(''); }
const V = $('#view');

function home() {
  const d = E.filter(st).length, pc = Math.round(d / E.length * 100), last = BY[S.last], fresh = E.filter(e => e.new && !st(e)).sort(() => Math.random() - .5).slice(0, 12), hot = [71, 72, 1, 17, 2, 8, 77, 5, 87, 27].map(n => BY[n]).filter(e => !st(e));
  V.innerHTML = `<section class="hero" id="hero"><div class="hero-t"><div class="wrap"><a class="wm" href="#home">أسرار ليونيدا</a><button class="icb" id="snd" aria-label="الصوت">${ic(S.snd ? 'vol' : 'mute')}</button></div></div><div class="hero-in wrap"></div></section>
  <div class="wrap"><button class="find" id="q0" style="margin-top:4px">${ic('search')}<span style="color:#a897cf;flex:1">ابحث عن مكان أو كود أو سيارة</span></button>
  <div class="quick"><a class="qk" style="--q:#46e0c8" href="#map">${ic('map')}<span>الخريطة الكاملة<small>زوم حتى المبنى</small></span></a><a class="qk" style="--q:#ffd45c" href="#now">${ic('clock')}<span>ماذا أفعل الآن؟<small>حسب ساعة اللعبة</small></span></a><a class="qk" style="--q:#ff9152" href="#codes">${ic('lock')}<span>كل الأكواد<small>${E.filter(e => e.k.length).length} مكاناً</small></span></a><button class="qk" style="--q:#ff8fd0" id="rnd">${ic('dice')}<span>فاجئني<small>سر عشوائي لم تحله</small></span></button></div>
  <section class="sec"><div class="hd"><h2>اختر خانتك</h2><p>${E.length} سراً</p></div><div class="cats">${Object.entries(CAT).map(([k, c]) => `<a class="cat" href="#c-${k}" style="--c:${c[1]}"><div class="im" data-th="${c[3]}"></div>${ic(k)}<div class="bx"><h3>${c[0]}</h3><span>${cdone(k)} من ${ccount(k)}</span><div class="pg"><i style="width:${cdone(k) / ccount(k) * 100}%"></i></div></div></a>`).join('')}</div></section>
  <section class="sec"><div class="prog"><div class="ring" style="--p:${pc}"><b class="ltr">${pc}%</b><small>${d} من ${E.length}</small></div><div><h3>${rank(d)[0]}</h3><p style="color:var(--dim)">${rank(d)[1]}</p><p style="margin-top:8px"><a href="#me">تفاصيل تقدمي</a></p></div></div></section>
  ${last ? `<section class="sec"><div class="hd"><h2>أكمل من حيث توقفت</h2></div><div class="rail">${card(last)}${near(last, 5).map(x => card(x[0])).join('')}</div></section>` : ''}
  <section class="sec"><div class="hd"><h2>أسطورية: لا تفوّتها</h2></div><div class="rail">${hot.map(card).join('')}</div></section>
  <section class="sec"><div class="hd"><h2>إضافات جديدة خارج الملف</h2><a href="#index" id="allnew">الكل</a></div><div class="rail">${fresh.map(card).join('')}</div></section>
  <p class="foot">دليل شخصي من صنع المعجبين. اللعبة وصورها ملك لـ Rockstar Games، والمصادر مذكورة داخل كل سر.</p></div>`;
  $('#q0').onclick = () => { idx.focus = 1; go('index'); };
  $('#allnew').onclick = () => { Object.assign(idx, blank(), { f: 'new' }); };
  $('#rnd').onclick = () => { const L = E.filter(e => !st(e)), e = (L.length ? L : E)[Math.floor(Math.random() * (L.length || E.length))]; Snd.hit(); go('s-' + e.n); };
  $('#snd').onclick = () => { S.snd = S.snd ? 0 : 1; save(); $('#snd').innerHTML = ic(S.snd ? 'vol' : 'mute'); toast(S.snd ? 'الصوت مفعّل' : 'الصوت مغلق'); if (S.snd) Snd.hit(); else Snd.stop(); };
  const H = $('#hero'); let i = Math.floor(Math.random() * hero.length), tick;
  const show = () => { if (!hero.length) return; const h = hero[i % hero.length], e = BY[h.n]; const im = document.createElement('div'); im.className = 'im'; im.style.backgroundImage = `url(${h.u})`; H.prepend(im); requestAnimationFrame(() => requestAnimationFrame(() => { im.classList.add('on'); $$('.im', H).forEach(x => { if (x !== im) { x.style.opacity = 0; setTimeout(() => x.remove(), 1300); } }); })); $('.hero-in', H).innerHTML = `<span class="tag" style="background:${CAT[e.c][1]};color:#1d0c38">${CAT[e.c][0]}</span><h1>${esc(e.ar)}</h1><p class="in">${esc(e.i)}</p><div class="row"><a class="btn hot" href="#s-${e.n}">${ic('play')}افتح السر</a><button class="btn" data-film="${e.n}">${ic('film')}فيلم الدليل</button></div>`; $('[data-film]', H).onclick = () => film(e.n); i++; };
  show(); tick = setInterval(() => { if (!document.hidden && !$('.film')) show(); }, 8500); cleanup.push(() => clearInterval(tick));
}
const rank = d => d >= 164 ? ['أسطورة ليونيدا', 'أكملت كل الأسرار. لا يوجد شيء يخفى عليك.'] : d >= 120 ? ['شبح المدينة', 'بقي القليل على اللقب الأخير.'] : d >= 70 ? ['صائد الأسرار', 'أنهيت أكثر من سبعين سراً.'] : d >= 30 ? ['خبير الشوارع', 'صرت تعرف المداخل الخلفية.'] : d >= 8 ? ['مستكشف', 'بداية قوية، تابع.'] : ['سائح جديد', 'علّم كل سر تنهيه لتكبر رتبتك.'];
const near = (e, n) => E.filter(x => x !== e).map(x => [x, Math.hypot(x.x - e.x, x.y - e.y)]).sort((a, b) => a[1] - b[1]).slice(0, n);

/* الفهرس */
const blank = () => ({ q: '', c: '', rg: '', ch: '', d: '', f: '' });
let idx = blank();
const norm = s => s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[’'".]/g, '');
const hay = e => e._h || (e._h = norm([e.n, e.ar, e.en, e.i, CAT[e.c][0], REG[e.rg], e.g.join(' '), e.k.flat().join(' '), e.s.join(' '), e.nd.join(' ')].join(' ')));
function match(o) {
  const w = norm(o.q).split(/\s+/).filter(Boolean);
  let L = E.filter(e => (!o.c || e.c === o.c) && (!o.rg || e.rg === o.rg) && (!o.ch || e.cn <= +o.ch) && (!o.d || e.d === +o.d) && (!o.f || (o.f === 'new' ? e.new : o.f === 'code' ? e.k.length : o.f === 'todo' ? !st(e) : o.f === 'done' ? st(e) : o.f === 'fav' ? S.fav[e.n] : e.miss)) && w.every(x => hay(e).includes(x)));
  if (w.length) { const sc = e => (String(e.n) === w[0] ? 9 : 0) + (norm(e.ar + ' ' + e.en).includes(w.join(' ')) ? 5 : 0) + (w.every(x => norm(e.ar + ' ' + e.en).includes(x)) ? 3 : 0); L = L.map(e => [sc(e), e]).sort((a, b) => b[0] - a[0] || a[1].n - b[1].n).map(x => x[1]); }
  return L;
}
function index() {
  const sel = (id, l, o) => `<select id="${id}" aria-label="${l}"><option value="">${l}</option>${o.map(([v, t]) => `<option value="${v}"${String(idx[id.slice(2)]) === String(v) ? ' selected' : ''}>${t}</option>`).join('')}</select>`;
  V.innerHTML = `<div class="wrap page-h" style="padding-bottom:10px"><h1>الفهرس</h1></div><div class="wrap"><label class="find">${ic('search')}<input id="q" type="search" placeholder="اسم، كود، سلاح، منطقة…" value="${esc(idx.q)}" autocomplete="off" aria-label="بحث"></label>
  <div class="chips" id="cc" style="margin-top:10px"><button class="chip" data-c="" aria-pressed="${!idx.c}">الكل</button>${Object.entries(CAT).map(([k, c]) => `<button class="chip" data-c="${k}" style="--c:${c[1]}" aria-pressed="${idx.c === k}"><i></i>${c[0]}</button>`).join('')}</div>
  <div class="sels">${sel('f-rg', 'كل المناطق', Object.entries(REG))}${sel('f-ch', 'كل الفصول', [[1, 'حتى الفصل 1'], [2, 'حتى الفصل 2'], [3, 'حتى الفصل 3'], [4, 'حتى الفصل 4']])}${sel('f-d', 'كل المستويات', [[1, 'سهل'], [2, 'متوسط'], [3, 'صعب']])}${sel('f-f', 'بدون فلتر', [['todo', 'لم أحلها بعد'], ['done', 'التي حللتها'], ['fav', 'المفضلة'], ['new', 'الإضافات الجديدة'], ['code', 'فيها كود'], ['miss', 'قد تضيع في القصة']])}</div>
  <p id="cnt" style="color:var(--dim);font-weight:700;margin-bottom:10px" aria-live="polite"></p><div class="grid" id="res"></div></div>`;
  let lim = 40; const draw = () => { const L = match(idx); $('#cnt').textContent = L.length ? `${L.length} نتيجة` : ''; $('#res').innerHTML = L.length ? L.slice(0, lim).map(card).join('') : ''; let mo = $('#mo'); mo && mo.remove(); let em = $('.empty', V); em && em.remove(); if (!L.length) { $('#res').insertAdjacentHTML('afterend', `<div class="empty"><h3>لا توجد نتائج</h3><p>جرّب كلمة أقصر أو امسح الفلاتر.</p><button class="btn" id="clr" style="margin-top:14px">مسح الفلاتر</button></div>`); $('#clr').onclick = () => { idx = blank(); index(); }; } if (L.length > lim) { $('#res').insertAdjacentHTML('afterend', `<button class="btn" id="mo" style="width:100%;margin-top:14px">عرض المزيد (${L.length - lim})</button>`); $('#mo').onclick = () => { lim += 40; draw(); }; } watch(V); };
  $('#q').oninput = e => { idx.q = e.target.value; lim = 40; draw(); };
  $('#cc').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; idx.c = b.dataset.c; $$('.chip', $('#cc')).forEach(x => x.setAttribute('aria-pressed', x === b)); lim = 40; draw(); };
  for (const k of ['rg', 'ch', 'd', 'f']) $('#f-' + k).onchange = e => { idx[k] = e.target.value; lim = 40; draw(); };
  draw(); if (idx.focus) { delete idx.focus; $('#q').focus(); }
}
function cat(k) {
  const c = CAT[k]; if (!c) return go('home'); const L = E.filter(e => e.c === k), R = [...new Set(L.map(e => e.rg))];
  V.innerHTML = `<section class="hero" style="height:min(46vh,400px);min-height:320px"><div class="im on" data-th="${c[3]}"></div><div class="hero-t"><div class="wrap"><button class="icb" data-back aria-label="رجوع">${ic('back')}</button><button class="btn sm" id="cm" style="background:rgba(24,13,52,.9)">${ic('map')}على الخريطة</button></div></div><div class="hero-in wrap"><span class="tag" style="background:${c[1]};color:#1d0c38">${cdone(k)} من ${L.length}</span><h1>${c[0]}</h1><p class="in" style="margin-bottom:0">${c[2]}</p></div></section><div class="wrap">${R.map(r => `<section class="sec" style="padding-top:22px"><div class="hd"><h2>${REG[r]}</h2><p>${L.filter(e => e.rg === r).length}</p></div><div class="grid">${L.filter(e => e.rg === r).map(card).join('')}</div></section>`).join('')}</div>`;
  pack(c[3]).first.then(u => { const im = $('.hero .im', V); if (im) { im.removeAttribute('data-th'); im.style.backgroundImage = `url(${u})`; } });
  $('#cm').onclick = () => { MS.on = { [k]: 1 }; MS.sel = 0; go('map'); };
}

/* صفحة السر */
function secret(n) {
  const e = BY[n]; if (!e) return go('index'); S.last = n; save();
  const c = CAT[e.c], C = c[1], order = E, i = order.indexOf(e), pv = order[(i - 1 + E.length) % E.length], nx = order[(i + 1) % E.length];
  const steps = () => S.st[n] || (S.st[n] = {});
  V.innerHTML = `<article style="--c:${C}"><header class="ph"><div class="im" id="cov" data-th="${n}"></div><div class="top"><div class="wrap"><button class="icb" data-back aria-label="رجوع">${ic('back')}</button><button class="btn sm fav${S.fav[n] ? ' on' : ''}" id="fav" aria-pressed="${!!S.fav[n]}" style="${S.fav[n] ? '' : 'background:rgba(24,13,52,.88)'}">${ic('heart')}مفضلة</button></div></div>
  <div class="wrap tt"><div class="row" style="margin-bottom:10px"><span class="num">${n}</span><a class="tag" href="#c-${e.c}" style="background:${C};color:#1d0c38;text-decoration:none;min-height:38px;padding-inline:13px;font-size:15px">${c[0]}</a><span class="tag" style="min-height:38px;font-size:15px">${DIF[e.d]}</span>${e.miss ? '<span class="tag m" style="min-height:38px;font-size:15px">قد يضيع</span>' : ''}</div><h1>${esc(e.ar)}</h1><p class="en">${esc(e.en)}</p></div></header>
  <div class="wrap"><p class="lead">${bi(e.i)}</p><div class="row"><button class="btn hot" id="film">${ic('film')}شاهد فيلم الدليل</button><button class="btn${st(e) ? ' on' : ''}" id="done" aria-pressed="${!!st(e)}">${ic('check')}<span>${st(e) ? 'تم الحل' : 'حللته'}</span></button></div>
  <div class="two"><div class="col">
  ${e.k.length ? `<section class="box o1"><h2>الكود</h2><div class="pad">${e.k.map(k => key(k, '#ffd45c')).join('')}</div></section>` : ''}
  <section class="box o3"><h2>خطوات الحل</h2><ol class="steps">${e.s.map((s, j) => `<li><button data-s="${j}" aria-pressed="${!!steps()[j]}"><i>${j + 1}</i><span>${bi(s)}</span></button></li>`).join('')}</ol>${e.w ? `<div class="warn">${ic('warn')}<p>${bi(e.w)}</p></div>` : ''}</section>
  <section class="box o5"><h2>صور المكان</h2><div class="gal" id="gal">${e.im.map((x, j) => `<button data-g="${j}" aria-label="تكبير الصورة ${j + 1}"><span class="tag">${esc(x[4])}</span></button>`).join('')}</div><p class="note">اسحب جانباً، واضغط على الصورة لتكبيرها.</p></section>
  <section class="box o7"><h2>المصادر</h2><div class="src">${e.src.map(u => `<a href="${esc(u)}" target="_blank" rel="noopener" class="ltr">${esc(SRC[host(u)] || host(u))}</a>`).join('')}</div></section></div>
  <div class="col side"><section class="box o2"><h2>المكان بالضبط</h2><div class="mm" id="mm"><div class="lv"><button data-z=".055">من بعيد</button><button data-z=".42">المنطقة</button><button data-z="${ZX}">بالضبط</button></div><div class="zz"><button class="icb" data-zm="1.7" aria-label="تكبير">${ic('plus')}</button><button class="icb" data-zm=".59" aria-label="تصغير">${ic('minus')}</button></div></div>${e.p.length ? `<div class="pts"><button class="on" data-p="-1">${e.r ? 'منطقة البحث' : 'المكان الرئيسي'}</button>${e.p.map((p, j) => `<button data-p="${j}">${bi(p[0])}</button>`).join('')}</div>` : ''}${e.r ? '<p class="note">الدائرة منطقة بحث، والمكان داخلها.</p>' : ''}<button class="btn sm" id="big" style="width:100%;margin-top:12px">${ic('full')}افتح في الخريطة الكبيرة</button></section>
  <section class="box facts o6"><div>${ic('clock')}<dl><dt>التوقيت داخل اللعبة</dt><dd>${bi(e.t)}</dd></dl></div>${e.ch ? `<div>${ic('book')}<dl><dt>متى يتوفر</dt><dd>${bi(e.ch)}</dd></dl></div>` : ''}${e.nd.length ? `<div>${ic('tool')}<dl><dt>تحتاج إلى</dt><dd><ul>${e.nd.map(x => `<li>${bi(x)}</li>`).join('')}</ul></dd></dl></div>` : ''}<div>${ic('bag')}<dl><dt>المكافأة</dt><dd><ul>${e.g.map(x => `<li>${bi(x)}</li>`).join('')}</ul></dd></dl></div><div>${ic('pin')}<dl><dt>المنطقة</dt><dd>${REG[e.rg]}</dd></dl></div></section>
  <section class="box o4"><h2>الفيديو</h2><div id="vid"></div></section></div></div>
  <section class="sec"><div class="hd"><h2>قريب من هنا</h2></div><div class="rail">${near(e, 8).map(x => card(x[0])).join('')}</div></section>
  <div class="nx"><a class="btn" href="#s-${pv.n}">${ic('back')}السابق</a><a class="btn" href="#s-${nx.n}">التالي${ic('next')}</a></div></div></article>`;
  $('#film').onclick = () => film(n);
  $('#fav').onclick = ev => { S.fav[n] ? delete S.fav[n] : S.fav[n] = 1; save(); const b = ev.currentTarget; b.classList.toggle('on', !!S.fav[n]); b.setAttribute('aria-pressed', !!S.fav[n]); b.style.background = S.fav[n] ? '' : 'rgba(24,13,52,.88)'; toast(S.fav[n] ? 'أضيف إلى المفضلة' : 'أزيل من المفضلة'); };
  const mark = v => { v ? S.done[n] = 1 : delete S.done[n]; save(); const b = $('#done'); b.classList.toggle('on', !!v); b.setAttribute('aria-pressed', !!v); $('span', b).textContent = v ? 'تم الحل' : 'حللته'; if (v) { Snd.hit(); toast(`أحسنت! ${E.filter(st).length} من ${E.length}`); } };
  $('#done').onclick = () => SV.has('e', n) ? toast('أكملته: وجدناه في ملف حفظك') : mark(!st(e));
  $('.steps').onclick = ev => { const b = ev.target.closest('[data-s]'); if (!b) return; const o = steps(), j = b.dataset.s; o[j] ? delete o[j] : o[j] = 1; b.setAttribute('aria-pressed', !!o[j]); save(); if (Object.keys(o).length === e.s.length && !st(e)) mark(1); };
  const vb = $('#vid');
  const drawV = (k, play) => { const v = e.v[k]; vb.innerHTML = `${canEmbed && play ? `<div class="vid play"><iframe src="https://www.youtube-nocookie.com/embed/${v[0]}?autoplay=1&rel=0&start=${v[1]}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${esc(v[2])}"></iframe></div>` : `<a class="vid" href="${yt(v)}" target="_blank" rel="noopener" data-play="${k}"><img alt="" data-vt="${k}"><span class="pb">${ic('play')}</span><span class="cp"><small>${v[1] ? 'يبدأ من ' + mmss(v[1]) + ' حيث يظهر المكان' : v[4] ? 'المدة ' + mmss(v[4]) : esc(v[3])}</small><span class="vt">${esc(v[2])}</span></span></a>`}${e.vg ? '<p class="note">فيديو عام عن أماكن النقود المخفية، لأنه لا يوجد فيديو خاص بهذا المكان وحده.</p>' : ''}${e.v.length > 1 ? `<div class="vl">${e.v.map((x, j) => j === k ? '' : `<a href="${yt(x)}" target="_blank" rel="noopener" data-play="${j}"><img alt="" data-vt="${j}"><span><span class="vt">${esc(x[2])}</span><small><bdi>${esc(x[3])}</bdi>${x[1] ? ' · من <span class="ltr">' + mmss(x[1]) + '</span>' : x[4] ? ' · <span class="ltr">' + mmss(x[4]) + '</span>' : ''}</small></span></a>`).join('')}</div>` : ''}${canEmbed ? '' : '<p class="note">يفتح الفيديو في يوتيوب عند الثانية المناسبة.</p>'}`; pack(n).then(p => $$('[data-vt]', vb).forEach(x => { x.src = p.vt[x.dataset.vt]; })).catch(() => {}); };
  drawV(0); vb.onclick = ev => { const a = ev.target.closest('[data-play]'); if (a && canEmbed) { ev.preventDefault(); drawV(+a.dataset.play, true); vb.scrollIntoView({ block: 'nearest' }); } };
  const fill = () => { const pk = pack(n); pk.first.then(u => { const im = $('#cov'); if (im && S.last === n) { im.removeAttribute('data-th'); im.style.backgroundImage = `url(${u})`; } }); return pk.then(p => { if (!$('#gal') || S.last !== n) return; $$('[data-g]').forEach(b => b.insertAdjacentHTML('afterbegin', `<img src="${p.img[b.dataset.g]}" alt="${esc(e.im[b.dataset.g][4])}" loading="lazy">`)); }).catch(() => { const g = $('#gal'); if (g) { g.innerHTML = '<div class="empty" style="width:100%"><p>لم تصل الصور. تحقق من الاتصال.</p><button class="btn sm" id="re">إعادة المحاولة</button></div>'; $('#re').onclick = () => secret(n); } }); };
  fill(); $('#gal').onclick = ev => { const b = ev.target.closest('[data-g]'); if (b) pack(n).then(p => light(p.img, +b.dataset.g, e.im.map(x => x[4]))); };
  const mm = $('#mm'), pins = pinset(e);
  mini = new MapCore.LMap(mm, { pins, labels: D.B, nocluster: true, night: S.night, onPick: p => { if (p && p.t) toast(p.t); } }); mini.sel = pins[0]; cleanup.push(() => { mini && mini.destroy(); mini = null; });
  const z0 = e.r ? Math.min(1, 150 / e.r) : 1.05, lv = $$('.lv button', mm); mini.set(e.x, e.y, z0);
  $('.lv', mm).onclick = ev => { const b = ev.target.closest('button'); if (!b) return; lv.forEach(x => x.classList.toggle('on', x === b)); const z = +b.dataset.z, s = mini.sel || pins[0]; mini.fly(s.x, s.y, z > 1 && s.r ? Math.min(z, 170 / s.r) : z, 900); };
  $('.zz', mm).onclick = ev => { const b = ev.target.closest('[data-zm]'); if (b) mini.zoomTo(+b.dataset.zm); };
  const pt = $('.pts'); if (pt) pt.onclick = ev => { const b = ev.target.closest('[data-p]'); if (!b) return; $$('button', pt).forEach(x => x.classList.toggle('on', x === b)); const q = pins[+b.dataset.p + 1]; mini.sel = q; mini.fly(q.x, q.y, q.r ? Math.min(1, 150 / q.r) : 1.2, 1300); mm.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  $('#big').onclick = () => { MS.sel = n; MS.solo = e.p.length > 2 || e.layer ? n : 0; go('map'); };
}
const pinset = e => { const c = CAT[e.c][1], N = /^(\d+)\b/; return [{ x: e.x, y: e.y, r: e.r, c, l: e.n, e, t: e.ar }, ...e.p.map((p, i) => ({ x: p[1], y: p[2], r: p[3], c: '#fff', l: N.test(p[0]) ? p[0].match(N)[1] : /(\d+)$/.test(p[0]) ? p[0].match(/(\d+)$/)[1] : i + 1, t: p[0], sub: 1, e }))]; };

/* الخريطة الكبيرة */
const ZX = Math.max(1.15, Math.min(2, 2.3 / Math.min(devicePixelRatio || 1, 2)));
const MS = { on: null, dots: {}, sel: 0, todo: 0, cam: null, solo: 0 };
function mapPage() {
  if (!MS.on) MS.on = Object.fromEntries(Object.keys(CAT).map(k => [k, 1]));
  V.innerHTML = `<div class="mapv" id="mp"><div class="m-top"><label class="find">${ic('search')}<input id="mq" type="search" placeholder="ابحث على الخريطة" autocomplete="off" aria-label="ابحث على الخريطة"></label><div class="m-res" id="mr" hidden></div><div class="chips" id="mc">${Object.entries(CAT).map(([k, c]) => `<button class="chip" data-c="${k}" style="--c:${c[1]}" aria-pressed="${!!MS.on[k]}"><i></i>${c[0]}</button>`).join('')}</div></div><div class="m-side"><button class="icb" id="ly" aria-label="الطبقات">${ic('layers')}</button><button class="icb${S.night ? ' on' : ''}" id="ng" aria-label="خريطة ليلية">${ic('moon')}</button><button class="icb" id="all" aria-label="الخريطة كاملة">${ic('full')}</button><button class="icb" id="zi" aria-label="تكبير">${ic('plus')}</button><button class="icb" id="zo" aria-label="تصغير">${ic('minus')}</button></div><div class="scale"><span></span><i></i></div><div id="ms"></div></div>`;
  const el = $('#mp'), ms = $('#ms'); let L = 0;
  map = new MapCore.LMap(el, { labels: D.B, night: S.night, onPick: p => { if (!p) return close(); p.dot ? dot(p) : pick(p.e, p); }, onDraw: m => { let u = 20; for (const v of [20, 50, 100, 200, 500, 1000, 2000, 5000]) if (v * m.s < 130) u = v; if (L !== u + '|' + m.s) { L = u + '|' + m.s; $('.scale span', el).textContent = u >= 1000 ? u / 1000 + ' كم' : u + ' م'; $('.scale i', el).style.width = u * m.s + 'px'; } MS.cam = [m.x, m.y, m.s]; } });
  cleanup.push(() => { map && map.destroy(); map = null; });
  const build = () => { const s = BY[MS.sel]; map.pins = E.filter(e => MS.solo ? e.n === MS.solo : (MS.on[e.c] && !(MS.todo && st(e))) || e === s).map(e => ({ x: e.x, y: e.y, r: e.r, c: CAT[e.c][1], l: e.n, e, t: e.ar, done: st(e) })); if (s && s.p.length) map.pins.push(...pinset(s).slice(1)); map.sel = map.pins.find(p => p.e === s && !p.sub) || null; map.dots = D.L.filter(l => MS.dots[l.id]); map.dirty(); };
  const close = () => { ms.innerHTML = ''; if (MS.sel || MS.solo) { MS.solo = 0; MS.sel = 0; build(); } };
  const pick = (e, p) => { MS.sel = e.n; build(); if (p && p.sub) { const q = map.pins.find(x => x.sub && x.t === p.t && x.x === p.x); if (q) map.sel = q; }
    ms.innerHTML = `<div class="sheet" style="--c:${CAT[e.c][1]}"><button class="icb x" aria-label="إغلاق">${ic('x')}</button><div class="g"><div class="im" data-th="${e.n}"></div><div><span class="tag" style="background:var(--c);color:#1d0c38">${CAT[e.c][0]}</span><h3>${esc(e.ar)}</h3><div class="en">${esc(e.en)}</div>${p && p.sub ? `<p style="font-weight:800;color:var(--pe)">${esc(p.t)}</p>` : `<p style="font-size:15px;line-height:1.45">${esc(e.t)}</p>`}</div></div>${e.k.length && !varc(e.k[0][1]) ? `<div class="row" style="margin-top:10px">${e.k.slice(0, 3).map(k => varc(k[1]) ? '' : `<button class="tag k" data-copy="${esc(k[1])}" style="min-height:44px;font-size:16px"><span>${esc(k[0])}</span><b class="ltr">${esc(k[1])}</b></button>`).join('')}</div>` : ''}<div class="row" style="margin-top:12px"><a class="btn hot sm" style="flex:1" href="#s-${e.n}">افتح السر</a><button class="btn sm" id="mz">${ic('pin')}قرّب</button></div>${MS.solo ? '<button class="btn sm" id="un" style="width:100%;margin-top:8px">أظهر باقي الأسرار</button>' : ''}</div>`;
    watch(ms); $('.x', ms).onclick = close; if ($('#un')) $('#un').onclick = () => { MS.solo = 0; build(); $('#un').remove(); }; $('#mz').onclick = () => { const s = map.sel; map.fly(s.x, s.y, s.r ? Math.min(1.4, 170 / s.r) : ZX, 1000); }; };
  const dot = p => { if (MS.sel || MS.solo) { MS.sel = MS.solo = 0; build(); } ms.innerHTML = `<div class="sheet" style="--c:${p.L.c}"><button class="icb x" aria-label="إغلاق">${ic('x')}</button><span class="tag" style="background:var(--c);color:#1d0c38">${esc(p.L.ar)}</span><h3 style="unicode-bidi:plaintext">${esc(p.t || p.L.ar)}</h3><button class="btn sm" id="mz" style="margin-top:8px">${ic('pin')}قرّب على المكان</button></div>`; $('.x', ms).onclick = close; $('#mz').onclick = () => map.fly(p.x, p.y, ZX, 900); };
  $('#mc').onclick = ev => { const b = ev.target.closest('[data-c]'); if (!b) return; const k = b.dataset.c, all = Object.keys(CAT).every(x => MS.on[x]); if (all) MS.on = { [k]: 1 }; else { MS.on[k] ? delete MS.on[k] : MS.on[k] = 1; if (!Object.keys(MS.on).length) MS.on = Object.fromEntries(Object.keys(CAT).map(x => [x, 1])); } $$('.chip', $('#mc')).forEach(x => x.setAttribute('aria-pressed', !!MS.on[x.dataset.c])); build(); };
  $('#mq').oninput = ev => { const r = $('#mr'), q = ev.target.value.trim(); if (!q) { r.hidden = true; return; } const X = match({ ...blank(), q }).slice(0, 12); r.hidden = false; r.innerHTML = X.length ? X.map(e => `<button data-n="${e.n}" style="--c:${CAT[e.c][1]}"><i>${e.n}</i><span>${esc(e.ar)}<small>${REG[e.rg]}</small></span></button>`).join('') : '<p style="padding:14px">لا توجد نتائج.</p>'; };
  $('#mr').onclick = ev => { const b = ev.target.closest('[data-n]'); if (!b) return; $('#mr').hidden = true; $('#mq').value = ''; $('#mq').blur(); focusOn(BY[b.dataset.n]); };
  const focusOn = e => { if (MS.solo && MS.solo !== e.n) MS.solo = 0; pick(e); inFree([[e.x, e.y]], e.r ? Math.min(1, 150 / e.r) : 1.05, 1700); };
  const inFree = (P, mx, ms0) => { const sh = $('.sheet', ms), sm = innerWidth < 980, top = 128, bot = sm && sh ? sh.offsetHeight + 24 : 40, X = P.map(p => p[0]), Y = P.map(p => p[1]), dx = Math.max(...X) - Math.min(...X), dy = Math.max(...Y) - Math.min(...Y), z = Math.max(map.min, Math.min(mx, (map.w - 90) / Math.max(dx, 1), (map.h - top - bot - 30) / Math.max(dy, 1))); map.fly((Math.max(...X) + Math.min(...X)) / 2, (Math.max(...Y) + Math.min(...Y)) / 2 + ((top + map.h - bot) / 2 - map.h / 2) / z, z, ms0); };
  $('#ly').onclick = () => { ms.innerHTML = `<div class="lay"><div class="hd"><h2>طبقات الخريطة</h2><button class="icb" id="lx" aria-label="إغلاق">${ic('x')}</button></div><button class="btn sm${MS.todo ? ' on' : ''}" id="td" style="width:100%">${MS.todo ? 'أعرض ما لم أحله فقط' : 'كل الأسرار ظاهرة'}</button><p style="margin-top:14px;font-weight:800">نقاط إضافية</p><div class="lg">${D.L.map(l => `<button data-l="${l.id}" style="--c:${l.c}" aria-pressed="${!!MS.dots[l.id]}"><i></i>${l.ar}<small>${l.p.length}</small></button>`).join('')}</div><p class="note">النقاط الإضافية وخلفية الخريطة من بيانات GTA VI Landmarks، رخصة CC BY 4.0.</p></div>`; $('#lx').onclick = () => { ms.innerHTML = ''; }; $('#td').onclick = ev => { MS.todo = !MS.todo; ev.currentTarget.classList.toggle('on', MS.todo); ev.currentTarget.textContent = MS.todo ? 'أعرض ما لم أحله فقط' : 'كل الأسرار ظاهرة'; build(); }; $('.lg', ms).onclick = ev => { const b = ev.target.closest('[data-l]'); if (!b) return; const k = b.dataset.l; MS.dots[k] ? delete MS.dots[k] : MS.dots[k] = 1; b.setAttribute('aria-pressed', !!MS.dots[k]); build(); }; };
  $('#ng').onclick = ev => { S.night = S.night ? 0 : 1; save(); map.night = !!S.night; map.dirty(); ev.currentTarget.classList.toggle('on', !!S.night); };
  $('#all').onclick = () => { map.fly(-3850, 500, map.min, 900); }; $('#zi').onclick = () => map.zoomTo(1.8); $('#zo').onclick = () => map.zoomTo(1 / 1.8);
  build(); requestAnimationFrame(() => { if (!map) return; map.size(); const e = BY[MS.sel]; if (e && e.layer) MS.dots = { [e.layer]: 1 }; if (e) { map.whole(); if (e.layer || e.p.length > 2) { build(); pick(e); e.layer ? map.whole() : inFree([[e.x, e.y], ...e.p.map(p => [p[1], p[2]])], .5, 1500); } else focusOn(e); } else if (MS.cam) map.set(...MS.cam); else map.whole(); });
}

/* الأكواد */
function codes() {
  const L = E.filter(e => e.k.length);
  V.innerHTML = `<div class="wrap page-h"><h1>الأكواد</h1><p>كل خزنة وباب ومرآب. اضغط على الكود لنسخه، وعلى الاسم لفتح الشرح.</p></div><div class="wrap"><label class="find" style="margin-bottom:14px">${ic('search')}<input id="q" type="search" placeholder="اكتب اسم المكان أو الكود" autocomplete="off" aria-label="بحث في الأكواد"></label><div class="codes" id="res"></div><p class="note" style="margin-top:18px">الأكواد ثابتة عند أغلب اللاعبين. إذا رُفض كود فاقرأ الدليل من مكانه داخل لعبتك، واكتب الصفر الأول دائماً.</p></div>`;
  const draw = q => { const X = match({ ...blank(), q }).filter(e => e.k.length); $('#res').innerHTML = X.length ? X.sort((a, b) => q ? 0 : a.n - b.n).map(e => `<div class="cb" style="--c:${CAT[e.c][1]}"><a class="t" href="#s-${e.n}"><div class="im" data-th="${e.n}"></div><div><h3>${esc(e.ar)}</h3><small>${REG[e.rg]}</small></div></a><div class="pad" style="grid-template-columns:minmax(0,1fr);gap:8px">${e.k.map(k => key(k, CAT[e.c][1])).join('')}</div></div>`).join('') : '<div class="empty"><h3>لا يوجد كود بهذا الاسم</h3></div>'; watch(V); };
  $('#q').oninput = e => draw(e.target.value); draw('');
}

/* الآن */
function now() {
  let h = S.h ?? 22;
  V.innerHTML = `<div class="wrap page-h"><h1>ماذا أفعل الآن؟</h1><p>حرّك المؤشر إلى ساعة لعبتك، واختر فصلك في القصة.</p></div><div class="wrap"><div class="sky" id="sky"><div class="orb"></div><svg class="city" viewBox="0 0 800 96" preserveAspectRatio="none" fill="#1b0933"><path d="M0 96V60h40V34h36v26h22V18h40v42h30V44h44v-24h30v40h50V52h40V28h34v32h60V40h30V12h38v48h26V36h44v24h54V26h36v34h40V48h46v-26h32v38h28v36z"/></svg><output id="hh"></output><label for="hr">ساعة اللعبة</label><input id="hr" type="range" min="0" max="23.5" step=".5" value="${h}"></div><div class="chips" id="cp" style="margin-top:14px">${[1, 2, 3, 4, 5].map(c => `<button class="chip" data-ch="${c}" aria-pressed="${S.ch === c}">الفصل ${c}</button>`).join('')}</div><section class="sec" style="padding-top:16px"><div class="hd"><h2>خاص بهذه الساعة</h2><p id="n1"></p></div><div class="grid" id="r1"></div></section><section class="sec"><div class="hd"><h2>متاح في أي وقت</h2><p id="n2"></p></div><div class="grid" id="r2"></div></section></div>`;
  const inw = (w, x) => w[0] <= w[1] ? x >= w[0] && x < w[1] : x >= w[0] || x < w[1];
  const sky = () => { const p = h >= 6 && h < 19, k = h < 5 || h >= 20 ? ['linear-gradient(180deg,#0f0a2e,#3a1a6b 70%,#7a2f86)', '#fff3d6'] : h < 8 ? ['linear-gradient(180deg,#5a3b9e,#ff8aa0 60%,#ffd59a)', '#ffd48a'] : h < 17 ? ['linear-gradient(180deg,#2b83d6,#7fc4ee 65%,#ffe2b0)', '#fff6c8'] : ['linear-gradient(180deg,#5b2a96,#ff5c8d 58%,#ffb469)', '#ffce6e'], u = p ? (h - 6) / 13 : ((h + 24 - 19) % 24) / 11, s = $('#sky').style; s.setProperty('--sk', k[0]); s.setProperty('--ob', k[1]); s.setProperty('--ox', 12 + u * 76 + '%'); s.setProperty('--oy', 62 - Math.sin(u * Math.PI) * 44 + '%'); $('#hh').textContent = String(Math.floor(h)).padStart(2, '0') + ':' + (h % 1 ? '30' : '00'); };
  const list = () => { const A = E.filter(e => e.cn <= S.ch && !st(e)), a = A.filter(e => e.win && inw(e.win, h)), b = A.filter(e => !e.win && e.c !== 'sea').sort((x, y) => x.d - y.d || x.n - y.n); $('#n1').textContent = a.length; $('#n2').textContent = b.length; $('#r1').innerHTML = a.length ? a.map(card).join('') : '<p style="grid-column:1/-1;color:var(--dim)">لا يوجد حدث خاص بهذه الساعة في فصلك. جرّب الليل.</p>'; $('#r2').innerHTML = b.slice(0, 12).map(card).join(''); watch(V); };
  let t; $('#hr').oninput = e => { h = +e.target.value; S.h = h; sky(); clearTimeout(t); t = setTimeout(() => { save(); list(); }, 140); };
  $('#cp').onclick = e => { const b = e.target.closest('[data-ch]'); if (!b) return; S.ch = +b.dataset.ch; save(); $$('.chip', $('#cp')).forEach(x => x.setAttribute('aria-pressed', x === b)); list(); };
  sky(); list();
}
function words() {
  const T = [...new Set(D.W.map(w => w[0]))];
  V.innerHTML = `<div class="wrap page-h"><h1>القاموس</h1><p>كل كلمة تقابلك في اللعبة وفي الدليل، بشرح بسيط.</p></div><div class="wrap"><label class="find">${ic('search')}<input id="q" type="search" placeholder="ابحث عن كلمة" autocomplete="off" aria-label="بحث في القاموس"></label><div class="chips" id="wt" style="margin:10px 0 6px"><button class="chip" data-t="" aria-pressed="true">الكل</button>${T.map(t => `<button class="chip" data-t="${t}" aria-pressed="false">${t}</button>`).join('')}</div><div class="wg" id="res"></div><p class="note">كل شخصية هنا قورنت بين مصدرين. إذا كان ظهور شخصية مفاجأة في القصة فلا تجد اسمها هنا.</p></div>`;
  let t = ''; const draw = () => { const q = norm($('#q').value); const X = D.W.filter(w => (!t || w[0] === t) && norm(w.join(' ')).includes(q)); $('#res').innerHTML = X.length ? X.map(w => `<div class="wd"><h3 style="unicode-bidi:plaintext;text-align:right">${esc(w[1])}</h3><p>${bi(w[2])}</p>${w[3] ? `<em>${bi(w[3])}</em>` : ''}</div>`).join('') : '<p class="empty">لا توجد كلمة بهذا الاسم.</p>'; };
  $('#q').oninput = draw; $('#wt').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; t = b.dataset.t; $$('.chip', $('#wt')).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }; draw();
}
const enc = () => 'LV1.' + E.filter(st).map(e => e.n.toString(36)).join('-') + '.' + Object.keys(S.fav).map(n => (+n).toString(36)).join('-');
function me() {
  const d = E.filter(st).length, pc = Math.round(d / E.length * 100), fv = E.filter(e => S.fav[e.n]);
  V.innerHTML = `<div class="wrap page-h"><h1>تقدمي</h1></div><div class="wrap"><div class="prog"><div class="ring" style="--p:${pc}"><b class="ltr">${pc}%</b><small>${d} من ${E.length}</small></div><div><h3>${rank(d)[0]}</h3><p style="color:var(--dim)">${rank(d)[1]}</p></div></div>
  <section class="sec"><h2>حسب الخانة</h2><div class="tbl" style="margin-top:12px">${Object.entries(CAT).map(([k, c]) => `<div style="--c:${c[1]}"><span>${c[0]}</span><span class="b"><i style="width:${cdone(k) / ccount(k) * 100}%"></i></span><span>${cdone(k)} / ${ccount(k)}</span></div>`).join('')}</div></section>
  <section class="sec"><div class="hd"><h2>المفضلة</h2></div>${fv.length ? `<div class="grid">${fv.map(card).join('')}</div>` : '<p style="color:var(--dim)">اضغط «مفضلة» داخل أي سر ليظهر هنا.</p>'}</section>
  <section class="sec"><h2>انقل تقدمك إلى جهاز آخر</h2><p style="color:var(--dim);margin:6px 0 10px">انسخ هذا الرمز، ثم الصقه في نفس الصفحة على الجهاز الثاني واضغط استرجاع.</p><textarea id="tx" aria-label="رمز التقدم">${enc()}</textarea><div class="row" style="margin-top:10px"><button class="btn hot sm" id="cpy">${ic('copy')}نسخ الرمز</button><button class="btn sm" id="imp">استرجاع من الرمز</button></div></section>
  <section class="sec"><h2>إعدادات</h2><div class="row" style="margin-top:12px"><button class="btn sm" id="s1">${S.snd ? 'الصوت مفعّل' : 'الصوت مغلق'}</button><button class="btn sm" id="s2">شاهد الدخولية من جديد</button><button class="btn sm" id="s3">مسح التقدم</button></div></section>
  <p class="foot">المحتوى مأخوذ من ملفك ومن أدلة اللاعبين: GTABOOM وLeonida Routes وPush Square وPowerPyx وHeist Homie وقنوات يوتيوب المذكورة في كل سر. الخريطة من GTA VI Landmarks برخصة CC BY 4.0. تطبيق غير رسمي ولا علاقة له بـ Rockstar Games.</p></div>`;
  $('#cpy').onclick = () => navigator.clipboard?.writeText($('#tx').value).then(() => toast('تم نسخ رمز التقدم'), () => { $('#tx').select(); toast('حدد النص وانسخه'); });
  $('#imp').onclick = () => { const m = $('#tx').value.trim().match(/^LV1\.([0-9a-z-]*)\.([0-9a-z-]*)$/); if (!m) return toast('الرمز غير صحيح'); const g = s => Object.fromEntries(s.split('-').filter(Boolean).map(x => parseInt(x, 36)).filter(n => BY[n]).map(n => [n, 1])); S.done = { ...S.done, ...g(m[1]) }; S.fav = { ...S.fav, ...g(m[2]) }; save(); me(); watch(V); toast('تم استرجاع التقدم'); };
  $('#s1').onclick = () => { S.snd = S.snd ? 0 : 1; save(); $('#s1').textContent = S.snd ? 'الصوت مفعّل' : 'الصوت مغلق'; if (!S.snd) Snd.stop(); };
  $('#s2').onclick = () => { Snd.theme(); runIntro(); };
  let sure = 0; $('#s3').onclick = ev => { if (!sure) { sure = 1; ev.currentTarget.textContent = 'اضغط مرة ثانية للتأكيد'; setTimeout(() => { sure = 0; const b = $('#s3'); if (b) b.textContent = 'مسح التقدم'; }, 3500); return; } S.done = {}; S.fav = {}; S.st = {}; save(); me(); toast('تم مسح التقدم'); };
}
function more() {
  V.innerHTML = `<div class="wrap page-h"><h1>المزيد</h1></div><div class="wrap"><div class="quick" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))"><a class="qk" style="--q:#ffd45c" href="#now">${ic('clock')}<span>ماذا أفعل الآن؟<small>الأسرار المتاحة حسب ساعة اللعبة وفصلك</small></span></a><a class="qk" style="--q:#46e0c8" href="#words">${ic('book')}<span>القاموس<small>أدوات وعصابات وشخصيات ومناطق</small></span></a><a class="qk" style="--q:#ff8fd0" href="#me">${ic('trophy')}<span>تقدمي<small>الرتبة والمفضلة ونقل التقدم</small></span></a></div><section class="sec"><h2>المناطق</h2><div class="grid" style="margin-top:12px">${Object.entries(REG).map(([k, r]) => { const L = E.filter(e => e.rg === k), e = L.find(x => [43, 120, 71, 34].includes(x.n)) || L[0]; return `<button class="cd" data-r="${k}" style="aspect-ratio:1.5;--c:#fff;width:100%"><div class="im" data-th="${e.n}"></div><div class="bx"><h3>${r}</h3><div class="en" style="direction:rtl">${L.length} سراً</div></div></button>`; }).join('')}</div></section></div>`;
  $$('[data-r]').forEach(b => b.onclick = () => { idx = { ...blank(), rg: b.dataset.r }; go('index'); });
}

/* ---------- عارض الصور ---------- */
function light(L, i, cap) {
  const o = document.createElement('div'); o.className = 'lb'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'عارض الصور'); const prev = document.activeElement;
  o.innerHTML = `<div class="hdr"><b></b><button class="icb" data-x aria-label="إغلاق">${ic('x')}</button></div><div class="st"><img alt="" draggable="false"></div><div class="ftr"><button class="icb" data-d="-1" aria-label="السابقة">${ic('back')}</button><span class="ltr" style="min-width:70px;text-align:center;font-weight:800"></span><button class="icb" data-d="1" aria-label="التالية">${ic('next')}</button></div>`; $('#over').append(o);
  const im = $('img', o), S0 = $('.st', o); let z = 1, x = 0, y = 0; const P = new Map(); let dn = null, last = 0;
  const T = () => { const r = S0.getBoundingClientRect(); x = Math.min(0, Math.max(r.width * (1 - z), x)); y = Math.min(0, Math.max(r.height * (1 - z), y)); im.style.transform = `translate(${x}px,${y}px) scale(${z})`; };
  const show = d => { i = (i + d + L.length) % L.length; z = 1; x = y = 0; T(); im.src = L[i]; im.alt = cap[i]; $('b', o).textContent = cap[i]; $('.ftr span', o).textContent = `${i + 1} / ${L.length}`; };
  const zm = (f, X, Y) => { const n = Math.min(5, Math.max(1, z * f)); x = X - (X - x) * n / z; y = Y - (Y - y) * n / z; z = n; T(); };
  const at = e => { const r = S0.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const shut = () => { o.remove(); removeEventListener('keydown', kd, true); prev && prev.focus && prev.focus(); };
  const kd = e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } else if (e.key === 'ArrowLeft') show(1); else if (e.key === 'ArrowRight') show(-1); };
  addEventListener('keydown', kd, true);
  o.onclick = e => { if (e.target.closest('[data-x]')) return shut(); const b = e.target.closest('[data-d]'); if (b) show(+b.dataset.d); };
  S0.onpointerdown = e => { S0.setPointerCapture(e.pointerId); P.set(e.pointerId, at(e)); if (P.size === 1) dn = [...at(e), performance.now()]; else dn = null; };
  S0.onpointermove = e => { if (!P.has(e.pointerId)) return; const n = at(e), q = P.get(e.pointerId); if (P.size === 1) { if (z > 1) { x += n[0] - q[0]; y += n[1] - q[1]; T(); } } else { const [a, b] = [...P.values()], d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); P.set(e.pointerId, n); const [c, d] = [...P.values()]; if (d0) zm(Math.hypot(c[0] - d[0], c[1] - d[1]) / d0, (c[0] + d[0]) / 2, (c[1] + d[1]) / 2); } P.set(e.pointerId, n); };
  S0.onpointerup = S0.onpointercancel = e => { P.delete(e.pointerId); if (!dn || e.type !== 'pointerup') return; const n = at(e), dx = n[0] - dn[0], t = performance.now(); if (z === 1 && Math.abs(dx) > 50) show(dx > 0 ? 1 : -1); else if (Math.abs(dx) < 9) { if (t - last < 320) { z > 1 ? (z = 1, x = y = 0, T()) : zm(2.6, ...n); last = 0; } else last = t; } dn = null; };
  S0.onwheel = e => { e.preventDefault(); zm(Math.exp(-e.deltaY * .002), ...at(e)); }; show(0); $('[data-x]', o).focus();
}

/* ---------- فيلم الدليل ---------- */
let TTS = null; const arVoice = () => { try { return speechSynthesis.getVoices().find(v => /^ar/i.test(v.lang)); } catch (e) {} };
if (window.claude?.use) window.claude.use('tts').then(t => { TTS = t; }).catch(() => {});
function film(n) {
  if (filmStop) filmStop(); const e = BY[n], C = CAT[e.c][1], prev = document.activeElement;
  const o = document.createElement('div'); o.className = 'film'; o.style.setProperty('--c', C); o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'فيلم الدليل');
  const sl = [{ k: 'cover' }, { k: 'map' }, ...e.s.map((t, i) => ({ k: 'step', t, i }))]; if (e.k.length) sl.push({ k: 'code' }); if (e.w) sl.push({ k: 'warn' }); sl.push({ k: 'end' });
  o.innerHTML = `<div class="fg"></div><div class="sd"></div><div class="bs">${sl.map(() => '<i></i>').join('')}</div><div class="tp"><b>${esc(e.ar)}</b><button class="icb" data-v aria-label="القراءة الصوتية">${ic('mute')}</button><button class="icb" data-x aria-label="إغلاق">${ic('x')}</button></div><button class="tz p" aria-label="السابق"></button><button class="tz n" aria-label="التالي"></button><div class="cc" aria-live="polite"></div><div class="cn"><button class="btn" data-b aria-label="السابق">${ic('back')}</button><button class="btn hot" data-p style="min-width:132px">${ic('pause')}<span>إيقاف</span></button><button class="btn" data-f aria-label="التالي">${ic('next')}</button></div>`;
  $('#over').append(o); document.body.style.overflow = 'hidden';
  let i = -1, pl = !reduce, el = 0, t0 = 0, raf, P = null, m = null, voice = 0, talk = 0, dead = false; const fg = $('.fg', o), cc = $('.cc', o), bs = $$('.bs i', o);
  const dur = s => s.k === 'cover' ? 5200 : s.k === 'map' ? 7200 : s.k === 'code' ? 7000 : s.k === 'end' ? 1e9 : Math.max(5200, 2600 + s.t?.length * 62 || 6500);
  const pic = u => { if (m) { m.destroy(); m = null; } fg.innerHTML = u ? `<div class="blur" style="background-image:url(${u})"></div><div class="im" style="background-image:url(${u})"></div>` : ''; };
  const img = k => P ? P.img[Math.min(P.img.length - 1, Math.max(0, k))] : thumbs[n];
  const text = s => s.k === 'cover' ? `${e.ar}. ${e.i}` : s.k === 'map' ? `المكان: ${REG[e.rg]}. التوقيت: ${e.t}` : s.k === 'step' ? bsay(s.t) : s.k === 'code' ? 'الكود. ' + e.k.map(k => k[0] + ': ' + (varc(k[1]) ? k[1] : k[1].split('').join(' '))).join('. ') : s.k === 'warn' ? 'انتبه. ' + bsay(e.w) : 'المكافأة: ' + e.g.join('، ');
  const hush = () => { talk++; try { TTS && TTS.stop && TTS.stop(); } catch (x) {} try { speechSynthesis.cancel(); } catch (x) {} };
  const say = s => { if (!voice) return; hush(); const id = talk, fin = () => { if (id === talk && !dead) { talk = -talk - 1; if (pl && sl[i].k !== 'end') show(i + 1); } }; s._w = 1;
    if (TTS) TTS.speak(text(s)).then(fin, er => { s._w = 0; const c = er && er.code; if (c && !/stop|abort|cancel|replac|interrupt/.test(String(c))) { voice = 0; vb(); toast('القراءة الصوتية غير متاحة الآن'); } });
    else { const v = arVoice(); if (!v) { voice = 0; vb(); return toast('لا يوجد صوت عربي في هذا الجهاز'); } const u = new SpeechSynthesisUtterance(text(s)); u.voice = v; u.lang = v.lang; u.onend = fin; u.onerror = () => { s._w = 0; }; speechSynthesis.speak(u); } };
  const vb = () => { const b = $('[data-v]', o); b.innerHTML = ic(voice ? 'vol' : 'mute'); b.classList.toggle('on', !!voice); };
  const show = k => {
    if (dead || k < 0) return; if (k >= sl.length) return; i = k; el = 0; t0 = performance.now(); const s = sl[i]; s._w = 0; const N = P ? P.img.length : 1;
    if (s.k === 'map') { if (m) m.destroy(); fg.innerHTML = '<div class="mp"></div>'; const ps = pinset(e); m = new MapCore.LMap($('.mp', fg), { pins: ps, labels: D.B, nocluster: true, night: S.night }); m.sel = ps[0]; const mm = m; requestAnimationFrame(() => { if (m !== mm) return; mm.size(); mm.whole(); const z = e.r ? Math.min(.9, 130 / e.r) : 1.3; setTimeout(() => { if (m === mm) mm.fly(e.x, e.y - innerHeight * .12 / z, z, 3600); }, 700); }); cc.innerHTML = `<div class="ct"><i>${ic('pin')}</i><p>${REG[e.rg]}</p><p style="font-size:19px;color:var(--pe)">${esc(e.t)}</p></div>`; }
    else { pic(s.k === 'step' ? img(e.s.length > 1 ? Math.round(s.i * (N - 1) / (e.s.length - 1)) : 0) : img(e.ci)); cc.innerHTML = `<div class="ct">${s.k === 'cover' ? `<span class="tag" style="background:var(--c);color:#1d0c38">${CAT[e.c][0]}</span><h2>${esc(e.ar)}</h2><p style="font-size:clamp(18px,2.4vw,24px);font-weight:500">${esc(e.i)}</p>` : s.k === 'step' ? `<i>${s.i + 1}</i><p>${bi(s.t)}</p>` : s.k === 'code' ? e.k.map(c => `<p style="font-size:19px;color:var(--pe)">${esc(c[0])}</p><div class="big${long(c[1]) || varc(c[1]) || e.k.length > 2 ? ' l' : ''}">${esc(c[1])}</div>`).join('') : s.k === 'warn' ? `<i style="background:#ff5c9e">${ic('warn')}</i><p>${bi(e.w)}</p>` : `<h2>المكافأة</h2><ul>${e.g.map(x => `<li>${bi(x)}</li>`).join('')}</ul>`}</div>`; }
    bs.forEach((b, j) => b.style.setProperty('--w', j < i ? '100%' : '0%')); if (s.k === 'end') setP(false, 1); say(s);
  };
  const setP = (v, q) => { pl = v; t0 = performance.now(); const b = $('[data-p]', o), end = sl[i]?.k === 'end'; b.innerHTML = end ? `${ic('film')}<span>من البداية</span>` : `${ic(v ? 'pause' : 'play')}<span>${v ? 'إيقاف' : 'تشغيل'}</span>`; if (!v && !q) hush(); else if (v && !q && voice && sl[i]) say(sl[i]); };
  const tick = t => { if (dead) return; const s = sl[i]; if (s && pl && !document.hidden) { el += Math.min(100, t - t0); const D0 = dur(s); let w = el / D0; if (s._w && w > .97) w = .97; bs[i].style.setProperty('--w', Math.min(100, w * 100) + '%'); if (w >= 1 && s.k !== 'end') show(i + 1); } t0 = t; raf = requestAnimationFrame(tick); };
  const stop = filmStop = () => { if (dead) return; dead = true; filmStop = null; hush(); cancelAnimationFrame(raf); m && m.destroy(); removeEventListener('keydown', kd, true); document.body.style.overflow = ''; o.remove(); prev && prev.focus && document.contains(prev) && prev.focus(); };
  const kd = ev => { if ($('.lb')) return; if (ev.key === 'Escape') stop(); else if (ev.key === 'ArrowLeft') nxt(); else if (ev.key === 'ArrowRight') show(Math.max(0, i - 1)); else if (ev.key === ' ') { ev.preventDefault(); $('[data-p]', o).click(); } };
  const nxt = () => { if (i < sl.length - 1) { const w = pl; show(i + 1); if (sl[i].k !== 'end' && !w) setP(false, 1); } };
  const pvs = () => { if (sl[i].k === 'end') setP(!reduce, 1); show(Math.max(0, i - 1)); if (!pl) setP(false, 1); else setP(true, 1); };
  addEventListener('keydown', kd, true);
  $('.tz.p', o).onclick = $('[data-b]', o).onclick = pvs; $('.tz.n', o).onclick = $('[data-f]', o).onclick = nxt; $('[data-x]', o).onclick = stop;
  $('[data-p]', o).onclick = () => { if (sl[i].k === 'end') { show(0); setP(true, 1); } else setP(!pl); };
  $('[data-v]', o).onclick = () => { voice = voice ? 0 : 1; vb(); voice ? say(sl[i]) : (hush(), sl[i]._w = 0); };
  if (!TTS && !('speechSynthesis' in window)) $('[data-v]', o).hidden = true;
  setP(pl, 1); show(0); raf = requestAnimationFrame(tick); $('[data-p]', o).focus({ preventScroll: true });
  pack(n).then(p => { if (dead) return; P = p; if (i === 0) { pic(img(e.ci)); } }).catch(() => {});
}

/* ---------- التنقل ---------- */
const PG = { home, map: mapPage, index, codes, now, words, me, more }, pos = {}; let cur = '', hist = 0;
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home', m = h.match(/^(s|c)-(\w+)$/);
  if (filmStop) filmStop(); $('.lb')?.remove(); if (cur) pos[cur] = scrollY; cleanup.forEach(f => f()); cleanup = [];
  const same = cur === h; cur = h; hist++;
  if (m) m[1] === 's' ? secret(+m[2]) : cat(m[2]); else (PG[h] || home)();
  nav(m ? (m[1] === 'c' ? 'home' : 'index') : ['now', 'words', 'me'].includes(h) ? 'more' : PG[h] ? h : 'home');
  const e = m && m[1] === 's' ? BY[+m[2]] : null; document.title = e ? e.ar : 'أسرار ليونيدا';
  padIn(); watch(V); V.style.animation = 'none'; void V.offsetWidth; V.style.animation = '';
  scrollTo(0, m || same ? 0 : pos[h] || 0); if (hist > 1 && !idx.focus && document.activeElement?.id !== 'q') V.focus({ preventScroll: true });
}
document.addEventListener('click', e => { if (e.target.closest('[data-back]')) { if (hist > 1) history.back(); else go('home'); } });

/* ---------- الإقلاع ---------- */
async function boot() {
  $('#scene').innerHTML = scene(); const bar = p => $('#barI').style.width = p + '%'; bar(6);
  try {
    const r = await fetch('data.json'); if (!r.ok) throw Error(r.status);
    const rd = r.body && r.body.getReader ? r.body.getReader() : null; let txt;
    if (rd) { const ch = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; bar(6 + Math.min(44, n / 460000 * 44)); } txt = await new Blob(ch).text(); } else txt = await r.text();
    D = JSON.parse(txt); E = D.E; E.forEach(e => BY[e.n] = e); bar(52);
    hero = D.H.map(n => ({ n, u: `img/h${n}.webp` }));
    const hb = new Promise((ok, no) => { const i = new Image(); i.onload = ok; i.onerror = no; i.src = hero[0].u; });
    await Promise.all([hb.then(() => bar(76)), MapCore.init(D.T).then(() => bar(94))]);
    $('.start .sub').textContent = `${E.length} سراً · ${E.filter(e => e.k.length).length} مكاناً بأكواده · خريطة كاملة حتى المبنى`;
  } catch (err) {
    $('#goT').textContent = 'إعادة المحاولة'; $('#go').disabled = false; $('#go').onclick = () => location.reload(); $('.start .sub').textContent = location.protocol === 'file:' ? 'افتح التطبيق من ملف التشغيل المرفق وليس من index.html مباشرة.' : 'لم تصل البيانات. تحقق من الاتصال ثم أعد المحاولة.'; return;
  }
  bar(100); loadThumbs('sec'); setTimeout(() => Object.keys(CAT).forEach((c, i) => setTimeout(() => loadThumbs(c), i * 250)), 400);
  const G = $('#go'), K = $('#skip'); G.disabled = K.disabled = false; $('#goT').textContent = 'ابدأ';
  const enter = () => { document.body.classList.remove('boot'); $('#app').hidden = false; $('#start').classList.add('out'); setTimeout(() => $('#start').remove(), 700); route(); addEventListener('hashchange', route); };
  G.onclick = () => { S.seen = 1; save(); if (reduce) return enter(); Snd.theme(); G.disabled = K.disabled = true; runIntro().then(enter); };
  K.onclick = enter;
  if (/^#(s|c)-|^#(map|index|codes|now|words|me|more)$/.test(location.hash)) enter(); else G.focus({ preventScroll: true });
}
window.__L = { S, film, get map() { return map; }, get mini() { return mini; } };
boot();
})();
