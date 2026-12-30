// lists every Arabic run inside the strings of a js file, or replaces them from a dictionary
const fs = require('fs'), path = require('path'), acorn = require(process.env.ACORN || 'acorn'), walk = require((process.env.ACORN || 'acorn') + '-walk');
const RUN = /[^<>"`{}\\]*[\u0600-\u06ff](?:[^<>"`{}\\]|\\')*/g, A = /[\u0600-\u06ff]/;
const runs = (code, f) => {
  const ast = acorn.parse(code, { ecmaVersion: 'latest' }), L = [];
  walk.full(ast, n => { if (n.type === 'Literal' && typeof n.value === 'string' && A.test(n.value)) L.push([n.start + 1, n.end - 1]); else if (n.type === 'TemplateElement' && A.test(n.value.raw)) L.push([n.start, n.end]); else if (n.type === 'Literal' && n.regex && A.test(n.raw)) f && f('re', n.raw, n.start); });
  L.sort((a, b) => a[0] - b[0]); const O = []; let last = -1;
  for (const [a, b] of L) { if (a <= last) continue; last = a; const t = code.slice(a, b); for (const m of t.matchAll(RUN)) { const s = m[0].replace(/^\s+/, ''), i = a + m.index + (m[0].length - s.length), e = s.replace(/\s+$/, ''); O.push([i, i + e.length, e]); } }
  return O;
};
module.exports = { runs };
if (require.main === module) { const S = new Map(); for (const f of process.argv.slice(2)) { const c = fs.readFileSync(f, 'utf8'); runs(c, (k, r, i) => console.error('RE', path.basename(f), r, c.slice(Math.max(0, i - 60), i).replace(/\n/g, ' '))).forEach(([a, b, t]) => { if (!S.has(t)) S.set(t, 1); else S.set(t, S.get(t) + 1); }); } process.stdout.write(JSON.stringify([...S])); }
