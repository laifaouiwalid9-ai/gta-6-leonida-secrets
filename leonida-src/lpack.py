import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
# pictures of the hotel theme: page headers h_*.webp, lobby hm_p / hm_d
from PIL import Image
import os
K = _S + 'kart/m/%s.img'; L = _A + 'img/'
# name: (source, width, height, focus x, focus y)
H = dict(h_secrets=('182', 1600, 720, .5, .5), h_loot=('018', 1600, 720, .5, .55), h_codes=('109', 1600, 720, .5, .28), h_cheats=('143', 1600, 720, .5, .35), h_words=('198', 1600, 720, .5, .3), h_me=('129', 1600, 720, .5, .35), h_events=('166', 1600, 720, .5, .6), h_table=('055', 1600, 720, .5, .4), hm_d=('040', 2000, 1125, .5, .5), hm_p=('213', 761, 1350, .5, .5))
for n, (s, w, h, fx, fy) in H.items():
    m = Image.open(K % s).convert('RGB'); k = max(w / m.width, h / m.height); m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    x, y = round((m.width - w) * fx), round((m.height - h) * fy); m.crop((x, y, x + w, y + h)).save(L + n + '.webp', quality=84 if n == 'hm_p' else 78, method=6)
    print(n, os.path.getsize(L + n + '.webp') // 1024, end=' | ')
