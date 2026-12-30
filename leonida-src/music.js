//@@music
/* ---------- موسيقى الدخولية: لحن التطبيق، أو ملف من جهاز المستخدم (يبقى على جهازه فقط) ---------- */
const ILEN = 18, IDROP = 12.5;
const Mus = {
  db() { return new Promise((ok, no) => { const r = indexedDB.open('leonida-music', 1); r.onupgradeneeded = () => r.result.createObjectStore('m'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); },
  async io(mode, f) { const d = await this.db(); try { return await new Promise((ok, no) => { const t = d.transaction('m', mode), q = f(t.objectStore('m')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }); } finally { d.close(); } },
  get() { return this.io('readonly', s => s.get('own')).catch(() => null); },
  put(v) { return this.io('readwrite', s => s.put(v, 'own')); },
  del() { return this.io('readwrite', s => s.delete('own')).catch(() => {}); },
  decode(b) { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; return new Promise((ok, no) => { const p = new O(2, 1, 44100).decodeAudioData(b, ok, no); p && p.catch && p.catch(no); }); },
  /* نحتفظ بالمقطع المطلوب وحده في الذاكرة */
  slice(a, from) { const r = a.sampleRate, s = Math.floor(Math.max(0, Math.min(from, a.duration - 1)) * r), n = Math.min(a.length - s, Math.ceil(ILEN * r)), o = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(a.numberOfChannels, n, r).createBuffer(a.numberOfChannels, n, r); for (let c = 0; c < a.numberOfChannels; c++) o.getChannelData(c).set(a.getChannelData(c).subarray(s, s + n)); return o; },
  /* قوة الصوت كل ربع ثانية */
  env(a) { const r = a.sampleRate, w = Math.floor(r / 4), d = a.getChannelData(0), L = []; for (let i = 0; i + w <= d.length; i += w) { let q = 0; for (let k = i; k < i + w; k += 8) q += d[k] * d[k]; L.push(Math.sqrt(q / (w / 8))); } return L; },
  /* أقوى دخلة في الأغنية نضعها على لحظة ظهور GTA VI */
  best(L) { const N = L.length, k = IDROP * 4, avg = (a, b) => { let s = 0, n = 0; for (let i = Math.max(0, a); i < Math.min(N, b); i++) { s += L[i]; n++; } return n ? s / n : 0; }; let bi = 0, bv = -1; for (let i = k; i < N - 16; i++) { const v = avg(i, i + 16) - .8 * avg(i - 12, i); if (v > bv) { bv = v; bi = i; } } return bv < 0 ? 0 : Math.max(0, (bi - k) / 4); },
  gain(a) { const L = this.env(a), m = Math.max(...L, .02); return Math.min(1.6, .34 / m); },
  own: 0,
  async load() {
    if (S.mus === 'own') { const m = await this.get(); if (m) try { const a = this.slice(await this.decode(await m.b.arrayBuffer()), m.from); Snd.gain = this.gain(a); this.own = 1; return a; } catch (e) {} }
    this.own = 0; Snd.gain = 1.4; const r = await fetch('theme.mp3'); if (!r.ok) throw Error(r.status); return this.decode(await r.arrayBuffer());
  }
};
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function musicBox() {
  const o = document.createElement('div'), prev = document.activeElement; let cur0 = null, a = null, L = [], from = 0, play = null, dead = false, tm; o.className = 'musb'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'موسيقى الدخولية');
  o.innerHTML = `<div class="mbx"><div class="hd" style="margin:0"><h2>موسيقى الدخولية</h2><button class="icb" data-x aria-label="إغلاق">${ic('x')}</button></div>
  <button class="mop" data-m="app"><i></i><span><b>لحن التطبيق</b><small>لحن أصلي بجو Vice City، مضبوط على حركة الدخولية</small></span></button>
  <button class="mop" data-m="own"><i></i><span><b>أغنيتي</b><small id="mnm">اختر ملف صوت من جهازك، مثل الأغنية الرسمية</small></span></button>
  <div id="own" hidden><div class="wv"><canvas width="640" height="120" aria-hidden="true"></canvas><u></u><s></s></div><label for="mfr">ابدأ من <b class="ltr" id="mft">0:00</b></label><input id="mfr" type="range" min="0" step=".25" value="0"><p class="note">الخط الوردي هو لحظة ظهور GTA VI. ضعه على أقوى دخلة في الأغنية.</p><div class="row"><button class="btn sm" data-au>${ic('dice')}اضبطها لي</button><button class="btn sm" data-ch>${ic('bag')}ملف آخر</button></div></div>
  <input type="file" id="mfl" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.flac" hidden>
  <div class="row mfo"><button class="btn sm" data-pl></button><button class="btn hot sm" data-ok>احفظ</button></div><p class="note">ملفك يبقى على هذا الجهاز وحده، ولا يُرفع إلى أي مكان.</p></div>`;
  $('#over').append(o); let mode = S.mus === 'own' ? 'own' : 'app', blob = null, name = '';
  const stop = () => { clearTimeout(tm); if (play) { try { play.stop(); } catch (e) {} play = null; } pb(); };
  const pb = () => { $('[data-pl]', o).innerHTML = play ? `${ic('pause')}أوقف` : `${ic('play')}اسمع`; };
  const draw = () => {
    $$('.mop', o).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode)); $('#own', o).hidden = !(mode === 'own' && a); $('[data-ok]', o).disabled = mode === 'own' && !a; $('[data-pl]', o).disabled = mode === 'own' && !a; if (name) $('#mnm', o).textContent = name;
    if (!a) return; const D0 = a.duration, w = $('.wv', o), f = $('#mfr', o); f.max = Math.max(0, D0 - 4); f.value = from; $('#mft', o).textContent = clock(from); $('u', w).style.cssText = `left:${from / D0 * 100}%;width:${Math.min(ILEN, D0 - from) / D0 * 100}%`; $('s', w).style.left = Math.min(100, (from + IDROP) / D0 * 100) + '%';
  };
  const wave = () => { const c = $('canvas', o), g = c.getContext('2d'), m = Math.max(...L, .01), n = 128; g.clearRect(0, 0, 640, 120); g.fillStyle = '#d8c2ff'; for (let i = 0; i < n; i++) { const s = Math.floor(i / n * L.length), e = Math.max(s + 1, Math.floor((i + 1) / n * L.length)), v = Math.max(...L.slice(s, e), 0) / m, h = Math.max(3, v * 112); g.fillRect(i * 5 + 1, 60 - h / 2, 3, h); } };
  const take = async (b, nm, fr) => { $('#mnm', o).textContent = 'جارٍ قراءة الملف…'; try { const x = await Mus.decode(await b.arrayBuffer()); if (dead) return; if (x.duration < 5) throw Error('short'); a = x; blob = b; name = nm; L = Mus.env(a); from = fr === undefined ? Mus.best(L) : Math.min(fr, a.duration - 1); mode = 'own'; wave(); draw(); } catch (e) { name = ''; if (!a) mode = 'app'; draw(); $('#mnm', o).textContent = 'هذا الملف لا يُقرأ هنا. جرّب ملف mp3 أو m4a.'; } };
  const hear = async () => { if (play) return stop(); const c = Snd.on() || (S.snd = 1, save(), Snd.on()); if (!c) return; let b, g; if (mode === 'own') { b = Mus.slice(a, from); g = Mus.gain(b); } else { try { b = cur0 || (cur0 = await Mus.decode(await (await fetch('theme.mp3')).arrayBuffer())); } catch (e) { return toast('لم يصل اللحن. تحقق من الاتصال'); } g = 1.4; } if (dead) return; const s = c.createBufferSource(), v = c.createGain(); s.buffer = b; v.gain.value = g; s.connect(v); v.connect(Snd.out); s.start(); play = s; pb(); tm = setTimeout(stop, Math.min(ILEN, b.duration) * 1000); };
  const shut = () => { if (dead) return; dead = true; stop(); removeEventListener('keydown', kd, true); o.remove(); prev && prev.focus && document.contains(prev) && prev.focus(); };
  const kd = e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } }; addEventListener('keydown', kd, true);
  $('#mfl', o).onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (f.size > 60 * 1048576) return toast('الملف كبير جداً. اختر ملفاً أقل من 60 ميغا'); stop(); take(f, f.name); };
  $('#mfr', o).oninput = e => { from = +e.target.value; stop(); draw(); };
  o.onclick = async e => {
    if (e.target === o || e.target.closest('[data-x]')) return shut(); const m = e.target.closest('[data-m]'); if (m) { stop(); if (m.dataset.m === 'own' && !a) return $('#mfl', o).click(); mode = m.dataset.m; return draw(); }
    if (e.target.closest('[data-ch]')) return $('#mfl', o).click(); if (e.target.closest('[data-au]')) { from = Mus.best(L); stop(); return draw(); } if (e.target.closest('[data-pl]')) return hear();
    if (e.target.closest('[data-ok]')) { try { if (mode === 'own') await Mus.put({ b: new Blob([blob], { type: blob.type || 'audio/mpeg' }), n: name, from }); S.mus = mode; save(); Snd.buf = null; await Snd.load(); toast(mode === 'own' ? 'أغنيتك تشتغل في الدخولية' : 'رجع لحن التطبيق'); shut(); } catch (x) { toast('لا يسمح هذا الجهاز بحفظ الملف هنا'); } }
  };
  pb(); draw(); Mus.get().then(m => { if (m && !dead) { const k = mode; take(m.b, m.n, m.from).then(() => { mode = k; draw(); }); } }); $('[data-x]', o).focus({ preventScroll: true });
}
document.addEventListener('click', e => { if (e.target.closest('[data-music]')) { Snd.stop(); musicBox(); } });
//@@end
