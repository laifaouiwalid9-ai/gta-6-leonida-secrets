# joins screenshots in one sheet: mont.py out cols files...
import sys
from PIL import Image
out, c, F = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
I = [Image.open(f).convert('RGB') for f in F]; w, h = I[0].size; r = -(-len(I) // c); k = min(1, 1950 / (c * (w + 6))); w2, h2 = int(w * k), int(h * k)
S = Image.new('RGB', (c * (w2 + 6), r * (h2 + 6)), (90, 90, 90))
for i, m in enumerate(I): S.paste(m.resize((w2, h2)), (i % c * (w2 + 6), i // c * (h2 + 6)))
S.save(out, quality=86)
