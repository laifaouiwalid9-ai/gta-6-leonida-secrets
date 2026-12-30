// صور صفحة GitHub: KEYF=ملف_المفتاح node pub/shots.js لغة مجلد_حفظ_تجريبي مجلد_الخروج   (خادم public/app على 8778)
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'); const [,, lang, SAVE, OUT] = process.argv; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }), p = await c.newPage(), U = `http://localhost:8778/index.html?lang=${lang}`;
  const go = async (k, y = 0, w = 1500) => { await p.evaluate(k => { location.hash = k; }, k); await p.waitForTimeout(700); if (y) await p.evaluate(y => typeof y === 'string' ? document.querySelector(y).scrollIntoView({ block: 'start' }) : scrollTo(0, y), y); await p.waitForTimeout(w); };
  const shot = n => p.screenshot({ path: path.join(OUT, `${lang}-${n}.png`) });
  await p.goto(U); await p.waitForFunction(() => !document.querySelector('#go').disabled); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(900); await shot('start');
  await p.click('#skip'); await p.waitForSelector('#app:not([hidden])'); await go('home'); await shot('home');
  await go('chars'); await shot('chars'); await go('x-vlt', 0, 2500); await shot('vault'); await go('map', 0, 3500); await shot('map'); await go('events', 1040, 2500); await shot('events');
  await go('cheats', 780); await p.click('[data-pad=kb]'); await p.waitForTimeout(3800); await shot('keys'); await p.evaluate(() => document.querySelector('[data-pad=ps]').click()); await p.waitForTimeout(2500); await go('wear', 0, 3500); await shot('clothes'); await go('words', 0); await p.click('#wt [data-t]:nth-child(5)'); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('#wt').scrollIntoView({ block: 'start' })); await p.waitForTimeout(500); await shot('people');
  if (process.env.KEYF) { await go('save'); await p.setInputFiles('#svk', process.env.KEYF); await p.waitForTimeout(700); await p.setInputFiles('#svd', SAVE); await p.waitForTimeout(2500); await p.waitForFunction(() => !document.querySelector('#toast.on, #toast.show')).catch(() => {}); await p.waitForTimeout(2500); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500); await shot('save'); }
  await b.close();
})().catch(e => { console.log(e.message.slice(0, 300)); process.exit(1); });
