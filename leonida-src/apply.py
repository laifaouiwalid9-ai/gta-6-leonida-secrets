import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
import re, json, shutil, os
B = _S + ''; L = _A + ''
s = open(B + 'base_app.js').read()
F = dict(re.findall(r'//@@(\w+)\n(.*?)(?=//@@)', open(B + 'ui.js').read(), re.S)); F.update(re.findall(r'//@@(\w+)\n(.*?)(?=//@@)', open(B + 'intro.js').read(), re.S)); F.update(re.findall(r'//@@(\w+)\n(.*?)(?=//@@)', open(B + 'sync.js').read() + '\n' + open(B + 'music.js').read(), re.S))
F.update(re.findall(r'//@@(\w+)\n(.*?)(?=//@@)', open(B + 'glui.js').read() + '\n' + open(B + 'ver.js').read() + '\n' + open(B + 'svr.js').read() + '\n' + open(B + 'wrui.js').read() + '\n' + open(B + 'lux.js').read() + '\n' + open(B + 'tbl.js').read() + '\n' + open(B + 'evui.js').read(), re.S))
def cut(a, z, new, inc=False):
    """replace from the text a up to the text z (kept unless inc)"""
    global s
    assert s.count(a) == 1, (s.count(a), a)
    i = s.index(a); j = s.index(z, i + 1) + (len(z) if inc else 0); s = s[:i] + new + s[j:]
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90]); s = s.replace(a, b)

