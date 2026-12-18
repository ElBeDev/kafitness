# Producto

La app se llama **Guerreras Fit**. Tiene su propia identidad, la del kit de marca
([marca.md](../marca.md)), distinta de la web de Karin.

## Para quién

**Karin Schröder** es Coach Fitness y Personal Trainer en Buenos Aires, con más
de 6 años de experiencia. Trabaja online y presencial, con personas de todas las
edades y niveles, sobre tres pilares: **entrenamiento, nutrición y mentalidad**.

La app cubre el primer pilar, el entrenamiento, y acompaña el tercero: la
constancia. Los anillos, la racha, el XP y los desafíos premian sostener el
hábito, que es la idea del sitio: *"Tu mejor versión no llega de golpe. Se
construye, hábito a hábito."*

La usan dos tipos de persona:

- **Los alumnos**, para entrenar y ver cómo van.
- **Karin**, para armar rutinas, ver quién necesita un empujón y comentar.

## Qué hace

**Entrada**: la portada del kit («Entrenemos juntas, guerrera») con la foto de
Karin, login y registro con usuario y contraseña. No se pide mail, así que una contraseña olvidada no se recupera (la
app lo avisa). El link de Karin suma a su grupo a quien lo abre.

**Hoy**: saluda por el nombre y muestra la semana con los días entrenados.
Arriba va el entrenamiento en curso o la rutina que toca ese día, con su foto y
el botón de empezar. Después, los tres anillos de la semana (carga, series y
días) contra las metas de cada persona, el rango y los comentarios de Karin sin
leer.

**Rutinas**: en grilla, cada una con su foto. Armadas por Karin (dicen "De
Karin") o propias. Debajo van los **programas del kit** (Start, Train, Moove,
Fast, Booty y Extras, en Home y Gym): Karin toca uno y queda creada la rutina
con su portada; una alumna sin rutinas se lo pide por WhatsApp. Ejercicios del
catálogo (1.500 con gif y nombre en español) o creados a mano;
series, repeticiones y carga objetivo; días de la semana. También hay rutinas de
[natación](./natacion.md).

**Entrenar**: carga en kilos, libras o placas y repeticiones por serie, con lo
de la vez pasada a la vista y una sugerencia para progresar. Descanso de 3
minutos con aviso sonoro, récords en el momento y notas de la sesión. Sin señal
las series se guardan en el teléfono y se suben al reconectar.

**Progreso**: totales y tendencia por semana, mes o año, calendario de días
entrenados, cobertura muscular, gráfica por ejercicio y detalle de cada sesión
(las series se pueden corregir).

**Recetas**: las 8 categorías del kit (desayunos y meriendas, almuerzos y cenas,
ensaladas y aderezos, meal prep, vegan, snacks, postres y bebidas). Karin carga
cada receta desde la app, con foto, tiempo, porciones, ingredientes y pasos; la ve
todo su grupo. Quien no tiene coach ve las categorías y la invitación a sumarse.

**Desafíos**: ranking semanal y mensual del grupo, y los desafíos que arma
Karin. Ver [coach-y-grupo.md](./coach-y-grupo.md).

**Perfil**: foto, medallas, coach, idioma (español o inglés), apariencia (clara,
salvo que se elija la oscura), recordatorio diario a las 19, metas, peso corporal, contraseña y exportar el
historial.

**Panel de Karin** (`/panel`): una página ancha, para la computadora, con menú a la
izquierda. Alumnos (su link, QR y código; solicitudes; quién lleva 10 días sin
entrenar; la ficha de cada uno), recetas, el catálogo de ejercicios, sus
programas, desafíos y mantenimiento. Ver [coach-y-grupo.md](./coach-y-grupo.md).

## Decisiones

- **Cada rutina lleva foto sin que nadie la elija**: sale del nombre, si coincide
  con un programa del kit, o es una foto de Karin sin texto.
- **Las recetas las carga Karin; no se inventan.**
- **Es la app de Karin, no una plataforma.** No hay registro de coaches, planes
  ni cobros. La cuenta de coach se da de alta con un script.
- **La app no cobra.** Planes, clases y asesorías se arreglan con Karin por
  WhatsApp, como en el sitio.
- **Las placas no suman carga**: no hay una conversión honesta a kilos.
- **El peso corporal es privado**: no lo ve ni Karin.
- **El historial es del alumno**: si deja el grupo, se lo queda.
- **Se dice "desafíos" y no "retos"**, que en Argentina se entiende como
  regaños. En el código y en las URL sigue siendo `retos`.
- **La zona horaria es la de Buenos Aires** para todos, sin importar el idioma.

## Lo que el sitio ofrece y la app todavía no

Las recetas ya están. Falta la **nutrición a medida** (calorías, cómo armar el
plato) y la **asesoría en suplementos**: por ahora van por WhatsApp. Si se suman,
hay que definirlo con Karin antes de construirlo.
