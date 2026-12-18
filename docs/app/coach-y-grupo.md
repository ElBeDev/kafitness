# Karin y su grupo

## 1. Cuentas

| Cuenta | Cómo se reconoce | Qué puede |
|---|---|---|
| Alumno | `users.role = 'member'` | Entrenar, ver su grupo en Desafíos y las recetas de su coach |
| Coach (Karin) | `users.role = 'coach'` y su fila en `coaches` | Además, el panel `/panel`: alumnos, recetas, programas y desafíos |
| Mantenimiento | `users.is_admin` | Respaldo de gifs y, si además es coach, cambiar el catálogo de ejercicios desde el panel. No ve datos de nadie |

**Alta de Karin**: `zsh crear-acceso.sh`, en la raíz del repo, crea su cuenta acá y en
la tienda de una vez, o le cambia la contraseña. Ya está creada (usuario `karin`,
desde el 17 de diciembre de 2026). También se puede a mano: crea su cuenta en `/registro` y después se corre, una sola vez:

```bash
npm run coach:alta -- <usuario>
```

Le da el rol, un código `KA-XXXX` (sin 0/O ni 1/I, porque se dicta) y "Karin
Schröder" como nombre visible. No hay registro público de coaches.

## 2. Sumarse al grupo

- **Con el link o el QR** (`/unirse/KA-XXXX`): es el camino principal. Con una
  cuenta nueva queda en el grupo al registrarse; con una que ya existía, confirma
  con un botón. El código viaja en una cookie de una hora.
- **Con el código**, en Perfil → Mi coach.
- **Con el usuario de Karin**: queda como solicitud y ella acepta o rechaza.
- **Sin código**: la misma tarjeta abre un WhatsApp a Karin.

La base garantiza un solo vínculo abierto por alumno (índice único parcial en
`coach_clients`). Cualquiera de los dos puede cortarlo: Karin deja de ver a esa
persona en el momento y el alumno conserva historial, XP y rutinas. Cada paso
manda una notificación a quien corresponda.

## 3. Panel (`/panel`)

Se entra desde Perfil. Es ancho, para usarlo en la computadora, y también anda en
el teléfono. `/coach` y `/coach/retos`, las direcciones de antes, llevan ahí. El
detalle de cómo se armó está en [plan-panel-app.md](./plan-panel-app.md).

| Sección | Qué se hace |
|---|---|
| Inicio | Los números del grupo y lo que está esperando (solicitudes, quién dejó de venir, programas vacíos) |
| Alumnos | La tabla del grupo, las solicitudes y la invitación |
| Recetas | Todas en una tabla, con buscador y filtro; crear, editar y borrar, con foto |
| Ejercicios | El catálogo: corregir el nombre, la zona, el equipo, cómo se mide y los pasos en español; subirle una foto; ocultarlo; crear uno para todos |
| Programas | Sus rutinas, los programas del kit que faltan crear y copiar a alumnos |
| Desafíos | Crear y borrar |
| Mantenimiento | Respaldo de gifs (sólo con `is_admin`) |

En Alumnos:

- **Invitar**: link, QR, código y botón de WhatsApp con el mensaje escrito.
- **Solicitudes** pendientes.
- **Sin entrenar hace 10 días o más** arriba, en rojo, y después los activos.
  "Última vez" es la última serie o bloque marcado, no la última sesión abierta.
- **Ficha del alumno**: anillos, últimos 30 días, músculos olvidados,
  comentarios, sesiones (sólo lectura) y sus rutinas, que Karin puede editar.
- **Copiar a alumnos**: desde una rutina, la reparte a varios. Siempre crea una
  nueva, nunca pisa las que tienen.

**Comentarios**: sueltos o sobre una sesión. Llegan por notificación y aparecen en
Hoy hasta que el alumno toca "Entendido". Son de una sola vía.

## 4. Desafíos y ranking (`/retos`)

- Ranking de la semana (lunes a domingo) o del mes, por XP, días, carga, series o
  metros nadados. Karin no compite, salvo que se active `coaches.in_ranking`.
- Los desafíos los arma Karin en Panel → Desafíos: nombre, métrica, fechas y una
  meta por persona opcional. Participa todo el que aparece en el ranking.
- Nada se guarda: se calcula de las series registradas, así que corregir una serie
  corrige el ranking.

## 5. Privacidad

- Los permisos entre personas se deciden en un solo lugar: `src/server/acceso.ts`.
  Las páginas no deciden por su cuenta.
- Un alumno ve a los de su grupo: nombre visible, foto, rango, medallas y números
  del ranking. Nunca sus pesos ni sus sesiones.
- El ranking muestra el nombre visible o el usuario hasta la "@", nunca un mail
  completo. Se puede salir del ranking desde Perfil.
- Lo que no se puede ver responde "no encontrado", sin decir que existe.
- Si cambia qué ve cada quien, se actualiza también `/privacidad`.