# data dictionaries
cut('const CAT = {', 'const DIF', '''const CAT = {
  sec: ['أسرار وألغاز', '#bba8ff', 'أشباح وملاجئ وألغاز متسلسلة', '#110d22', '#1e1838', '#2b2350'], chr: ['مزايا الشخصيات', '#cfe184', 'أماكن ترفع القدرات إلى الأبد', '#0f1a0c', '#1c2e16', '#294221'], money: ['أموال وخزائن', '#f6d27a', 'خزنات مخفية وغنائم سريعة', '#181206', '#2c210b', '#403012'], rob: ['سرقات ولوت', '#ff9d68', 'أوكار وبيوت ومتاجر، بمداخلها وأكوادها', '#1c0e08', '#331b10', '#4a2818'],
  gun: ['أسلحة نادرة', '#ff8086', 'نسخ واحدة لا تُشترى', '#1d080d', '#351019', '#4d1925'], car: ['سيارات نادرة', '#83c3ff', 'ذهبية ومخبأة ومجانية', '#071326', '#0f2341', '#17335c'], sea: ['كنوز البحر', '#66e0d3', 'حطام ومختبرات ونيازك', '#041a1f', '#0a2f37', '#11444f'], egg: ['مراجع وإيستر إيغ', '#ffa0cb', 'تحيات لألعاب وأفلام', '#1e0a19', '#36152d', '#4d2041'], cre: ['مخلوقات وحيوانات', '#8fdc92', 'نادرة وغريبة ولطيفة', '#07180f', '#0f2c1e', '#17402d']
};
/* أسماء المناطق كما تظهر في خريطة اللعبة */
const REG = { vc: 'Vice City', vb: 'Vice Beach', gel: 'Port Gellhorn', kel: 'Kelly County', amb: 'Ambrosia', lum: 'Lummox County', leo: 'Leonard County', gra: 'Grassrivers', ham: 'Hamlet', key: 'Leonida Keys', cap: 'Capri', sea: 'Underwater' };
const REGA = { vc: 'فايس سيتي', vb: 'فايس بيتش والجزر', gel: 'بورت غيلهورن', kel: 'كيلي كاونتي', amb: 'أمبروزيا', lum: 'لوموكس وجبل كالاغا', leo: 'ليونارد وبيلفيل', gra: 'غراس ريفرز وماريانا', ham: 'هاملت', key: 'جزر الكيز', cap: 'كابري والغرب', sea: 'أعماق البحر' };
''')
rep("  sec: 'M12 3a7 7", "  shield: 'M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6zM8.500 12l2.500 2.500 4.500-5', duo: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20c0-4 2.700-6.500 6.500-6.500s6.500 2.500 6.500 6.500M16 4.500a3.200 3.200 0 0 1 0 6.200M18 14c2.200.8 3.500 2.900 3.500 6', sun: 'M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400',\n  sec: 'M12 3a7 7")
rep("  sec: 'M12 3a7 7", "  route: 'M6 20.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM18 8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500',\n  glt: 'M13.500 2.500L5 13.500h6l-1.500 8 9-11.500h-6.500z',\n  cards: 'M9 3.500h10.500v14H9zM6 6.500H4.500v14H15V19M14.200 7.500l2.300 3-2.300 3-2.300-3z',\n  lift: 'M4.500 3.500h15v17h-15zM12 3.500v17M8.200 13.500V9.500M6.700 11l1.500-1.500L9.700 11M15.800 10.500v4M14.300 13l1.500 1.500 1.500-1.500',\n  pad: 'M7 8h10a5 5 0 0 1 5 5.500c0 3-1.500 4.500-3 4.500-2 0-2.500-2.500-4-2.500H9c-1.500 0-2 2.500-4 2.500-1.500 0-3-1.500-3-4.500A5 5 0 0 1 7 8zM7 11.200v3.600M5.200 13h3.600M16 12v.01M18.500 14v.01',\n  hng: 'M12 9.500c0-2 2.500-2 2.500-4.200a2.500 2.500 0 0 0-5 0M12 9.500 3 16.500a1.200 1.200 0 0 0 .7 2.200h16.600a1.200 1.200 0 0 0 .7-2.200z',\n  sec: 'M12 3a7 7")
rep('cut(`img/e${n}.webp`', 'cut(`img/e${e.f || n}.webp`')
rep('REG[e.rg], e.g.join', "REG[e.rg], REGA[e.rg], e.pl || '', e.g.join")
rep('d >= 164 ?', 'd >= E.length ?')
# sound + intro
rep('let hero = [];', '')
rep('hero = D.H.map(n => ({ n, u: `img/h${n}.webp` }));', '')
rep("const hb = new Promise((ok, no) => { const i = new Image(); i.onload = ok; i.onerror = no; i.src = hero[0].u; });", '')
rep("hb.then(() => bar(76)), MapCore", "MapCore")
rep("D = JSON.parse(txt); E = D.E; E.forEach(e => BY[e.n] = e);", "D = JSON.parse(txt); D.E.forEach(e => BY[e.n] = e); E = D.E.filter(e => !sealed(e));")
rep("$('#scene').innerHTML = scene(); const bar", "const bar")
cut('function scene() {', 'const badge = `', '')
rep("pic(s.k === 'step' ? img(e.s.length > 1 ? Math.round(s.i * (N - 1) / (e.s.length - 1)) : 0) : img(e.ci));", "pic(s.k === 'step' ? img(stp(s.i)) : img(e.ci));")
rep("const hush = () => { talk++;", "/* صورة الخطوة نفسها، وإن لم توجد فصورة الخطوة التي قبلها */\n  const stp = j => { for (; j >= 0; j--) if (e.sm[j] >= 0) return e.sm[j]; return e.ci; };\n  const hush = () => { talk++;")
rep("const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };", "const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} Sync.touch(); };")
rep("const b = ev.target.closest('[data-s]'); if (!b) return; const o = steps(), j", "const g = ev.target.closest('[data-g]'); if (g) return pack(n).then(p => light(p.img, +g.dataset.g, e.im.map(x => x[4]))).catch(() => {}); const b = ev.target.closest('[data-s]'); if (!b) return; const o = steps(), j")
cut('  theme() {', '  stop() {', F['theme'])
cut('/* ---------- الدخولية ---------- */', '/* ---------- أجزاء مشتركة', F['intro'] + '\n')
cut('const badge = `', '/* ---------- الدخولية', F['sync'] + F['music'] + '\n')
# pages
cut('const card = e =>', 'const long = c', F['card'] + F['bn'])
cut('const key = ([a, b], c)', 'const mmss', F['key'])
cut('const NAV = [', 'const rank = d', F['nav'])
cut('function index() {', '/* صفحة السر */', F['index'] + '\n')
rep('/* صفحة السر */', F['dial'] + '/* صفحة السر */')
cut("  V.innerHTML = `<article", "  $('#film').onclick", F['secret'])
rep("b.style.background = S.fav[n] ? '' : 'rgba(24,13,52,.88)'; ", '')
cut('  V.innerHTML = `<div class="mapv"', "  const el = $('#mp')", F['mapt'])
cut("  const close = () => { ms.innerHTML", "  const focusOn", F['mappick'])
cut('  const inFree =', "  $('#ng').onclick", F['mapfree'])
cut('function codes() {', '/* الآن */', F['codes'] + '\n')
cut('  V.innerHTML = `<div class="wrap page-h"><h1>القاموس', "  let t = ''; const draw", F['words'])
cut('function more() {', '/* ---------- عارض الصور', '')
# now: the sky is the page header
rep('<div class="wrap page-h"><h1>ماذا أفعل الآن؟</h1><p>حرّك المؤشر إلى ساعة لعبتك، واختر فصلك في القصة.</p></div><div class="wrap"><div class="sky" id="sky">', '<header class="sky" id="sky">')
rep('<output id="hh">', '<h1>ماذا أفعل الآن؟</h1><output id="hh">')
rep('''value="${h}"></div><div class="chips" id="cp" style="margin-top:14px">''', '''value="${h}"></header><div class="wrap"><p class="note">حرّك المؤشر إلى ساعة لعبتك، واختر فصلك في القصة.</p><div class="chips" id="cp" style="margin-top:12px">''')
rep('<div class="wrap page-h"><h1>تقدمي</h1></div><div class="wrap">', "${bn('pink', 'تقدمي', '')}<div class=\"wrap\">")
rep('style="padding-top:16px"><div class="hd"><h2>خاص', '><div class="hd"><h2>خاص')
rep('<h2>حسب الخانة</h2>', '<h2>حسب النوع</h2>')
# spoiler shield
rep('يفتح الفيديو في يوتيوب عند الثانية المناسبة.', 'يفتح في يوتيوب عند الثانية المناسبة. الفيديو من قناة خارجية، وقد تظهر فيه لقطات من القصة.')
rep("let S = { done: {}, fav: {}, st: {}, ch: 5,", "let S = { done: {}, fav: {}, st: {}, cp: 3,")
rep("const e = BY[n]; if (!e) return go('index'); S.last = n; save();", "const e = BY[n]; if (!e) return go('index'); if (sealed(e)) return sealPage(e); S.last = n; save();")
s = s.replace('S.ch === c', 'S.cp === c').replace('e.cn <= S.ch', 'e.cn <= S.cp').replace('S.ch = +b.dataset.ch', 'S.cp = +b.dataset.ch'); assert 'S.ch ' not in s and 'S.sp ' not in s, re.findall(r'.{40}S\.sp .{20}', s)
rep("document.title = e ? e.ar :", "document.title = e && !sealed(e) ? e.ar :")
cut('  <section class="sec"><div class="hd"><h2>المفضلة</h2></div>', '  <section class="sec"><h2>انقل تقدمك', '''  <section class="sec"><div class="hd"><h2>المفضلة</h2></div>${fv.length ? `<div class="grid">${fv.map(card).join('')}</div>` : '<p style="color:var(--dim)">اضغط «مفضلة» داخل أي سر ليظهر هنا.</p>'}</section>
  <section class="sec"><h2>بماذا تلعب؟</h2><p style="color:var(--dim);margin:6px 0 12px">كل الأزرار في الشروحات تظهر حسب ما تلعب به: يد PS5 أو يد Xbox أو كيبورد وماوس.</p>${padT()}</section>
  <section class="sec"><h2>فصلك في القصة</h2><p style="color:var(--dim);margin:6px 0 12px">يغيّر اقتراحات صفحة «الآن» فقط. لا يُقفل أي سر بسببه.</p><div class="chs c6">${[1, 2, 3, 4, 5, 6].map(c => `<button data-me="${c}" aria-pressed="${S.cp === c}">${c > 5 ? 'أنهيتها' : c}</button>`).join('')}</div></section>
  <section class="sec"><h2>الحرق</h2><p style="color:var(--dim);margin:6px 0 12px">${D.E.filter(e => e.sx).length === 1 ? 'سر واحد فقط يلمّح للقصة' : D.E.filter(e => e.sx).length + ' أسرار تلمّح للقصة'}، فأخفيناه من كل الصفحات. الباقي كله ظاهر.</p><button class="btn sm" id="s4">${S.all ? 'أخفِ ما يحرق القصة' : 'أنهيت القصة: أظهر كل شيء'}</button></section>
  ${window.claude ? `<section class="sec"><h2>على الحاسوب</h2><p style="color:var(--dim);margin:6px 0 12px">افتح التطبيق من برنامج Claude على الحاسوب بنفس حسابك، ثم من قائمته اختر Install as app. تقدمك يصل وحده.</p><div id="dsk2">${Desk.box()}</div><p class="note" id="syn">${Sync.txt()}</p></section>` : ''}
''')
rep('<section class="sec"><h2>إعدادات</h2>', '<section class="sec"><h2>إعدادات</h2>')
rep("  $('#cpy').onclick = ", "  $('.c6').onclick = ev => { const b = ev.target.closest('[data-me]'); if (!b) return; S.cp = +b.dataset.me; S.lt = 0; save(); $$('[data-me]').forEach(x => x.setAttribute('aria-pressed', x === b)); toast(S.cp > 5 ? 'مبروك إنهاء القصة' : `سجلنا أنك في الفصل ${S.cp}`); };\n  $('#s4').onclick = () => { S.all = S.all ? 0 : 1; save(); location.reload(); };\n  $('#cpy').onclick = ")
# map
rep("const el = $('#mp'), ms = $('#ms'); let L = 0;", "const el = $('#mp'), ms = $('#ms'), cam0 = MS.cam; let L = 0;")
rep("else if (MS.cam) map.set(...MS.cam);", "else if (MS.pl != null) { const i = MS.pl; MS.pl = null; town(i, 1); } else if (cam0) map.set(...cam0);")
# router
rep('home, map: mapPage, index,', 'home, map: mapPage, index: () => { idx.g = \'\'; index(); },')
rep('codes, now, words, me, more }', "secrets, loot, codes, cheats, chars, glitches, wear, save: saveP, table, events, now, words, me }")
rep('h.match(/^(s|c)-(\\w+)$/)', 'h.match(/^(s|c|x|w|e)-(\\w+)$/)')
rep("if (m) m[1] === 's' ? secret(+m[2]) : cat(m[2]);", "if (m) m[1] === 's' ? secret(+m[2]) : m[1] === 'x' ? glitch(m[2]) : m[1] === 'w' ? wearP(m[2]) : m[1] === 'e' ? eventP(m[2]) : cat(m[2]);")
rep("nav(m ? (m[1] === 'c' ? 'home' : 'index') : ['now', 'words', 'me'].includes(h) ? 'more' : PG[h] ? h : 'home');", "const gg = h === 'glitches' || m && m[1] === 'x', ww = h === 'wear' || m && m[1] === 'w'; nav(floorOf(h), h); if (h === 'home') Desk.show();\n  const tk = gg ? ['', '#2af5ff', '', '#0d0d14', '#1a1a27', '#252537'] : ww ? ['', '#ff8fb1', '', '#240b1d', '#3a1230', '#4d1b40'] : m ? CAT[m[1] === 's' ? BY[+m[2]]?.c : m[2]] : h === 'chars' ? ['', '#f3b683', '', '#170c06', '#2b1a0f', '#3d2717'] : null, bs = document.body.style; bs.setProperty('--tc', tk ? tk[1] : '#e9bf78'); ['--bg', '--bg2', '--card'].forEach((v, i) => tk ? bs.setProperty(v, tk[3 + i]) : bs.removeProperty(v)); document.body.classList.toggle('tint', !!tk);")
rep('now|words|me|more)$/', 'secrets|loot|cheats|chars|glitches|wear|save|table|events|now|words|me)$/')
# dictionary rows, video caption under the picture, film cover label
rep('<div class="wd"><h3 style="unicode-bidi:plaintext;text-align:right">', '<div class="wd"><h3>')
rep('''<span class="pb">${ic('play')}</span><span class="cp"><small>''', '''<span class="pb">${ic('play')}</span></a><p class="vcap"><small>''')
rep('''<span class="vt">${esc(v[2])}</span></span></a>`}''', '''<span class="vt">${esc(v[2])}</span></p>`}''')
rep('''<span class="tag" style="background:var(--c);color:#1d0c38">${CAT[e.c][0]}</span><h2>''', '''${cg(e.c)}<h2>''')
rep('''المكان: ${REG[e.rg]}.''', '''المكان: ${REGA[e.rg]}.''')
rep('''<p>${REG[e.rg]}</p><p style''', '''<p><bdi>${e.pl ? esc(e.pl) : REG[e.rg]}</bdi></p><p style''')
rep('''$('#n1').textContent = a.length; $('#n2').textContent = b.length;''', '''$('#n1').textContent = a.length ? num(a.length) : ''; $('#n2').textContent = num(b.length);''')
s = s.replace('font-size:19px;color:var(--pe)', 'font-size:20px;color:var(--pe)').replace('عن أسماء', 'عن أسماء')
rep("  sky(); list();\n}", "  sky(); list(); $('#cp [aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' });\n}")
# back: one fixed button on every page but home; the phone's own back gesture closes an open window first
cut("document.addEventListener('click', e => { if (e.target.closest('[data-back]'))", '\n', """/* زر الرجوع: ثابت في كل صفحة. لا نعتمد على المتصفح وحده، فبعض النوافذ لا تسمح له بالرجوع */
const trail = [], over = () => $$('#over [data-x]').pop();
const track = h => { if (trail[trail.length - 1] === h) return; if (trail[trail.length - 2] === h) trail.pop(); else trail.push(h); const B = $('#bk'); B.hidden = h === 'home'; B.innerHTML = `${ic('back')}<span>رجوع</span>`; };
function goBack() { const o = over(); if (o) return o.click(); const w = location.hash, p = trail.length > 1 ? trail[trail.length - 2] : 'home'; if (trail.length < 2) return go('home'); history.back(); setTimeout(() => { if (location.hash === w) location.hash = p; }, 220); }
document.addEventListener('click', e => { if (e.target.closest('[data-back]')) goBack(); });
addEventListener('scroll', () => $('#bk').classList.toggle('sm', scrollY > 90), { passive: true });
let ovN = 0; new MutationObserver(() => { const n = $('#over').childElementCount; try { if (n && !ovN) history.pushState({ ov: 1 }, ''); else if (!n && ovN && history.state && history.state.ov) history.back(); } catch (e) {} ovN = n; }).observe($('#over'), { childList: true });
addEventListener('popstate', () => { const o = over(); if (o && !(history.state && history.state.ov)) o.click(); });""")
rep("const same = cur === h; cur = h; hist++;", "const same = cur === h; cur = h; hist++; track(h);")
rep("$('.lb')?.remove();", "$$('.lb').forEach(x => x.remove());")
# boot: preload tune, intro pictures and first map tiles; start pictures and sound together
rep('MapCore.init(D.T)', 'MapCore.init(D.T, D.PR)')
rep("+ '%'; bar(6);", "+ '%'; bar(6); Snd.load(); { const b = $('#sn0'), t = () => { b.innerHTML = S.snd ? 'الصوت: يعمل' : 'الصوت: مكتوم'; }; t(); b.onclick = () => { S.snd = S.snd ? 0 : 1; save(); t(); if (S.snd) Snd.hit(); }; }")
rep("  bar(100); loadThumbs('sec');", "  D.L.unshift(elayer(), glayer(), ...wlayers()); bar(100); const f0 = reduce ? 0 : new Promise(r => setTimeout(() => r(I3.load()), 60));\n  Promise.race([Promise.all([Snd.ld, f0]), new Promise(r => setTimeout(r, 9000))]).then(() => { if (!reduce) MapCore.warm(['1_0_0', '1_1_0', '1_0_1', '1_1_1', '3_3_3', '3_4_3']); loadThumbs('sec');"); rep("setTimeout(() => Object.keys(CAT).forEach((c, i) => setTimeout(() => loadThumbs(c), i * 250)), 400);", "setTimeout(() => Object.keys(CAT).forEach((c, i) => setTimeout(() => loadThumbs(c), i * 250)), 400); });")
rep("Snd.theme(); G.disabled = K.disabled = true; runIntro().then(enter); };", "if (S.snd) Snd.loud(); Snd.on(); G.disabled = K.disabled = true; $('#goT').textContent = 'لحظة…'; runIntro().then(enter); };")
rep("Snd.theme(); runIntro(); };", "if (S.snd) Snd.loud(); Snd.on(); runIntro(); };")
rep("  const G = $('#go'), K", "  Sync.start(); Desk.start().then(() => { saveDraw(); return Live.back(); }).catch(() => {});\n  const G = $('#go'), K")
rep("${E.length} سراً · ${E.filter(e => e.k.length).length} مكاناً بأكواده · خريطة كاملة حتى المبنى", "${num(E.length)}، والخريطة كاملة، ومزايا جيسون ولوسيا")
rep("GTABOOM وLeonida Routes وPush Square", "GTABOOM وLeonida Routes وGTA Culture وPush Square")
rep('/* الآن */', F['ver'] + '\n' + F['save'] + '\n' + F['glitch'] + '\n' + F['wear'] + '\n' + F['table'] + '\n' + F['events'] + '\n/* الآن */')
rep("const loadThumbs = c => tl[c] || (tl[c] = (L => cut(`img/c_${c}.webp`, L.map(e => e.cv.slice(1))).then(u => { L.forEach((e, i) => thumbs[e.n] = u[i]); paint(); }))(E.filter(e => e.c === c)).catch(() => { delete tl[c]; }));", "const loadThumbs = c => tl[c] || (tl[c] = (L => cut(`img/c_${c}.webp`, L.map(e => e.cv.slice(1))).then(u => { L.forEach((e, i) => thumbs[e.n] = u[i]); paint(); }))(E.filter(e => e.cv[0] === c)).catch(() => { delete tl[c]; }));")
rep('if (e) loadThumbs(e.c).then(', 'if (e) loadThumbs(e.cv[0]).then(')
rep(': loadThumbs(BY[el.dataset.th].c)', ': loadThumbs(BY[el.dataset.th].cv[0])')
# prices: the dollar sign stays on the left of its number, like on the game screen
rep('? `<bdi>${m}</bdi>` : m);', "? `<bdi>${m}</bdi>` : m).replace(/\\$<\\/bdi>(\\d[\\d,.]*\\d|\\d)/g, (m, d) => '$' + d + '</bdi>').replace(/\\$<bdi>(\\d)/g, (m, d) => '<bdi>$' + d).replace(/<bdi>\\$|\\$(\\d[\\d,.]*\\d|\\d)/g, (m, d) => d ? '<bdi>$' + d + '</bdi>' : m);")
rep('/^#(s|c)-|', '/^#(s|c|x|w|e)-|')
s = re.sub(r'(?<=[\d.])00(?=[ a-zA-Z\'"-])', lambda m: m[0], s)
left = [x for x in ('class="tag"', '#more', '--q:', 'page-h', 'badge') if x in s]
open(L + 'app.js', 'w').write(s)

