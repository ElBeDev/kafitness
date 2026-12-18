# Guerreras Fit · la app de entrenamiento

La app de Karin Schröder, Coach Fitness y Personal Trainer de Buenos Aires, para
sus alumnas y alumnos. Es web, pensada para el celular, y
se instala en la pantalla de inicio (PWA).

Karin arma las rutinas y sigue a cada persona desde su panel. Sus alumnos
entrenan con la app en la mano: registran carga y repeticiones por serie,
tienen cronómetro de descanso, funciona sin señal, y ven su progreso. También
tienen los programas del kit y las recetas que carga Karin.

La documentación está en [docs/](../../docs), y lo que falta en
[docs/pendientes.md](../../docs/app/pendientes.md). En línea:
<https://kafitness-seven.vercel.app>. Cada push a `main` se publica solo.

## Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS v4 y `lucide-react`
- Drizzle ORM con Neon (Postgres serverless)
- Usuario y contraseña propios (scrypt), sesión en cookie httpOnly
- Recharts para las gráficas
- Service worker propio y cola offline de series en `localStorage`
- Playwright para la suite de humo

## Desarrollo local

Todo se corre desde esta carpeta (`apps/entrenar`).

```bash
npm install
cp .env.example .env.local   # completar las variables
npm run dev
```

| Comando | Qué hace |
|---|---|
| `npm run lint` / `npm run build` | El mínimo antes de subir algo |
| `npm run smoke` | Suite de humo en un navegador real. Crea y borra sus propias cuentas en la base de `DATABASE_URL`. Pide `npx playwright install chromium` una vez |
| `npm run db:generate` | Genera una migración en `drizzle/` a partir de `src/db/schema.ts` |
| `npm run db:migrate` | Aplica las migraciones pendientes a la base de `.env.local` |
| `npm run coach:alta -- <usuario>` | Convierte una cuenta en la de coach (panel, código y link para invitar) |
| `node scripts/marca/generar.mjs` | Regenera los íconos de la app |

Para una base nueva, cargar además el catálogo de ejercicios:

```bash
node --env-file=.env.local node_modules/.bin/tsx scripts/seed-exercises.ts        # 1.500 ejercicios con gif
node --env-file=.env.local node_modules/.bin/tsx scripts/translate-exercises.ts   # nombres en español
```
