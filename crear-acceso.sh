#!/bin/zsh
# Crea la cuenta de Karin en los dos paneles publicados, o le cambia la
# contraseña si ya existe. Pregunta una sola vez y la contraseña no se ve:
#
#   zsh crear-acceso.sh
cd ${0:A:h}
read "U?Usuario: "
read -s "C?Contraseña (6 caracteres o más): "; echo
read -s "C2?Repetila: "; echo
[[ "$C" == "$C2" ]] || { echo "No coinciden."; exit 1; }
[[ ${#C} -ge 6 ]] || { echo "Tiene que tener al menos 6 caracteres."; exit 1; }

for app in web entrenar; do
  [[ -f apps/$app/.env.local ]] || { echo "Falta apps/$app/.env.local. Bajalo con: cd apps/$app && vercel env pull .env.local"; exit 1; }
done

echo "\nTienda…"
(cd apps/web && ADMIN_USUARIO="$U" ADMIN_PASSWORD="$C" npm run -s admin:alta 2>/dev/null) || { echo "No se pudo en la tienda."; exit 1; }
echo "App de entrenamiento…"
(cd apps/entrenar && CUENTA_USUARIO="$U" CUENTA_CLAVE="$C" node --env-file=.env.local node_modules/.bin/tsx scripts/cuenta-coach.ts) || { echo "No se pudo en la app."; exit 1; }

echo "\nPanel de la tienda: https://kafitness-web.vercel.app/admin"
echo "Panel de coach:     https://kafitness-seven.vercel.app/login  (Perfil → Panel del coach)"
