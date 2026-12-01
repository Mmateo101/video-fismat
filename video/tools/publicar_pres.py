"""Copia la presentación (video/presentacion.html y lo que usa) a web/public/presentacion/
para que Vercel la sirva en sismo-o-ruido.vercel.app/presentacion/.
Los cuadros de los cameos se reducen a 480 px para que el sitio pese poco.
Uso: python tools/publicar_pres.py [--limpio]   (sin --limpio reanuda y solo copia los cuadros que faltan)"""
import os, shutil
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
VID = os.path.normpath(os.path.join(AQUI, ".."))
DST = os.path.normpath(os.path.join(VID, "..", "web", "public", "presentacion"))

# OneDrive a veces bloquea carpetas recién creadas: se borran los archivos y se reutilizan las carpetas
import sys
if "--limpio" in sys.argv and os.path.isdir(DST):
    shutil.rmtree(DST, ignore_errors=True)
os.makedirs(DST, exist_ok=True)

# página: base fija para que las rutas relativas funcionen con o sin «/» final
html = open(os.path.join(VID, "presentacion.html"), encoding="utf-8").read()
html = html.replace("<head>", '<head>\n  <base href="/presentacion/">', 1)
open(os.path.join(DST, "index.html"), "w", encoding="utf-8").write(html)

for d in ["css", "assets", "data", "js"]:
    shutil.copytree(os.path.join(VID, d), os.path.join(DST, d), ignore=shutil.ignore_patterns("d3.min.js", "GSAP-README.md"), dirs_exist_ok=True)

# la demo carga la página web: en el sitio publicado está un nivel arriba
demo = os.path.join(DST, "js", "escenas", "demo.js")
s = open(demo, encoding="utf-8").read()
s = s.replace('"../web/public/index.html?video=1', '"../index.html?video=1')
open(demo, "w", encoding="utf-8").write(s)

# cuadros de los cameos (solo las carpetas de cuadros, sin los .mp4)
n, fallas = 0, []
for quien in os.listdir(os.path.join(VID, "media")):
    base = os.path.join(VID, "media", quien)
    for clip in os.listdir(base):
        src = os.path.join(base, clip)
        if not os.path.isdir(src):
            continue
        out = os.path.join(DST, "media", quien, clip)
        os.makedirs(out, exist_ok=True)
        prev = None
        for f in sorted(os.listdir(src)):
            dst = os.path.join(out, f)
            if os.path.exists(dst) and os.path.getsize(dst) > 0:
                n += 1
                continue
            # OneDrive puede tener el archivo solo en la nube: se reintenta y, si falla, se usa el cuadro anterior
            for intento in range(3):
                try:
                    im = Image.open(os.path.join(src, f)).convert("RGB")
                    break
                except OSError:
                    im = None
            if im is None:
                fallas.append(os.path.join(quien, clip, f))
                if prev is None:
                    continue
                im = prev
            im.thumbnail((480, 480))
            im.save(dst, quality=62)
            prev = im
            n += 1

tam = sum(os.path.getsize(os.path.join(a, x)) for a, _, c in os.walk(DST) for x in c)
if fallas:
    print("No se pudieron leer (se usó el cuadro anterior):", len(fallas), fallas[:5])
print(f"Listo: {DST} · {n} cuadros · {tam / 1e6:.1f} MB")
