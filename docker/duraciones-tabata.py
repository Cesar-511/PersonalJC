#!/usr/bin/env python3
"""Lee de YouTube la duración de los videos del reto y la guarda en includes/tabata-duraciones.php.
Se ejecuta en tu equipo, con internet:  python3 docker/duraciones-tabata.py
"""
import pathlib
import re
import urllib.request

raiz = pathlib.Path(__file__).resolve().parent.parent
ids = [
    video
    for reto in re.findall(r"'(\w+)' =>", (raiz / 'includes/retos.php').read_text(encoding='utf-8'))
    for video in re.findall(r"'([\w-]{11})'", (raiz / f'includes/{reto}.php').read_text(encoding='utf-8'))
]
duraciones = {}

for i, video in enumerate(ids, 1):
    pedido = urllib.request.Request(
        f'https://www.youtube.com/watch?v={video}',
        headers={'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'es'},
    )
    try:
        pagina = urllib.request.urlopen(pedido, timeout=20).read().decode('utf-8', 'replace')
        seg = int(re.search(r'"lengthSeconds":"(\d+)"', pagina)[1])
        duraciones[video] = f'{seg // 60}:{seg % 60:02d}'
        print(f'{i}/{len(ids)}  {video}  {duraciones[video]}')
    except Exception as error:
        print(f'{i}/{len(ids)}  {video}  sin duración ({type(error).__name__})')

if duraciones:
    filas = ''.join(f"    '{v}' => '{d}',\n" for v, d in duraciones.items())
    (raiz / 'includes/tabata-duraciones.php').write_text(
        f'<?php\n\n// Generado por docker/duraciones-tabata.py\nreturn [\n{filas}];\n', encoding='utf-8')
print(f'Listo: {len(duraciones)} de {len(ids)} duraciones guardadas.')
