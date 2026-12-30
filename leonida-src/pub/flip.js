// right-to-left sheet -> left-to-right sheet. rules that are about a physical side keep it (.ltr, map, film, lift doors)
const fs = require('fs'), rtl = require(process.cwd() + '/node_modules/rtlcss'), postcss = require(process.cwd() + '/node_modules/postcss');
const KEEP = /\.ltr|#drs|\.i3|\.mapc|\.dpad|\.exa\b|\.go1|\.go2|\.ds\b|\.arn|\.arw|\.lb\b.*\.st|\.id\b|\.no3/, src = fs.readFileSync(process.argv[2], 'utf8'), root = postcss.parse(src), out = postcss([rtl()]).process(src, { from: undefined }).root, A = [], B = [];
root.walkRules(r => A.push(r)); out.walkRules(r => B.push(r)); if (A.length !== B.length) throw Error('rules ' + A.length + ' ' + B.length);
/* أرقام وأكواد: اتجاهها من اليسار في اللغتين */
A.forEach((r, i) => { r.nodes.forEach((d, j) => { if (d.prop === 'direction' && d.value === 'ltr') B[i].nodes[j].value = 'ltr'; }); if (KEEP.test(r.selector)) B[i].replaceWith(r.clone()); }); process.stdout.write(out.toString());
