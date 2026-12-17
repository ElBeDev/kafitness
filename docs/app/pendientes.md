# Pendientes de la app

Lo de la web, la tienda y el iPhone está en
[plan-web-y-app.md](../plan-web-y-app.md).

## 1. Para entregársela a Karin

- [ ] **Alta de su cuenta**: ella la crea en `/registro` y después se corre
      `npm run coach:alta -- <usuario>` ([coach-y-grupo.md](./coach-y-grupo.md)).
- [ ] **Dominio**. Lo natural es `app.kafitness.com.ar`. Hace falta acceso al DNS.
      Conviene hacerlo antes de repartir la app: quien la instale desde la
      dirección de Vercel va a tener que reinstalarla.

## 2. Lo que tiene que dar o confirmar Karin

- [ ] **Nombre de la app**: se usó "KA Fitness" por el dominio. El sitio se firma
      "Karin Schröder" y el monograma es KS.
- [ ] **Foto profesional**, para reemplazar la temporal
      ([marca.md](../marca.md)).
- [ ] **Domicilio legal** para `/terminos` y `/privacidad`
      (`src/lib/legal.ts`). Mientras falte, las dos dicen que son un borrador.
- [ ] **Revisión de un abogado** de los dos textos, escritos sobre la Ley 25.326.
      Incluye ver si corresponde inscribir la base de datos ante la autoridad de
      control.
- [ ] Sus rutinas base, para cargarlas en su cuenta y poder copiarlas.

## 3. Técnico

- [ ] Store público de Vercel Blob, para los gifs y las fotos de ejercicios. Hoy
      algunos gifs del catálogo externo dan 404 y sale un ícono en su lugar.
- [ ] **Instrucciones del catálogo en español**: hoy se ven en inglés
      (`instructions_es` está vacío).
- [ ] **Ejercicios por tiempo**: planchas, estiramientos y cardio del catálogo
      piden carga y repeticiones, porque falta marcarles `measure`. En un
      ejercicio propio sí se puede elegir.
- [ ] Base aparte para desarrollo (ver [arquitectura.md](./arquitectura.md)).
- [ ] Revisar el vocabulario del catálogo: los nombres traducidos por reglas usan
      términos que no son de Argentina y algunos suenan raro.
- [ ] Sacar del esquema lo que no se usa: las columnas de plan y cobro de
      `coaches` y la tabla `stripe_events`. Es una migración simple, sin datos que
      cuidar.
- [ ] Los ejercicios propios de Karin en la rutina de un alumno se entrenan bien,
      pero su página de progreso le da "no encontrado".
- [ ] Borrar la cuenta desde la app (hoy se pide por mail).
- [ ] Cambiar la contraseña no cierra las otras sesiones abiertas.
- [ ] Límite de intentos de login por IP (hoy es por cuenta).
- [ ] Revisar `npm audit` y actualizar Next.js.

## 4. Ideas

- Testimonios: el sitio los anuncia como "próximamente".
- Plantillas de rutina y fotos de progreso.