c = open(B + 'base_app.css').read().split('\n')
start = ''; film = '\n'.join(c[305:338])
film = film.replace('var(--te)', 'var(--ok)').replace('rgba(24,13,52,.9)', 'rgba(25,9,48,.9)').replace('#06281f', '#06301d').replace('color:#ffe08a', 'color:var(--code)')
film += '\n.film .ct .cg i{min-width:0;width:12px;height:12px;padding:0;margin:0;border-radius:50%}'
R = lambda n: open(B + n).read()
import colorsys
def _hue(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255); H = h * 360
    if not (232 <= H <= 338 and s > .12): return r, g, b
    if l < .20: h, s, l = 168 / 360, min(s, .42), l * .74
    elif l < .52: h, s, l = 166 / 360, min(s, .34), l * .74
    else: return r, g, b
    return tuple(round(v * 255) for v in colorsys.hls_to_rgb(h, l, s))
def deco(t, hue=1):
    if hue: t = re.sub(r'#([0-9a-fA-F]{6})\b', lambda m: '#%02x%02x%02x' % _hue(*(int(m[1][i:i + 2], 16) for i in (0, 2, 4))), t)
    if hue: t = re.sub(r'rgba\((\d+),(\d+),(\d+),', lambda m: 'rgba(%d,%d,%d,' % _hue(int(m[1]), int(m[2]), int(m[3])), t)
    t = re.sub(r'font:400 ([^;}/]+/[\d.]+|[^;}/]+?) var\(--d', r'font:700 \1 var(--d', t)
    t = re.sub(r'(border(?:-[a-z]+){0,2}-radius|border-radius):([^;}]+)', lambda m: m[1] + ':' + re.sub(r'\b(1[2-9]|2\d|3[0-4])px', '3px', re.sub(r'\b(\d|1[01])px', lambda k: k[0] if int(k[1]) < 4 else '2px', m[2])), t)
    return t.replace('100vw', '(100vw - var(--side))')
