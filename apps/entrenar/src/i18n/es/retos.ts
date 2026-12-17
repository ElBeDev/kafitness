/** Retos: ranking del grupo y desafíos que arma Karin (docs/app/coach-y-grupo.md). */
export const retos = {
  titulo: "Desafíos",
  subtitulo: "El grupo de Karin",

  // Métricas
  metricas: {
    xp: "XP",
    volume: "Carga",
    days: "Días",
    sets: "Series",
    distance: "Natación",
  } as Record<string, string>,
  /** Para el selector del admin: qué se cuenta exactamente. */
  metricasLargas: {
    xp: "XP ganado",
    volume: "Carga levantada (kg)",
    days: "Días entrenados",
    sets: "Series hechas",
    distance: "Metros nadados",
  } as Record<string, string>,
  unidadDias: (n: number): string => (n === 1 ? "día" : "días"),
  unidadSeries: (n: number): string => (n === 1 ? "serie" : "series"),
  notaCarga: "La carga no cuenta los ejercicios en placas.",

  // Ranking
  ranking: "Ranking",
  semana: "Semana",
  mes: "Mes",
  tu: "vos",
  sinActividad: "Nadie sumó todavía en este período. ¡Arrancá vos!",
  tuLugar: (lugar: number) => `Vas en el puesto ${lugar}`,
  noSumas: "Todavía no sumaste en este período.",
  sinCoach: "Cuando te sumes al grupo de Karin, acá vas a ver el ranking y los desafíos.",
  oculto: "No aparecés en el ranking ni en los desafíos. Se cambia en Perfil.",
  lugar: (n: number) => `Puesto ${n}`,

  // Retos
  activos: "Desafíos activos",
  proximos: "Próximamente",
  terminados: "Terminados",
  sinRetos: "No hay desafíos activos por ahora. Karin los arma y aparecen acá.",
  faltan: (dias: number) =>
    dias <= 0 ? "Termina hoy" : dias === 1 ? "Termina mañana" : `Faltan ${dias} días`,
  empieza: (fecha: string) => `Empieza el ${fecha}`,
  termino: (fecha: string) => `Terminó el ${fecha}`,
  meta: (valor: string) => `Meta: ${valor}`,
  sinMeta: "Gana quien más sume",
  tuProgreso: "Tu progreso",
  completado: "Completado",
  loLograron: (n: number, total: number) =>
    `${n} de ${total} ${total === 1 ? "lo logró" : "lo lograron"}`,
  gano: (nombre: string) => `Ganó ${nombre}`,
  nadieSumo: "Nadie sumó en este desafío.",
  verTodos: (n: number) => `Ver los ${n}`,
};
