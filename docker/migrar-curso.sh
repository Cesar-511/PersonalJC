#!/bin/bash
# Crea la tabla curso_progreso (progreso del curso en el servidor) en una base existente (ver migrar-curso.sql).
# Hace un respaldo ANTES y aborta si falla. Se puede repetir sin problema.
# Una instalacion nueva ya trae todo en personaljc.sql y no la necesita.
# Pasa SALTAR_RESPALDO=1 si ya hiciste el respaldo a mano.
# Uso, desde cualquier carpeta:  bash docker/migrar-curso.sh
set -euo pipefail
cd "$(dirname "$0")/.."

[ -f .env ] || { echo ".env no encontrado" >&2; exit 1; }
CONT=${CONTENEDOR:-personaljc_mysql}
if [ -n "${ROOT_PASS:-}" ]; then
  ROOTP=$ROOT_PASS
else
  ROOTP=$(grep -a -E '^MYSQL_ROOT_PASSWORD=' .env | head -1 | cut -d= -f2-)
fi
[ -n "$ROOTP" ] || { echo "Falta MYSQL_ROOT_PASSWORD en .env" >&2; exit 1; }

if [ "${SALTAR_RESPALDO:-0}" != "1" ]; then
  echo "1) Respaldo previo..."
  bash docker/respaldo.sh
fi

echo "2) Creando tabla curso_progreso..."
docker exec -i -e MYSQL_PWD="$ROOTP" "$CONT" mysql -uroot --default-character-set=utf8mb4 < docker/migrar-curso.sql

echo
echo "Listo. Reinicia la aplicacion: docker restart personaljc_php"
