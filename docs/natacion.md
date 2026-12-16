# Natación

Una rutina es de **fuerza** o de **natación** (`routines.kind`). Se elige al
crearla y no cambia después.

- Una rutina de natación no tiene ejercicios sino **bloques** (`swim_blocks`):
  calentamiento, serie principal, patada, técnica, enfriamiento o libre. Cada uno
  con estilo, repeticiones, distancia en metros, descanso y notas.
- **Entrenar** es una lista para marcar al salir de la pileta: "Hecho" por bloque,
  con la distancia real si fue distinta (`swim_block_logs`). El teléfono no entra
  al agua, por eso no se registra repetición por repetición.
- **Progreso** suma distancia y ritmo cada 100 m. No aporta carga ni series, pero
  el día cuenta para los anillos, la racha y el XP.

Son tablas aparte, y no columnas extra en las de pesas, para que ningún campo
signifique cosas distintas según el tipo de rutina.

**Ideas sin empezar**: tiempo por repetición, plantillas y SWOLF.
