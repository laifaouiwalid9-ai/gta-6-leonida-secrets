import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# the opening of the intro tune, made audible on a phone speaker: same tune, same timing, plus a bright layer on 0-6 s
import numpy as np, subprocess, os, shutil
from scipy.signal import butter, sosfilt, fftconvolve
sr = 44100; rng = np.random.default_rng(11); B = _S + ''
if not os.path.exists(B + 'theme_v1.mp3'): shutil.copy(B + 'theme.mp3', B + 'theme_v1.mp3')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', B + 'theme_v1.mp3', '-ar', '44100', '-ac', '2', '-f', 'f32le', B + 'th0.f32'], check=True)
x = np.fromfile(B + 'th0.f32', np.float32).reshape(-1, 2).T.astype(float); N = x.shape[1]; S = lambda t: int(round(t * sr))
L = np.zeros((2, N)); R = np.zeros((2, N)); f0 = lambda m: 440 * 2 ** ((m - 69) / 12); flt = lambda s, k, f, o=2: sosfilt(butter(o, f, k, fs=sr, output='sos'), s)
def put(b, s, t, g=1., pan=.5):
    i = S(t); n = min(len(s), N - i); b[0, i:i + n] += g * s[:n] * np.sqrt(1 - pan) * 1.41; b[1, i:i + n] += g * s[:n] * np.sqrt(pan) * 1.41
def strike(m, d=2.6, br=1.):  # piano and glass together
    t = np.arange(S(d)) / sr; w = sum(np.sin(2 * np.pi * f0(m) * k * (1 + .0004 * k * k) * t) * np.exp(-t * (1.1 + .55 * k)) * br ** k / k ** .9 for k in range(1, 9))
    w += .35 * np.sin(2 * np.pi * f0(m) * 2.76 * t) * np.exp(-t * 6); w[:S(.003)] *= np.linspace(0, 1, S(.003)); return w / np.abs(w).max()
def strings(m, d, at, rel):
    t = np.arange(S(d)) / sr; w = np.zeros(len(t))
    for c in (-.005, -.002, .003, .006): ph = 2 * np.pi * f0(m) * (1 + c) * t + rng.random() * 6 + .02 * np.sin(2 * np.pi * 5.2 * t); w += sum(np.sin(k * ph) / k ** 1.05 for k in range(1, 12))
    w = flt(w, 'low', 3800); w *= np.minimum(1, t / at) * np.clip((d - t) / rel, 0, 1); return w / np.abs(w).max()
# title "LEONIDA" on the first beat, then each second
for t, ms, g in ((0, (50, 57, 62, 69, 74), .34), (1, (57, 62, 64, 69), .20), (2, (50, 57, 62, 69, 74, 76), .40), (3, (57, 62, 69), .17), (4, (50, 62, 69, 74), .28)):
    for i, m in enumerate(ms): s = strike(m); put(L, s, t + i * .012, g * (.62 if i else .8), .3 + .1 * i); put(R, s, t + i * .012, g * .35, .7 - .1 * i)
# strings that open slowly under it
for i, (m, g) in enumerate(((62, .10), (69, .115), (74, .085), (76, .06), (81, .045))): s = strings(m, 6, .22, 2.6); put(L, s, 0, g, .2 + .15 * i); put(R, s, 0, g * .5, .8 - .15 * i)
# eighth notes that climb to the first picture of Vice City, softer after it
A = (74, 81, 76, 81, 86, 81, 88, 86, 74, 81, 76, 81, 86, 81, 88, 86)
for i, m in enumerate(A): s = strike(m, 1.1, .8); g = (.10 + .012 * i) if i < 8 else .10 * (1 - (i - 8) / 9); put(L, s, .25 * i, g, .25 if i % 2 else .75); put(R, s, .25 * i, g * .6, .75 if i % 2 else .25)
# air that rises into second 2
n = S(1.1); w = flt(rng.standard_normal(n), 'band', [700, 6500]); w *= np.linspace(0, 1, n) ** 2.4; w[-S(.03):] *= np.linspace(1, 0, S(.03)); put(L, w / np.abs(w).max(), .9, .16)
n = S(1.4); t = np.arange(n) / sr; h = np.stack([flt(rng.standard_normal(n), 'band', [500, 7000]) * np.exp(-t * 4.2) for _ in range(2)]); h /= np.sqrt((h ** 2).sum(1, keepdims=True)); R = np.stack([fftconvolve(R[c], h[c])[:N] for c in range(2)])
y = np.stack([flt(c, 'high', 160) for c in L + .55 * R]); fade = np.clip((6 - np.arange(N) / sr) / 1.5, 0, 1); out = x + .66 * y * fade
i = S(6); out[:, :i] = np.where(np.abs(out[:, :i]) > .62, np.sign(out[:, :i]) * (.62 + .30 * np.tanh((np.abs(out[:, :i]) - .62) / .30)), out[:, :i])
print('قمة', np.abs(out).max().round(3)); out.T.astype(np.float32).tofile(B + 'th1.f32')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', '44100', '-ac', '2', '-i', B + 'th1.f32', '-b:a', '192k', B + 'theme.mp3'], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', B + 'theme.mp3', '-ar', '44100', '-ac', '2', '-f', 'f32le', B + 'th2.f32'], check=True)
z = np.fromfile(B + 'th2.f32', np.float32).reshape(-1, 2).T; a, b = x.mean(0)[S(11):S(16)], z.mean(0)[S(11):S(16)]; q = fftconvolve(b, a[::-1]); print('إزاحة', int(np.argmax(q) - len(a) + 1), 'عينة، الطول', N, z.shape[1], 'تشابه ما بعد 6 ثوان', np.corrcoef(x.mean(0)[S(7):S(18)], z.mean(0)[S(7):S(18)])[0, 1].round(4))
hp = lambda s: flt(flt(s, 'high', 350), 'high', 350); db = lambda s: round(20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9), 1)
for a, b in ((0, .5), (.5, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (8, 10), (12.5, 14.5)): print(f'{a}-{b}: سماع الهاتف قبل {db(hp(x[0])[S(a):S(b)])} بعد {db(hp(z[0])[S(a):S(b)])} | كامل قبل {db(x[0][S(a):S(b)])} بعد {db(z[0][S(a):S(b)])}')
