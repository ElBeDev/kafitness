# Pendientes

## 1. Antes de publicar (bloquea)

El código ya tiene su repositorio: <https://github.com/ElBeDev/kafitness>, con
historial propio desde el 16 de diciembre de 2026.

⚠️ **La carpeta de trabajo original todavía apunta a otro proyecto en
producción**: el de Vercel (`.vercel/`) y la base de `.env.local`. Hasta
separarlos:

- **no correr `vercel deploy`** desde ahí: publicaría KA Fitness encima de la otra
  app;
- **no correr `npm run dev`, `smoke`, `coach:alta` ni `db:*`** con ese
  `.env.local`: leen y escriben datos de usuarios reales de la otra app.

Falta:

- [ ] Proyecto de Vercel nuevo, y borrar `.vercel/` antes de vincularlo.
- [ ] Base de Neon nueva: `db:migrate`, cargar el catálogo y traducir los nombres
      (ver el [README](../README.md)).
- [ ] Variables nuevas, según `.env.example`: claves VAPID y `CRON_SECRET`
      propios.
- [ ] Dominio. Lo natural es un subdominio, como `app.kafitness.com.ar`.
- [ ] Alta de la cuenta de Karin.

## 2. Lo que tiene que dar o confirmar Karin

- [ ] **Nombre de la app**: se usó "KA Fitness" por el dominio. El sitio se firma
      "Karin Schröder" y el monograma es KS.
- [ ] **Foto profesional**, para reemplazar la temporal
      ([marca.md](./marca.md)).
- [ ] **Domicilio legal** para `/terminos` y `/privacidad`
      (`src/lib/legal.ts`). Mientras falte, las dos dicen que son un borrador.
- [ ] **Revisión de un abogado** de los dos textos, escritos sobre la Ley 25.326.
      Incluye ver si corresponde inscribir la base de datos ante la autoridad de
      control.
- [ ] Sus rutinas base, para cargarlas en su cuenta y poder copiarlas.

## 3. Técnico

- [ ] Store público de Vercel Blob, para los gifs y las fotos de ejercicios. Hoy
      algunos gifs del catálogo externo dan 404 y sale un ícono en su lugar.
- [ ] Instrucciones en español del catálogo: en una base nueva quedan en inglés
      (`instructions_es` vacío) porque no hay un script que las cargue.
- [ ] Revisar el vocabulario del catálogo: los nombres traducidos por reglas usan
      términos que no son de Argentina y algunos suenan raro.
- [ ] Sacar del esquema lo que no se usa: las columnas de plan y cobro de
      `coaches` y la tabla `stripe_events`. Recién con base propia: aplicar esa
      migración en la compartida rompería la otra app.
- [ ] Los ejercicios propios de Karin en la rutina de un alumno se entrenan bien,
      pero su página de progreso le da "no encontrado".
- [ ] Borrar la cuenta desde la app (hoy se pide por mail).
- [ ] Cambiar la contraseña no cierra las otras sesiones abiertas.
- [ ] Límite de intentos de login por IP (hoy es por cuenta).
- [ ] Revisar `npm audit` y actualizar Next.js.

## 4. Ideas

- Nutrición y suplementos, los otros servicios de Karin.
- Testimonios: el sitio los anuncia como "próximamente".
- Plantillas de rutina y fotos de progreso.
