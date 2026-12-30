# أيقونة التطبيق: ثقب مفتاح نحاسي في باب الفندق، وداخله ليونيدا وقت الغروب. رسم أصلي بالكود
# python3 icon/icon.py  -> icon/icon.svg (كبيرة) و icon/icon_s.svg (للأحجام الصغيرة)
import math, os, random
H = os.path.dirname(os.path.abspath(__file__)) + '/'
P = lambda *a: ' '.join(f'{x:.1f}' for x in a)

def squircle(c, r, n=5.0, k=160):
    pt = []
    for i in range(k):
        t = 2 * math.pi * i / k; x, y = math.cos(t), math.sin(t)
        pt.append((c + r * math.copysign(abs(x) ** (2 / n), x), c + r * math.copysign(abs(y) ** (2 / n), y)))
    return 'M' + 'L'.join(P(*p) for p in pt) + 'Z'

CX, CY = 512, 396
def keyhole(d=0):                                      # d: يكبّر الشكل من كل جهة
    r = 204 + d; a = math.radians(57); x0, y0 = r * math.cos(a), r * math.sin(a); xb, yb = 196 + d * 1.05, 858 + d
    return (f'M{P(CX - x0, CY + y0)}A{P(r, r)} 0 1 1 {P(CX + x0, CY + y0)}L{P(CX + xb - 8, yb - 34)}Q{P(CX + xb, yb, CX + xb - 36, yb)}'
            f'L{P(CX - xb + 36, yb)}Q{P(CX - xb, yb, CX - xb + 8, yb - 34)}Z')

def rays(n=40, r0=150, r1=900):
    o = []
    for i in range(n):
        a = 2 * math.pi * i / n; w = math.pi / n * (.62 if i % 2 else .3); L = []
        for s, r in ((-1, r0), (-1, r1), (1, r1), (1, r0)): L.append(P(CX + math.cos(a + s * w) * r, CY + 60 + math.sin(a + s * w) * r))
        o.append('M' + 'L'.join(L) + 'Z')
    return ''.join(o)

def frond(x, y, ang, ln, drop, wd):                    # سعفة: عرق منحنٍ وأوراق رفيعة على الجانبين
    a = math.radians(ang); ex, ey = x + math.cos(a) * ln, y - math.sin(a) * ln + drop; mx, my = x + math.cos(a) * ln * .55, y - math.sin(a) * ln * .75 - ln * .10
    B = lambda t: ((1 - t) ** 2 * x + 2 * t * (1 - t) * mx + t * t * ex, (1 - t) ** 2 * y + 2 * t * (1 - t) * my + t * t * ey)
    o = []; N = 17
    for i in range(1, N + 1):
        t = i / N; px, py = B(t); qx, qy = B(max(0, t - .05)); dx, dy = px - qx, py - qy; m = math.hypot(dx, dy) or 1; dx /= m; dy /= m
        w = wd * math.sin(math.pi * min(1, .12 + t * .92)) ** .7
        for s in (1, -1):
            nx, ny = -dy * s, dx * s; down = .55 if ny > 0 else .12
            tx, ty = px + dx * w * .75 + nx * w * (.62 if s * 1 else .5), py + dy * w * .75 + ny * w * .62 + w * down
            o.append(f'M{P(px - dx * 7, py - dy * 7)}Q{P((px + tx) / 2 + nx * 5, (py + ty) / 2 + ny * 5 - 3, tx, ty)}Q{P((px + tx) / 2 - nx * 3, (py + ty) / 2 - ny * 3 + 3, px + dx * 7, py + dy * 7)}Z')
    k = [B(j / 14) for j in range(15)]
    return ''.join(o), 'M' + 'L'.join(P(*p) for p in k)

