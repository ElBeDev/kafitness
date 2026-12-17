import type { vinculos as Es } from "../es/vinculos";

/** Client ↔ Karin: join link, "My coach", invites and copying routines. */
export const vinculos: typeof Es = {
  // Push: the server always sends these in Spanish (see es/vinculos.ts); kept for parity.
  avisos: {
    nuevoAlumnoTitulo: "New member",
    nuevoAlumno: (alumno) => `${alumno} joined your group.`,
    seFueTitulo: "A member left",
    seFue: (alumno) => `${alumno} no longer trains with you.`,
    solicitudTitulo: "Someone wants to train with you",
    solicitud: (alumno) => `${alumno} asked to join your group.`,
    aceptadoTitulo: "You have a coach",
    aceptado: (coach) => `${coach} accepted your request.`,
    rechazadoTitulo: "Request not accepted",
    rechazado: (coach) => `${coach} didn't accept your request.`,
    teQuitoTitulo: "You're no longer in a group",
    teQuito: (coach) => `${coach} removed you from their group. Your history is still yours.`,
  },

  errores: {
    no_existe: "We couldn't find that coach. Check the code or username.",
    eres_tu: "That's you.",
    es_coach: "A coach account can't join another coach.",
    ya_es_tu_coach: "You already train with that coach.",
    tiene_otro: "You already have a coach. To switch, use the new coach's link or code.",
    ya_pendiente: "You already have a request waiting for an answer.",
  },

  unirse: {
    titulo: "Train with",
    subtitulo: "Your coach builds your routines, follows your progress and you compete with their group.",
    crearCuenta: "Create account",
    yaTengoCuenta: "I have an account",
    entrenarCon: (coach) => `Train with ${coach}`,
    cambiarA: (coach) => `Switch to ${coach}`,
    yaEntrenasCon: (actual, nuevo) =>
      `You already train with ${actual}. If you switch to ${nuevo}, ${actual} stops seeing your workouts. Your history is still yours.`,
    noExiste: "This link no longer works. Ask Karin to send it again.",
    irAHoy: "Go to Today",
    alumnos: (n) => `${n} ${n === 1 ? "member" : "members"}`,
  },

  miCoach: {
    titulo: "My coach",
    sinCoach: "You're not in Karin's group yet. Join with the code she gave you, or ask to join with her username.",
    codigo: "Coach code",
    codigoPlaceholder: "KA-XXXX",
    unirme: "Join",
    usuario: "Or their username",
    usuarioPlaceholder: "coach's username",
    pedir: "Ask to join",
    pendiente: (coach) => `You asked ${coach} to join their group. Waiting for them to accept.`,
    cancelar: "Cancel request",
    desde: (fecha) => `Since ${fecha}`,
    dejar: "Leave my coach",
    confirmarDejar: "Your coach stops seeing your workouts and you leave their group's ranking. Your history, routines and XP are still yours.",
    siDejar: "Yes, leave",
    sinCodigo: "No code?",
    escribile: "Message Karin",
    unido: (coach) => `Done: you now train with ${coach}.`,
    enviada: (coach) => `We sent your request to ${coach}.`,
  },

  panel: {
    invitarTitulo: "Invite your members",
    invitarAyuda: "Send them the link or show them the QR: opening it puts them in your group.",
    tuCodigo: "Your code",
    copiarLiga: "Copy link",
    copiada: "Copied",
    whatsapp: "WhatsApp",
    mensajeWhatsapp: (link) => `Hi! Join my group on Guerreras Fit and train with me: ${link}`,
    alumnos: (n) => `${n} ${n === 1 ? "member" : "members"}`,
    qrAlt: "QR with the join link",
    solicitudesTitulo: "Want to train with you",
    aceptar: "Accept",
    rechazar: "Decline",
    sinAlumnos: "You don't have members yet. Share your link to get started.",
    quitar: "Remove from my group",
    confirmarQuitar: "They leave your group and you stop seeing their workouts. Their history is still theirs.",
    siQuitar: "Yes, remove",
  },

  copiar: {
    boton: "Copy to members",
    titulo: "Copy routine",
    subtitulo: (rutina) => `"${rutina}" is copied as a new routine for every member you pick.`,
    copiar: "Copy",
    sinAlumnos: "You don't have members to copy it to yet.",
    ninguno: "Pick at least one member.",
    listo: (n) => `Copied to ${n} ${n === 1 ? "member" : "members"}.`,
  },
};
