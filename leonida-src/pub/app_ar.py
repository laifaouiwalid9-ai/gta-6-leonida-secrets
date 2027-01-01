# turns the private app.js into the public one (Arabic text; the English file is made from it)
import re
def patch(s):
    def r(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
    def rx(p,b,n=1):
        nonlocal s
        k=len(re.findall(p,s,re.S)); assert k==n,(k,p[:90]); s=re.sub(p,lambda m:b,s,flags=re.S)
    # ---- no server needed: data and pictures without fetch
    a=s.index('async function cut('); b=s.index('/* ---------- الصوت: لحن'); 
    s=s[:a]+r"""/* الصورة: مسار داخل الملف، أو لقطة [[فيديو، رقم], قص] تأتي من خادم YouTube نفسه */
const imU = q => typeof q === 'string' ? q : typeof q[0] === 'string' ? (q.length === 2 && typeof q[1] === 'number' ? `https://i.ytimg.com/vi/${q[0]}/${q[1] ? 'maxres' + q[1] : 'maxresdefault'}.jpg` : q[0]) : imU(q[0]);
const imS = q => { if (typeof q === 'string' || q.length < 5) return `background-image:url(${imU(q)})`; const [, x, y, X, Y] = q, w = X - x, h = Y - y; return `background-image:url(${imU(q)});background-size:${(100 / w).toFixed(2)}% ${(100 / h).toFixed(2)}%;background-position:${(w < 1 ? x / (1 - w) * 100 : 0).toFixed(2)}% ${(h < 1 ? y / (1 - h) * 100 : 0).toFixed(2)}%`; };
/* صاحب كل صورة */
const RSA = /^img\/(k_|h_|s_|hm_|film)/, BYC = 'CC BY-NC-SA 4.0';
const WEBS = { 'media.dexerto.com': ['Dexerto', 'https://www.dexerto.com/wikis/gta-6/'], 'static.beebom.com': ['Beebom', 'https://beebom.com/best-gta-6-jason-outfits/'], 'techwiser.com': ['TechWiser', 'https://techwiser.com/gta-6-best-lucia-outfits/'] };
const crOf = u => { const y = /ytimg\.com\/vi\/([\w-]{11})/.exec(u); if (y) { const w = LEO.who[y[1]]; return [w ? w[0] : 'YouTube', `https://www.youtube.com/watch?v=${y[1]}`, 'YouTube']; } const h = WEBS[(/^https:\/\/([^/]+)/.exec(u) || [])[1]]; if (h) return [...h, '© Rockstar Games']; return RSA.test(u) ? ['Rockstar Games', 'https://www.rockstargames.com/VI', '©'] : ['GTA BOOM', LEO.art[u] || 'https://www.gtaboom.com', BYC]; };
const crL = L => { const M = new Map(); L.forEach(u => { const c = crOf(u); M.set(c[2] === 'YouTube' || c[2] === '©' ? c[0] : c[1], c); }); return M.size ? `<p class="crl">${ic('film')}<span>أصحاب الصور: ${[...M.values()].map(c => `<a href="${esc(c[1])}" target="_blank" rel="noopener"><bdi>${esc(c[0])}</bdi></a> <small class="ltr">${c[2]}</small>`).join('، ')}</span></p>` : ''; };
const loadThumbs = async c => { E.forEach(e => { if (e.cv[0] === c) thumbs[e.n] = e.th; }); paint(); };
function paint(root = document) { for (const el of $$('[data-th]', root)) { const e = BY[el.dataset.th], u = e && e.th; if (u) { el.style.backgroundImage = `url(${u})`; el.removeAttribute('data-th'); } } }
const io = 'IntersectionObserver' in window ? new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); paint(x.target.parentNode); } }), { rootMargin: '400px' }) : null;
const watch = (root = document) => { for (const el of $$('[data-th]', root)) io ? io.observe(el) : paint(root); };
function pack(n) { const e = BY[n], p = Promise.resolve({ img: e.im.map(x => imU(x[0])), vt: e.v.map(v => `https://i.ytimg.com/vi/${v[0]}/mqdefault.jpg`) }); p.first = p.then(q => q.img[e.ci]); return p; }
/* لقطة لم تصل: نخفيها بدل مربع مكسور */
document.addEventListener('error', e => { const t = e.target; if (t.tagName === 'IMG') { t.classList.add('noim'); t.alt = ''; } }, true);

"""+s[b:]
    r("const r = await fetch('theme.mp3'); if (!r.ok) throw Error(r.status); return this.decode(await r.arrayBuffer());","return this.decode(await this.tune());")
    r("const Mus = {","const addJs = u => new Promise((ok, no) => { const x = document.createElement('script'); x.src = u; x.onload = ok; x.onerror = no; document.head.append(x); });\nconst Mus = {\n  /* اللحن داخل ملف js حتى يعمل التطبيق بلا خادم */\n  async tune() { if (!window.LEOTHEME) await addJs('js/theme.js'); const t = atob(window.LEOTHEME), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a.buffer; },")
    rx(r"const r = await fetch\('data\.json'\);.*?D = JSON\.parse\(txt\);","D = window.LEODATA;")
    r("if (!window.LEOFILM) await this.js('film.js');","if (!window.LEOPIC) await addJs('js/film.js');")
    rx(r"\(home\.w \|\| \(home\.w = cut\(.*?home\.w = null; \}\);","$$('[data-wk]').forEach(x => { x.style.backgroundImage = `url(https://i.ytimg.com/vi/${D.WK[x.dataset.wk][0]}/mqdefault.jpg)`; });")
    rx(r"\(chars\.p \|\| \(chars\.p = cut\(.*?chars\.p = null; \}\);","$$('[data-p1]').forEach(x => { x.style.backgroundImage = `url(img/p${x.dataset.p1}.webp)`; });")
    # ---- numbers of a fresh visitor, and the credits floor
    r("['save', '13', 'حفظك', 'save'],","['save', '13', 'حفظك', 'save'], ['about', '14', 'أصحاب الحقوق', 'shield'],")
    r("const GV0 = '1.0.2.1'","const GV0 = '1.0.3.1'")
    r("now|words|me)$/.test","now|words|me|about)$/.test"); r("now, words, me }, pos","now, words, me, about }, pos")
    # ---- Claude's own window: not here
    s=re.sub(r"\n    /\*@claude\*/.*?/\*@\*/","",s,flags=re.S)
    a=s.index('/* ---------- مزامنة التقدم'); b=s.index('/* ---------- لحن الدخولية');
    s=s[:a]+r"""/* ---------- على سطح المكتب: أيقونة للبرنامج ---------- */
const Sync = { start() {}, touch() {}, txt: () => '' };
const Desk = { st: '',
  async start() { if (!window.leoApp) return; this.st = await window.leoApp.link().catch(() => 'no'); this.show(); },
  box() { return this.st === 'can' ? `<div class="dskb">${ic('full')}<div><h3>ضع الأيقونة على سطح المكتب</h3><p>لتفتح التطبيق بضغطتين، مثل أي برنامج.</p></div><button class="btn hot sm" data-desk>أضفها</button></div>` : ''; },
  show() { $$('#dsk,#dsk2').forEach(x => { x.innerHTML = this.box(); }); }
};
document.addEventListener('click', e => { if (!e.target.closest('[data-desk]') || !window.leoApp) return; window.leoApp.link(1).then(r => { Desk.st = r; Desk.show(); toast(r === 'yes' ? 'الأيقونة على سطح المكتب' : 'لم تكتمل الإضافة'); }).catch(() => {}); });

"""+s[b:]
    rx(r"\n  \$\{window\.claude \? `<section.*?</section>` : ''\}","")
    r("const inApp = !!window.claude || window.self !== window.top || /claude/.test(location.hostname);","const inApp = window.self !== window.top;")
    rx(r"if \(window\.claude\?\.use\) window\.claude\.use\('tts'\)[^\n]*\n","")
    r("كلها تناسب الفصل الذي أنت فيه","مجرّبة بعد آخر تحديث"); r("cp: 3, snd: 1","cp: 1, snd: 1"); r("else if (S.cp > 5) S.cp = 3;","else if (S.cp > 5) S.cp = 1;"); r(" && !(e.n === 75 && S.cp <= 3)","")
    # ---- on Android a video opens in the YouTube app itself
    r("const canEmbed = !inApp && /^http/.test(location.protocol);","const canEmbed = !inApp && /^http/.test(location.protocol) && !/LeonidaAndroid/.test(navigator.userAgent);")
    # ---- Android back button: 1 = handled inside the app, 0 = leave it
    r("function goBack() {","window.leoBack = () => { if ($('#app').hidden) { const k = $('#intro .sk'); if (k) { k.click(); return 1; } return 0; } if (over() || cur !== 'home') { goBack(); return 1; } return 0; };\nfunction goBack() {")
    # ---- glitches: pictures one by one
    a=s.index("/* أغلفة الجليتشات كلها"); b=s.index("const gfind ="); 
    s=s[:a]+r"""const gput = x => { const g = GID[x.dataset.gx]; if (g) { x.style.cssText += ';' + imS(GX[g.id].cv[0]); x.removeAttribute('data-gx'); } };
const gio = 'IntersectionObserver' in window ? new IntersectionObserver(L => L.forEach(x => { if (x.isIntersecting) { gio.unobserve(x.target); gput(x.target); } }), { rootMargin: '500px 700px' }) : null;
const gpaint = (r = V) => $$('[data-gx]', r).forEach(x => gio ? gio.observe(x) : gput(x));
const gpack = g => Promise.resolve(g.im.map(q => imU(q[0])));
const crp = q => { const z = q && q[0]; if (!Array.isArray(z) || z.length < 5) return ''; const [, x, y, X, Y] = z, p = v => (v * 100).toFixed(1) + '%'; return ` style="object-view-box:inset(${p(y)} ${p(1 - X)} ${p(1 - Y)} ${p(x)})"`; };
"""+s[b:]
    r("({ ...g, ...GX[g.id], no: i + 1 })","({ ...g, im: GX[g.id].im, sm: GX[g.id].sm, no: i + 1 })")
    r('b.innerHTML = `<img src="${u[+b.dataset.g]}" alt="${cap[+b.dataset.g]}">`;','b.innerHTML = `<img src="${u[+b.dataset.g]}" alt="${cap[+b.dataset.g]}"${crp(g.im[+b.dataset.g])}>`;')
    r("const c = $('#cov'); if (c) { c.removeAttribute('data-gx'); c.style.backgroundImage = `url(${u[g.cv]})`; } ","")
    r("على النسخة <bdi>${GV.ver}</bdi>.`}</p></section></div>","على النسخة <bdi>${GV.ver}</bdi>.`}</p>${crL([GX[id].cv, ...g.im].map(q => imU(q[0])))}</section></div>")
    # ---- events
    rx(r"const evIm = e => VX\.im && VX\.im\[e\.id\];|, evIm = e => VX\.im && VX\.im\[e\.id\];",", evIm = e => VX.im && VX.im[e.id];")
    rx(r"const evPic = e => \{ const r = evIm\(e\); if \(r\) \{.*?</span>`; \} return","const evPic = e => { const r = evIm(e); if (r) return `<span class=\"ep im\" style=\"${imS(r)}\"></span>`; return")
    r("""class="ltr">${esc(u[0])}</a>`).join('')}</div></section></div></div><div class="nx"><a class="btn" href="#e-""","""class="ltr">${esc(u[0])}</a>`).join('')}</div>${evIm(e) ? crL([imU(evIm(e))]) : sec ? crL([sec.th]) : ''}</section></div></div><div class="nx"><a class="btn" href="#e-""")
    # ---- clothes: licensed picture, or a tailor's card in the real colours
    rx(r"/\* خلية من ورقة صور.*?const wpic = .*?</span>`;\n",r"""/* بلا صورة مرخصة نرسم بطاقة خياط بألوان القطع الحقيقية */
const COL = LEO.col, colS = n => `background:${COL[n] || '#8a7a5c'}`;
const HRI = { h: 'M22 58V24M28 58V24M34 58V24M40 58V24M46 58V24M52 58V24M18 24h38v-8H18zM66 14c14 6 14 38 2 58M76 14c10 8 10 38 0 58', b: 'M30 20h34a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6zM47 40v36M41 76h12M30 30h34' };
const duoQ = q => Array.isArray(q) && (q[0] === 'h' || q[0] === 'v');
const lay = q => !q ? '' : duoQ(q) ? `<em class="lay two ${q[0]}"><b style="${imS(q[1])}"></b><b style="${imS(q[2])}"></b></em>` : `<em class="lay" style="${imS(q)}"></em>`;
const wpic = (id, c = 'im') => { const q = WI.c[id], o = WBY[id][1]; if (o.pc) return `<span class="${c} swt">${o.pc.map(k => `<i style="${colS(WL.opc[k][2])}"></i>`).join('')}${lay(q)}</span>`; if (o.tb) return `<span class="${c} swh" style="--hc:${LEO.hcol[id] || '#c9a26a'}"><svg viewBox="0 0 94 88" aria-hidden="true"><path d="${HRI[o.k] || HRI.h}"/></svg>${lay(q)}</span>`; return `<span class="${c}"${q ? ` style="${imS(q)}"` : ''}></span>`; };
const wcrd = L => crL(L.filter(Boolean).flatMap(q => duoQ(q) ? [q[1], q[2]] : [q]).map(imU));
""")
    r("cut(`img/${f}.webp`, r); p.catch(() => wgal.delete(k)); wgal.set(k, p);","Promise.resolve(r.map(q => imU(q[1] === 'gb' || q[1] === 'yt' || q[1] === 'web' ? q[0] : q))); wgal.set(k, p);")
    r("""<span class="pi${q ? '' : ' no'}"${q ? ` style="${wcell(['wp', ...q])}"` : ''}>${q ? '' : ic('bag')}</span>""","""<span class="pi" style="${colS(p[2])}">${lay(WI.p[k])}</span>"""); r(", q = WI.p[k], pr = p[4]",", pr = p[4]")
    r("if (v && cur === 'w-' + x.id) v.src = u[im.cv];","if (v && cur === 'w-' + x.id) v.src = `https://i.ytimg.com/vi/${x.v}/maxresdefault.jpg`;")
    r("${wsrc(x.src)}</div>","${wsrc(x.src, '', crL([...(WI.c[x.id] ? [WI.c[x.id]] : []), ...im.im.map(q => q[0])].map(imU)))}</div>"); r("${wsrc(src)}</div>","${wsrc(src, '', wcrd([WI.c[h.id], ...im.map(q => q[0])]))}</div>"); r("${wsrc(o.src)}</div>","${wsrc(o.src, '', wcrd([WI.c[o.id], ...big, ...o.pc.map(k => WI.p[k])]))}</div>")
    r("const wsrc = (L, n) =>","const wsrc = (L, n, k = '') =>"); r("""${n ? `<p class="note">${n}</p>` : ''}</section>`;\nconst wnx""","""${n ? `<p class="note">${n}</p>` : ''}${k}</section>`;\nconst wnx""")
    # ---- secrets: who owns the pictures
    r("""${esc(SRC[host(u)] || host(u))}</a>`).join('')}</div></section></div>""","""${esc(SRC[host(u)] || host(u))}</a>`).join('')}</div>${crL(e.im.map(x => imU(x[0])))}${e.art.length ? `<p class="crl">${ic('book')}<span>مقالات الصور في GTA BOOM: ${e.art.map((a, j) => `<a href="https://www.gtaboom.com/${a}" target="_blank" rel="noopener">${j + 1}</a>`).join('، ')}</span></p>` : ''}</section></div>""")
    r("""<div class="ftr"><button class="icb" data-d="-1\"""","""<a class="crd" target="_blank" rel="noopener"></a><div class="ftr"><button class="icb" data-d="-1\"""")
    r("$('.ftr span', o).textContent = `${i + 1} / ${L.length}`;","$('.ftr span', o).textContent = `${i + 1} / ${L.length}`; { const c = crOf(L[i]), a = $('.crd', o); a.href = c[1]; a.innerHTML = `الصورة: <bdi>${esc(c[0])}</bdi> <small class=\"ltr\">${c[2]}</small>`; }")
    # ---- language buttons + footer
    r("const FLB = Object","""/* زر العربية وزر English */
const LANG = document.documentElement.lang, langT = (c = '') => `<div class="lng${c}" role="group" aria-label="اللغة / Language">${[['ar', 'العربية'], ['en', 'English']].map(([k, t]) => `<button data-lang="${k}" lang="${k}" aria-pressed="${LANG === k}">${t}</button>`).join('')}</div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
const FLB = Object""")
    r("""<span class="row">${pr()}</span></div>""","""<span class="row">${langT()}${pr()}</span></div>""")
    r("<p>دليل شخصي من صنع وليد العيفاوي. اللعبة وصورها ملك لـ Rockstar Games، والمصادر مذكورة داخل كل سر.</p></footer>","<p>دليل مجاني من صنع وليد العيفاوي، وليس تطبيقاً رسمياً. اللعبة وصورها ملك لـ Rockstar Games. مصدر كل معلومة وصاحب كل صورة مذكوران في مكانهما.</p><p><a href=\"#about\">أصحاب الحقوق والتراخيص</a></p>${langT()}</footer>")
    s=s.replace("افتح التطبيق من ملف التشغيل المرفق وليس من index.html مباشرة.","لم تصل البيانات. فك الضغط عن الملف كاملاً ثم افتح index.html.")
    r("window.__L = {","""/* ---------- أصحاب الحقوق ---------- */
function about() {
  const A = LEO.abt, ln = (t, u) => `<a href="${u}" target="_blank" rel="noopener"><bdi>${esc(t)}</bdi></a>`, box = (h, l, b) => `<section class="box lic"><h2>${h}</h2><p class="lb0 ltr">${l}</p>${b}</section>`;
  V.innerHTML = `${bn('', 'أصحاب الحقوق والتراخيص', 'هذا الدليل مجاني. كل من تعب في شيء هنا مذكور باسمه ورابطه ورخصته.')}<div class="wrap">
  <div class="warn lgl">${ic('shield')}<p>تطبيق غير رسمي من صنع وليد العيفاوي، ولا علاقة له بـ Rockstar Games ولا Take-Two Interactive، ولم توافق عليه أي منهما. لا يُباع، ولا إعلانات فيه.</p></div>
  <div class="two"><div class="col">
  ${box('اللعبة والصور الرسمية', '© Rockstar Games / Take-Two Interactive', `<p>Grand Theft Auto VI وشخصياتها وشعارها ولقطاتها وصورها الرسمية ملك لـ Rockstar Games وTake-Two Interactive. نستعملها بلا ربح وبلا حرق للقصة، كما تصف ${ln('سياسة Rockstar لاستعمال صورها', 'https://support.rockstargames.com/articles/200153756')}.</p>`)}
  ${box('صور الخطوات', 'CC BY-NC-SA 4.0', `<p>${A.gb} صورة من ${ln('GTA BOOM', 'https://www.gtaboom.com')}، برخصة ${ln('CC BY-NC-SA 4.0', 'https://creativecommons.org/licenses/by-nc-sa/4.0/')} كما هو مكتوب في ${ln('شروط الموقع', 'https://www.gtaboom.com/terms')}. ما غيّرناه: القص، والحجم، والصيغة، وإضاءة بعض الصور المظلمة.</p><details><summary>المقالات (${A.art.length})</summary><ul class="who ltr">${A.art.map(a => `<li>${ln(a.replace(/-[0-9a-f]{4}$/, '').replace(/-/g, ' '), 'https://www.gtaboom.com/' + a)}</li>`).join('')}</ul></details>`)}
  ${box('لقطات الفيديو', 'YouTube', `<p>${A.fr} لقطة من ${A.ch.length} قناة. لا توجد نسخة منها داخل هذا الملف: يعرضها التطبيق من خادم YouTube نفسه، ومع كل واحدة اسم القناة ورابط الفيديو. الحقوق لأصحاب القنوات.</p><details><summary>القنوات (${A.ch.length})</summary><ul class="who">${A.ch.map(c => `<li>${ln(c[0], c[1])}</li>`).join('')}</ul></details>`)}
  ${box('صور الملابس والتسريحات', '© Rockstar Games', `<p>${A.cl} لقطة من داخل اللعبة، صوّرتها مواقع ${ln('Dexerto', 'https://www.dexerto.com/wikis/gta-6/')} و${ln('Beebom', 'https://beebom.com/best-gta-6-jason-outfits/')} و${ln('TechWiser', 'https://techwiser.com/gta-6-best-lucia-outfits/')}. لا توجد نسخة منها داخل هذا الملف: يعرضها التطبيق من الموقع نفسه، ومع كل واحدة اسمه ورابطه. بلا إنترنت تظهر ألوان القطع بدلاً منها.</p>`)}
  ${box('الخريطة', 'CC BY 4.0', `<p>صورة الخريطة وأماكن الخزنات والمعالم من ${ln('GTA VI Landmarks', 'https://map.gtadb.org')}، برخصة ${ln('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/')}. ما غيّرناه: الألوان، والأسماء، وتقسيم الصورة إلى مربعات.</p>`)}
  ${box('أماكن أحداث الطريق', 'CC BY 4.0', `<p>من ${ln('Open GTA 6 Map', 'https://gta6info.com/pages/gta-6-random-events-map.html')} (fbritoferreira)، برخصة ${ln('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/')}. ما غيّرناه: دمج الأماكن المتقاربة وتسمية المناطق. علامة «مصدران» تعني أن خريطة أخرى فيها نفس المكان.</p>`)}
  </div><div class="col">
  ${box('المصادر المكتوبة', `${A.src.length}`, `<p>قرأنا هذه المواقع وقارنّا بينها، وكتبنا الخطوات بكلماتنا. الرابط المباشر موجود داخل كل صفحة. ذكر الموقع لا يعني أنه موافق على هذا الدليل.</p><details><summary>المواقع (${A.src.length})</summary><ul class="who ltr">${A.src.map(h => `<li>${ln(h, 'https://' + h)}</li>`).join('')}</ul></details>`)}
  ${box('الخطوط', 'SIL Open Font License 1.1', `<ul class="who one">${A.font.map(f => `<li>${ln(f[0], f[1])} <small class="ltr">${esc(f[2])}</small></li>`).join('')}</ul>`)}
  ${box('الموسيقى والأصوات', 'أصلية', '<p>لحن الدخولية وأصوات الأزرار صُنعت لهذا التطبيق بالكود، ولا تشبه موسيقى اللعبة ولا تحتوي منها على شيء.</p>')}
  ${box('هذا التطبيق', 'CC BY-NC-SA 4.0', `<p><b>تصميم وليد العيفاوي، مصمم جزائري (Walid Laifaoui).</b> النصوص والتصميم والكود برخصة ${ln('CC BY-NC-SA 4.0', 'https://creativecommons.org/licenses/by-nc-sa/4.0/')}: انشره وعدّله مجاناً إذا ذكرت الأسماء هنا وأبقيت نفس الرخصة، ولا تبعه. الرخصة لا تشمل ما هو ملك لـ Rockstar Games ولا لقطات YouTube.</p><p>التحميل والكود: ${ln('GitHub', LEO.repo)}</p>`)}
  ${box('قراءة ملف الحفظ', 'GPL-3.0', `<p class="ltr">Based on Save Garage by NotHGM (${ln('https://github.com/NotHGM/save-garage', 'https://github.com/NotHGM/save-garage')})</p><p>جدول أرقام الأغراض والأكواد (sv/ids.json) مأخوذ من بيانات Save Garage ومعدّل ليطابق هذا الدليل، ورخصته GPL-3.0. هذا ليس Save Garage الرسمي، وصاحبه لم يصنع هذا التطبيق ولم يراجعه. ${ln('ادعم صاحبه هنا', 'https://savegarage.dev/support')}.</p><p>شكل الملف المقفول عرفناه من شرح ${ln('GTA-6-Save-decrypt', 'https://github.com/alfizari/GTA-6-Save-decrypt')} (alfizari). كود القراءة كتبناه من جديد.</p>`)}
  ${box('برنامج Windows', 'MIT / BSD', `<p>البرنامج مبني بـ ${ln('Electron', 'https://www.electronjs.org')} (رخصة MIT) وفيه محرك Chromium. رخصهما كاملة في ملفي LICENSE وLICENSES.chromium.html بجانب البرنامج.</p>`)}
  ${box('هل هذا الشيء لك؟', 'GitHub', `<p>إذا كنت صاحب صورة أو معلومة وتريد تعديل اسمك أو حذفها، ${ln('اكتب لنا هنا', LEO.repo + '/issues')} ونصلحها في أول تحديث.</p>`)}
  </div></div></div>`;
}
window.__L = {""")
    return s
def film(s):
    a="const q = await fetch(base + n + '.webp'); if (!q.ok) throw Error(q.status); const b = await q.blob();"; assert s.count(a)==1
    return s.replace(a,"const t = atob(window.LEOPIC[n]), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); const b = new Blob([u], { type: 'image/webp' });")
def mapjs(s):
    a="const get = f => fetch('map/' + f + '.webp').then(r => { if (!r.ok) throw Error(r.status); return r.blob(); }).then(decode);"; assert s.count(a)==1
    return s.replace(a,"const get = f => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('tile')); i.src = 'map/' + f + '.webp'; }).then(async i => { try { await i.decode(); } catch (e) {} return i; });")
