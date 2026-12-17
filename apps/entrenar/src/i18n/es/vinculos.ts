/** Alumno ↔ Karin: link para unirse, "Mi coach", invitar y copiar rutinas (docs/app/coach-y-grupo.md). */
export const vinculos = {
  // Notificaciones push (las manda el servidor; van en español, como el
  // recordatorio, porque el idioma vive en una cookie del teléfono)
  avisos: {
    nuevoAlumnoTitulo: "Alumno nuevo",
    nuevoAlumno: (alumno: string) => `${alumno} se unió a tu grupo.`,
    seFueTitulo: "Un alumno se fue",
    seFue: (alumno: string) => `${alumno} ya no entrena con vos.`,
    solicitudTitulo: "Quieren entrenar con vos",
    solicitud: (alumno: string) => `${alumno} te pidió unirse a tu grupo.`,
    aceptadoTitulo: "¡Ya sos parte del grupo!",
    aceptado: (coach: string) => `${coach} aceptó tu solicitud.`,
    rechazadoTitulo: "Solicitud no aceptada",
    rechazado: (coach: string) => `${coach} no aceptó tu solicitud.`,
    teQuitoTitulo: "Ya no estás en un grupo",
    teQuito: (coach: string) => `${coach} te quitó de su grupo. Tu historial sigue siendo tuyo.`,
  },

  /** Por qué no se pudo unir o pedir unirse. */
  errores: {
    no_existe: "No encontramos a ese coach. Revisá el código o el usuario.",
    eres_tu: "Ese sos vos.",
    es_coach: "Una cuenta de coach no se puede unir a otro coach.",
    ya_es_tu_coach: "Ya entrenás con Karin.",
    tiene_otro: "Ya tenés coach. Para cambiar, usá el link o el código nuevo.",
    ya_pendiente: "Ya tenés una solicitud esperando respuesta.",
  } as Record<string, string>,

  // El link /unirse/[code]
  unirse: {
    titulo: "Entrená con",
    subtitulo: "Te arma las rutinas según tu nivel y tus objetivos, sigue tu progreso y te suma a su grupo.",
    crearCuenta: "Crear cuenta",
    yaTengoCuenta: "Ya tengo cuenta",
    entrenarCon: (coach: string) => `Entrenar con ${coach}`,
    cambiarA: (coach: string) => `Cambiar a ${coach}`,
    yaEntrenasCon: (actual: string, nuevo: string) =>
      `Ya entrenás con ${actual}. Si cambiás a ${nuevo}, ${actual} deja de ver tus entrenamientos. Tu historial sigue siendo tuyo.`,
    noExiste: "Este link ya no sirve. Pedile a Karin que te lo mande de nuevo.",
    irAHoy: "Ir a Hoy",
    alumnos: (n: number) => `${n} ${n === 1 ? "alumno" : "alumnos"}`,
  },

  // Perfil → Mi coach
  miCoach: {
    titulo: "Mi coach",
    sinCoach: "Todavía no estás en el grupo de Karin. Sumate con el código que te pasó, o pedile unirte con su usuario.",
    codigo: "Código",
    codigoPlaceholder: "KA-XXXX",
    unirme: "Unirme",
    usuario: "O su usuario",
    usuarioPlaceholder: "usuario de Karin",
    pedir: "Pedir unirme",
    pendiente: (coach: string) => `Le pediste a ${coach} unirte a su grupo. Falta que te acepte.`,
    cancelar: "Cancelar solicitud",
    desde: (fecha: string) => `Desde el ${fecha}`,
    dejar: "Dejar a mi coach",
    confirmarDejar: "Karin deja de ver tus entrenamientos y salís del ranking de su grupo. Tu historial, rutinas y XP siguen siendo tuyos.",
    siDejar: "Sí, dejarlo",
    sinCodigo: "¿No tenés código?",
    escribile: "Escribile a Karin",
    unido: (coach: string) => `Listo: ahora entrenás con ${coach}.`,
    enviada: (coach: string) => `Le mandamos tu solicitud a ${coach}.`,
  },

  // Panel del coach
  panel: {
    invitarTitulo: "Invitá a tus alumnos",
    invitarAyuda: "Mandales el link o mostrales el QR: al abrirlo quedan en tu grupo.",
    tuCodigo: "Tu código",
    copiarLiga: "Copiar link",
    copiada: "Copiado",
    whatsapp: "WhatsApp",
    mensajeWhatsapp: (link: string) => `¡Hola! Sumate a mi grupo en Guerreras Fit y entrená conmigo: ${link}`,
    alumnos: (n: number) => `${n} ${n === 1 ? "alumno" : "alumnos"}`,
    qrAlt: "QR con el link para unirse",
    solicitudesTitulo: "Quieren entrenar con vos",
    aceptar: "Aceptar",
    rechazar: "Rechazar",
    sinAlumnos: "Todavía no tenés alumnos. Compartí tu link para empezar.",
    quitar: "Quitar de mi grupo",
    confirmarQuitar: "Deja de estar en tu grupo y dejás de ver sus entrenamientos. Su historial sigue siendo suyo.",
    siQuitar: "Sí, quitar",
  },

  // Copiar una rutina a varios alumnos
  copiar: {
    boton: "Copiar a alumnos",
    titulo: "Copiar rutina",
    subtitulo: (rutina: string) => `"${rutina}" se copia como rutina nueva en cada alumno que elijas.`,
    copiar: "Copiar",
    sinAlumnos: "Todavía no tenés alumnos a quién copiarla.",
    ninguno: "Elegí al menos un alumno.",
    listo: (n: number) => `Copiada a ${n} ${n === 1 ? "alumno" : "alumnos"}.`,
  },
};
