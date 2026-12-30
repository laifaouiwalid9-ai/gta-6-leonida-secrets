//@@table
/* ---------- طاولة الأوراق: خمس أوراق، وكل ورقة سر حقيقي. كوّن يداً قوية ثم انزل والعبها ---------- */
const TS = [['s', '♠', 'أسرار ومزايا', ['sec', 'chr']], ['h', '♥', 'مراجع ومخلوقات', ['egg', 'cre']], ['d', '♦', 'أموال وسطو وأسلحة', ['money', 'rob', 'gun']], ['c', '♣', 'سيارات وبحر', ['car', 'sea']]];
const TR = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
/* اليد: [الاسم، النقاط، ما هي، مثال] */
const TH = [['متفرقة', 10, 'لا شيء يجمعها', 'As Kd 9h 6c 3d'], ['زوج', 20, 'ورقتان بنفس الرقم', '8s 8h Kd 5c 2s'], ['زوجان', 40, 'زوج وزوج آخر', 'Js Jd 4h 4c 9s'], ['ثلاثية', 70, 'ثلاث أوراق بنفس الرقم', '7s 7h 7d Kc 2s'], ['سلسلة', 120, 'خمسة أرقام متتالية', '5s 6d 7h 8c 9s'], ['لون واحد', 150, 'خمس أوراق من نفس النوع', 'Kd Jd 8d 6d 3d'], ['بيت كامل', 250, 'ثلاثية مع زوج', 'Qs Qh Qd 9c 9s'], ['رباعية', 500, 'أربع أوراق بنفس الرقم', 'As Ah Ad Ac 6s'], ['سلسلة بلون واحد', 1000, 'متتالية ومن نفس النوع', '9c 10c Jc Qc Kc']];
const TT = [['all', 'كل ليونيدا', null], ['vice', '<bdi>Vice City</bdi>', ['vc', 'vb']], ['south', 'الجنوب والجزر', ['ham', 'key', 'gra', 'cap']], ['north', 'الشمال والريف', ['gel', 'kel', 'amb', 'lum', 'leo']]];
/* الجوكر: شرط يضاعف النقاط. طقم من الملابس، أو تحدٍّ في طريقة اللعب */
const TJ = ['الراديو مطفأ طول الطريق', 'دراجة نارية فقط، من أول ورقة إلى آخر ورقة', 'صورة سيلفي في كل مكان تنهيه', 'شخصية واحدة: لا تبدّل بين جيسون ولوسيا', 'نفس السيارة من البداية إلى النهاية. إذا احترقت خسرت الشرط', 'لا تموت ولا مرة حتى تكمل الخمسة', 'اركب أغرب سيارة تجدها في الطريق', 'كل الأوراق في جلسة واحدة، بلا توقف'];
const TCM = {}; const tcm = () => { if (TCM.ok) return TCM; TS.forEach(s => { const L = D.E.filter(e => s[3].includes(e.c)).sort((a, b) => a.d - b.d || a.n - b.n); L.forEach((e, i) => { TCM[e.n] = [s[0], Math.floor(i * 13 / L.length)]; }); }); TCM.ok = 1; return TCM; };
const tsu = k => TS.find(s => s[0] === k), tid = n => tcm()[n].join('');
const tpool = r => { const R = TT.find(t => t[0] === r)[2]; return E.filter(e => !st(e) && e.cn <= S.cp && !lost(e) && !e.layer && !(e.n === 75 && S.cp <= 3) && !e.nd.some(x => /Ultimate/.test(x)) && (!R || R.includes(e.rg))); };
/* اسحب أوراقاً مختلفة، ولكل ورقة سر عشوائي من أصحابها */
const tdraw = (r, n, not = []) => { const G = {}; tpool(r).forEach(e => { const k = tid(e.n); if (!not.includes(k)) (G[k] = G[k] || []).push(e.n); }); const K = Object.keys(G); for (let i = K.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [K[i], K[j]] = [K[j], K[i]]; } return K.slice(0, n).map(k => G[k][Math.floor(Math.random() * G[k].length)]); };
/* قوة اليد: رقم من 0 إلى 8 */
const trate = L => { const C = L.map(n => tcm()[n]), r = C.map(c => c[1]).sort((a, b) => a - b), cnt = Object.values(r.reduce((o, x) => { o[x] = (o[x] || 0) + 1; return o; }, {})).sort((a, b) => b - a), fl = new Set(C.map(c => c[0])).size === 1, st5 = cnt.length === 5 && (r[4] - r[0] === 4 || String(r) === '0,1,2,3,12'); return fl && st5 ? 8 : cnt[0] === 4 ? 7 : cnt[0] === 3 && cnt[1] === 2 ? 6 : fl ? 5 : st5 ? 4 : cnt[0] === 3 ? 3 : cnt[0] === 2 && cnt[1] === 2 ? 2 : cnt[0] === 2 ? 1 : 0; };
const tcor = (n, c = '') => { const [s, r] = tcm()[n]; return `<span class="cor ${s}${c}"><b>${TR[r]}</b><i>${tsu(s)[1]}</i></span>`; };
const tface = (n, i, o = {}) => `<${o.tag || 'button'} class="pcd${o.held ? ' held' : ''}${o.won ? ' won' : ''}${o.neu ? ' neu' : ''}" style="--i:${i}"${o.tag ? '' : ` data-h="${i}" aria-pressed="${!!o.held}" aria-label="${esc(BY[n].ar)}"`}><span class="in"><span class="fr">${tcor(n)}<span class="im" data-th="${n}"></span>${tcor(n, ' dn')}</span><span class="bk0"></span></span></${o.tag || 'button'}>`;
const tpts = n => { const m = n % 100; return n + (m >= 3 && m <= 10 ? ' نقاط' : ' نقطة'); };
const thand = () => { const t = S.tb; return t && t.L && t.L.length === 5 && t.L.every(n => BY[n] && !sealed(BY[n])) ? t : null; };
const inHand = n => { const t = thand(); return t && t.ph !== 'hold' && t.L.includes(n) ? `<a class="inh" href="#table">${tcor(n)}<span>هذه ورقة في يدك</span></a>` : ''; };
const tval = t => TH[trate(t.L)][1] * (t.j && t.j.on ? 2 : 1);
/* في الرئيسية */
const tableHm = () => { const t = thand(); return `<a class="felt mini" href="#table"><span class="hand5">${t ? t.L.map((n, i) => tface(n, i, { tag: 'span', won: t.ph !== 'hold' && st(BY[n]) })).join('') : [0, 1, 2, 3, 4].map(i => `<span class="pcd back" style="--i:${i}"><span class="in"><span class="bk0"></span></span></span>`).join('')}</span><span class="pl0q">${t ? `${TH[trate(t.L)][0]}<small>${t.ph === 'hold' ? 'يدك تنتظر قرارك' : `حللت ${t.L.filter(n => st(BY[n])).length} من 5`}</small>` : 'وزّع يدك الأولى<small>خمسة أسرار مختارة لك</small>'}</span></a>`; };
function table() {
  const t = thand() || (S.tb = { r: (S.tb && S.tb.r) || 'all', L: [], H: [], ph: '' }); S.tw = S.tw || {}; S.tp = S.tp || 0; S.tn = S.tn || 0;
  V.innerHTML = `${bn('', 'طاولة الأوراق', 'خمس أوراق، وكل ورقة سر من اللعبة. بدّل ما لا يعجبك، ثم انزل والعبها.')}<div class="wrap">
  <div class="tsc"><div><small>نقاطك</small><b id="tp"></b></div><div><small>أيدٍ أكملتها</small><b id="tn"></b></div><div><small>أقوى يد</small><b id="tb"></b></div></div>
  <section class="felt" id="felt"></section><div id="tr"></div>
  <section class="sec"><div class="hd"><div><h2>مجموعة الأيدي</h2><p>أكمل كل نوع مرة واحدة على الأقل</p></div></div><div class="tcol" id="tc"></div></section>
  <section class="sec"><div class="hd"><h2>كيف تلعب</h2></div><ol class="hw"><li><i>1</i><div><h3>وزّع</h3><p>تصلك خمس أوراق من أسرار لم تحلها، ومتاحة لك في الفصل ${S.cp > 5 ? 'الذي أنهيته' : S.cp}.</p></div></li><li><i>2</i><div><h3>احتفظ وبدّل</h3><p>المس الأوراق التي تعجبك لتحتفظ بها. الباقي يتبدل مرة واحدة فقط. كلما كانت اليد أقوى زادت نقاطها.</p></div></li><li><i>3</i><div><h3>العبها في اللعبة</h3><p>حل الأسرار الخمسة وعلّم كل واحد. حين تكتمل اليد تأخذ نقاطها.</p></div></li></ol><p class="note">نوع الورقة من نوع السر: ${TS.map(s => `<bdi class="tsu ${s[0]}">${s[1]}</bdi> ${s[2]}`).join('، ')}. والرقم من صعوبته: الآس هو الأصعب.</p></section></div>`;
  const score = () => { const B = Object.keys(S.tw).map(Number); $('#tp').textContent = S.tp; $('#tn').textContent = S.tn; $('#tb').textContent = B.length ? TH[Math.max(...B)][0] : 'لا شيء بعد'; $('#tc').innerHTML = TH.map((h, i) => `<div class="${S.tw[i] ? 'got' : ''}"><span class="mc">${h[3].split(' ').map(x => `<i class="${x.slice(-1)}">${x.slice(0, -1)}<u>${tsu(x.slice(-1))[1]}</u></i>`).join('')}</span><b>${h[0]}</b><small>${h[2]}</small><em>${S.tw[i] ? `×${S.tw[i]}` : h[1]}</em></div>`).reverse().join(''); };
  const seats = () => `<div class="chips tst0" id="ts">${TT.map(x => `<button class="chip" data-r="${x[0]}" aria-pressed="${t.r === x[0]}">${x[1]}</button>`).join('')}</div>`;
  const draw = (neu = []) => {
    if (mini) { mini.destroy(); mini = null; }
    const F = $('#felt'), R = $('#tr'), ok = t.L.length === 5, d = ok ? t.L.filter(n => st(BY[n])).length : 0;
    if (!ok) {
      F.innerHTML = `<div class="hand5">${[0, 1, 2, 3, 4].map(i => `<span class="pcd back" style="--i:${i}"><span class="in"><span class="bk0"></span></span></span>`).join('')}</div><button class="btn hot" id="dl">${ic('cards')}وزّع الأوراق</button><p class="tq">من أي طاولة تسحب؟</p>${seats()}`; R.innerHTML = ''; return score();
    }
    const q = trate(t.L), hold = t.ph === 'hold', out = 5 - t.H.filter(Boolean).length;
    F.innerHTML = `<div class="hand5">${t.L.map((n, i) => tface(n, i, { held: hold && t.H[i], won: !hold && st(BY[n]), neu: neu.includes(i) })).join('')}</div><div class="plq" aria-live="polite"><b>${TH[q][0]}</b><span>${hold ? `${tpts(TH[q][1])} إذا بقيت هكذا` : `${tpts(tval(t))}${t.j && t.j.on ? '، مع الجوكر' : ''}`}</span></div>
    ${hold ? `<button class="btn hot" id="sw">${out ? `${ic('dice')}بدّل ${out === 1 ? 'ورقة' : out === 2 ? 'ورقتين' : out + ' أوراق'}` : `${ic('check')}ثبّت هذه اليد`}</button><p class="tq sm">${out === 5 ? 'المس ما يعجبك لتحتفظ به، والباقي يتبدل مرة واحدة.' : 'التبديل مرة واحدة فقط، ثم تثبت اليد.'}</p>` : d === 5 ? `<button class="btn hot" id="tk">${ic('trophy')}خذ ${tpts(tval(t))}</button>` : `<div class="tpr" role="img" aria-label="حللت ${d} من 5">${t.L.map(n => `<i${st(BY[n]) ? ' class="on"' : ''}></i>`).join('')}</div>`}`;
    const jk = !hold && d < 5 && (!t.j ? `<button class="jk" id="jf"><span class="pcd back"><span class="in"><span class="bk0"></span></span></span><span><b>ورقة سادسة مقلوبة</b><small>الجوكر: شرط واحد يضاعف نقاط يدك. اقلبها، وأنت تقرر.</small></span></button>` : `<div class="jk on"><span class="jkc">JOKER</span><span><b>${bi(t.j.t)}</b>${t.j.o ? `<a href="#w-${t.j.o}">شاهد الطقم ومحلاته</a>` : ''}${t.j.on === undefined ? '' : `<small>${t.j.on ? 'قبلته: النقاط مضاعفة' : 'رفضته'}</small>`}</span>${t.j.on === undefined ? `<div class="row"><button class="btn hot sm" data-j="1">أقبل، والنقاط ×2</button><button class="btn sm" data-j="0">لا، شكراً</button></div>` : ''}</div>`) || '';
    R.innerHTML = `${jk}<ol class="trw">${t.L.map((n, i) => { const e = BY[n], w = !hold && st(e); return `<li class="${w ? 'won' : ''}" style="${kc(e.c)}">${tcor(n)}<a href="#s-${n}"><span class="im" data-th="${n}"></span><span class="tx"><b>${esc(e.ar)}</b><span><bdi>${REG[e.rg]}</bdi>، ${DIF[e.d]}${e.win ? `، ${bi(e.t)}` : ''}</span><small>${e.g.length ? bi(e.g[0]) : ''}</small></span></a>${hold ? `<button class="hd0" data-h="${i}" aria-pressed="${!!t.H[i]}">${t.H[i] ? 'محفوظة' : 'احتفظ'}</button>` : `<button class="dn0" data-ok="${n}" aria-pressed="${!!w}" aria-label="حللته">${ic('check')}</button>`}</li>`; }).join('')}</ol>
    ${hold ? '' : `<div class="mm" id="tm"></div><div class="row tfo"><button class="btn sm" id="fo">ارمِ اليد وابدأ من جديد</button></div>`}`;
    watch(V); score();
    if (!hold) { const L = t.L.map(n => BY[n]); mini = new MapCore.LMap($('#tm'), { pins: L.map((e, i) => ({ x: e.x, y: e.y, r: e.r, c: st(e) ? '#6ee7b0' : ['s', 'c'].includes(tcm()[e.n][0]) ? '#fff3d6' : '#ff7382', l: TR[tcm()[e.n][1]], t: e.ar, n: e.n })), labels: D.B, nocluster: true, night: S.night, onPick: p => { if (p && p.n) go('s-' + p.n); } }); requestAnimationFrame(() => { if (!mini) return; mini.size(); mini.set(...mini.fit(L.map(e => [e.x, e.y]), innerWidth < 700 ? 52 : 90, .5)); }); }
  };
  cleanup.push(() => { mini && mini.destroy(); mini = null; });
  const deal = () => { const L = tdraw(t.r, 5); if (L.length < 5) return toast('لم يبق في هذه الطاولة ما يكفي لخمس أوراق. اختر طاولة أخرى.'); Object.assign(t, { L, H: [0, 0, 0, 0, 0], ph: 'hold', j: null }); save(); Snd.hit(); draw([0, 1, 2, 3, 4]); };
  const hold = i => { t.H[i] = t.H[i] ? 0 : 1; save(); draw(); };
  V.onclick = null; $('#felt').onclick = ev => {
    const r = ev.target.closest('[data-r]'), h = ev.target.closest('[data-h]'); if (r) { t.r = r.dataset.r; save(); return $$('#ts [data-r]').forEach(b => b.setAttribute('aria-pressed', b === r)); }
    if (ev.target.closest('#dl')) return deal();
    if (h) return t.ph === 'hold' ? hold(+h.dataset.h) : go('s-' + t.L[+h.dataset.h]);
    if (ev.target.closest('#sw')) { const X = [0, 1, 2, 3, 4].filter(i => !t.H[i]), N = tdraw(t.r, X.length, t.L.map(tid)); X.forEach((i, k) => { if (N[k]) t.L[i] = N[k]; }); t.ph = 'play'; t.H = []; save(); Snd.hit(); draw(X); const q = trate(t.L); toast(q ? `${TH[q][0]}! ${tpts(TH[q][1])} تنتظرك.` : 'يد متفرقة. الجوكر قد ينقذها.'); return; }
    if (ev.target.closest('#tk')) { const q = trate(t.L), v = tval(t); S.tp += v; S.tn++; S.tw[q] = (S.tw[q] || 0) + 1; S.tb = { r: t.r, L: [], H: [], ph: '' }; Object.assign(t, S.tb); S.tb = t; save(); Snd.hit(); toast(`أخذت ${tpts(v)}. ${TH[q][0]} في مجموعتك.`); draw(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); }
  };
  $('#tr').onclick = ev => {
    const h = ev.target.closest('[data-h]'), k = ev.target.closest('[data-ok]'), j = ev.target.closest('[data-j]'); if (h) return hold(+h.dataset.h);
    if (k) { const n = +k.dataset.ok; S.done[n] ? delete S.done[n] : S.done[n] = 1; save(); if (S.done[n]) Snd.hit(); draw(); const d = t.L.filter(n => st(BY[n])).length; if (d === 5) { toast('اليد كاملة! خذ نقاطك.'); $('#felt').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); } return; }
    if (ev.target.closest('#jf')) { const O = WO.filter(o => !o.ue), o = Math.random() < .5 ? O[Math.floor(Math.random() * O.length)] : null; t.j = o ? { t: `البس طقم «${o.t}» حتى تنتهي`, o: o.id } : { t: TJ[Math.floor(Math.random() * TJ.length)] }; save(); Snd.hit(); return draw(); }
    if (j) { t.j.on = +j.dataset.j; save(); if (t.j.on) Snd.hit(); return draw(); }
    if (ev.target.closest('#fo')) { Object.assign(t, { L: [], H: [], ph: '', j: null }); save(); draw(); $('#felt').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }
  };
  draw();
}
//@@tableend