def palm(bx, by, tx, ty, s=1.0, seed=1):               # الجذع من الأرض إلى التاج
    random.seed(seed); cx, cy = (bx + tx) / 2 + (tx - bx) * .34, (by + ty) / 2 + 30 * s; w0, w1 = 13 * s, 7 * s
    B = lambda t: ((1 - t) ** 2 * bx + 2 * t * (1 - t) * cx + t * t * tx, (1 - t) ** 2 * by + 2 * t * (1 - t) * cy + t * t * ty)
    L, R = [], []
    for i in range(19):
        t = i / 18; x, y = B(t); w = w0 + (w1 - w0) * t + (1.6 * s if i % 2 else 0); L.append((x - w, y)); R.append((x + w, y))
    d = 'M' + 'L'.join(P(*p) for p in L + R[::-1]) + 'Z'; st = ''
    for a, l, dr, w in ((8, 150, 62, 30), (38, 150, 26, 30), (68, 128, 6, 26), (98, 122, 4, 26), (128, 138, 14, 28), (156, 152, 40, 30), (184, 150, 78, 30), (-22, 118, 70, 26), (208, 116, 62, 26)):
        f, r = frond(tx, ty, a + random.uniform(-4, 4), l * s, dr * s, w * s); d += f; st += r
    return d, st

SKY = '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f5c"/><stop offset=".26" stop-color="#7a1e8c"/><stop offset=".52" stop-color="#e8327c"/><stop offset=".76" stop-color="#ff7a4d"/><stop offset="1" stop-color="#ffc861"/></linearGradient>'
DEFS = SKY + '''<radialGradient id="bg" cx=".5" cy=".36" r=".82"><stop offset="0" stop-color="#1f8262"/><stop offset=".42" stop-color="#0f5240"/><stop offset="1" stop-color="#031410"/></radialGradient>
<radialGradient id="ry" gradientUnits="userSpaceOnUse" cx="512" cy="456" r="560"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".95"/><stop offset=".5" stop-color="#d9a24e" stop-opacity=".5"/><stop offset="1" stop-color="#8a5a20" stop-opacity=".12"/></radialGradient>
<linearGradient id="br" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".22" stop-color="#f3cf86"/><stop offset=".5" stop-color="#b8762f"/><stop offset=".7" stop-color="#f7dfa4"/><stop offset="1" stop-color="#8a5320"/></linearGradient>
<linearGradient id="br2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fbe7b4"/><stop offset=".5" stop-color="#9a6128"/><stop offset="1" stop-color="#ffeec2"/></linearGradient>
<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffc24a"/><stop offset="1" stop-color="#ff5a6e"/></linearGradient>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset=".18" stop-color="#d23c80"/><stop offset=".6" stop-color="#4a1a72"/><stop offset="1" stop-color="#170a38"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="b1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="46"/></filter><filter id="b2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="16"/></filter><filter id="b3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>'''

SEA = 676
def city():                                            # أبراج آرت ديكو على خط البحر
    o = ''
    for x, w, h, k in ((386, 30, 58, 0), (414, 24, 98, 1), (438, 24, 64, 0), (462, 16, 34, 0), (478, 14, 20, 0), (546, 16, 26, 0), (562, 22, 52, 0), (584, 26, 86, 1), (608, 28, 132, 2)):
        o += f'M{x} {SEA + 2}V{SEA - h}'
        if k: o += f'h{w * .2:.1f}v-12h{w * .2:.1f}v-12h{w * .2:.1f}v12h{w * .2:.1f}v12h{w * .2:.1f}'
        else: o += f'h{w}'
        o += f'V{SEA + 2}Z'
        if k == 2: o += f'M{x + w / 2 - 2} {SEA - h - 20}v-34h4v34Z'
    return o

