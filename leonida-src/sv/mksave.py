# يصنع ملفات حفظ للتجربة بنفس صيغة اللعبة (ليست من لعبة أحد). python3 sv/mksave.py مجلد
# التشفير هنا بمكتبة أخرى غير كود التطبيق، فإذا قرأها التطبيق فالقارئ صحيح
import json, os, struct, sys, time
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
H = os.path.dirname(os.path.abspath(__file__)) + '/'; M = json.load(open(H + 'ids.json'))
KEY, IV = map(bytes.fromhex, json.load(open(H + 'key.json')))
C = '$0x7a47cb05'; k = lambda h: '$0x%08x' % h; S32 = lambda x: x - (1 << 32) if x >> 31 else x
def lz4(src):                                          # ضغط بسيط بتكرارات حقيقية
    out = bytearray(); ht = {}; i = a = 0; n = len(src)
    def ln(v):
        while v >= 255: out.append(255); v -= 255
        out.append(v)
    while i < n - 12:
        q = src[i:i + 4]; r = ht.get(q); ht[q] = i
        if r is None or i - r > 65535: i += 1; continue
        j = i + 4; p = r + 4
        while j < n - 5 and src[j] == src[p]: j += 1; p += 1
        L, m = i - a, j - i - 4; out.append(min(L, 15) << 4 | min(m, 15))
        if L >= 15: ln(L - 15)
        out += src[a:i]; out += struct.pack('<H', i - r)
        if m >= 15: ln(m - 15)
        i = a = j
    L = n - a; out.append(min(L, 15) << 4)
    if L >= 15: ln(L - 15)
    return bytes(out + src[a:])
def jsav(sec):
    head = bytearray(b'JSAV' + struct.pack('<III', 3, len(sec), 0) + bytes(20 * len(sec))); E = []
    for h, o in sec: t = json.dumps(o, separators=(',', ':')).encode(); E.append((h, 1, 0, len(head), len(t))); head += t
    for i, e in enumerate(E): struct.pack_into('<IIIII', head, 16 + 20 * i, *e)
    return bytes(head) + bytes(16)
def asav(js, slot, pct, t, ver=2, kind=1):
    z = lz4(js); pad = 16 - len(z) % 16; e = Cipher(algorithms.AES(KEY), modes.CTR(IV)).encryptor(); c = e.update(z + bytes([pad]) * pad) + e.finalize()
    h = bytearray(0x170); struct.pack_into('<4sIIIIIII', h, 0, b'ASAV', ver, kind, 3, 0x180, 0x170, 0x170 + len(z), 0x170 + len(js)); struct.pack_into('<Q', h, 0x20, int(t)); h[0x28:0x28 + 16] = 'x'.encode('utf-16-le').ljust(16, b'\0'); h[0x128:0x130] = slot.encode(); struct.pack_into('<f', h, 0x158, pct); struct.pack_into('<I', h, 0x168, 0x170 + len(c) + 32); return bytes(h) + c + bytes(32)
def game(own=(), rec=(), chap=1, done=0, cheats=(), end=0, noise=3000):
    import random; R = random.Random(5); N = [R.getrandbits(32) for _ in range(noise)]; L = [S32(int(x, 16)) for x in own]; half = len(L) // 2
    lst = lambda ids: {'$0xb4bfeab1': {'$content': 'uint64_array', '$data': [7 * 2**50 + i for i in range(len(ids))]}, '$0xbe8e255c': {'$content': 'int_array', '$data': ids}}
    inv = {C: {k(0xd3f59a5e): {'$0x789bdd41': [{'$0x3e226822': 1, '$0xfc8f2620': lst([S32(x) for x in N[:noise // 2]] + L[:half]), '$0x9098d12e': lst([]), '$0x62edb0ef': [{'$data': '0x%08x' % (x & 0xffffffff)} for x in L[half:half + 2]]}, {'$0x3e226822': 2, '$0xfc8f2620': lst([S32(x) for x in N[noise // 2:]] + L[half:])}]}}}
    tags = [{'$0x964561c1': {'$data': '0x' + M['ch'][str(chap)]}}] + [{'$0x964561c1': {'$data': '0x' + M['cd'][str(c)]}} for c in range(1, done + 1)]
    ids = [int(x, 16) for x in M['c'].values()] + [0xca39875f]; st = [2 if n in cheats else 0 for n in M['c']] + [15 if end else 0]
    un = lambda h, a, b: (h, {C: {k(h): {'$0xc17a88eb': {'$content': 'int_array', '$data': [S32(x) for x in a]}, '$0xd681b464': {'$content': 'char_array', '$data': b}, '$0x56585b94': {'$content': 'int_array', '$data': [0]}}}})
    return jsav([(0xd3f59a5e, inv), (0x8496351d, {C: {k(0x8496351d): {'$0x87fcfc4b': tags, '$0x11111111': [{'$0x964561c1': {'$data': '0x' + M['ch']['5']}}]}}}), un(0x6df5d2cf, ids[:36], st[:36]), un(0x7f587594, ids[36:], st[36:]),
                 (0x5299e475, {'$0x24d043f2': {k(0x5299e475): {'$0x45a134ec': {'$0x7ed0c5af': [{'$0xea0ddfb4': S32(int(r, 16)), '$0x9f1a2b3c': 2} for r in rec]}}}})])
def put(root, slot, v, data, mt):                       # نفس ترتيب المجلدات على الحاسوب
    d = f'{root}/0009000000000001/00000000-0000-0000-0000-00007952987a/{slot}~0123456789abcdef/v{v}'; os.makedirs(d, exist_ok=True); p = d + '/0'; open(p, 'wb').write(data); open(d + '/1', 'wb').write(b'h' * 296); open(d + '/manifest', 'wb').write(b'm'); os.utime(p, (mt, mt)); return p
if __name__ == '__main__':
    out = sys.argv[1]; now = time.time(); E = M['e']; first = lambda n: E[str(n)][:1]
    a = game(first(1) + first(50) + first(129) + M['w']['dino'][0][:1], (), 2, 1, ())
    b = game(first(1) + first(50) + first(129) + first(45) + first(5) + M['w']['dino'][0][:1] + [g[0] for g in M['w']['cone']] + M['p']['blzB'][:1] + M['h']['h_ssb'][:1], M['r']['160'], 3, 2, ('Body Armor', 'Get $250,000'))
    put(out, 'SARC0001', 3, asav(a, 'SARC0001', 21.4, now - 90000), now - 90000); put(out, 'SARC0015', 7, asav(b, 'SARC0015', 46.25, now - 300), now - 300); put(out, 'SARC0015', 6, asav(a, 'SARC0015', 21.4, now - 9000), now - 9000)
    put(out, 'SettingsProfileSettings', 1, asav(jsav([]), 'Settings', 0, now, kind=2), now); json.dump(dict(a=[1, 50, 129], b=[1, 5, 45, 50, 129, 160]), open(out + '/../want.json', 'w'))
    c = game(first(1) + first(50) + first(129) + first(45) + first(5) + first(31), M['r']['160'], 5, 4, tuple(M['c']), 1); open(out + '/../next.bin', 'wb').write(asav(c, 'SARC0015', 71.5, now)); print('ok', os.path.getsize(out + '/../next.bin'))
