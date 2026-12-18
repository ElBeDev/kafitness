import type { ejercicios as Es } from "../es/ejercicios";

/** Explorador de ejercicios, hoja de cómo se hace y ejercicio propio. */
export const ejercicios: typeof Es = {
  // Grupos musculares. La clave es el valor que trae la base (catálogo en
  // inglés); el nombre del ejercicio y sus instrucciones NO se traducen aquí,
  // vienen ya elegidos por columna desde la base.
  partes: {
    chest: "Chest",
    back: "Back",
    shoulders: "Shoulders",
    "upper arms": "Arms",
    "lower arms": "Forearms",
    "upper legs": "Legs",
    "lower legs": "Calves",
    waist: "Abs",
    cardio: "Cardio",
    neck: "Neck",
  },

  equipos: {
    bodyweight: "Bodyweight",
    dumbbell: "Dumbbells",
    cable: "Cable",
    barbell: "Barbell",
    "leverage machine": "Machine",
    "resistance band": "Resistance band",
    "smith machine": "Smith machine",
    kettlebell: "Kettlebell",
    weighted: "Weighted",
    "stability ball": "Stability ball",
    "ez bar": "EZ bar",
    assisted: "Assisted",
    "sled machine": "Leg press",
    "medicine ball": "Medicine ball",
    rope: "Rope",
    roller: "Roller",
    "bosu ball": "Bosu ball",
    "elliptical machine": "Elliptical",
    "ab wheel": "Ab wheel",
    "olympic barbell": "Olympic barbell",
    "ski ergometer": "Ski ergometer",
    "stationary bike": "Stationary bike",
    "stepmill machine": "Stepmill",
    tire: "Tire",
    "trap bar": "Trap bar",
    "upper body ergometer": "Upper body ergometer",
    hammer: "Sledgehammer",
  },

  // Explorador: buscador, filtros y resultados
  buscarPlaceholder: "Search (e.g. bench press, curl)",
  todos: "All",
  propio: "Custom",
  buscando: "Searching...",
  sinResultados: "No exercises match that filter.",
  cargando: "Loading...",
  cargarMas: "Load more",

  // Hoja de "cómo se hace"
  verComoSeHace: (ejercicio: string) => `How to do ${ejercicio}`,
  cerrar: "Close",
  sinInstrucciones: "No instructions for this exercise.",

  // Ejercicio propio
  noEstaCrealo: "Can't find it? Create your own exercise",
  nuevoEjercicioPropio: "New custom exercise",
  nombrePlaceholder: "Name (e.g. Incline press at my gym)",
  grupoMuscular: "Muscle group",
  comoSeRegistra: "How it's logged",
  medidaReps: "Reps and weight",
  medidaTiempo: "Seconds, no weight (plank, isometric holds)",
  medidaMinutos: "Minutes, no weight (cardio: treadmill, bike, elliptical)",
  equipoPlaceholder: "Equipment (optional, e.g. machine)",
  notasPlaceholder: "Notes on how you do it (optional)",
  fotoOpcional: "Photo (optional, max 4.5 MB)",
  sinFotos: "Photos can't be attached right now.",
  creando: "Creating…",
  crearYAgregar: "Create and add",
};
