# phone film: pictures that are tall by nature, tall canvases around wide shots, and wide strips. Nothing is zoomed.
import numpy as np, cv2, os, sys
sys.path.insert(0, 'film')
from PIL import Image
from prep import depth, K
W, H = 760, 1408
def dep(im):
    d = depth(im); lo, hi = np.percentile(d, [1, 99]); d = np.clip((d - lo) / (hi - lo), 0, 1).astype(np.float32); h, w = im.shape[:2]
    k = 960 / max(h, w); g = cv2.resize(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), (round(w * k), round(h * k)), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; d = cv2.resize(d, (g.shape[1], g.shape[0]), interpolation=cv2.INTER_CUBIC)
    b = lambda x: cv2.blur(x, (9, 9)); mI, mp = b(g), b(d); a = (b(g * d) - mI * mp) / (b(g * g) - mI * mI + 2e-3); d = np.clip(b(a) * g + b(mp - a * mI), 0, 1)
    d = cv2.GaussianBlur(cv2.dilate(d, np.ones((3, 3), np.uint8)), (0, 0), 1.1); lo, hi = np.percentile(d, [.5, 99.5]); return np.clip((d - lo) / (hi - lo + 1e-6), 0, 1)
def rd(i): return cv2.imread(K % i)
def tall(i, x0, x1, top, sky, ground, refl):
    """a wide shot kept whole inside a tall canvas: the sky continues up, the ground or the water continues down"""
    im = rd(i); h, w = im.shape[:2]; c = im[:, int(w * x0):int(w * x1)]; hh = round(W * c.shape[0] / c.shape[1]); c = cv2.resize(c, (W, hh), interpolation=cv2.INTER_AREA); d = cv2.resize(dep(im)[:, int(960 * x0):int(960 * x1)], (W, hh), interpolation=cv2.INTER_AREA)
    S = np.zeros((H, W, 3), np.float32); D = np.zeros((H, W), np.float32); S[top:top + hh] = c; D[top:top + hh] = d
    up = cv2.flip(c, 0).astype(np.float32)[hh - top:] if top <= hh else cv2.resize(cv2.flip(c[:hh // 2], 0), (W, top)).astype(np.float32)
    m = cv2.flip(c[:int(hh * .42)], 0).astype(np.float32); m = cv2.resize(m, (W, top), interpolation=cv2.INTER_CUBIC); bl = [cv2.GaussianBlur(m, (0, 0), s) for s in (4, 26, 70)]
    y = np.linspace(0, 1, top)[:, None, None]; m = bl[2] * np.clip(1 - y * 1.7, 0, 1) + bl[1] * (1 - np.abs(y * 1.7 - 1).clip(0, 1)) + bl[0] * np.clip(y * 1.7 - 1, 0, 1); n = np.clip(1 - y * 1.7, 0, 1) + (1 - np.abs(y * 1.7 - 1).clip(0, 1)) + np.clip(y * 1.7 - 1, 0, 1); m /= n
    S[:top] = m * (1 - (1 - y) ** 1.4 * .82) + np.array(sky, np.float32) * ((1 - y) ** 1.4 * .82)
    r = H - top - hh
    if r > 0:
        if refl: q = cv2.resize(cv2.flip(c[int(hh * .60):], 0), (W, r), interpolation=cv2.INTER_CUBIC).astype(np.float32); q = cv2.GaussianBlur(q, (0, 0), sigmaX=2, sigmaY=5)
        else: q = np.repeat(cv2.GaussianBlur(c[-60:], (0, 0), 20)[-1:].astype(np.float32), r, 0)
        y = np.linspace(0, 1, r)[:, None, None]; S[top + hh:] = q * (1 - y ** .8 * .9) + np.array(ground, np.float32) * (y ** .8 * .9); D[top + hh:] = np.clip(d[-1:].mean() + np.linspace(0, .25, r)[:, None], 0, 1)
    for s in (top, top + hh):
        if 0 < s < H: z = np.exp(-((np.arange(H) - s) / 16.) ** 2)[:, None, None]; S = S * (1 - z) + cv2.GaussianBlur(S, (0, 0), sigmaX=1, sigmaY=9) * z
    D[:top] = D[top:top + 6].mean() * .6; return np.clip(S, 0, 255).astype(np.uint8), cv2.GaussianBlur(D, (0, 0), 1.5)
def cover(i, w, h, fx=.5, fy=.5):
    im = rd(i); k = max(w / im.shape[1], h / im.shape[0]); ww, hh = round(im.shape[1] * k), round(im.shape[0] * k); x, y = round((ww - w) * fx), round((hh - h) * fy); f = cv2.INTER_AREA if k < 1 else cv2.INTER_LANCZOS4
    return cv2.resize(im, (ww, hh), interpolation=f)[y:y + h, x:x + w], np.clip(cv2.resize(dep(im), (ww, hh), interpolation=cv2.INTER_LINEAR)[y:y + h, x:x + w], 0, 1)
def sheet(L, cols, out, q):
    h, w = L[0][0].shape[:2]; R = -(-len(L) // cols); S = np.zeros((R * h, cols * w, 3), np.uint8); D = np.zeros((R * h // 2, cols * w // 2), np.uint8)
    for k, (c, d) in enumerate(L): x, y = k % cols * w, k // cols * h; S[y:y + h, x:x + w] = c; D[y // 2:(y + h) // 2, x // 2:(x + w) // 2] = cv2.resize((d * 255).astype(np.uint8), (w // 2, h // 2), interpolation=cv2.INTER_AREA)
    Image.fromarray(S[:, :, ::-1]).save(f'film/out/{out}.webp', quality=q, method=5); Image.fromarray(D).save(f'film/out/{out}d.webp', quality=82, method=5); print(out, S.shape, os.path.getsize(f'film/out/{out}.webp') // 1024, 'KB'); return S
if __name__ == '__main__':
    a = tall(25, 0, .60, 430, (24, 20, 40), (6, 8, 10), 0)
    b = tall(60, .02, .80, 470, (96, 40, 66), (52, 22, 34), 1)
    A = sheet([a, b, cover(213, W, H)], 3, 'pm', 82)
    # strips: vault, gun, car, sea, Jason, Lucia
    B = sheet([cover(109, 1024, 640, .5, .25), cover(125, 1024, 640, .5, .4), cover(229, 1024, 640, .5, .5), cover(176, 1024, 640, .5, .4), cover(187, 1024, 640, .5, .42), cover(205, 1024, 640, .5, .42)], 2, 'ps', 80)
    C = sheet([cover(i, 768, 480, .5, y) for i, y in ((155, .3), (87, .5), (70, .4), (61, .35), (86, .4), (24, .35), (166, .5), (100, .35))], 2, 'pf', 76)
    k = lambda S, h: cv2.resize(S, (round(S.shape[1] * h / S.shape[0]), h), interpolation=cv2.INTER_AREA)
    cv2.imwrite('shots/pp.jpg', np.hstack([k(A, 900), k(B, 900), k(C, 900)]))
