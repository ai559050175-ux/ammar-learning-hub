#!/usr/bin/env python3
"""One-off splitter: index.html (inline <style>/<script>) -> css/app.css + js/*.js.

Classic scripts loaded in the same order keep the original globals working.
Run once from the repo root. It refuses to run twice (no inline script left)."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

PARTS = [
    ('js/data.js', '/* ===================== DATA'),
    ('js/engine.js', '/* ===================== ENGINE'),
    ('js/gen-math.js', '/* ===================== GENERATORS'),
    ('js/heroes.js', "/* ===== Ammar's Heroes"),
    ('js/gen-subjects.js', '/* ----- English ----- */'),
    ('js/ui.js', '/* ===================== UI'),
    ('js/extras.js', '/* ===================== SCIENCE: HUMAN BODY'),
    ('js/fun.js', '/* ===================== CALM FUN'),
    ('js/focus.js', '/* ===================== WEAK-SPOT MISSIONS'),
    ('js/boot.js', "document.addEventListener('visibilitychange'"),
]

html = open('index.html', encoding='utf-8').read()

style = re.search(r'<style>\n?(.*?)</style>', html, re.S)
script = re.search(r'<script>\n?(.*?)</script>', html, re.S)
if not style or not script:
    sys.exit('index.html has no inline <style>/<script> (already split?)')
css, js = style.group(1), script.group(1)

cuts = []
for name, marker in PARTS:
    if js.count(marker) != 1:
        sys.exit(f'marker for {name} found {js.count(marker)} times: {marker!r}')
    cuts.append(js.index(marker))
if cuts != sorted(cuts):
    sys.exit('markers are not in increasing order')
cuts[0] = 0  # anything before the first marker belongs to the first file

bodies = [js[cuts[i]:(cuts[i + 1] if i + 1 < len(cuts) else len(js))] for i in range(len(cuts))]
assert ''.join(bodies) == js, 'concatenation differs from the original script'

os.makedirs('css', exist_ok=True)
os.makedirs('js', exist_ok=True)
open('css/app.css', 'w', encoding='utf-8').write(css)
for (name, _), body in zip(PARTS, bodies):
    open(name, 'w', encoding='utf-8').write(body)
    print(f'{name:22} {len(body):8} bytes')
print('concatenation identical')

tags = '\n'.join(f'<script src="{n}"></script>' for n, _ in PARTS)
html = html.replace(style.group(0), '<link rel="stylesheet" href="css/app.css">', 1)
html = html.replace(script.group(0), tags, 1)
open('index.html', 'w', encoding='utf-8').write(html)

sw = open('sw.js', encoding='utf-8').read()
m = re.search(r'const FILES=(\[.*?\]);', sw, re.S)
files = json.loads(m.group(1))
for extra in ['css/app.css'] + [n for n, _ in PARTS]:
    if extra not in files:
        files.insert(files.index('manifest.webmanifest') + 1, extra)
sw = sw.replace(m.group(0), 'const FILES=' + json.dumps(files, ensure_ascii=False) + ';', 1)
v = re.search(r"const V='ammar-v(\d+)'", sw)
sw = sw.replace(v.group(0), f"const V='ammar-v{int(v.group(1)) + 1}'", 1)
open('sw.js', 'w', encoding='utf-8').write(sw)
print('sw.js updated to', re.search(r"const V='[^']+'", sw).group(0))
