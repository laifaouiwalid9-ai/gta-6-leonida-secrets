//@@nav
/* ---------- الفندق: كل قسم طابق، والمصعد يوصلك ---------- */
/* الطابق: [الصفحة، الرقم، الاسم، الأيقونة] */
const FL = [['home', 'L', 'الرئيسية', 'home'], ['secrets', '1', 'الأسرار', 'sec'], ['loot', '2', 'اللوت', 'bag'], ['map', '3', 'الخريطة', 'map'], ['events', '4', 'أحداث الطريق', 'route'], ['codes', '5', 'أكواد الخزائن', 'lock'], ['cheats', '6', 'أكواد الغش', 'pad'], ['glitches', '7', 'الجليتشات', 'glt'], ['wear', '8', 'الملابس', 'hng'], ['chars', '9', 'جيسون ولوسيا', 'duo'], ['pc', '10', 'PC بيد PS5', 'pad'], ['table', '11', 'طاولة الأوراق', 'cards'], ['now', '12', 'ماذا أفعل الآن', 'clock'], ['words', '13', 'القاموس', 'book'], ['me', '★', 'تقدمي', 'trophy']];
const FLB = Object.fromEntries(FL.map((f, i) => [f[0], [...f, i]]));
const side = c => SIDE[0][3].includes(c) ? 'loot' : 'secrets';
const floorOf = h => { const m = h.match(/^(s|c|x|w|e)-(\w+)$/); if (m) return m[1] === 'e' ? 'events' : m[1] === 'x' ? 'glitches' : m[1] === 'w' ? 'wear' : side(m[1] === 'c' ? m[2] : (BY[+m[2]] || {}).c); return h === 'index' ? 'secrets' : FLB[h] ? h : 'home'; };
const fcount = k => ({ secrets: () => gsum(SIDE[1][3]), loot: () => gsum(SIDE[0][3]), codes: () => E.filter(e => e.k.length).length, cheats: () => LEO.cheats.length, glitches: () => GL.length, wear: () => WR.length + WO.length + WH.length, map: () => E.length, events: () => EV.length }[k] || (() => ''))();
const med = (n, c = '') => `<i class="med${c}" aria-hidden="true"><b>${n}</b></i>`;
/* عداد المصعد: نصف دائرة وإبرة */
const dialT = i => { const n = FL.length, a = k => (180 - k * 180 / (n - 1)) * Math.PI / 180, P = (k, r) => [130 + Math.cos(a(k)) * r, 118 - Math.sin(a(k)) * r].map(v => v.toFixed(1)); return `<svg class="ldl" viewBox="0 0 260 128" aria-hidden="true"><path class="r" d="M18 118a112 112 0 0 1 224 0M34 118a96 96 0 0 1 192 0"/>${FL.map((f, k) => { const [x, y] = P(k, 104), [u, v] = P(k, 82), [s, t] = P(k, 92); return `<path class="k" d="M${s} ${t}L${x} ${y}"/><text x="${u}" y="${v}"${k === i ? ' class="on"' : ''}>${f[1]}</text>`; }).join('')}<g class="nd" style="--a:${(i * 180 / (n - 1) - 90).toFixed(1)}deg"><path d="M127 118 130 46 133 118z"/></g><circle cx="130" cy="118" r="9"/></svg>`; };
function nav(cur, h) {
  const N = $('#nav'), F = FLB[cur] || FLB.home, was = nav.i ?? F[4], bb = [['home', 'الرئيسية', 'home'], ['index', 'الأسرار', 'list'], 0, ['map', 'الخريطة', 'map'], ['codes', 'الأكواد', 'lock']], hot = k => k === cur || k === 'index' && ['secrets', 'loot'].includes(cur) || k === 'codes' && cur === 'cheats';
  N.dataset.p = h;
  N.innerHTML = `<div class="sh"><a class="brand" href="#home"><svg viewBox="0 0 64 34" aria-hidden="true"><path d="M32 33V3M32 33 18 5M32 33 46 5M32 33 7 13M32 33 57 13M32 33 1 25M32 33 63 25M1 33h62"/></svg>أسرار ليونيدا</a><button class="bk2" data-back${h === 'home' ? ' disabled' : ''}>${ic('back')}رجوع</button>
  <div class="ns"><label class="find">${ic('search')}<input id="nq" type="search" placeholder="مدينة، كود، سر" autocomplete="off" aria-label="بحث سريع"></label><div class="m-res" hidden></div></div>
  <div class="flr" style="--i:${was}"><u class="cab"></u>${FL.map(f => `<a href="#${f[0]}"${f[0] === cur ? ' aria-current="page"' : ''}><i>${f[1]}</i><span>${bi(f[2])}</span></a>`).join('')}</div><div class="nx2">${pr()}</div></div>
  <div class="bb">${bb.map(b => b ? `<a href="#${b[0]}"${hot(b[0]) ? ' aria-current="page"' : ''}>${ic(b[2])}<span>${b[1]}</span></a>` : `<button class="lft" data-lift aria-label="المصعد: كل الأقسام"><i class="med"><b id="lfn">${F[1]}</b></i><span>المصعد</span></button>`).join('')}</div>`;
  requestAnimationFrame(() => { const x = $('.flr', N); if (x) x.style.setProperty('--i', F[4]); });
  if (nav.i !== undefined && nav.i !== F[4]) ride(F[1]); nav.i = F[4];
  const q = $('#nq'), r = $('.ns .m-res', N);
  q.oninput = () => { const v = q.value.trim(); r.hidden = !v; if (v) r.innerHTML = hits(v); };
  q.onkeydown = e => { if (e.key === 'Enter' && q.value.trim()) { idx = { ...blank(), q: q.value.trim() }; go('index'); } else if (e.key === 'Escape') { r.hidden = true; q.blur(); } };
  r.onclick = e => { const b = e.target.closest('[data-n],[data-b]'); if (b) b.dataset.b ? toPlace(+b.dataset.b) : go('s-' + b.dataset.n); };
}
/* باب المصعد يفتح على الطابق الجديد. زينة فقط: لا يؤخر الصفحة ولا يمنع اللمس */
function ride(no, top) { if (reduce || !top && document.body.classList.contains('boot')) return; $('#drs')?.remove(); const d = document.createElement('div'); d.id = 'drs'; if (top) d.className = 'top'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = `<i></i><i></i>${med(no)}`; document.body.append(d); if (!top && S.snd) Snd.hit(); setTimeout(() => d.remove(), top ? 1300 : 760); }
/* لوحة المصعد */
function lift() {
  const F = FLB[floorOf(cur)], o = document.createElement('div'), prev = document.activeElement; o.className = 'lift'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'المصعد');
  o.innerHTML = `<div class="lbx"><button class="icb" data-x aria-label="إغلاق">${ic('x')}</button>${dialT(F[4])}<h2>إلى أي طابق؟</h2><div class="lbt">${FL.map(f => { const n = fcount(f[0]); return `<a href="#${f[0]}"${f[0] === F[0] ? ' aria-current="page"' : ''}>${med(f[1])}<span><b>${bi(f[2])}</b>${n ? `<small>${n}</small>` : ''}</span></a>`; }).join('')}</div></div>`;
  const shut = () => { removeEventListener('keydown', kd, true); o.remove(); prev && prev.focus && document.contains(prev) && prev.focus({ preventScroll: true }); }, kd = e => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } }; addEventListener('keydown', kd, true); cleanup.push(() => { removeEventListener('keydown', kd, true); o.remove(); });
  o.onclick = e => { const a = e.target.closest('a'); if (a) { const h = a.getAttribute('href').slice(1); e.preventDefault(); a.classList.add('hit'); if (h === cur) return shut(); try { history.replaceState(null, ''); } catch (x) {} return go(h); } if (e.target === o || e.target.closest('[data-x]')) shut(); };
  $('#over').append(o); $('[aria-current]', o)?.focus({ preventScroll: true });
}
document.addEventListener('click', e => { if (e.target.closest('[data-lift]')) lift(); });
const toPlace = i => { const b = D.B[i]; MS.sel = MS.solo = 0; MS.cam = [b[2], b[3], b[5] ? .34 : b[4] > 100 ? .09 : .2]; MS.pl = i; go('map'); };
document.addEventListener('click', e => {
  const b = e.target.closest('[data-snd]'), r = $('.ns .m-res');
  if (r && !e.target.closest('.ns')) r.hidden = true;
  if (!b) return; S.snd = S.snd ? 0 : 1; save(); $$('[data-snd]').forEach(x => x.innerHTML = ic(S.snd ? 'vol' : 'mute')); toast(S.snd ? 'الصوت مفعّل' : 'الصوت مغلق'); S.snd ? Snd.hit() : Snd.stop();
});
document.addEventListener('keydown', e => { if (e.key !== '/' || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || $('.film,.lb,.lift')) return; const q = [$('#q'), $('#mq'), $('#nq')].find(x => x && x.offsetParent); if (q) { e.preventDefault(); q.focus(); } });
const V = $('#view');
const post = (k, R) => { const L = E.filter(e => e.rg === k), e = L.find(x => x.n === R[k]) || L[0], t = REG[k]; return `<button class="post" data-r="${k}"><span class="im" data-th="${e.n}"></span><b style="--n0:${Math.max(6, t.length)}">${t}</b><small>${REGA[k]}، ${num(L.length)}</small></button>`; };
const numP = n => { const m = n % 100; return n + (m >= 3 && m <= 10 ? ' أماكن' : m >= 11 ? ' مكاناً' : ' مكان'); };
const SIDE = [['loot', 'اللوت', 'نقود وأسلحة وسيارات تأخذها الآن', ['money', 'rob', 'gun', 'car'], '#ffd45c'], ['secr', 'الأسرار', 'ألغاز وكنوز وأشياء لا يراها أغلب اللاعبين', ['sec', 'sea', 'egg', 'cre', 'chr'], '#c9a6ff']];
const tile = k => `<a class="cat" href="#c-${k}" style="${kc(k)}"><div class="im" style="background-image:url(img/k_${k}.webp);--bp:${{ money: 55, gun: 50, rob: 38, car: 30, sec: 70, sea: 45, egg: 42, cre: 62, chr: 40 }[k]}%"></div><div class="bx"><h3>${CAT[k][0]}</h3><span>${cdone(k) ? `${cdone(k)} من ${ccount(k)}` : SIDE[0][3].includes(k) ? numP(ccount(k)) : num(ccount(k))}</span></div></a>`;
const gsum = K => K.reduce((a, k) => a + ccount(k), 0);
/* طابق في الصفحة الرئيسية */
const flr = (k, p, body, c = '') => { const f = FLB[k]; return `<section class="fl ${c}" id="f-${k}" data-fl="${f[1]}"><header class="flh">${med(f[1])}<div><h2>${bi(f[2])}</h2><p>${p}</p></div><a href="#${k}">ادخل</a></header><div class="flb">${body}</div></section>`; };
function home() {
  const d = E.filter(st).length, last = BY[S.last], hot = [71, 72, 1, 17, 2, 8, 77, 5, 87, 27, 3, 74].map(n => BY[n]).filter(e => e && !st(e)), nw = fresh(), CH = window.LEO.cheats;
  const R = { vc: 177, vb: 213, gel: 2, kel: 173, amb: 26, lum: 5, leo: 7, gra: 185, ham: 11, key: 17, cap: 16, sea: 58 }, K0 = [3, 45, 17].map(n => BY[n]).filter(e => e && e.k.length && /^\d{3,8}$/.test(e.k[0][1]));
  const best = [31, 211, 133, 45, 164, 115, 108, 40, 213, 53, 114, 32].map(n => BY[n]).filter(e => e && !st(e)), c5 = CH.find(c => /مال|دولار/.test(c[1])) || CH[0], h0 = S.h ?? 22;
  V.innerHTML = `<section class="lby"><div class="pic" role="img" aria-label="جيسون ولوسيا أمام الفندق"></div><div class="ltop wrap"><a class="wm" href="#home">أسرار ليونيدا</a><span class="row">${pr()}</span></div>
  <div class="lin wrap"><h1>كل أسرار ليونيدا تحت سقف واحد</h1><p>${num(E.length)}، وكل خطوة بصورتها. اركب المصعد، وكل طابق فيه شيء.</p><div class="row"><button class="btn hot" data-lift>${ic('lift')}اركب المصعد</button><button class="btn ghost" id="q0">${ic('search')}ابحث</button></div></div></section>
  <div class="wrap"><section class="desk0"><a class="kcd" href="#me"><span class="hole"></span><span class="kn">${d}</span><span class="kt"><b>${rank(d)[0]}</b><small>حللت ${d} من ${E.length}</small><i style="--p:${pct()}%"></i></span></a>${last && !sealed(last) ? `<a class="cnl" href="#s-${last.n}"><span class="im" data-th="${last.n}"></span><span><small>أكمل من هنا</small><b>${esc(last.ar)}</b></span>${ic('next')}</a>` : `<a class="cnl" href="#s-31"><span class="im" data-th="31"></span><span><small>ابدأ من هنا</small><b>${esc(BY[31].ar)}</b></span>${ic('next')}</a>`}</section>
  <div id="dsk"></div>
  ${flr('secrets', SIDE[1][2], `<div class="rail hall">${hot.map(card).join('')}</div><div class="cats jw">${SIDE[1][3].map(tile).join('')}</div>`, 'f1')}
  ${flr('loot', SIDE[0][2], `<div class="cats bx4">${SIDE[0][3].map(tile).join('')}</div><h3 class="fh">أقوى ما تبدأ به</h3><div class="rail big">${best.map(card).join('')}</div>`, 'f2')}
  ${flr('map', 'كل المدن بأسمائها داخل اللعبة', `<a class="roof" href="#map"><i class="pins">${[[14, 34, 'sec'], [30, 60, 'car'], [44, 26, 'rob'], [62, 66, 'gun'], [74, 38, 'money'], [88, 58, 'sea']].map(([x, y, k]) => `<u style="left:${x}%;top:${y}%;--c:${CAT[k][1]}"></u>`).join('')}</i><span class="btn hot sm">${ic('map')}افتح الخريطة</span></a><div class="posts">${Object.keys(REG).map(k => post(k, R)).join('')}</div>`, 'f3')}
  ${flr('events', `${EV.length} حدثاً يقع لك وأنت تمشي، وأين رآها اللاعبون`, evHm(), 'f12')}
  ${flr('codes', `${E.filter(e => e.k.length).length} مكاناً بكوده. المس الكود لتنسخه`, `<div class="safe">${K0.map(e => `<div>${key([e.ar, e.k[0][1]])}<a href="#s-${e.n}">أين تستعمله</a></div>`).join('')}</div>`, 'f4')}
  ${flr('cheats', `${CH.length} كوداً رسمياً، وطريقة كل واحد`, `<a class="chz" href="#cheats"><b>${esc(c5[1])}</b><span class="arw ltr" dir="ltr" style="--q:${c5[3].length}">${[...c5[3]].map(x => ar1(x)).join('')}</span><small>ابدأ من السهم الأيسر دائماً</small></a>`, 'f5')}
  ${flr('glitches', 'أموال وسيارات وحصانة، بآخر حالة لكل واحد', `<div class="rail grl">${[...(isPC() ? ['cro', 'apo', 'nod'] : []), 'yas', 'lad', 'god', 'thr', 'hot', 'dup', 'arm', 'hnr', 'slo', 'ran'].map(k => gcard(GID[k])).join('')}</div>`, 'f6 ghm')}
  ${flr('wear', `${WR.length} قطعة نادرة، و${WO.length} طقماً، و${WH.length} تسريحة`, wrail(['o_tommy', 'o_naga', 'luch', 'o_kiryu', 'o_clai', 'scar', 'o_leon'].filter(k => WBY[k])), 'f7 whm')}
  ${flr('chars', 'كل المزايا بالترتيب، وبلا أي حرق', `<a class="duo8" href="#chars" aria-label="صفحة جيسون ولوسيا"></a>`, 'f8')}
  ${flr('pc', 'أزرار يدك، والنسخ، وحلول الأعطال', `<a class="pc9" href="#pc"><svg viewBox="0 0 120 120" aria-hidden="true"><g class="t"><circle cx="60" cy="24" r="19"/><path d="M60 15l9 15H51z"/></g><g class="c"><circle cx="96" cy="60" r="19"/><circle class="n" cx="96" cy="60" r="8"/></g><g class="x"><circle cx="60" cy="96" r="19"/><path d="M53 89l14 14M67 89L53 103"/></g><g class="q"><circle cx="24" cy="60" r="19"/><path d="M16.500 52.500h15v15h-15z"/></g></svg><b>${GL.filter(g => g.st === 'old' && gopen(g)).length || 'كل'} جليتشات قديمة ما زالت مفتوحة على نسختك</b></a>`, 'f9')}
  ${flr('table', 'كل ورقة سر. كوّن يداً قوية ثم انزل والعبها', tableHm(), 'f10')}
  ${flr('now', 'أسرار تفتح في ساعة محددة من يوم اللعبة', `<a class="nw11" href="#now"><output>${String(Math.floor(h0)).padStart(2, '0')}:${h0 % 1 ? '30' : '00'}</output><span>آخر ساعة اخترتها. غيّرها وشاهد ما يفتح</span></a>`, 'f11')}
  <section class="sec">${lastBox()}</section>
  <section class="sec"><div class="hd"><div><h2>جديد هذا الأسبوع</h2><p>${num(nw.length)}، آخر تحديث 28 ديسمبر 2026</p></div><a href="#index" id="allnew">الكل</a></div><div class="rail hall">${[299, 278, 279, 284, 281, 297, 295, 280, 283, 298, 287, 289, 296, 293, 285, 291, 288, 302, 304].map(n => BY[n]).filter(Boolean).map(card).join('')}</div></section>
  <section class="sec"><div class="hd"><div><h2>فيديوهات هذا الأسبوع</h2><p>أدلة اللوت والأسرار الأحدث على يوتيوب</p></div></div><div class="rail wk">${D.WK.map((v, i) => `<a href="https://www.youtube.com/watch?v=${v[0]}" target="_blank" rel="noopener"><span class="im" data-wk="${i}"><i>${ic('play')}</i><small class="ltr">${mmss(v[1])}</small></span><b>${esc(v[2])}</b><span><bdi>${esc(v[3])}</bdi>، ${v[4]}</span></a>`).join('')}</div><p class="note">قنوات خارجية: قد تظهر فيها لقطات من فصول لم تصل إليها.</p></section>
  <section class="sec"><div class="tools"><button class="tl" id="rnd">${ic('dice')}<b>فاجئني</b><span>سر عشوائي لم تحله</span></button><a class="tl" href="#words">${ic('book')}<b>القاموس</b><span>معنى كل كلمة</span></a><a class="tl" href="#me">${ic('trophy')}<b>تقدمي</b><span>${d} من ${E.length}</span></a></div></section>
  <footer class="foot"><svg viewBox="0 0 64 34" aria-hidden="true"><path d="M32 33V3M32 33 18 5M32 33 46 5M32 33 7 13M32 33 57 13M32 33 1 25M32 33 63 25M1 33h62"/></svg><b class="by">تصميم وليد العيفاوي</b><p>دليل شخصي من صنع المعجبين. اللعبة وصورها ملك لـ Rockstar Games، والمصادر مذكورة داخل كل سر.</p></footer></div>`;
  (home.w || (home.w = cut('img/v.webp', D.WK.map(v => v[5])))).then(p => $$('[data-wk]').forEach(x => { x.style.backgroundImage = `url(${p[x.dataset.wk]})`; })).catch(() => { home.w = null; });
  gpaint();
  $('#q0').onclick = () => { idx = blank(); idx.focus = 1; go('index'); };
  $('#allnew').onclick = () => { idx = { ...blank(), f: 'new' }; };
  $('#rnd').onclick = () => { const L = E.filter(e => !st(e)), e = (L.length ? L : E)[Math.floor(Math.random() * (L.length || E.length))]; Snd.hit(); go('s-' + e.n); };
  $$('[data-r]').forEach(b => b.onclick = () => { idx = { ...blank(), rg: b.dataset.r }; go('index'); });
  /* رقم الطابق على زر المصعد يتبعك وأنت تنزل */
  const fs = $$('.fl'), spy = () => { let n = 'L'; for (const f of fs) if (f.getBoundingClientRect().top < innerHeight * .5) n = f.dataset.fl; const b = $('#lfn'); if (b && b.textContent !== n) { b.textContent = n; const m = b.parentNode; m.classList.remove('tk'); void m.offsetWidth; m.classList.add('tk'); } }; addEventListener('scroll', spy, { passive: true }); cleanup.push(() => removeEventListener('scroll', spy));
  Desk.show();
}
//@@bn
/* رأس كل صفحة: رقم الطابق وصورته */
const bn = (k, h, p, x) => { const F = FLB[floorOf(cur)] || FLB.home; return `<header class="bn" data-f="${F[0]}"><div class="bim"></div><div class="wrap">${med(F[1], ' xl')}<div><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>${x || ''}</div></header>`; };
//@@luxend