def inside(small):
    s = f'<rect x="280" y="170" width="464" height="{SEA - 170}" fill="url(#sky)"/>'
    if not small: s += ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" opacity="{o}"/>' for x, y, r, o in ((420, 262, 3.2, .9), (468, 226, 2.4, .8), (560, 236, 3, .85), (612, 282, 2.6, .7), (520, 290, 2, .6), (392, 320, 2.2, .6)))
    r = 138 if small else 128; cy = 588
    s += f'<circle cx="512" cy="{cy}" r="{r + 60}" fill="#ffd27a" opacity=".55" filter="url(#b1)"/><g><circle cx="512" cy="{cy}" r="{r}" fill="url(#sun)"/>'
    if not small: s += ''.join(f'<rect x="360" y="{y}" width="304" height="{h}" fill="#f0567a" opacity=".92"/>' for y, h in ((588, 5), (611, 8), (635, 11), (659, 14)))
    s += '</g>'
    if not small: s += f'<path d="{city()}" fill="#4a1260"/>'
    s += f'<rect x="280" y="{SEA}" width="464" height="230" fill="url(#sea)"/>'
    for i, (y, w, h) in enumerate(((690, 210, 7), (708, 172, 8), (729, 196, 8), (752, 128, 9), (778, 150, 9), (806, 92, 9), (834, 60, 9))): s += f'<rect x="{512 - w / 2 + (6 if i % 2 else -6)}" y="{y}" width="{w}" height="{h}" rx="{h / 2}" fill="#ffd07a" opacity="{.92 - i * .1:.2f}"/>'
    ps = [palm(352, 880, 402, 430, 1.16, 3)] if small else [palm(356, 880, 404, 446, .98, 3), palm(700, 880, 652, 452, .72, 8)]
    for d, st in ps: s += f'<path d="{d}" fill="#14062e"/><path d="{st}" fill="none" stroke="#14062e" stroke-width="5" stroke-linecap="round"/>'
    return s

def svg(small=False):
    k = keyhole(); o = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><defs>{DEFS}<clipPath id="sq"><path d="{squircle(512, 496)}"/></clipPath><clipPath id="kh"><path d="{k}"/></clipPath></defs>'
    o += f'<g clip-path="url(#sq)"><rect width="1024" height="1024" fill="url(#bg)"/><path d="{rays(24 if small else 40)}" fill="url(#ry)" opacity="{.5 if small else .62}"/>'
    o += f'<path d="{keyhole(40)}" fill="#ff7a6a" opacity=".75" filter="url(#b1)"/><path d="{squircle(512, 496)}" fill="none" stroke="#000" stroke-width="60" opacity=".35" filter="url(#b2)"/></g>'
    o += f'<path d="{squircle(512, 482)}" fill="none" stroke="url(#br)" stroke-width="{34 if small else 24}"/>'
    if not small: o += f'<path d="{squircle(512, 446)}" fill="none" stroke="url(#br2)" stroke-width="5" opacity=".9"/>'
    if small: o += '<g transform="translate(512 512) scale(1.17) translate(-512 -522)">'
    o += f'<path d="{keyhole(62)}" fill="#000" opacity=".55" filter="url(#b2)" transform="translate(0 18)"/>'
    o += f'<path d="{keyhole(56 if small else 48)}" fill="url(#br)"/><path d="{keyhole(38 if small else 34)}" fill="url(#br2)"/><path d="{keyhole(14)}" fill="#3a1c08"/>'
    o += f'<g clip-path="url(#kh)">{inside(small)}<path d="{k}" fill="none" stroke="#12042a" stroke-width="40" opacity=".6" filter="url(#b3)"/></g>'
    if small: o += '</g>'
    if not small:
        o += f'<path d="{keyhole(46)}" fill="none" stroke="#fff6d8" stroke-width="3" opacity=".75"/>'
        o += f'<g clip-path="url(#sq)"><ellipse cx="512" cy="60" rx="620" ry="250" fill="url(#gl)" opacity=".5"/></g>'
    return o + '</svg>'

open(H + 'icon.svg', 'w').write(svg()); open(H + 'icon_s.svg', 'w').write(svg(True)); print('svg', os.path.getsize(H + 'icon.svg') // 1024, os.path.getsize(H + 'icon_s.svg') // 1024)
