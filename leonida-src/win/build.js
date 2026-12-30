// برنامج الحاسوب من public/app: node win/build.js مجلد_الأدوات [win32|linux]
// مجلد الأدوات فيه node_modules/@electron/packager وملفات Electron الرسمية في dl/
const fs = require('fs'), path = require('path'), W = path.resolve(process.argv[2]), PF = process.argv[3] || 'win32', H = __dirname, ROOT = path.join(H, '../..'), V = '45.8.3', VER = require('./package.json').version;
const png = n => fs.readFileSync(path.join(H, '../icon', `i${n}.png`));
/* أيقونة Windows بكل الأحجام، والصغيرة منها مرسومة خصيصاً */
const ico = f => { const S = [16, 24, 32, 48, 64, 128, 256], D = S.map(png), h = Buffer.alloc(6 + 16 * S.length); h.writeUInt16LE(1, 2); h.writeUInt16LE(S.length, 4); let o = h.length; S.forEach((n, i) => { const p = 6 + 16 * i; h[p] = h[p + 1] = n & 255; h.writeUInt16LE(1, p + 4); h.writeUInt16LE(32, p + 6); h.writeUInt32LE(D[i].length, p + 8); h.writeUInt32LE(o, p + 12); o += D[i].length; }); fs.writeFileSync(f, Buffer.concat([h, ...D])); };
(async () => {
  const src = path.join(W, 'src'), out = path.join(W, 'out'); fs.rmSync(src, { recursive: true, force: true }); fs.mkdirSync(src, { recursive: true });
  for (const f of ['main.js', 'preload.js', 'package.json']) fs.copyFileSync(path.join(H, f), path.join(src, f)); fs.writeFileSync(path.join(src, 'icon.png'), png(256)); fs.cpSync(path.join(ROOT, 'public/app'), path.join(src, 'app'), { recursive: true }); ico(path.join(W, 'icon.ico'));
  const m = await import(require.resolve('@electron/packager', { paths: [W] })), packager = m.packager || m.default;
  const r = await packager({ dir: src, out, overwrite: true, platform: PF, arch: 'x64', electronVersion: V, electronZipDir: path.join(W, 'dl'), asar: true, name: 'LeonidaSecrets', executableName: 'LeonidaSecrets', icon: path.join(W, 'icon.ico'), appVersion: VER, appCopyright: 'Made by Walid Laifaoui. Unofficial. CC BY-NC-SA 4.0', win32metadata: { CompanyName: 'Walid Laifaoui', FileDescription: 'Leonida Secrets', ProductName: 'Leonida Secrets', InternalName: 'LeonidaSecrets', OriginalFilename: 'LeonidaSecrets.exe' }, prune: false, quiet: true });
  /* لغات المتصفح: نبقي العربية والإنجليزية، فينقص الحجم */
  const L = path.join(r[0], 'locales'); if (fs.existsSync(L)) for (const f of fs.readdirSync(L)) if (!/^(ar|en-US|en-GB|fr)\.pak$/.test(f)) fs.rmSync(path.join(L, f));
  console.log(r[0]);
})().catch(e => { console.error(e); process.exit(1); });
