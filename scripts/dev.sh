#!/usr/bin/env bash
# Levanta la base, aplica las migraciones y arranca la API en modo desarrollo.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
    echo "Falta el archivo .env. El README explica cómo crearlo." >&2
    exit 1
fi

[ -d node_modules ] || npm install

docker compose up -d

# Por TCP: durante la primera inicialización Postgres solo acepta el socket local.
echo "Esperando a la base de datos..."
intentos=0
until docker compose exec -T database pg_isready -h 127.0.0.1 > /dev/null 2>&1; do
    intentos=$((intentos + 1))
    if [ "$intentos" -ge 30 ]; then
        echo "La base no respondió. Revisar con: docker compose logs database" >&2
        exit 1
    fi
    sleep 1
done

npm run migration:run
npm run start:dev
