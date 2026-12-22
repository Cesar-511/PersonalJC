#!/usr/bin/env python3
"""Pide a YouTube solo las duraciones que faltan."""
import pathlib, re, time, urllib.request

raiz = pathlib.Path(__file__).resolve().parent.parent
destino = raiz / 'includes/tabata-duraciones.php'
ids = list(dict.fromkeys(
    v for reto in re.findall(r"'(\w+)' =>", (raiz / 'includes/retos.php').read_text(encoding='utf-8'))
    for v in re.findall(r"'([\w-]{11})'", (raiz / f'includes/{reto}.php').read_text(encoding='utf-8'))))
duraciones = dict(re.findall(r"'([\w-]{11})' => '([\d:]+)'", destino.read_text(encoding='utf-8'))) if destino.exists() else {}
faltan = [v for v in ids if v not in duraciones]
print(f'Faltan {len(faltan)}')

def guardar():
    filas = ''.join(f"    '{v}' => '{d}',\n" for v, d in duraciones.items())
    destino.write_text(f'<?php\n\n// Generado por docker/duraciones-tabata.py\nreturn [\n{filas}];\n', encoding='utf-8')

for i, v in enumerate(faltan, 1):
    try:
        pedido = urllib.request.Request(f'https://www.youtube.com/watch?v={v}', headers={'User-Agent': 'Mozilla/5.0'})
        pagina = urllib.request.urlopen(pedido, timeout=20).read().decode('utf-8', 'replace')
        seg = int(re.search(r'"lengthSeconds":"(\d+)"', pagina)[1])
        duraciones[v] = f'{seg // 60}:{seg % 60:02d}'
        guardar()
        print(f'{i}/{len(faltan)}  {v}  {duraciones[v]}')
    except Exception as error:
        print(f'{i}/{len(faltan)}  {v}  sin duración ({error})')
        if getattr(error, 'code', None) == 429:
            print('YouTube bloqueó las peticiones. Vuelve a intentar más tarde.')
            break
    time.sleep(5)
