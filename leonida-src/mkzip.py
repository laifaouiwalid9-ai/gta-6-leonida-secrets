import os as _os; _S = _os.path.abspath(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), '.')) + '/'; _A = _os.path.abspath(_S + '../leonida') + '/'
import os
import zipfile

SRC = _A + ''
LOC = _S + '../local/'
OUT = _S + '../leonida-secrets.zip'
n = 0
with zipfile.ZipFile(OUT, 'w') as z:
    for f in sorted(os.listdir(LOC)):
        zi = zipfile.ZipInfo.from_file(LOC + f, 'leonida-secrets/' + f)
        zi.compress_type = zipfile.ZIP_DEFLATED
        if f.endswith('.command'):
            zi.external_attr = 0o100755 << 16
        z.writestr(zi, open(LOC + f, 'rb').read())
    for d, _, F in os.walk(SRC):
        for f in sorted(F):
            p = os.path.join(d, f)
            r = p[len(SRC):]
            if r == 'img/h214.webp':
                continue
            z.write(p, 'leonida-secrets/app/' + r, zipfile.ZIP_STORED if f.endswith(('.webp', '.mp3')) else zipfile.ZIP_DEFLATED)
            n += 1
print(n, 'files', round(os.path.getsize(OUT) / 2**20, 1), 'MiB', zipfile.ZipFile(OUT).testzip())