open(L + 'app.css', 'w').write('\n'.join([deco(R('css_head.css')), R('css_intro.css'), deco('\n'.join([R('css_main.css'), film, R('css_desk.css'), R('css_new.css')])), deco(R('css_gl.css'), 0), deco(R('css_pc.css'), 0), deco(R('css_wr.css'), 0), R('css_fix.css'), R('css_lux.css'), R('css_tbl.css'), R('css_ev.css'), R('css_save.css')]))

m = R('base_map.js').replace('Tajawal', '"IBM Plex Sans Arabic"').replace("'700 13px \"IBM", "'700 15px \"IBM").replace('v.Y + 13)', 'v.Y + 15)')
def mr(a, b):
    global m
    assert m.count(a) == 1, (m.count(a), a[:80]); m = m.replace(a, b)
# two tiles share one file: decode once, keep both halves
mr("  const tile = key => fetch('map/' + key + '.webp').then(r => { if (!r.ok) throw Error(r.status); return r.blob(); }).then(decode);", """  const get = f => fetch('map/' + f + '.webp').then(r => { if (!r.ok) throw Error(r.status); return r.blob(); }).then(decode);
  const pend = new Map(); let P = new Set();
  const half = async (im, o) => { if (window.createImageBitmap) try { return await createImageBitmap(im, o, 0, TS, TS); } catch (e) {} const c = document.createElement('canvas'); c.width = c.height = TS; c.getContext('2d').drawImage(im, -o, 0); return c; };
  function tile(key) {
    const [k, x, y] = key.split('_').map(Number), p = k + '_' + (x >> 1) + '_' + y; if (!P.has(p)) return get(key);
    if (!pend.has(p)) { const q = get('p' + p).then(async im => { const r = [await half(im, 0), await half(im, TS)]; im.close && im.close(); return r; }); pend.set(p, q); q.finally(() => setTimeout(() => pend.delete(p), 1500)).catch(() => {}); }
    return pend.get(p).then(r => { const i = r[x & 1]; r[x & 1] = null; if (!i) { pend.delete(p); throw Error('used'); } return i; });
  }""")
