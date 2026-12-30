// ما يراه التطبيق من البرنامج: قراءة مجلد الحفظ وأيقونة سطح المكتب، ولا شيء آخر
const { contextBridge, ipcRenderer: i } = require('electron');
contextBridge.exposeInMainWorld('leoApp', { roots: () => i.invoke('roots'), pick: () => i.invoke('pick'), ls: p => i.invoke('ls', p), stat: p => i.invoke('stat', p), read: async p => new Uint8Array(await i.invoke('read', p)), link: m => i.invoke('link', !!m) });
