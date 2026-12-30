// checks how prices are written by bi()
const fs = require('fs');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const line = fs.readFileSync(__dirname + '/../leonida/app.js', 'utf8').split('\n').find(l => l.startsWith('const bi = '));
const bi = new Function('esc', line + '\nreturn bi;')(esc);
for (const t of ['بـ $879، فينزل إلى $2,166.', '$27 إلى $35', 'سعر $5 فقط', '$', 'وشم Eastern بـ $1,975.', 'يعطيك 100$ كاملة', '$1.5M', 'Los Santos $35', 'A $5 B', '$10,000 نقداً', 'حوالي $42']) console.log(bi(t));
