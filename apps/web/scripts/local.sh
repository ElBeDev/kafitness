#!/bin/zsh
# La web entera en esta computadora, para probar sin tocar lo publicado:
#
#   npm run local
#
# Levanta un Postgres propio en apps/web/.local, lo migra, carga las muestras,
# deja la cuenta de prueba (usuario Karin, contraseña 123456) y abre el sitio en
# http://localhost:3000. Sólo escucha en esta máquina. Ctrl+C lo apaga todo. Para
# empezar de cero, borrar la carpeta .local.
set -e
cd ${0:A:h:h}
command -v initdb >/dev/null || { echo "Falta Postgres: brew install postgresql@14"; exit 1; }
D=$PWD/.local/pg; P=54330
if [ ! -d $D ]; then
  mkdir -p .local
  initdb -D $D -U web --auth=trust -E UTF8 --locale=C >/dev/null
fi
pg_ctl -D $D status >/dev/null 2>&1 || pg_ctl -D $D -w -l .local/pg.log -o "-p $P -c listen_addresses=127.0.0.1 -c unix_socket_directories=''" start >/dev/null
trap "pg_ctl -D $D stop -m fast >/dev/null" EXIT
psql -h 127.0.0.1 -p $P -U web -d postgres -tAc "select 1 from pg_database where datname='web'" | grep -q 1 || createdb -h 127.0.0.1 -p $P -U web web

# Pisan lo que haya en .env.local, que apunta a lo publicado.
export DATABASE_URL=postgres://web@127.0.0.1:$P/web BLOB_READ_WRITE_TOKEN= NEXT_PUBLIC_SERVER_URL=http://localhost:3000
export PAYLOAD_SECRET=solo-para-esta-computadora PREVIEW_SECRET=solo-para-esta-computadora
npm run -s db:migrate
npm run -s seed
ADMIN_USUARIO=Karin ADMIN_PASSWORD=123456 npm run -s admin:alta
npx next dev -H 127.0.0.1 -p 3000
