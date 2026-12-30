// برنامج الحاسوب: نافذة للتطبيق، وقراءة مجلد الحفظ. لا خادم، لا اتصال من عندنا، ولا كتابة في ملفات اللعبة أبداً
const { app, BrowserWindow, ipcMain, dialog, shell, Menu, session } = require('electron'), fs = require('fs'), path = require('path');
const EN = () => !/^ar/i.test(app.getLocale());
if (process.env.LEO_DATA) app.setPath('userData', process.env.LEO_DATA);
if (!app.requestSingleInstanceLock()) app.quit();
for (const k of ['disable-background-networking', 'disable-component-update', 'disable-domain-reliability']) app.commandLine.appendSwitch(k);
let win = null, chosen = []; const cfg = () => path.join(app.getPath('userData'), 'window.json');
const load = () => { try { return JSON.parse(fs.readFileSync(cfg(), 'utf8')); } catch { return {}; } }, keep = o => { try { fs.mkdirSync(path.dirname(cfg()), { recursive: true }); fs.writeFileSync(cfg(), JSON.stringify({ ...load(), ...o })); } catch {} };

/* ---------- الحفظ: قراءة فقط، وداخل هذه المجلدات فقط ---------- */
/* نعرف المجلد من شكله: برنامج/data/7952987A/saves. هذا رقم GTA VI، فلا نحتاج اسم أي برنامج */
const L = process.env.LOCALAPPDATA || '', R = process.env.APPDATA || '', T = '7952987A';
const KNOWN = () => [L, R].filter(Boolean).flatMap(b => { try { return fs.readdirSync(b, { withFileTypes: true }).filter(x => x.isDirectory()).map(x => path.join(b, x.name, 'data', T, 'saves')); } catch { return []; } });
const roots = () => [...new Set([...chosen, ...KNOWN()])].filter(p => { try { return fs.statSync(p).isDirectory(); } catch { return false; } });
const inside = p => { const q = fs.realpathSync(String(p)); if (!roots().some(r => { const d = path.relative(fs.realpathSync(r), q); return !d.startsWith('..') && !path.isAbsolute(d); })) throw Error('outside'); return q; };
const MAX = 64 * 1048576;
ipcMain.handle('roots', () => { const n = r => { let m = 0; const go = (d, k) => { if (k > 7) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) go(p, k + 1); else if (e.name === '0') m = Math.max(m, fs.statSync(p).mtimeMs); } }; try { go(r, 0); } catch {} return m; }; return roots().map(r => [r, n(r)]).sort((a, b) => b[1] - a[1]).map(x => x[0]); });
ipcMain.handle('pick', async () => { const r = await dialog.showOpenDialog(win, { properties: ['openDirectory', 'showHiddenFiles'], defaultPath: L || undefined }); if (r.canceled || !r.filePaths[0]) return null; chosen = [r.filePaths[0]]; keep({ dir: chosen[0] }); return chosen[0]; });
ipcMain.handle('ls', (e, p) => { const d = inside(p); return fs.readdirSync(d, { withFileTypes: true }).filter(x => x.isDirectory() || x.isFile()).slice(0, 4000).map(x => ({ name: x.name, dir: x.isDirectory(), node: path.join(d, x.name) })); });
ipcMain.handle('stat', (e, p) => { const s = fs.statSync(inside(p)); return { m: s.mtimeMs, z: s.size }; });
ipcMain.handle('read', (e, p) => { const q = inside(p); if (fs.statSync(q).size > MAX) throw Error('big'); return fs.readFileSync(q); });

/* ---------- أيقونة على سطح المكتب ---------- */
const lnk = () => path.join(app.getPath('desktop'), 'Leonida Secrets.lnk');
ipcMain.handle('link', (e, make) => { if (process.platform !== 'win32') return 'no'; if (!make) return fs.existsSync(lnk()) ? 'yes' : 'can'; return shell.writeShortcutLink(lnk(), { target: process.execPath, cwd: path.dirname(process.execPath), icon: process.execPath, iconIndex: 0, description: 'Leonida Secrets' }) ? 'yes' : 'can'; });

const out = u => { try { if (new URL(u).protocol === 'https:') shell.openExternal(u); } catch {} };
function open() {
  const c = load(); chosen = c.dir ? [c.dir] : []; const b = c.b && c.b.width > 400 ? c.b : { width: 1366, height: 860 };
  win = new BrowserWindow({ ...b, minWidth: 380, minHeight: 560, show: false, backgroundColor: '#071512', title: 'Leonida Secrets', icon: path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false } });
  if (c.max) win.maximize(); win.once('ready-to-show', () => win.show()); win.on('close', () => { const f = win.isMaximized(); keep(f ? { max: 1 } : { max: 0, b: win.getBounds() }); });
  win.webContents.setWindowOpenHandler(({ url }) => { out(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, u) => { if (!u.startsWith('file:') || !decodeURIComponent(new URL(u).pathname).endsWith('/app/index.html')) { e.preventDefault(); out(u); } });
  win.webContents.on('before-input-event', (e, i) => { if (i.type !== 'keyDown') return; if (i.key === 'F11') win.setFullScreen(!win.isFullScreen()); else if (i.key === 'BrowserBack' || i.alt && i.key === 'ArrowLeft') { win.webContents.navigationHistory.goBack(); e.preventDefault(); } });
  win.loadFile(path.join(__dirname, 'app', 'index.html'), c.seen ? {} : { query: { lang: EN() ? 'en' : 'ar' } }); keep({ seen: 1 });
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
app.setAppUserModelId('leonida.secrets'); Menu.setApplicationMenu(null);
/* لا يتصل البرنامج بأحد من نفسه: لا تنزيل قواميس ولا تحديثات */
app.whenReady().then(() => { session.defaultSession.setSpellCheckerDictionaryDownloadURL('file:///none/'); session.defaultSession.setSpellCheckerEnabled(false); open(); });
