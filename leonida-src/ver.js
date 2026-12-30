//@@ver
/* ---------- نسخة اللعبة: تحدد أي الجليتشات القديمة ما زال مفتوحاً ---------- */
const GV0 = '1.0.2.1', VN = v => v.split('.').reduce((a, x) => a * 100 + +x, 0), gver = () => S.gv || GV0;
const gopen = g => g.st !== 'old' || VN(gver()) < VN(g.fx), oldV = () => gver() !== '1.0.3.1';
const verT = () => `<div class="vers" role="group" aria-label="نسخة لعبتك">${LEO.vers.map(([v, t, d]) => `<button data-ver="${v}" aria-pressed="${gver() === v}"><b class="ltr">${v}</b><span>${t || d}</span></button>`).join('')}</div>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-ver]'); if (!b || b.dataset.ver === gver()) return; S.gv = b.dataset.ver; save(); Snd.hit(); const y = scrollY; route(); scrollTo(0, y); toast(`نسختك ${S.gv}: ${GL.filter(g => g.st === 'old' && gopen(g)).length} من الجليتشات القديمة مفتوحة`); });
//@@end
