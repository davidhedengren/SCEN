"""Gör PNG-bilder i manusen till förlustfri WebP, så att scen.html och exporterna blir mindre.

python scripts/till-webp.py            alla manus
python scripts/till-webp.py --kolla    kontrollera bara, ändra inget

- Bilden byts bara om WebP-filen är mindre och pixel för pixel lik originalet.
- PNG-filen ligger kvar: egna kopior i webbläsaren kan peka på den, och den är original för nästa körning.
- Har en PNG ändrats, till exempel av ett skärmbildsskript, görs dess WebP om.
- Talaranteckningar (rader som börjar med >) ändras inte. Kräver Pillow.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import io
import re
import subprocess
import sys

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
KOLLA = '--kolla' in sys.argv
BILD = re.compile(r'bilder/[^\s|)"\']+?\.(?:png|webp)')


def lika(a, b):
    a, b = a.convert('RGBA'), b.convert('RGBA')
    return a.size == b.size and all(hi == 0 for _, hi in ImageChops.difference(a, b).getextrema())


def omvandla(png):
    """Ger (webp-sökväg, gammal storlek, ny storlek) eller None om PNG ska behållas."""
    webp = png.with_suffix('.webp')
    org = Image.open(png)
    org.load()
    if getattr(org, 'n_frames', 1) > 1:
        return None
    if webp.exists() and lika(org, Image.open(webp)):
        return webp, png.stat().st_size, webp.stat().st_size
    if KOLLA:
        print('SAKNAS ELLER INAKTUELL', webp.relative_to(ROOT).as_posix())
        return None
    ut = io.BytesIO()
    alfa = org.mode in ('RGBA', 'LA', 'PA') or 'transparency' in org.info
    org.convert('RGBA' if alfa else 'RGB').save(ut, 'WEBP', lossless=True, quality=90, method=5, exact=True)
    if not lika(org, Image.open(io.BytesIO(ut.getvalue()))):
        print('INTE IDENTISK, behåller PNG:', png.relative_to(ROOT).as_posix())
        return None
    if len(ut.getvalue()) >= png.stat().st_size:
        return None
    webp.write_bytes(ut.getvalue())
    return webp, png.stat().st_size, webp.stat().st_size


manus = {f: f.read_bytes().decode('utf8') for f in sorted((ROOT / 'presentationer').rglob('*.md'))}
sparade = set(subprocess.run(['git', '-c', 'core.quotepath=off', 'ls-files', 'bilder'], cwd=ROOT, capture_output=True, encoding='utf8', check=True).stdout.splitlines())
namn = set()
for text in manus.values():
    for rad in text.splitlines():
        if not rad.startswith('>'):
            namn |= {re.sub(r'\.webp$', '.png', x) for x in BILD.findall(rad)}
# Bara bilder som redan finns i Git: andras osparade filer rörs inte.
pngs = sorted(n for n in namn if n in sparade and (ROOT / n).exists())
with ThreadPoolExecutor(6) as p:
    svar = dict(zip(pngs, p.map(lambda n: omvandla(ROOT / n), pngs)))
klara = {n: s for n, s in svar.items() if s}
print(f'{len(klara)} av {len(pngs)} PNG har en identisk WebP: {sum(s[1] for s in klara.values()) / 1e6:.1f} -> {sum(s[2] for s in klara.values()) / 1e6:.1f} MB')
if not KOLLA:
    for f, text in manus.items():
        ny = ''.join(r if r.startswith('>') else BILD.sub(lambda m: re.sub(r'\.png$', '.webp', m[0]) if m[0] in klara else m[0], r)
                     for r in text.splitlines(keepends=True))
        if ny != text:
            f.write_bytes(ny.encode('utf8'))
            print('manus ändrat:', f.relative_to(ROOT).as_posix())
