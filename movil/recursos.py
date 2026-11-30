"""Genera los iconos y la pantalla de carga de Android a partir de la marca."""
import os, subprocess, io
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__)))
RES = 'android/app/src/main/res'
BG = '#0D0D0D'
mark = open('marca/heavy-hands-mark.svg').read().replace('currentColor', '#EFE8DA')
def render(svg, size):
    p = subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size)], input=svg.encode(), capture_output=True, check=True)
    return Image.open(io.BytesIO(p.stdout)).convert('RGBA')
def mark_on(size, mark_frac, bg=None, round_=False, radius=0.22):
    im = Image.new('RGBA', (size, size), bg or (0, 0, 0, 0))
    m = render(mark, int(size * mark_frac)); o = (size - m.size[0]) // 2
    im.alpha_composite(m, (o, o))
    if round_ or radius:
        from PIL import ImageDraw
        mask = Image.new('L', (size, size), 0); d = ImageDraw.Draw(mask)
        if round_: d.ellipse((0, 0, size - 1, size - 1), fill=255)
        else: d.rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * radius), fill=255)
        out = Image.new('RGBA', (size, size), (0, 0, 0, 0)); out.paste(im, (0, 0), mask); im = out
    return im
for dpi, s in [('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)]:
    d = f'{RES}/mipmap-{dpi}'
    mark_on(s, .72, BG).save(f'{d}/ic_launcher.png')
    mark_on(s, .66, BG, round_=True).save(f'{d}/ic_launcher_round.png')
    fg = int(s * 108 / 48)
    mark_on(fg, .46, None, radius=0).save(f'{d}/ic_launcher_foreground.png')
open(f'{RES}/values/ic_launcher_background.xml', 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#0D0D0D</color>\n</resources>\n')
for root, _, files in os.walk(RES):
    for f in files:
        if f == 'splash.png':
            p = os.path.join(root, f); w, h = Image.open(p).size
            im = Image.new('RGBA', (w, h), BG); m = render(mark, int(min(w, h) * .28))
            im.alpha_composite(m, ((w - m.size[0]) // 2, (h - m.size[1]) // 2)); im.convert('RGB').save(p)
# Icono de 512 px para la ficha de Google Play
os.makedirs('tienda', exist_ok=True)
subprocess.run(['rsvg-convert', '-w', '512', '-h', '512', 'marca/heavy-hands-app-icon.svg', '-o', '/tmp/icon512.png'], check=True)
im = Image.new('RGB', (512, 512), BG); im.paste(mark_on(512, .72, BG, radius=0).convert('RGB')); im.save('tienda/icono-512.png')
print('recursos ok')
