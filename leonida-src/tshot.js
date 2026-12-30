// pictures of the card table in every state: node tshot.js W H out
const { chromium } = require('playwright');
(async () => {
  const [, , W, H, out] = process.argv, b = await chromium.launch(), c = await b.newContext({ viewport: { width: +W, height: +H }, isMobile: W < 900, hasTouch: W < 900 }), p = await c.newPage(), S = [], er = []; p.on('pageerror', e => er.push(e.message));
  const s = async (n, y) => { if (y !== undefined) await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(700); const f = `shots/ts_${process.pid}_${n}.png`; await p.screenshot({ path: f }); S.push(f); };
  await p.goto('http://localhost:8777/#table'); await p.waitForSelector('#dl'); await p.waitForTimeout(1200); await s(0);
  await p.click('#dl'); await p.waitForTimeout(550); await s(1); await p.waitForTimeout(1300);
  await p.click('.trw [data-h="1"]'); await p.click('.trw [data-h="3"]'); await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('#felt').scrollIntoView({ block: 'start' })); await s(2);
  await p.click('#sw'); await p.waitForTimeout(1500); await s(3); await p.click('#jf'); await s(4);
  if (await p.locator('[data-j="1"]').count()) await p.click('[data-j="1"]');
  await p.click('.trw [data-ok] >> nth=0'); await p.click('.trw [data-ok] >> nth=2'); await p.evaluate(() => document.querySelector('.trw').scrollIntoView({ block: 'start' })); await s(5);
  for (const i of [1, 3, 4]) await p.click(`.trw [data-ok] >> nth=${i}`); await p.waitForTimeout(900); await s(6); await p.click('#tk'); await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('.tcol').scrollIntoView({ block: 'start' })); await s(7);
  console.log('ERR', er); await b.close(); require('child_process').execFileSync('python3', ['mont.py', out, W < 900 ? '8' : '4', ...S]);
})();
