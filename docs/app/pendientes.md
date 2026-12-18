# Pendientes de la app

Lo de la web, la tienda y el iPhone está en
[plan-web-y-app.md](../plan-web-y-app.md).

## 1. Para entregársela a Karin

- [x] **Alta de su cuenta**: creada el 17 de diciembre de 2026 con
      `zsh crear-acceso.sh` (usuario `karin`, coach y mantenimiento).
- [ ] **Contraseña segura.** La de ahora es de prueba; se cambia con el mismo
      comando.
- [ ] **Dominio**. Lo natural es `app.kafitness.com.ar`. Hace falta acceso al DNS.
      Conviene hacerlo antes de repartir la app: quien la instale desde la
      dirección de Vercel va a tener que reinstalarla.

## 2. Lo que tiene que dar o confirmar Karin

- [x] **Nombre de la app**: Guerreras Fit, el del kit.
- [x] **Fotos profesionales**: llegaron con el kit del Drive.
- [ ] **Los ejercicios de cada programa.** Los 10 programas del kit (Start, Train,
      Moove, Fast, Booty y Extras) ya se crean con un toque desde Rutinas, con su
      portada, pero vacíos: hay que cargarles los ejercicios y copiárselos a cada
      alumna.
- [ ] **Sus recetas.** La sección está lista y vacía; el Drive sólo traía las
      portadas de las categorías.
- [ ] **Qué va en las carpetas vacías del Drive**: Nutrición, Prueba gratuita,
      Guía de uso y Extras.
- [ ] **Domicilio legal** para `/terminos` y `/privacidad`
      (`src/lib/legal.ts`). Mientras falte, las dos dicen que son un borrador.
- [ ] **Revisión de un abogado** de los dos textos, escritos sobre la Ley 25.326.
      Incluye ver si corresponde inscribir la base de datos ante la autoridad de
      control.

## 3. Técnico

- [ ] Store público de Vercel Blob, para los gifs. Hoy algunos gifs del catálogo
      externo dan 404 y sale un ícono en su lugar; desde el panel se les puede
      subir una foto, que va a la base.
- [x] **Instrucciones del catálogo en español** (17 de diciembre de 2026): los
      1500 ejercicios ([plan-instrucciones-es.md](./plan-instrucciones-es.md)).
      Falta que Karin las lea y corrija lo que no le guste, desde Panel →
      Ejercicios.
- [x] **El equipo de cada ejercicio, en español** (17 de diciembre de 2026): los
      27 valores se muestran traducidos; el dato no cambió
      ([plan-instrucciones-es.md](./plan-instrucciones-es.md), sección 5).
- [ ] **Ejercicios por tiempo**: planchas, estiramientos y cardio del catálogo
      piden carga y repeticiones. Ya se corrige desde Panel → Ejercicios («Cómo se
      mide»); falta recorrerlos.
- [ ] Ficha del alumno dentro del panel: hoy abre la pantalla del teléfono.
- [ ] Video o gif propio por ejercicio: hoy sólo foto, hasta tener almacenamiento
      de archivos.
- [ ] Base aparte para desarrollo (ver [arquitectura.md](./arquitectura.md)). Hoy
      probar en local, correr la prueba de humo o aplicar una migración es tocar
      la base publicada.
- [ ] Que las migraciones se apliquen solas al publicar: hoy van a mano, con
      `npm run db:migrate`, antes de subir el código que las usa.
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

- Las que salieron del video de referencia (cuestionario de alta, calendario,
  nutrición, planes con pago, comunidad) están en
  [plan-kit-guerreras.md](./plan-kit-guerreras.md), sección 4.
- Recetas también en la web.
- Plantillas de rutina y fotos de progreso.
