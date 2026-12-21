#!/usr/bin/env python3
"""Lee de YouTube el título de los videos de los retos y los guarda en includes/retos-titulos.php.
Se ejecuta en tu equipo, con internet:  python3 docker/titulos-retos.py
Los retos muestran "Día N · título". Si un video ya tiene nombre propio en su archivo (ej. Tabata), se usa ese.
Si un video falla, se conserva el título que ya estaba guardado.
"""
import json
import pathlib
import re
import urllib.parse
import urllib.request

raiz = pathlib.Path(__file__).resolve().parent.parent
destino = raiz / 'includes/retos-titulos.php'

ids = []
for reto in re.findall(r"'(\w+)' =>", (raiz / 'includes/retos.php').read_text(encoding='utf-8')):
    for video in re.findall(r"'([\w-]{11})'", (raiz / f'includes/{reto}.php').read_text(encoding='utf-8')):
        if video not in ids:
            ids.append(video)

# Títulos de una corrida anterior
titulos = {}
if destino.exists():
    for video, titulo in re.findall(r"'([\w-]{11})' => '((?:[^'\\]|\\.)*)'", destino.read_text(encoding='utf-8')):
        titulos[video] = titulo.replace("\\'", "'").replace('\\\\', '\\')

for i, video in enumerate(ids, 1):
    watch = f'https://www.youtube.com/watch?v={video}'
    api = 'https://www.youtube.com/oembed?format=json&url=' + urllib.parse.quote(watch, safe='')
    try:
        with urllib.request.urlopen(urllib.request.Request(api, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20) as r:
            titulos[video] = json.load(r)['title'].strip()
        print(f'{i}/{len(ids)}  {video}  {titulos[video]}')
    except Exception as error:
        print(f'{i}/{len(ids)}  {video}  sin título ({type(error).__name__})')

def php(texto):
    return "'" + texto.replace('\\', '\\\\').replace("'", "\\'") + "'"

filas = ''.join(f'    {php(v)} => {php(titulos[v])},\n' for v in ids if v in titulos)
destino.write_text(f'<?php\n\n// Generado por docker/titulos-retos.py\nreturn [\n{filas}];\n', encoding='utf-8')
print(f'Listo: {sum(v in titulos for v in ids)} de {len(ids)} títulos guardados.')
