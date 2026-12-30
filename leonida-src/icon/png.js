// svg -> png by the browser: node icon/png.js
const { chromium } = require('playwright'), fs = require('fs'), D = __dirname + '/';
(async () => { const b = await chromium.launch(), p = await b.newPage();
  for (const [f, n, s] of [['icon.svg', 1024, 1], ['icon.svg', 512, 1], ['icon.svg', 256, 1], ['icon.svg', 180, 1], ['icon.svg', 128, 1], ['icon_s.svg', 64, 1], ['icon_s.svg', 48, 1], ['icon_s.svg', 32, 1], ['icon_s.svg', 24, 1], ['icon_s.svg', 16, 1]]) { await p.setViewportSize({ width: n, height: n }); await p.setContent(`<body style="margin:0"><img width="${n}" height="${n}" style="display:block" src="data:image/svg+xml;base64,${fs.readFileSync(D + f).toString('base64')}">`); await p.waitForFunction(() => document.images[0].complete); await p.screenshot({ path: D + `i${n}.png`, omitBackground: true }); }
  await b.close(); })();
