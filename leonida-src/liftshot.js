// the lift panel and the door animation: node liftshot.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), S = [];
  await Promise.all([[390, 844, 'codes'], [360, 640, 'home0'], [1440, 900, 'wear']].map(async ([W, H, r], i) => {
    const c = await b.newContext({ viewport: { width: W, height: H }, isMobile: W < 900, hasTouch: W < 900 }), p = await c.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
    await p.goto('http://localhost:8777/#' + (r === 'home0' ? 'me' : r)); await p.waitForTimeout(1500);
    if (W > 900) { await p.click('.flr a[href="#cheats"]'); await p.waitForTimeout(180); await p.screenshot({ path: 'shots/lf2a.png' }); await p.waitForTimeout(900); await p.screenshot({ path: 'shots/lf2b.png' }); return; }
    await p.click('[data-lift]'); await p.waitForTimeout(1200); await p.screenshot({ path: `shots/lf${i}a.png` });
    await p.click('.lbt a[href="#pc"]'); await p.waitForTimeout(150); await p.screenshot({ path: `shots/lf${i}b.png` }); await p.waitForTimeout(300); await p.screenshot({ path: `shots/lf${i}c.png` });
  }));
  await b.close();
  require('child_process').execFileSync('python3', ['-c', "from PIL import Image\nF=['lf0a','lf0b','lf0c','lf1a','lf2a','lf2b']\nI=[Image.open('shots/'+f+'.png').convert('RGB') for f in F]\nI=[m.resize((round(m.width*844/m.height),844)) for m in I]\nS=Image.new('RGB',(sum(m.width+8 for m in I),844));x=0\nfor m in I: S.paste(m,(x,0)); x+=m.width+8\nS.save('lf.jpg',quality=86)"]);
})();
