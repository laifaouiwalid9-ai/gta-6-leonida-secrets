/* محرك الخريطة: بلاطات بدقة عالية، زوم باللمس، علامات وتجميع */
'use strict';
const MapCore = (() => {
  const W = 32768, H = 16384, BMAX = [-10700, 3000, -8700, 9700];
  const bmp = new Map(), wait = new Set(), subs = new Set();
  let T = null, dead = new Set();
  const small = matchMedia('(max-width:820px)').matches;
  const CAP = small ? 9 : 18, KM = 5, TS = 2048;
  const wake = () => subs.forEach(m => m.dirty());
  async function decode(b) {
    if (window.createImageBitmap) { try { return await createImageBitmap(b); } catch (e) {} }
    return await new Promise((ok, no) => { const u = URL.createObjectURL(b), i = new Image(); i.onload = () => { URL.revokeObjectURL(u); ok(i); }; i.onerror = no; i.src = u; });
  }
  const tile = key => fetch('map/' + key + '.webp').then(r => { if (!r.ok) throw Error(r.status); return r.blob(); }).then(decode);
  function want(key) {
    if (wait.has(key) || dead.has(key)) return;
    wait.add(key);
    return tile(key).then(img => {
      bmp.set(key, img);
      if (bmp.size > CAP) {
        const old = [...bmp.entries()].filter(([k]) => !k.startsWith('0_') && (small || !k.startsWith('1_'))).sort((a, b) => (a[1]._t || 0) - (b[1]._t || 0));
        for (const [k, i] of old) { if (bmp.size <= CAP) break; if (k === key || performance.now() - (i._t || 0) < 900) continue; bmp.delete(k); i.close && i.close(); }
      }
      wake();
    }).catch(() => { const n = (want[key] = (want[key] || 0) + 1); if (n > 3) dead.add(key); else setTimeout(wake, 1500 * n); }).finally(() => wait.delete(key));
  }
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  class LMap {
    constructor(el, o = {}) {
      this.el = el; this.o = o; this.pins = o.pins || []; this.dots = []; this.labels = o.labels || [];
      this.c = document.createElement('canvas'); this.c.className = 'mapc'; el.prepend(this.c);
      this.g = this.c.getContext('2d', { alpha: false });
      this.x = -3500; this.y = 700; this.s = .04; this.night = !!o.night; this.sel = null;
      this.ptr = new Map(); this.v = [0, 0]; this.need = true; this.dead = false;
      this.ro = new ResizeObserver(() => this.size()); this.ro.observe(el);
      this.bind(); subs.add(this); this.size();
      this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
    }
    destroy() { this.dead = true; subs.delete(this); this.ro.disconnect(); this.c.remove(); }
    dirty() { this.need = true; }
    size() {
      const r = this.el.getBoundingClientRect(); if (!r.width || !r.height) return;
      this.w = r.width; this.h = r.height; this.d = Math.min(window.devicePixelRatio || 1, 2);
      this.c.width = Math.round(this.w * this.d); this.c.height = Math.round(this.h * this.d);
      this.min = Math.min(this.w / 14500, this.h / 19000) * .92; this.s = Math.max(this.s, this.min);
      if (this.pend) { const p = this.pend; this.pend = null; this.fit(...p); }
      this.fix(); this.dirty();
    }
    fix() { this.s = clamp(this.s, this.min || .01, 4.5); this.x = clamp(this.x, BMAX[0], BMAX[1]); this.y = clamp(this.y, BMAX[2], BMAX[3]); }
    px(x, y) { return [(x - this.x) * this.s + this.w / 2, (this.y - y) * this.s + this.h / 2]; }
    inv(X, Y) { return [(X - this.w / 2) / this.s + this.x, this.y - (Y - this.h / 2) / this.s]; }
    whole() { this.anim = null; this.x = -3850; this.y = 500; this.s = this.min || .03; this.dirty(); }
    set(x, y, s) { this.anim = null; this.v = [0, 0]; this.x = x; this.y = y; this.s = s; this.fix(); this.dirty(); }
    fit(pts, pad = 60, max = 1.2) {
      if (!this.w) { this.pend = [pts, pad, max]; return; }
      const X = pts.map(p => p[0]), Y = pts.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), d = Math.max(...Y);
      return [(a + b) / 2, (c + d) / 2, Math.min(max, (this.w - pad * 2) / Math.max(b - a, 1), (this.h - pad * 2) / Math.max(d - c, 1))];
    }
    fly(x, y, s, ms = 1200) {
      s = clamp(s, this.min || .01, 4.5); this.v = [0, 0];
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) { this.set(x, y, s); return; }
      const a = [this.x, this.y, Math.log(this.s)], b = [x, y, Math.log(s)], far = Math.hypot(x - this.x, y - this.y) * Math.min(this.s, s) / Math.max(this.w || 1, 1);
      this.anim = { t0: performance.now(), ms, a, b, dip: far > 1.2 ? Math.min(1.6, Math.log(far) * .7) : 0 };
      this.dirty();
    }
    zoom(f, X = this.w / 2, Y = this.h / 2) {
      const p = this.inv(X, Y); this.anim = null; this.s = clamp(this.s * f, this.min, 4.5);
      this.x = p[0] - (X - this.w / 2) / this.s; this.y = p[1] + (Y - this.h / 2) / this.s; this.fix(); this.dirty();
    }
    zoomTo(f) { this.fly(this.x, this.y, this.s * f, 320); }
    bind() {
      const c = this.c, P = this.ptr, at = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      c.addEventListener('pointerdown', e => {
        if (e.button) return;
        c.setPointerCapture(e.pointerId); P.set(e.pointerId, at(e)); this.anim = null; this.v = [0, 0];
        if (P.size === 1) { this.down = [...at(e), performance.now()]; this.moved = false; } else this.moved = true;
        this.lt = performance.now();
      });
      c.addEventListener('pointermove', e => {
        if (!P.has(e.pointerId)) { if (e.pointerType === 'mouse') { const h = this.hit(...at(e)); c.style.cursor = h ? 'pointer' : 'grab'; } return; }
        const n = at(e), o = P.get(e.pointerId);
        if (P.size === 1) {
          const dx = n[0] - o[0], dy = n[1] - o[1];
          if (!this.moved && Math.hypot(n[0] - this.down[0], n[1] - this.down[1]) < 7) return;
          this.moved = true; this.x -= dx / this.s; this.y += dy / this.s;
          const t = performance.now(), k = Math.max(t - this.lt, 1); this.v = [this.v[0] * .6 + dx / k * .4, this.v[1] * .6 + dy / k * .4]; this.lt = t;
        } else {
          const ids = [...P.keys()].slice(0, 2), A = P.get(ids[0]), B = P.get(ids[1]), m0 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d0 = Math.hypot(A[0] - B[0], A[1] - B[1]);
          P.set(e.pointerId, n);
          const a = P.get(ids[0]), b = P.get(ids[1]), m1 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d1 = Math.hypot(a[0] - b[0], a[1] - b[1]);
          this.x -= (m1[0] - m0[0]) / this.s; this.y += (m1[1] - m0[1]) / this.s;
          if (d0 > 0) this.zoom(d1 / d0, ...m1);
        }
        P.set(e.pointerId, n); this.fix(); this.dirty();
      });
      const up = e => {
        if (!P.delete(e.pointerId)) return;
        if (P.size) { this.v = [0, 0]; return; }
        if (!this.moved && e.type === 'pointerup') {
          const [X, Y] = at(e), t = performance.now();
          if (this.tap && t - this.tap[2] < 320 && Math.hypot(X - this.tap[0], Y - this.tap[1]) < 24) { this.tap = null; const p = this.inv(X, Y); this.fly(p[0], p[1], this.s * 2.2, 320); return; }
          this.tap = [X, Y, t]; const h = this.hit(X, Y);
          if (h && h.cl) { const f = this.fit(h.cl.map(p => [p.x, p.y]), 70, 2.4); this.fly(...f, 600); }
          else if (this.o.onPick) this.o.onPick(h);
        } else if (performance.now() - this.lt > 60) this.v = [0, 0];
        this.dirty();
      };
      c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
      c.addEventListener('wheel', e => { e.preventDefault(); const [X, Y] = at(e); this.zoom(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 18 : 1), -240, 240) * .0024), X, Y); }, { passive: false });
      c.tabIndex = 0; c.setAttribute('role', 'application'); c.setAttribute('aria-label', 'خريطة ليونيدا');
      c.addEventListener('keydown', e => {
        const k = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, 90], ArrowDown: [0, -90] }[e.key];
        if (k) { e.preventDefault(); this.x += k[0] / this.s; this.y += k[1] / this.s; this.fix(); this.dirty(); }
        else if (e.key === '+' || e.key === '=') this.zoomTo(1.6); else if (e.key === '-') this.zoomTo(1 / 1.6);
      });
    }
    hit(X, Y) {
      let best = null, bd = 24;
      for (const p of this.vis || []) { const d = Math.hypot(p.X - X, p.Y - Y); if (d < bd) { bd = d; best = p; } }
      if (best) return best.cl ? best : best.p;
      bd = 13; for (const p of this.visd || []) { const d = Math.hypot(p.X - X, p.Y - Y); if (d < bd) { bd = d; best = p; } }
      return best && best.p;
    }
    loop(t) {
      if (this.dead) return;
      if (this.anim) {
        const A = this.anim, k = clamp((t - A.t0) / A.ms, 0, 1), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        this.s = Math.max(Math.exp(A.a[2] + (A.b[2] - A.a[2]) * e - A.dip * Math.sin(Math.PI * e)), this.min * .9);
        this.x = A.a[0] + (A.b[0] - A.a[0]) * e; this.y = A.a[1] + (A.b[1] - A.a[1]) * e;
        if (k >= 1) this.anim = null; this.need = true;
      } else if (!this.ptr.size && (Math.abs(this.v[0]) > .02 || Math.abs(this.v[1]) > .02)) {
        this.x -= this.v[0] * 16 / this.s; this.y += this.v[1] * 16 / this.s; this.v[0] *= .93; this.v[1] *= .93; this.fix(); this.need = true;
      }
      if (this.sel) this.need = true;
      if (this.need && this.w && T) { this.need = false; this.draw(t); }
      requestAnimationFrame(this.loop);
    }
    draw(t) {
      const g = this.g, d = this.d, s = this.s, w = this.w, h = this.h;
      g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = '#2d8fb3'; g.fillRect(0, 0, w, h);
      const k = clamp(Math.ceil(Math.log2(16 * s * d * .8)), 0, KM), U = W / (1 << k);
      const [x0, y0] = this.inv(0, 0), [x1, y1] = this.inv(w, h);
      const a0 = Math.floor((x0 + H) / U), a1 = Math.floor((x1 + H) / U), b0 = Math.floor((H - y0) / U), b1 = Math.floor((H - y1) / U);
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      for (let Y = b0; Y <= b1; Y++) for (let X = a0; X <= a1; X++) {
        let q = k, A = X, B = Y, im = null;
        while (q >= 0) {
          const key = q + '_' + A + '_' + B;
          if (T.has(key)) { im = bmp.get(key); if (im) break; if (q === k || q <= 1) want(key); }
          q--; A >>= 1; B >>= 1;
        }
        if (!im) continue; im._t = t;
        const n = 1 << (k - q), z = TS / n, sx = (X - A * n) * z, sy = (Y - B * n) * z;
        const [X0, Y0] = this.px(X * U - H, H - Y * U), S = U * s, r = v => Math.round(v * d) / d;
        const dx = r(X0), dy = r(Y0); g.drawImage(im, sx, sy, z, z, dx, dy, r(X0 + S) - dx, r(Y0 + S) - dy);
      }
      if (this.night) { g.globalCompositeOperation = 'multiply'; g.fillStyle = '#5a66b8'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; }
      this.place(); this.names(g); this.areas(g, t); this.small(g); this.main(g, t);
      if (this.o.onDraw) this.o.onDraw(this);
    }
    names(g) {
      const s = this.s; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const used = [];
      for (const [en, ar, x, y, n, hood] of this.labels) {
        if (hood ? (s < .1 || s > 1.4) : (s > .9 || n * s < 1.1)) continue;
        const [X, Y] = this.px(x, y); if (X < -80 || Y < -30 || X > this.w + 80 || Y > this.h + 30) continue;
        const f = hood ? 14 : clamp(12 + Math.log2(n) * .9 + s * 6, 14, 23), tx = ar || en, two = ar && s > .085, bw = Math.max(tx.length * f * .29, two ? en.length * 3.1 : 0) + 7, bh = f * .62 + (two ? 8 : 0);
        const free = q => !used.some(u => Math.abs(u[0] - X) < u[2] + bw && Math.abs(u[1] - q) < u[3] + bh) && !(this.vis || []).some(v => { const r = v.cl ? 24 : 17; return Math.abs(v.X - X) < bw + r * .8 && Math.abs((v.cl ? v.Y : v.Y - 16) - q) < bh + r; });
        const Q = (n > 160 ? [0, 24, -24, 42, -42, 60, -60, 78, -78] : [0, 24, -24, 42, -42]).map(o => Y + o).find(free); if (Q === undefined) continue; used.push([X, Q, bw, bh]);
        const put = (t, y, font, c) => { g.font = font; g.strokeStyle = this.night ? 'rgba(18,9,40,.9)' : 'rgba(24,34,64,.8)'; g.lineWidth = 4; g.strokeText(t, X, y); g.fillStyle = c; g.fillText(t, X, y); };
        put(tx, two ? Q - 6 : Q, (ar ? '' : '700 ') + f + 'px ' + (ar ? 'Lalezar,Tajawal,sans-serif' : 'Tajawal,sans-serif'), hood ? '#ffe9d2' : '#fff');
        if (two) put(en, Q + f * .62 + 3, '700 12px Tajawal,sans-serif', '#d9e6ff');
      }
    }
    areas(g, t) {
      const one = (x, y, r, c, a) => { if (!r) return; const [X, Y] = this.px(x, y), R = r * this.s; if (R < 9) return; g.beginPath(); g.arc(X, Y, R, 0, 7); g.globalAlpha = .17 * a; g.fillStyle = c; g.fill(); g.globalAlpha = .95 * a; g.setLineDash([9, 7]); g.lineDashOffset = -(t || 0) / 60; g.lineWidth = 2.5; g.strokeStyle = c; g.stroke(); g.setLineDash([]); g.globalAlpha = 1; };
      for (const p of this.pins) if (p.r && (p === this.sel || p.sub || p.r * this.s > 40)) one(p.x, p.y, p.r, p.c, p === this.sel || p.sub ? 1 : .55);
    }
    small(g) {
      const V = this.visd = [], r = clamp(3 + this.s * 7, 3.4, 8);
      for (const L of this.dots) for (const p of L.p) {
        const [X, Y] = this.px(p[0], p[1]); if (X < -9 || Y < -9 || X > this.w + 9 || Y > this.h + 9) continue;
        g.beginPath(); g.arc(X, Y, r, 0, 7); g.fillStyle = L.c; g.fill(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(16,9,34,.85)'; g.stroke();
        V.push({ X, Y, p: { dot: 1, x: p[0], y: p[1], t: p[2], L } });
      }
    }
    place() {
      const V = this.vis = [], s = this.s, cl = s < .42 && !this.o.nocluster, on = [];
      for (const p of this.pins) { const [X, Y] = this.px(p.x, p.y); if (X > -40 && Y > -40 && X < this.w + 40 && Y < this.h + 50) on.push({ X, Y, p }); }
      if (cl) {
        const R = this.w < 500 ? (s < .07 ? 45 : 36) : 36;
        for (const q of on) {
          if (q.p === this.sel) { V.push(q); continue; }
          const c = V.find(v => v.p !== this.sel && Math.hypot(v.X - q.X, v.Y - q.Y) < R);
          if (c) { (c.cl = c.cl || [c.p]).push(q.p); } else V.push(q);
        }
      } else {
        for (const q of on) { for (let i = 0; i < 6; i++) { const c = V.find(v => Math.hypot(v.X - q.X, v.Y - q.Y) < 19); if (!c) break; q.X += 20; } V.push(q); }
      }
      V.sort((a, b) => (a.p === this.sel) - (b.p === this.sel) || a.Y - b.Y);
    }
    main(g, t) {
      const V = this.vis, s = this.s;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const v of V) {
        if (v.cl) {
          const n = v.cl.length, r = 14 + Math.min(n, 12) * .75, cs = {}; v.cl.forEach(p => cs[p.c] = (cs[p.c] || 0) + 1); let a = -Math.PI / 2;
          g.beginPath(); g.arc(v.X, v.Y, r + 4, 0, 7); g.fillStyle = 'rgba(18,9,40,.92)'; g.fill();
          for (const c in cs) { const e = a + cs[c] / n * Math.PI * 2; g.beginPath(); g.arc(v.X, v.Y, r + 1, a, e); g.lineWidth = 4.5; g.strokeStyle = c; g.stroke(); a = e; }
          g.fillStyle = '#fff'; g.font = '800 ' + (n > 9 ? 14 : 15) + 'px Tajawal,sans-serif'; g.fillText(n, v.X, v.Y + 1); continue;
        }
        const p = v.p, S = p === this.sel, r = p.sub ? 11 : S ? 18 : 14, X = v.X, Y = v.Y - r - 6;
        if (S) { const z = ((t || 0) % 1600) / 1600; g.beginPath(); g.arc(v.X, v.Y, 6 + z * 34, 0, 7); g.globalAlpha = 1 - z; g.lineWidth = 3; g.strokeStyle = p.c; g.stroke(); g.globalAlpha = 1; }
        g.beginPath(); g.moveTo(X - r * .55, Y + r * .72); g.lineTo(v.X, v.Y); g.lineTo(X + r * .55, Y + r * .72); g.fillStyle = '#150b2e'; g.fill();
        g.beginPath(); g.arc(X, Y, r, 0, 7); g.fillStyle = p.done ? '#3a2f55' : p.c; g.fill(); g.lineWidth = 3; g.strokeStyle = '#150b2e'; g.stroke();
        g.beginPath(); g.arc(X, Y, r + 1.6, 0, 7); g.lineWidth = 1.4; g.strokeStyle = p.done ? 'rgba(255,255,255,.4)' : '#fff'; g.stroke();
        g.fillStyle = p.done ? '#9be36b' : '#150b2e'; g.font = '800 ' + (S ? 16 : p.sub ? 11 : 13) + 'px Tajawal,sans-serif'; g.fillText(p.done ? '✓' : p.l, X, Y + 1);
        if (p.sub && s > .5 && p.t) { g.font = '700 13px Tajawal,sans-serif'; g.lineWidth = 4; g.strokeStyle = 'rgba(18,9,40,.9)'; g.strokeText(p.t, v.X, v.Y + 13); g.fillStyle = '#fff'; g.fillText(p.t, v.X, v.Y + 13); }
        v.Y = Y;
      }
    }
  }
  return { LMap, decode, init(t) { T = new Set(t); return tile('0_0_0').then(i => { bmp.set('0_0_0', i); wake(); }); } };
})();
