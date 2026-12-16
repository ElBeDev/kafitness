/** Comentarios de Karin: lo que ve el alumno y lo que escribe ella en su panel. */
export const coach = {
  // Lo que ve el alumno
  deTuCoach: "De Karin",
  tuCoach: "Karin",
  sobreSesion: (rutina: string, fecha: string) => `Sobre ${rutina} · ${fecha}`,
  entendido: "Entendido",
  comentariosSesion: "Comentarios de Karin",

  // Notificación push (la manda el servidor; va en español, como el
  // recordatorio, porque el idioma vive en una cookie del teléfono)
  avisoTitulo: "Karin te escribió",

  // Lo que ve el coach
  comentarios: "Comentarios",
  escribir: "Escribí un comentario…",
  escribirSesion: "Comentá esta sesión…",
  enviar: "Enviar",
  borrar: "Borrar comentario",
  leido: "Leído",
  sinLeer: "Sin leer",
  sinComentarios: "Todavía no le escribiste.",
  avisoPush: "Le llega también como notificación si la tiene activada.",
};