mr("init(t) { T = new Set(t);", "warm(L) { L.forEach(k => T.has(k) && !bmp.has(k) && want(k)); }, init(t, p) { T = new Set(t); P = new Set(p || []);")
# English place names, exactly as in the game; big towns are always readable
i = m.index('    names(g) {'); j = m.index('    areas(g, t) {')
m = m[:i] + """    /* أماكن أزرار الخريطة: لا يوضع اسم تحتها */
    ctl() {
      const t = Date.now(), c = this._c; if (c && c.w === this.w && c.h === this.h && t - c.t < 600) return c.b.slice();
      const o = this.el.getBoundingClientRect(), b = [...(this.el.parentElement || this.el).querySelectorAll('.m-side,.m-top,.scale,.zz')].map(e => e.getBoundingClientRect()).filter(r => r.width && r.height && r.width < this.w).map(r => [(r.left + r.right) / 2 - o.left, (r.top + r.bottom) / 2 - o.top, r.width / 2 + 4, r.height / 2 + 4]);
      const sc = (this.el.parentElement || this.el).querySelector('.scale'), N = document.getElementById('nav'); if (sc && sc.offsetWidth) { const r = sc.getBoundingClientRect(), L = r.left - o.left < this.w / 2; b.push([L ? r.left - o.left + 75 : r.right - o.left - 75, (r.top + r.bottom) / 2 - o.top, 80, r.height / 2 + 4]); }
      if (N && N.offsetWidth) { const r = N.getBoundingClientRect(); if (r.top > innerHeight / 2) b.push([this.w / 2, r.bottom - o.top, this.w, r.height + 16], [this.w / 2, r.top - o.top, 50, 36]); }
      /* لا شيء فوق خانة البحث: هناك كاميرا الهاتف والساعة */
      const mt = (this.el.parentElement || this.el).querySelector('.m-top'); if (mt && mt.offsetWidth && this.w < 980) { const e = mt.getBoundingClientRect().bottom - o.top; b.push([this.w / 2, e / 2, this.w, e / 2 + 2]); }
      this._c = { w: this.w, h: this.h, t, b }; return b.slice();
    }
    names(g) {
      const s = this.s; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const used = this.ctl(); this.late = [];
      const L = this.labels.filter(b => b[0] !== this.hot).sort((a, b) => a[5] - b[5] || b[4] - a[4]), hot = this.labels.find(b => b[0] === this.hot); if (hot) L.unshift(hot);
      for (const [en, , x, y, n, hood] of L) {
        const H = en === this.hot, big = !hood && n >= 85, vb = en === 'Vice City';
        if (!H && (hood ? (s < .13 || s > 1.6) : (s > 1.1 || (!big && n * s < 1.5)))) continue;
        const [X, Y] = this.px(x, y); if (X < -80 || Y < -30 || X > this.w + 80 || Y > this.h + 30) continue;
        const f = H ? 21 : hood ? 15 : clamp((big ? 11.5 : 11) + Math.log2(n) * .45 + s * 26, 14.5, vb ? 26 : 22), bw = en.length * f * .29 + 8, bh = f * .66;
        const inn = (p, q) => q > bh + 3 && q < this.h - bh - 3 && p > bw && p < this.w - bw, clear = (p, q) => inn(p, q) && !used.some(u => Math.abs(u[0] - p) < u[2] + bw && Math.abs(u[1] - q) < u[3] + bh), hit = ([p, q], z) => (this.vis || []).filter(v => { const r = (v.cl ? 23 : 16) - z; return Math.abs(v.X - p) < bw + r && Math.abs((v.cl ? v.Y : v.Y - 16) - q) < bh + r; }).length, free = (q, z) => clear(q[0], q[1]) && !hit(q, z || 0);
        /* الاسم قرب مدينته، ولا يغطي أي علامة. إذا لم يجد مكاناً قربها ابتعد قليلاً وربطه خط بها */
        const C = [0, 22, -22, 40, -40, 58, -58].map(o => [X, Y + o]); if (big && !H) for (const d of [34, 48, 62, 78, 96, 116, 138, 162, 188]) for (let i = 0; i < 16; i++) { const a = [0, 8, 1, 15, 7, 9, 2, 14, 6, 10, 3, 13, 5, 11, 4, 12][i] * Math.PI / 8; C.push([clamp(X + Math.cos(a) * (bw + d), bw + 6, this.w - bw - 6), Y + Math.sin(a) * (bh + d)]); }
        /* الخط لا يمر فوق اسم آخر ولا فوق زر */
        const end = ([p, q]) => [p > X + bw ? p - bw : p < X - bw ? p + bw : p, q > Y + bh ? q - bh : q < Y - bh ? q + bh : q], line = Q => { if (Math.hypot(Q[0] - X, Q[1] - Y) <= 62) return true; const [e, f] = end(Q); for (let i = 1; i < 12; i++) { const x = X + (e - X) * i / 12, y = Y + (f - Y) * i / 12; if (used.some(u => Math.abs(u[0] - x) < u[2] && Math.abs(u[1] - y) < u[3])) return false; } return true; };
        let Q = C.find(q => free(q) && line(q)) || C.find(q => free(q, 6) && line(q)), up = H;
        if (!Q && (big || H)) { let m = 9; for (const q of C) { if (!clear(q[0], q[1]) || !line(q)) continue; const n = hit(q, 8); if (n < m) { m = n; Q = q; } if (!n) break; } up = true; } if (!Q) continue; const [A, B] = Q; used.push([A, B, bw, bh]);
        if (up) { this.late.push([en, A, B, f, H]); continue; }
        if (Math.hypot(A - X, B - Y) > 62) { g.beginPath(); g.moveTo(X, Y); g.lineTo(...end(Q)); g.lineWidth = 3.5; g.strokeStyle = 'rgba(16,28,60,.6)'; g.stroke(); g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.stroke(); }
        g.font = (hood ? '600 ' : '700 ') + f + 'px "IBM Plex Sans Arabic",sans-serif'; g.strokeStyle = this.night ? 'rgba(18,9,40,.92)' : 'rgba(16,28,60,.85)'; g.lineWidth = 4.5; g.strokeText(en, A, B); g.fillStyle = hood ? '#ffe3c4' : '#fff'; g.fillText(en, A, B);
      }
    }
    tops(g) {
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let [t, X, Y, f, H] of this.late || []) { g.font = '700 ' + f + 'px "IBM Plex Sans Arabic",sans-serif'; const w = g.measureText(t).width + 16, h = f * 1.42; X = clamp(X, w / 2 + 6, this.w - w / 2 - 6); g.fillStyle = H ? '#ff4a91' : 'rgba(255,250,245,.95)'; g.beginPath(); g.roundRect ? g.roundRect(X - w / 2, Y - h / 2, w, h, h * .34) : g.rect(X - w / 2, Y - h / 2, w, h); g.fill(); g.fillStyle = '#2b0f45'; g.fillText(t, X, Y + 1); }
    }
""" + m[j:]
mr('this.place(); this.names(g);', 'this.road(g, t); this.place(); this.names(g);')
mr('    small(g) {', """    /* طريق بين المحطات */
    road(g, t) { const P = this.o.path; if (!P || P.length < 2) return; const go = (w, c, d) => { g.beginPath(); P.forEach((p, i) => { const [X, Y] = this.px(p[0], p[1]); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.setLineDash(d || []); g.lineDashOffset = d ? -(t || 0) / 45 : 0; g.lineWidth = w; g.strokeStyle = c; g.stroke(); g.setLineDash([]); }; g.lineJoin = g.lineCap = 'round'; go(9, 'rgba(25,9,48,.82)'); go(4.5, '#ffd45c', [13, 11]); const [X, Y] = this.px(P[0][0], P[0][1]); g.beginPath(); g.arc(X, Y, 9, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#190930'; g.stroke(); }
    small(g) {""")
