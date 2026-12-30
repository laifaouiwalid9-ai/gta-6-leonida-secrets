//@@wear
/* ---------- الملابس: النادرة، والأطقم، والتسريحات ---------- */
const WL = window.LEO, WI = WL.wrim, WR = WL.wr, WO = WL.of, WH = WL.hr, WBY = Object.fromEntries([...WR.map(x => [x.id, ['r', x]]), ...WO.map(x => [x.id, ['o', x]]), ...WH.map(x => [x.id, ['h', x]])]);
const WWHO = { jl: 'لجيسون ولوسيا', j: 'لجيسون', l: 'للوسيا', d: 'للاثنين معاً' }, WTAB = { S: 'Signature', T: 'Standard', M: 'Magazine Styles' };
const usd = n => `<bdi class="usd">$${n.toLocaleString('en-US')}</bdi>`;
/* خلية من ورقة صور: خلفية فقط، بلا قص في الذاكرة */
const wcell = r => { const [f, x, y, w, h] = r, [W, H] = WI.sz[f], X = x + 1, Y = y + 1, a = w - 2, b = h - 2; return `background-image:url(img/${f}.webp);background-size:${(W / a * 100).toFixed(3)}% ${(H / b * 100).toFixed(3)}%;background-position:${(W - a ? X / (W - a) * 100 : 0).toFixed(3)}% ${(H - b ? Y / (H - b) * 100 : 0).toFixed(3)}%`; };
const wpic = (id, c = 'im') => `<span class="${c}" style="${wcell(WI.c[id])}"></span>`;
const own = id => !!(S.wr && S.wr[id]) || SV.has('w', id), wgot = (id, k) => !!(S.wo && S.wo[id] && S.wo[id][k]) || SV.has('k', k);
const wsum = o => o.pc.reduce((a, k) => a + Math.abs(WL.opc[k][4] || 0), 0), wleft = o => o.pc.reduce((a, k) => a + (wgot(o.id, k) ? 0 : Math.abs(WL.opc[k][4] || 0)), 0), wapx = o => o.pc.some(k => WL.opc[k][4] < 0), wunk = o => o.pc.some(k => WL.opc[k][4] == null);
const wprice = o => `${wapx(o) ? 'حوالي ' : ''}${usd(wsum(o))}${wunk(o) ? '+' : ''}`;
const hook = '<svg class="hk" viewBox="0 0 40 34" aria-hidden="true"><path d="M20 18c0-5 6-5 6-10a6 6 0 0 0-12 0M20 18 3 31h34z"/></svg>';
const wrc = x => `<a class="wc${own(x.id) ? ' got' : ''}" href="#w-${x.id}">${hook}${wpic(x.id)}<span class="tag">${bi(x.pr)}</span>${own(x.id) ? `<span class="gt" aria-label="عندك">${ic('check')}</span>` : ''}<b>${bi(x.t)}</b><small>${WWHO[x.who]}</small></a>`;
const woc = o => { const n = o.pc.filter(k => wgot(o.id, k)).length; return `<a class="wc wk${n === o.pc.length ? ' got' : ''}" href="#w-${o.id}">${hook}${wpic(o.id)}<span class="tag">${wprice(o)}</span>${n ? `<span class="gt">${n === o.pc.length ? ic('check') : `<bdi>${n}/${o.pc.length}</bdi>`}</span>` : ''}<b>${bi(o.t)}</b><small><bdi>${esc(o.en)}</bdi></small>${o.ue ? '<em>Ultimate Edition</em>' : ''}</a>`; };
const whc = h => `<a class="wc wm2" href="#w-${h.id}">${wpic(h.id)}<span class="tag">${usd(h.pr)}</span><b>${bi(h.t)}</b><small><bdi>${esc(h.en)}</bdi></small>${h.mg ? '<em>تُفتح من مجلة</em>' : h.sl && h.sl.length === 1 ? '<em>صالون واحد فقط</em>' : ''}</a>`;
const wfind = (q, n = 5) => { const w = norm(q); if (w.length < 2) return []; const t = ([k, x]) => k === 'r' ? `${x.t} ${x.en} ${x.i} ملابس نادرة` : k === 'o' ? `${x.t} ${x.en} ${x.i} طقم اطقم ملابس outfit ${x.pc.map(p => WL.opc[p].slice(0, 2).join(' ') + ' ' + WL.osh[WL.opc[p][3]][0]).join(' ')}` : `${x.t} ${x.en} تسريحة تسريحات شعر hair ${(x.sl || []).map(s => WL.hsl[s][0]).join(' ')}`; return Object.values(WBY).filter(p => norm(t(p)).includes(w)).slice(0, n).map(([k, x]) => ({ id: x.id, t: x.t, k: { r: 'ملابس نادرة', o: 'طقم', h: x.k === 'b' ? 'لحية' : 'تسريحة' }[k] })); };
const wrail = L => `<div class="wr0">${L.map((id, i) => `<a class="hg" href="#w-${id}" style="--i:${i}" aria-label="${esc(WBY[id][1].t)}">${hook}${wpic(id)}</a>`).join('')}</div>`;
function wear() {
  const T = S.wt || 'r', W = { r: ['ملابس نادرة', WR.length], o: ['أفضل الأطقم', WO.length], h: ['أفضل التسريحات', WH.length] };
  V.innerHTML = `<header class="wh">${wrail(['o_wick', 'o_naga', 'o_tommy', 'o_pana', 'o_kiryu', 'o_max', 'o_tony'])}<div class="wrap"><h1>الملابس النادرة</h1><p>قطع لا يعرفها الناس، وأطقم جاهزة بأسعارها ومحلاتها، وتسريحات تليق بها.</p></div></header>
  <div class="wrap"><div class="wtabs" role="tablist" aria-label="أقسام الملابس">${Object.entries(W).map(([k, w]) => `<button role="tab" data-t="${k}" aria-selected="${T === k}"><b>${w[0]}</b><span>${w[1]}</span></button>`).join('')}</div><div id="wb"></div></div>`;
  const F = { r: [['a', 'الكل'], ['j', 'يلبسها جيسون'], ['l', 'تلبسها لوسيا'], ['m', 'ما ينقصني']], o: [['a', 'الكل'], ['j', 'جيسون'], ['l', 'لوسيا'], ['d', 'للاثنين'], ['c', 'أقل من $400']], h: [['a', 'الكل'], ['j', 'جيسون'], ['l', 'لوسيا'], ['b', 'لحى وشوارب'], ['m', 'من المجلات']] };
  const tips = L => `<section class="sec"><div class="hd"><h2>قبل أن تشتري</h2></div><dl class="dl g2">${L.map(x => `<div><dt>${bi(x[0])}</dt><dd>${bi(x[1])} <a href="${x[2]}" target="_blank" rel="noopener">المصدر</a></dd></div>`).join('')}</dl></section>`;
  const draw = () => {
    const t = S.wt || 'r'; S.wf = S.wf || {}; const f = F[t].some(x => x[0] === S.wf[t]) ? S.wf[t] : 'a', chips = `<div class="chips" id="wf">${F[t].map(([k, n]) => `<button class="chip" data-f="${k}" aria-pressed="${f === k}">${bi(n)}</button>`).join('')}</div>`;
    $$('.wtabs [data-t]').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
    let h = '';
    if (t === 'r') {
      const n = WR.filter(x => own(x.id)).length, L = WR.filter(x => f === 'a' || (f === 'm' ? !own(x.id) : x.who.includes(f)));
      h = `<div class="wgo"><b><bdi>${n} / ${WR.length}</bdi></b><span>${n ? 'قطعة في خزانتك' : 'علّم كل قطعة تأخذها، ونحسب لك ما ينقصك'}</span><i><u style="width:${n / WR.length * 100}%"></u></i></div>${chips}${Object.entries(WL.wrg).map(([k, g]) => { const X = L.filter(x => x.g === k); return X.length ? `<div class="gsec"><h3>${g[0]}</h3><p>${bi(g[1])}</p></div><div class="wgrid">${X.map(wrc).join('')}</div>` : ''; }).join('') || '<p class="wnone">خزانتك كاملة: كل القطع عندك.</p>'}${tips(WL.wrt)}<p class="note">كل قطعة هنا لها مصدران على الأقل: مواقع معروفة، أو خريطة ولقطات فيديو. لم نجرّبها داخل اللعبة بأنفسنا، والمصادر داخل كل صفحة.</p>`;
    } else if (t === 'o') {
      const L = WO.filter(o => f === 'a' || (f === 'c' ? wsum(o) < 400 : o.who === f)), G = [['j', 'أطقم جيسون'], ['l', 'أطقم لوسيا'], ['d', 'طقم للاثنين']];
      h = `<p class="wlead">كل طقم فيه وصل شراء: القطعة بصورتها ولونها ومحلها وسعرها. علّم ما اشتريته، ونحسب لك الباقي.</p>${chips}${G.map(([k, n]) => { const X = L.filter(o => o.who === k); return X.length ? `<div class="gsec"><h3>${n}</h3></div><div class="wgrid">${X.map(woc).join('')}</div>` : ''; }).join('')}${tips(WL.oft)}<p class="note">الأسعار من المصادر المكتوبة في كل صفحة. إذا رأيت سعراً آخر على شاشتك فسعر اللعبة هو الصحيح.</p>`;
    } else {
      const L = WH.filter(x => f === 'a' || (f === 'b' ? x.k === 'b' : f === 'm' ? x.mg : x.who === f)), G = [['شعر جيسون', x => x.who === 'j' && x.k === 'h'], ['لحى وشوارب جيسون', x => x.k === 'b'], ['شعر لوسيا', x => x.who === 'l']];
      h = `<p class="wlead">الصورة من الصالون نفسه، والاسم الإنجليزي كما تراه في القائمة. اختر التسريحة لتعرف أي صالون يعملها.</p>${chips}${G.map(([n, q]) => { const X = L.filter(q); return X.length ? `<div class="gsec"><h3>${n}</h3></div><div class="wgrid hg4">${X.map(whc).join('')}</div>` : ''; }).join('')}${tips(WL.hrt)}<p class="note">المصادر: Dexerto وRankedBoost وGTA6.house للأسعار والصالونات، وGTA BOOM لأماكن المجلات.</p>`;
    }
    $('#wb').innerHTML = h;
  };
  $('.wtabs').onclick = e => { const b = e.target.closest('[data-t]'); if (!b || S.wt === b.dataset.t) return; S.wt = b.dataset.t; save(); draw(); };
  $('#wb').onclick = e => { const b = e.target.closest('#wf [data-f]'); if (!b) return; S.wf[S.wt || 'r'] = b.dataset.f; save(); const x = $('#wf').scrollLeft; draw(); $('#wf').scrollLeft = x; };
  draw();
}
/* خريطة صغيرة بنقاط */
const wmapBox = (h, P, note) => `<section class="box o5" id="loc"><h2>${h}</h2><div class="mm" id="mm"><div class="lv"><button data-z=".055">من بعيد</button><button data-z=".42">المنطقة</button><button class="on" data-z="${ZX}">بالضبط</button></div><div class="zz"><button class="icb" data-zm="1.7" aria-label="تكبير">${ic('plus')}</button><button class="icb" data-zm=".59" aria-label="تصغير">${ic('minus')}</button></div></div>${P.length > 1 ? `<div class="pts">${P.map((p, j) => `<button data-p="${j}"${j ? '' : ' class="on"'}>${bi(p[0])}</button>`).join('')}</div>` : ''}${note || (P[0][3] ? '<p class="note">الدائرة منطقة بحث، والمكان داخلها.</p>' : '')}<button class="btn sm" id="big" style="width:100%;margin-top:14px">${ic('full')}افتح في الخريطة الكبيرة</button></section>`;
function wmapOn(P, lay) {
  const mm = $('#mm'); if (!mm) return; const pins = P.map((p, j) => ({ x: p[1], y: p[2], r: p[3] || 0, c: j ? '#fff' : '#ff8fb1', l: j + 1, t: p[0] }));
  mini = new MapCore.LMap(mm, { pins, labels: D.B, nocluster: true, night: S.night, onPick: p => { if (p && p.t) toast(p.t); } }); mini.sel = pins[0]; cleanup.push(() => { mini && mini.destroy(); mini = null; });
  const zf = p => p.r ? Math.min(1, 150 / p.r) : 1.05, lv = $$('.lv button', mm); mini.set(pins[0].x, pins[0].y, zf(pins[0]));
  $('.lv', mm).onclick = ev => { const b = ev.target.closest('button'); if (!b) return; lv.forEach(x => x.classList.toggle('on', x === b)); const z = +b.dataset.z, s = mini.sel || pins[0]; mini.fly(s.x, s.y, z > 1 && s.r ? Math.min(z, 170 / s.r) : z, 900); };
  $('.zz', mm).onclick = ev => { const b = ev.target.closest('[data-zm]'); if (b) mini.zoomTo(+b.dataset.zm); };
  const to = j => { const q = pins[j], pt = $('.wx .pts'); if (pt) $$('button', pt).forEach(x => x.classList.toggle('on', +x.dataset.p === j)); mini.sel = q; mini.fly(q.x, q.y, zf(q), 1300); mm.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const pt = $('.wx .pts'); if (pt) pt.onclick = ev => { const b = ev.target.closest('[data-p]'); if (b) to(+b.dataset.p); };
  $('#big').onclick = () => { const s = mini.sel || pins[0]; MS.sel = MS.solo = 0; MS.dots[lay] = 1; MS.cam = [s.x, s.y, zf(s)]; go('map'); }; return to;
}
const whead = (x, mt, extra) => `<header class="wp wrap"><div class="wpi">${hook}${wpic(x.id)}</div><div class="tt"><p class="mt">${mt}</p><h1>${bi(x.t)}</h1><p class="en">${esc(x.en)}</p><p class="lead">${bi(x.i)}</p>${extra || ''}</div></header>`;
const wsrc = (L, n) => `<section class="box o7"><h2>المصادر</h2><div class="src">${L.map(u => `<a href="${esc(u[1])}" target="_blank" rel="noopener" class="ltr">${esc(u[0])}</a>`).join('')}</div>${n ? `<p class="note">${n}</p>` : ''}</section>`;
const wnx = (L, x) => { const i = L.indexOf(x), p = L[(i - 1 + L.length) % L.length], n = L[(i + 1) % L.length]; return `<div class="nx"><a class="btn" href="#w-${p.id}">${ic('back')}السابق</a><a class="btn" href="#w-${n.id}">التالي${ic('next')}</a></div>`; };
const wnote = L => L.length ? `<section class="box o4 gw"><h2>انتبه</h2><ul>${L.map(x => `<li>${kb(x)}</li>`).join('')}</ul></section>` : '';
const wgal = new Map(), wcut = (k, f, r) => { if (!wgal.has(k)) { const p = cut(`img/${f}.webp`, r); p.catch(() => wgal.delete(k)); wgal.set(k, p); } return wgal.get(k); };
/* الخطوات بصورها: s = [النص، الصورة]، والصور من ورقة f */
const wsteps = (s, sm, done) => `<ol class="steps">${s.map((q, j) => { const m = sm[j], u = m >= 0 && sm.indexOf(m) === j; return `<li${u ? ' class="p"' : ''}><button data-s="${j}" aria-pressed="${!!done[j]}"><i>${j + 1}</i><span>${kb(q[0])}</span></button>${u ? `<button class="sp" data-g="${m}" aria-label="تكبير صورة الخطوة ${j + 1}"></button>` : ''}</li>`; }).join('')}</ol>`;
function wfill(id, u, cap) { if (cur !== 'w-' + id) return; $$('.wx [data-g]').forEach(b => { b.innerHTML = `<img src="${u[+b.dataset.g]}" alt="${esc(cap[+b.dataset.g])}">`; }); }
function wstepOn(id, get, cap) {
  $$('.wx .steps').forEach(o => o.onclick = ev => { const p = ev.target.closest('[data-g]'); if (p) return get().then(u => light(u, +p.dataset.g, cap)).catch(() => {}); const b = ev.target.closest('[data-s]'); if (!b) return; S.gs = S.gs || {}; const k = 'w_' + id, a = { ...S.gs[k] }, j = b.dataset.s; a[j] ? delete a[j] : a[j] = 1; Object.keys(a).length ? S.gs[k] = a : delete S.gs[k]; save(); b.setAttribute('aria-pressed', !!a[j]); if (a[j]) Snd.hit(); });
  get().then(u => wfill(id, u, cap)).catch(() => {});
}
function wearP(id) { const w = WBY[id]; if (!w) return go('wear'); S.wt = w[0]; ({ r: wrP, o: woP, h: whP })[w[0]](w[1]); }
/* قطعة نادرة */
function wrP(x) {
  const g = WL.wrg[x.g], im = WI.r[x.id], on = (S.gs && S.gs['w_' + x.id]) || {}, L = WR.filter(y => y.g === x.g && y !== x), O = WO.filter(o => o.pc.some(k => WL.opc[k][6] === x.id));
  V.innerHTML = `<article class="wx">${whead(x, `<span>${g[0]}</span><span>${WWHO[x.who]}</span>`, `<button class="btn wown" id="wo1" aria-pressed="${own(x.id)}">${ic('check')}<span></span></button>`)}
  <div class="wrap"><div class="two"><div class="col">
  <section class="box o3" id="sol"><h2>الخطوات</h2>${wsteps(x.s, im.sm, on)}</section>${wnote(x.w)}
  ${x.v ? `<section class="box o6"><h2>فيديو المكان</h2><a class="vid" href="https://www.youtube.com/watch?v=${x.v}" target="_blank" rel="noopener"><img alt="${esc(x.t)}" id="wv"><span class="pb">${ic('play')}</span></a></section>` : ''}
  ${wsrc(x.src)}</div>
  <div class="col"><section class="facts o2"><div class="f-g">${ic('bag')}<dl><dt>السعر</dt><dd>${bi(x.pr)}</dd></dl></div><div>${ic('duo')}<dl><dt>من يلبسها</dt><dd>${WWHO[x.who]}</dd></dl></div><div>${ic('pin')}<dl><dt>المكان</dt><dd>${x.p.length ? bi(x.p[0][0]) : 'بلا مكان ثابت'}</dd></dl></div></section>
  ${x.p.length ? wmapBox('المكان', x.p) : ''}</div></div>
  ${O.length ? `<section class="sec"><div class="hd"><h2>أطقم فيها هذه القطعة</h2></div><div class="rail wrl">${O.map(woc).join('')}</div></section>` : ''}
  ${x.ln.length ? `<section class="sec"><div class="hd"><h2>أسرار مرتبطة</h2></div><div class="rail">${x.ln.map(n => BY[n]).filter(e => e && !sealed(e)).map(card).join('')}</div></section>` : ''}
  <section class="sec"><div class="hd"><h2>${g[0]}</h2><a href="#wear">الكل</a></div><div class="rail wrl">${L.map(wrc).join('')}</div></section>${wnx(WR, x)}</div></article>`;
  paint(); const cap = im.im.map((_, k) => { const j = im.sm.indexOf(k); return j >= 0 ? `الخطوة ${j + 1}` : x.t; }), get = () => wcut(x.id, im.f, im.im);
  wstepOn(x.id, get, cap); get().then(u => { const v = $('#wv'); if (v && cur === 'w-' + x.id) v.src = u[im.cv]; }).catch(() => {});
  const b = $('#wo1'), lab = () => { b.setAttribute('aria-pressed', own(x.id)); b.classList.toggle('on', own(x.id)); $('span', b).textContent = own(x.id) ? 'في خزانتك' : 'أضفها إلى خزانتي'; }; lab();
  b.onclick = () => { S.wr = S.wr || {}; if (SV.has('w', x.id)) return toast('هذه من ملف حفظك'); own(x.id) ? delete S.wr[x.id] : S.wr[x.id] = 1; save(); lab(); if (own(x.id)) { Snd.hit(); const n = WR.filter(y => own(y.id)).length; toast(n === WR.length ? 'الخزانة كاملة!' : `${n} من ${WR.length}`); } };
  if (x.p.length) wmapOn(x.p, 'wear');
}
/* طقم كامل مع وصل الشراء */
function woP(o) {
  const P = o.pc.map(k => [k, WL.opc[k]]), sh = []; P.forEach(([, p]) => { const s = WL.osh[p[3]]; if (s[1].length && !sh.includes(s)) sh.push(s); });
  /* أقرب فرع من كل محل إلى المحل الأول */
  const base = sh.length ? sh.find(s => s[1].length === 1) || sh[0] : null, near1 = s => { const a = base[1][0]; return s === base ? a : s[1].reduce((m, b) => Math.hypot(b[1] - a[1], b[2] - a[2]) < Math.hypot(m[1] - a[1], m[2] - a[2]) ? b : m); };
  const pins = sh.map(s => { const b = near1(s); return [`${s[0]}، ${b[0]}`, b[1], b[2], 0]; }), H = o.hr.map(k => WBY[k][1]), big = WI.o[o.id] || [], L = WO.filter(y => y.who === o.who && y !== o);
  const row = ([k, p]) => { const s = WL.osh[p[3]], i = sh.indexOf(s), q = WI.p[k], pr = p[4]; return `<li><button data-k="${k}" aria-pressed="${wgot(o.id, k)}"><span class="pi${q ? '' : ' no'}"${q ? ` style="${wcell(['wp', ...q])}"` : ''}>${q ? '' : ic('bag')}</span><span class="px"><b>${bi(p[1])}</b><bdi>${esc(p[0])}</bdi><small>اللون: <bdi>${esc(p[2])}</bdi></small></span><span class="pp">${pr === 0 ? 'مجاناً' : pr == null ? 'غير مؤكد' : (pr < 0 ? 'حوالي ' : '') + usd(Math.abs(pr))}<i>${ic('check')}</i></span></button>${i >= 0 ? `<button class="ps" data-sh="${i}">${ic('pin')}<bdi>${esc(s[0])}</bdi><span>${bi(pins[i][0].split('، ')[1])}${s[1].length > 1 ? ` و${s[1].length - 1 > 1 ? s[1].length - 1 + ' فروع أخرى' : 'فرع آخر'}` : ''}</span></button>` : p[6] ? `<a class="ps" href="#w-${p[6]}">${ic('sec')}<span>لا تُباع: افتح خطواتها</span></a>` : ''}</li>`; };
  V.innerHTML = `<article class="wx">${whead(o, `<span>${WWHO[o.who]}</span>${o.ue ? '<span class="ue"><bdi>Ultimate Edition</bdi></span>' : ''}`)}
  <div class="wrap"><div class="two"><div class="col">
  <section class="box o2" id="sol"><h2>وصل الشراء</h2><div class="rec"><ul>${P.map(row).join('')}</ul><div class="tot"><span id="rl"></span><b id="rt"></b></div><p id="rn"></p></div></section>
  ${wnote(o.w)}${wsrc(o.src)}</div>
  <div class="col">${big.length ? `<section class="box o3 wgl"><h2>كيف يظهر</h2><div class="rail">${big.map((_, i) => `<button data-g="${i}" aria-label="تكبير الصورة ${i + 1}"></button>`).join('')}</div></section>` : ''}
  ${H.length ? `<section class="box o4"><h2>${o.hs ? 'تسريحة نقترحها' : 'التسريحة'}</h2><div class="whs">${H.map(whc).join('')}</div></section>` : ''}
  ${pins.length ? wmapBox('المحلات', pins, `<p class="note">اخترنا أقرب فرع من كل محل، حتى لا تقطع الخريطة كلها.</p>`) : ''}</div></div>
  ${o.ln ? `<section class="sec"><div class="hd"><h2>أسرار مرتبطة</h2></div><div class="rail">${o.ln.map(n => BY[n]).filter(e => e && !sealed(e)).map(card).join('')}</div></section>` : ''}
  <section class="sec"><div class="hd"><h2>أطقم أخرى ${WWHO[o.who]}</h2><a href="#wear">الكل</a></div><div class="rail wrl">${L.map(woc).join('')}</div></section>${wnx(WO, o)}</div></article>`;
  paint(); const to = pins.length ? wmapOn(pins, 'wshop') : null;
  if (big.length) { const cap = big.map(() => o.t), get = () => wcut(o.id, 'wq', big); get().then(u => wfill(o.id, u, cap)).catch(() => {}); $('.wgl').onclick = ev => { const p = ev.target.closest('[data-g]'); if (p) get().then(u => light(u, +p.dataset.g, cap)).catch(() => {}); }; }
  const tot = () => { const a = wsum(o), l = wleft(o), n = P.filter(([k]) => wgot(o.id, k)).length, f = n === P.length; $('#rl').textContent = f ? 'الطقم كامل' : n ? 'باقي لك' : 'المجموع'; $('#rt').innerHTML = f ? ic('check') : (wapx(o) ? '≈ ' : '') + usd(l); $('#rn').textContent = f ? 'البسه من الخزانة واحفظه كطقم.' : n ? `اشتريت ${n} من ${P.length}. الطقم كله $${a.toLocaleString('en-US')}.` : wunk(o) ? 'قطعة واحدة سعرها غير مؤكد وغير محسوبة.' : 'المس القطعة حين تشتريها.'; }; tot();
  $('.rec').onclick = ev => { const s = ev.target.closest('[data-sh]'); if (s) return to && to(+s.dataset.sh); const b = ev.target.closest('[data-k]'); if (!b) return; S.wo = S.wo || {}; const a = { ...S.wo[o.id] }, k = b.dataset.k; if (SV.has('k', k)) return toast('هذه من ملف حفظك'); a[k] ? delete a[k] : a[k] = 1; Object.keys(a).length ? S.wo[o.id] = a : delete S.wo[o.id]; save(); b.setAttribute('aria-pressed', !!a[k]); if (a[k]) Snd.hit(); tot(); };
}
/* تسريحة */
function whP(h) {
  const M = h.mg && WL.hmg[h.mg], sl = h.sl || [], pins = M ? [[M[0], M[1], M[2], 0]] : sl.map(k => { const s = WL.hsl[k]; return [`${s[0]}، ${s[1]}`, s[2], s[3], 0]; }), O = WO.filter(o => o.hr.includes(h.id)), L = WH.filter(y => y.who === h.who && y.k === h.k && y !== h), im = M ? WI.m[h.mg] : [], on = (S.gs && S.gs['w_' + h.id]) || {}, sm = im.map((_, i) => i);
  const src = [['Dexerto', h.en === 'Goddess Box Braids' ? 'https://www.dexerto.com/wikis/gta-6/hairstyles/' : `https://www.dexerto.com/wikis/gta-6/hairstyles/${h.sg || h.im.replace(/^dx\/hairstyles_/, '')}/`], ...(M ? [['GTA BOOM', 'https://www.gtaboom.com/gta-6-style-magazine-locations-9eb6']] : []), ...(h.who === 'l' && !M ? [['GTA6.house', 'https://gta6.house/guides/gta-6-lucia-hairstyles-salons']] : []), ...(h.rb ? [['RankedBoost', 'https://rankedboost.com/gta/hairstyles/']] : []), ...(h.sr || [])];
  V.innerHTML = `<article class="wx wxh">${whead(h, `<span>${WWHO[h.who]}</span><span>${h.k === 'b' ? 'لحية وشارب' : 'شعر'}</span>`)}
  <div class="wrap"><div class="two"><div class="col">
  ${M ? `<section class="box o3" id="sol"><h2>افتحها من المجلة</h2><p class="wpl">${bi(M[0])}</p>${wsteps([...M[3], ['افتح WAiNK على الهاتف وامسح المجلة. بعدها تجد التسريحة في الصالون تحت Magazine Styles.', null]], [...sm, -1], on)}</section>` : `<section class="box o3" id="sol"><h2>أين تعملها</h2>${h.all ? '<p class="wany">في أي صالون: هذه من القصات العادية الموجودة في كل القوائم.</p>' : `<ul class="wsl">${sl.map((k, i) => { const s = WL.hsl[k]; return `<li><button data-sh="${i}">${ic('pin')}<b><bdi>${esc(s[0])}</bdi></b><span><bdi>${esc(s[1])}</bdi></span></button></li>`; }).join('')}</ul>`}${h.sl && h.sl.length === 1 ? '<p class="note">هذا الصالون وحده يعملها.</p>' : ''}</section>`}
  ${h.cl ? `<section class="box o4"><h2>اللون الذي يليق بها</h2><p class="wpl">${bi(h.cl)}</p></section>` : ''}
  ${wsrc(src)}</div>
  <div class="col"><section class="facts o2"><div class="f-g">${ic('bag')}<dl><dt>السعر</dt><dd>${usd(h.pr)}</dd></dl></div><div>${ic('list')}<dl><dt>القسم في القائمة</dt><dd><bdi>${WTAB[h.tb]}</bdi></dd></dl></div><div>${ic('clock')}<dl><dt>متى</dt><dd>في أي وقت: لا تقفل الصالونات</dd></dl></div></section>
  ${pins.length ? wmapBox(M ? 'مكان المجلة' : pins.length > 1 ? 'الصالونات' : 'الصالون', pins) : ''}</div></div>
  ${O.length ? `<section class="sec"><div class="hd"><h2>أطقم تليق بها</h2></div><div class="rail wrl">${O.map(woc).join('')}</div></section>` : ''}
  ${M ? `<section class="sec"><div class="hd"><h2>كل المجلات</h2></div><div class="rail">${card(BY[255])}</div></section>` : ''}
  <section class="sec"><div class="hd"><h2>${h.k === 'b' ? 'لحى وشوارب أخرى' : `تسريحات أخرى ${WWHO[h.who]}`}</h2><a href="#wear">الكل</a></div><div class="rail wrl">${L.map(whc).join('')}</div></section>${wnx(WH, h)}</div></article>`;
  paint(); const to = pins.length ? wmapOn(pins, M ? 'wear' : 'wshop') : null;
  if (M) wstepOn(h.id, () => wcut(h.id, 'wq', im), im.map((_, i) => `الخطوة ${i + 1}`));
  const u = $('.wsl'); if (u) u.onclick = ev => { const b = ev.target.closest('[data-sh]'); if (b && to) to(+b.dataset.sh); };
}
/* طبقتان على الخريطة الكبيرة */
const wlayers = () => [{ id: 'wear', ar: 'الملابس النادرة', c: '#ff8fb1', p: [...WR.flatMap(x => x.p.slice(0, 1).map(p => [p[1], p[2], x.t, x.id])), ...WH.filter(h => h.mg).map(h => { const m = WL.hmg[h.mg]; return [m[1], m[2], `مجلة: ${h.t}`, h.id]; })] },
  { id: 'wshop', ar: 'محلات وصالونات', c: '#ffd0a6', p: [...Object.values(WL.osh).flatMap(s => s[1].map(b => [b[1], b[2], `${s[0]}، ${b[0]}`])), ...Object.values(WL.hsl).map(s => [s[2], s[3], `صالون ${s[0]}، ${s[1]}`])] }];
//@@wearend
