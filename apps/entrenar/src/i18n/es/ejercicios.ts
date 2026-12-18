/** Explorador de ejercicios, hoja de cómo se hace y ejercicio propio. */
export const ejercicios = {
  // Grupos musculares. La clave es el valor que trae la base (catálogo en
  // inglés); el nombre del ejercicio y sus instrucciones NO se traducen aquí,
  // vienen ya elegidos por columna desde la base.
  partes: {
    chest: "Pecho",
    back: "Espalda",
    shoulders: "Hombros",
    "upper arms": "Brazos",
    "lower arms": "Antebrazos",
    "upper legs": "Piernas",
    "lower legs": "Pantorrillas",
    waist: "Abdomen",
    cardio: "Cardio",
    neck: "Cuello",
  },

  // El equipo, tal como viene en el catálogo → cómo se muestra (src/lib/equipos.ts)
  equipos: {
    bodyweight: "Peso corporal",
    dumbbell: "Mancuernas",
    cable: "Polea",
    barbell: "Barra",
    "leverage machine": "Máquina",
    "resistance band": "Banda elástica",
    "smith machine": "Máquina Smith",
    kettlebell: "Pesa rusa",
    weighted: "Con peso extra",
    "stability ball": "Pelota de estabilidad",
    "ez bar": "Barra EZ",
    assisted: "Con asistencia",
    "sled machine": "Prensa",
    "medicine ball": "Pelota medicinal",
    rope: "Soga",
    roller: "Rodillo",
    "bosu ball": "Bosu",
    "elliptical machine": "Elíptico",
    "ab wheel": "Rueda abdominal",
    "olympic barbell": "Barra olímpica",
    "ski ergometer": "Ergómetro de esquí",
    "stationary bike": "Bicicleta fija",
    "stepmill machine": "Escaladora",
    tire: "Neumático",
    "trap bar": "Barra hexagonal",
    "upper body ergometer": "Ergómetro de brazos",
    hammer: "Maza",
  } as Record<string, string>,

  // Explorador: buscador, filtros y resultados
  buscarPlaceholder: "Buscar (ej. press de banca, curl)",
  todos: "Todos",
  propio: "Propio",
  buscando: "Buscando...",
  sinResultados: "No encontramos ejercicios con ese filtro.",
  cargando: "Cargando...",
  cargarMas: "Cargar más",

  // Hoja de "cómo se hace"
  verComoSeHace: (ejercicio: string) => `Ver cómo se hace: ${ejercicio}`,
  cerrar: "Cerrar",
  sinInstrucciones: "Sin instrucciones para este ejercicio.",

  // Ejercicio propio
  noEstaCrealo: "¿No está? Creá tu propio ejercicio",
  nuevoEjercicioPropio: "Nuevo ejercicio propio",
  nombrePlaceholder: "Nombre (ej. Prensa inclinada del gym)",
  grupoMuscular: "Grupo muscular",
  comoSeRegistra: "Cómo se registra",
  medidaReps: "Repeticiones y peso",
  medidaTiempo: "Segundos, sin peso (plancha, isométricos)",
  medidaMinutos: "Minutos, sin peso (cardio: cinta, bici, elíptico)",
  equipoPlaceholder: "Equipo (opcional, ej. máquina)",
  notasPlaceholder: "Notas de cómo lo hacés (opcional)",
  fotoOpcional: "Foto (opcional, máx. 4,5 MB)",
  sinFotos: "Por ahora no se pueden adjuntar fotos.",
  creando: "Creando…",
  crearYAgregar: "Crear y agregar",
};