mr('r = clamp(3 + this.s * 7, 3.4, 8);', 'r = clamp(3 + this.s * 7, 3.4, 8) * (this.o.dr || 1);')
mr('r = 14 + Math.min(n, 12) * .75', 'r = (s < .06 && this.w < 700 ? 11 : 14) + Math.min(n, 12) * .6')
mr('this.small(g); this.main(g, t);', 'this.small(g); this.main(g, t); this.tops(g);')
open(L + 'map.js', 'w').write(m)
assert 'Snd.on(); G.disabled' in open(L + 'app.js').read()
open(L + 'chars.js', 'w').write(R('chars.js') + '\n' + R('gl.js') + '\nwindow.LEO.vers = ' + json.dumps([['1.0.2.1', 'النسخة الأولى', '19 نوفمبر'], ['1.0.2.2', '', '23 نوفمبر'], ['1.0.3.0', '', '30 نوفمبر'], ['1.0.3.1', 'آخر تحديث', '8 ديسمبر']], ensure_ascii=False) + ';\nwindow.LEO.sv = ' + json.dumps(json.load(open(B + 'sv/ids.json')), separators=(',', ':')) + ';\nwindow.LEO.svk = ' + (R('sv/key.json') if os.path.exists(B + 'sv/key.json') else 'null') + ';\nwindow.LEO.svp = ' + (R('sv/paths.json') if os.path.exists(B + 'sv/paths.json') else '[]') + ';' + '\nwindow.LEO.glx = ' + R('gl_im.json') + ';\n' + R('wr.js') + '\n' + R('of.js') + '\n' + R('hr.js') + '\n' + R('ev.js') + '\nwindow.LEO.ev.sz = ' + json.dumps(json.load(open(B + 'ev_im.json'))['sz']) + ';window.LEO.ev.im = ' + json.dumps(json.load(open(B + 'ev_im.json'))['im']) + ';\n' + '\nwindow.LEO.wrim = ' + R('w_im.json') + ';\n'); open(L + 'film.js', 'w').write(open(B + 'film_src.js').read().replace('__GLYPH__', open(B + 'three/glyph.json').read())); shutil.copy(B + 'theme.mp3', L + 'theme.mp3')
N = [e for e in json.load(open(L + 'data.json'))['E'] if not e.get('sx')]
h = R('base_index.html').replace('family=Lalezar&family=Tajawal:wght@400;500;700;800', 'family=Reem+Kufi:wght@600;700&family=Limelight&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Yellowtail').replace('#120a26', '#071512')
h = h.replace('164 لغزاً وخزنة وسيارة وسلاحاً وكنزاً مع الخطوات والأكواد والتوقيت والفيديوهات. فيه خريطة ليونيدا كاملة بزوم يصل إلى المباني، فهرس وبحث، صفحة أكواد، قاموس، ومتابعة التقدم.', f'{len(N)} لغزاً وخزنة وسيارة وسلاحاً وكنزاً مع الخطوات والأكواد والتوقيت والفيديوهات. فيه خريطة ليونيدا بأسماء المدن الإنجليزية، صفحة مزايا جيسون ولوسيا، أكواد الخزائن وأكواد الغش، قاموس، ومتابعة التقدم.')
h = h.replace('164 سراً · 45 مكاناً بأكواده · خريطة كاملة حتى المبنى', f'{len(N)} أسرار، والخريطة كاملة، ومزايا جيسون ولوسيا').replace('<script src="app.js">', '<script src="chars.js"></script>\n<script src="app.js">')
h = h.replace('<div class="scene" id="scene" aria-hidden="true"></div>', '<picture class="scene" aria-hidden="true"><source media="(min-aspect-ratio:1/1)" srcset="img/s_d.webp"><img src="img/s_p.webp" alt="" fetchpriority="high"></picture>')
h = h.replace('<div id="over"></div>', '<button id="bk" class="bk" data-back aria-label="رجوع" hidden></button>\n<div id="over"></div>'); assert 'id="bk"' in h
h = h.replace('</head>', '<link rel="icon" type="image/png" href="img/icon.png">\n<link rel="artifact-thumbnail" href="thumb.jpg">\n<script type="application/json" id="claude-artifacts-manifest">{"permissions":["full-access"]}</script>\n</head>')
h = h.replace('مع دخولية سينمائية', 'مع مشهد افتتاحي من اللعبة')
h = h.replace('<p class="kick">دليل عربي غير رسمي للاعبي GTA VI</p>', '<span class="mu0"><button class="kick mus0" id="sn0"></button></span>\n    <p class="mk"><b>تصميم وليد العيفاوي</b><span>مصمم جزائري · Walid Laifaoui</span></p>'); assert 'id="sn0"' in h
assert '164' not in h, re.findall(r'.{30}164.{30}', h)
open(L + 'index.html', 'w').write(h)
print('ok', left, len(s), len(N))
import shutil; shutil.copy(B + 'icon/i256.png', L + 'img/icon.png')
