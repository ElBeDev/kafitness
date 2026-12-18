# Bitácora

Qué se hizo y cuándo. Lo más nuevo, arriba. Los commits son de `main`.

## 17 de diciembre de 2026

### La app

| Qué | Commit |
|---|---|
| **El equipo de cada ejercicio, en español** («Mancuernas», «Polea», «Barra EZ»…): 27 valores que se traducen al mostrarlos, en la app y en el panel | sin subir |
| **El «cómo se hace» de los 1500 ejercicios, en español.** Eran 2006 frases distintas que se repiten; se tradujo cada una una vez, de vos. La traducción queda en el repo con su comando. Plan: [plan-instrucciones-es.md](./app/plan-instrucciones-es.md) | `1c0534f` |
| **Panel de la app** (`/panel`): menú a la izquierda y siete secciones. Recetas y ejercicios en tablas con buscador; el catálogo de ejercicios ahora se corrige (nombre, zona, equipo, cómo se mide, pasos en español, foto, ocultar) y se le agregan ejercicios para todos. Alumnos, desafíos, programas y mantenimiento pasan ahí; `/coach` redirige. Plan: [plan-panel-app.md](./app/plan-panel-app.md) | `d5a6253` |
| **Recetas**: pestaña nueva en el menú, las 8 categorías con las portadas del kit, y cargador para el coach (agregar, editar y borrar, con foto). Las ve sólo su grupo. El Drive no traía recetas escritas, así que no se cargó ninguna | `c441f0d` |
| **Programas a la vista**: una cuenta sin rutinas no mostraba ninguna foto. Ahora Rutinas lista los 10 programas del kit; el coach toca uno y queda creada la rutina, y una alumna se lo pide a Karin por WhatsApp | `ff173c3` |
| **Guerreras Fit**: la app toma el kit del Drive «APP FIT». Nombre, casco, íconos, blanco con el rosa del casco, Montserrat, portada «Entrenemos juntas, guerrera», rutinas con foto en grilla, y el inicio con saludo, la semana y la rutina de hoy arriba | `0001293` |
| Sin el link al sitio viejo en el pie. Dos chequeos de la prueba que fallaban por esperar un tiempo fijo | `1bce811` |
| Primero se la había igualado al diseño de la web (crema y Anton). Duró unas horas: el kit la reemplazó | `23cba07` |

La cuenta `karin` (coach y mantenimiento) se creó ese día con `crear-acceso.sh`.

### La web

| Qué | Commit |
|---|---|
| El grosor elegido para un texto se respeta siempre: si la tipografía no lo tiene, se usa una parecida que sí | `7dc242d` |
| **La letra de cada texto, por separado**: 20 desplegables «Letra» debajo de los textos de Portada y Página de inicio (tipografía, tamaño, grosor, mayúsculas y color) | `aa8abca` |
| **Panel con vista previa**: borradores con guardado automático, el sitio al lado del formulario, «Publicar cambios», sección Diseño, fotos con punto de foco y las 10 fotos del kit en la biblioteca | `c89d065` |

### De las dos

- La documentación se partió en `docs/web` y `docs/app` (`23cba07`).
- Cuatro planes escritos y seguidos (el cuarto, el del
  [panel de la app](./app/plan-panel-app.md)): el [general](./plan-web-y-app.md), el del
  [kit de la app](./app/plan-kit-guerreras.md) y el del
  [panel de la web](./web/plan-panel-diseno.md).

## 16 de diciembre de 2026

| Qué | Commit |
|---|---|
| **El inicio es una página aparte**, igual a la `/links` del sitio original, con el botón Suplementos. El sitio completo pasa a `/sitio` y `/links` redirige al inicio. Todo vuelve al fondo crema. Pantalla de entrada con el nombre en gigante | `86ec813` |
| **Diseño nuevo de la web**, con <https://www.sebastianlundberg.dk> de referencia: titulares gigantes, etiqueta a la izquierda, servicios desplegables, cinta, panel de contacto y pie con menú grande. Salió sobre fondo oscuro; ese mismo día volvió al crema | `f395c40` |
| Un comando para crear la cuenta de Karin en los dos paneles | `30e5555` |
| Entrar al panel de la web con usuario, y copia local para probar sin tocar lo publicado | `edac004` |
| La web: el sitio de Karin con tienda y panel propios, sobre Payload | `f33626b` |
| La app pasa a `apps/entrenar` | `231a7fb` |
| El plan de la web con tienda y la app aparte | `2e9cb5a` |

## Lo que se aprendió en el camino

- **Una referencia se copia tal cual.** Dos veces se reinterpretó un pedido (un
  rediseño «parecido», y los botones metidos dentro del sitio en vez de una
  página aparte) y hubo que rehacerlo.
- **El fondo de la web es el crema.** El negro de la referencia no es de la
  marca.
- **Nada de ajustes globales para el diseño.** Cada texto se cambia en su lugar.
- **Lo que se ofrece en un control tiene que hacer algo.** «Fino» sobre una letra
  de un solo grosor no hacía nada, y se leyó como que el panel no andaba.
- **Una pantalla vacía no muestra el diseño.** Las fotos de la app sólo salían con
  rutinas cargadas; una cuenta nueva la veía pelada.
