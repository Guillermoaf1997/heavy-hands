"""Heavy Hands · construye la app.
dist/index.html  → un solo archivo con las fuentes dentro (vista de prueba)
site/            → la app instalable (PWA) lista para subir a un alojamiento
"""
import os, re, json, shutil, hashlib, base64, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open('src/app.html', encoding='utf-8').read()
data = open('src/data.js', encoding='utf-8').read()
hh = open('src/hh.js', encoding='utf-8').read()
s = src.replace('/*DATA*/', data, 1).replace('/*HH*/', hh, 1)
assert '/*DATA*/' not in s and '/*HH*/' not in s
s = re.sub(r'<link rel="preconnect"[^>]*>\n?', '', s)
s = re.sub(r'<link href="https://fonts.googleapis.com[^>]*>\n?', '', s)
s = s.replace('content="width=device-width, initial-scale=1"', 'content="width=device-width, initial-scale=1, viewport-fit=cover"')
s = s.replace('.tabbar{flex:none;', '.tabbar{flex:none;padding-bottom:env(safe-area-inset-bottom);', 1)
s = s.replace('.brand{flex:none;', '.brand{flex:none;padding-top:max(12px,env(safe-area-inset-top));', 1)

F = '/home/claude/fonts/node_modules/@fontsource/'
FONTS = [('Anton', 'anton', [400]), ('Oswald', 'oswald', [500, 600, 700]), ('Barlow', 'barlow', [400, 500, 600, 700])]
def font_css(inline):
    css = ''
    for fam, d, ws in FONTS:
        for w in ws:
            fn = f'{d}-latin-{w}-normal.woff2'
            url = 'data:font/woff2;base64,' + base64.b64encode(open(F + d + '/files/' + fn, 'rb').read()).decode() if inline else 'fonts/' + fn
            css += f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};font-display:swap;src:url('{url}') format('woff2')}}\n"
    return css

# 1) Vista de prueba en un solo archivo
os.makedirs('dist', exist_ok=True)
one = s.replace('<style>', '<style>\n' + font_css(True), 1)
open('dist/index.html', 'w', encoding='utf-8').write(one)

# 2) App instalable
OUT = 'site'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/fonts'); os.makedirs(OUT + '/icons')
for fam, d, ws in FONTS:
    for w in ws:
        fn = f'{d}-latin-{w}-normal.woff2'; shutil.copy(F + d + '/files/' + fn, OUT + '/fonts/' + fn)
    shutil.copy(F + d + '/LICENSE', OUT + f'/fonts/LICENSE-{d}.txt')
ICON = '/home/claude/hh/brand/heavy-hands-app-icon.svg'
svg = open(ICON).read()
maskable = svg.replace('rx="112" ', '').replace('translate(64 64) scale(4)', 'translate(102 102) scale(3.2)')
open('/tmp/hh-mask.svg', 'w').write(maskable)
for name, size, f in [('icon-192.png', 192, ICON), ('icon-512.png', 512, ICON), ('apple-touch-icon.png', 180, '/tmp/hh-mask.svg'), ('icon-maskable-512.png', 512, '/tmp/hh-mask.svg')]:
    subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), f, '-o', f'{OUT}/icons/{name}'], check=True)
shutil.copy(ICON, OUT + '/icons/icon.svg')
head = ('<link rel="manifest" href="manifest.json">\n<link rel="icon" type="image/svg+xml" href="icons/icon.svg">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Heavy Hands">\n'
        '<meta name="description" content="Tu entrenador de boxeo en español. Entrena como si tuvieras a alguien en tu esquina.">\n<style>\n' + font_css(False) + '</style>\n')
site = s.replace('<style>', head + '<style>', 1)
site = site.replace('</body>', "<script>\nif('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});}\ntry{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}\n</script>\n</body>", 1)
open(OUT + '/index.html', 'w', encoding='utf-8').write(site)
json.dump({"name": "Heavy Hands", "short_name": "Heavy Hands", "description": "Tu entrenador de boxeo en español. Entrena como si tuvieras a alguien en tu esquina.",
           "lang": "es", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait", "background_color": "#0D0D0D", "theme_color": "#0D0D0D",
           "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"}, {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png"},
                     {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]},
          open(OUT + '/manifest.json', 'w'), ensure_ascii=False, indent=1)
files = ['./', 'index.html', 'manifest.json', 'icons/icon.svg'] + ['fonts/' + f for f in sorted(os.listdir(OUT + '/fonts')) if f.endswith('.woff2')] + ['icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png']
ver = hashlib.md5(site.encode()).hexdigest()[:8]
open(OUT + '/sw.js', 'w').write(f"""// Heavy Hands · funciona sin conexión. Versión {ver}
var CACHE='heavy-hands-{ver}',FILES={json.dumps(files)};
self.addEventListener('install',function(e){{e.waitUntil(caches.open(CACHE).then(function(c){{return c.addAll(FILES);}}).then(function(){{return self.skipWaiting();}}));}});
self.addEventListener('activate',function(e){{e.waitUntil(caches.keys().then(function(ks){{return Promise.all(ks.filter(function(k){{return k.indexOf('heavy-hands-')===0&&k!==CACHE;}}).map(function(k){{return caches.delete(k);}}));}}).then(function(){{return self.clients.claim();}}));}});
self.addEventListener('fetch',function(e){{
  if(e.request.method!=='GET')return;var u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){{e.respondWith(fetch(e.request).then(function(r){{var cp=r.clone();caches.open(CACHE).then(function(c){{c.put('index.html',cp);}});return r;}}).catch(function(){{return caches.match('index.html');}}));return;}}
  e.respondWith(caches.match(e.request).then(function(r){{return r||fetch(e.request);}}));
}});
""")
open(OUT + '/.nojekyll', 'w').write('')
print('ok', ver, len(one) // 1024, 'KB (un archivo)', len(site) // 1024, 'KB (app)')

# 3) App de Android: los mismos archivos sin service worker, con el puente de Capacitor
WWW = '/home/claude/heavy-hands/movil/www'
shutil.rmtree(WWW, ignore_errors=True); os.makedirs(WWW)
shutil.copytree(OUT + '/fonts', WWW + '/fonts'); shutil.copytree(OUT + '/icons', WWW + '/icons')
shutil.copy('/home/claude/heavy-hands/movil/node_modules/@capacitor/core/dist/capacitor.js', WWW + '/capacitor.js')
app = s.replace('<style>', head.replace('<link rel="manifest" href="manifest.json">\n', '') + '<style>', 1)
app = app.replace('<script>', '<script src="capacitor.js"></script>\n<script>', 1)
open(WWW + '/index.html', 'w', encoding='utf-8').write(app)
print('www ok')
