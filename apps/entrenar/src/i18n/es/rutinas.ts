/** Lista de rutinas, detalle, ajustes y alta de ejercicios. */

import type { TimeUnit } from "@/lib/measure";
import { decimal } from "./numero";

type Unidad = "kg" | "lbs" | "plates";

const unidadCorta = (unidad: Unidad): string =>
  unidad === "plates" ? "placas" : unidad === "lbs" ? "lb" : "kg";

const diaCorto = (dia: number): string =>
  ["D", "L", "M", "X", "J", "V", "S"][dia] ?? "";

const diaLargo = (dia: number): string =>
  ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][dia] ?? "";

export const rutinas = {
  cerrar: "Cerrar",
  cancelar: "Cancelar",
  guardar: "Guardar",

  dias: {
    corto: diaCorto,
    largo: diaLargo,
  },

  unidades: {
    corta: unidadCorta,
    larga: (unidad: Unidad): string =>
      unidad === "plates" ? "Placas" : unidad === "lbs" ? "Libras" : "Kilos",
    campo: (unidad: Unidad): string =>
      unidad === "plates" ? "Placas" : unidad === "lbs" ? "Lb" : "Kg",
    campoPeso: (unidad: Unidad): string =>
      unidad === "plates" ? "Placas" : unidad === "lbs" ? "Peso (lb)" : "Peso (kg)",
  },

  campos: {
    series: "Series",
    reps: "Reps",
    tiempo: { s: "Segundos", min: "Minutos" } as Record<TimeUnit, string>,
    pesoPlaceholder: "—",
  },

  lista: {
    titulo: "Rutinas",
    sinRutinas: "Armá tu primera rutina",
    cuantasRutinas: (n: number): string => `${n} ${n === 1 ? "rutina" : "rutinas"}`,
    vacio: "Tocá el + de arriba para crear tu primera rutina.",
    programas: "Programas",
    programasCoach: "Tocá uno y queda creada la rutina con su portada. Después le sumás los ejercicios y se la copiás a quien quieras.",
    programasAlumna: "Elegí el tuyo y pedíselo a Karin: te lo arma a tu medida y aparece acá.",
    armarPrograma: (programa: string): string => `Armar ${programa}`,
    pedirPrograma: (programa: string): string => `Pedir ${programa}`,
    mensajePrograma: (programa: string): string => `Hola Karin! Quiero el programa ${programa}.`,
    ejerciciosYSeries: (ejercicios: number, series: number): string =>
      `${ejercicios} ${ejercicios === 1 ? "ejercicio" : "ejercicios"} · ${series} ${
        series === 1 ? "serie" : "series"
      }`,
    ultimaVez: (dias: number | null): string =>
      dias === null ? "Nunca" : dias <= 0 ? "Hoy" : dias === 1 ? "Ayer" : `Hace ${dias} días`,
  },

  nueva: {
    titulo: "Nueva rutina",
    nombrePlaceholder: "Nombre (ej. Glúteos y piernas)",
    crear: "Crear rutina",
  },

  detalle: {
    editandoComoAdmin: (usuario: string): string =>
      `Editando como coach la rutina de ${usuario}`,
    otroUsuario: "otro usuario",
    sesionAbierta:
      "Tenés un entrenamiento en curso con esta rutina. Terminalo o descartalo desde Hoy antes de eliminarla.",
    ejercicios: "Ejercicios",
    series: "Series",
    musculos: "Músculos",
    empezar: "Empezar entrenamiento",
    sinEjercicios: "Esta rutina todavía no tiene ejercicios. Agregá el primero abajo.",
  },

  ajustes: {
    titulo: "Ajustes de la rutina",
    nombre: "Nombre",
    guardarNombre: "Guardar nombre",
    diasSemana: "Días de la semana",
    diasAyuda: "Aparece primero en «Hoy» esos días.",
    duplicando: "Duplicando…",
    duplicar: "Duplicar rutina",
    confirmarEliminar: (nombre: string): string =>
      `¿Eliminar ${nombre}? Tu historial de entrenamientos se conserva.`,
    eliminando: "Eliminando…",
    siEliminar: "Sí, eliminar",
    eliminar: "Eliminar rutina",
  },

  menuEjercicio: {
    opciones: (nombre: string): string => `Opciones de ${nombre}`,
    subir: "Subir",
    bajar: "Bajar",
    quitar: "Quitar de la rutina",
  },

  objetivos: {
    editar: "Editar series y reps",
    series: (n: number): string => `${n} ${n === 1 ? "serie" : "series"}`,
    reps: (n: number): string => `${n} reps`,
    tiempo: (n: number, u: TimeUnit): string => `${n} ${u}`,
    peso: (peso: string, unidad: Unidad): string => `${decimal(peso)} ${unidadCorta(unidad)}`,
  },

  agregar: {
    boton: "Agregar ejercicio",
    titulo: "Agregar ejercicio",
    confirmar: "Agregar a la rutina",
    otroEjercicio: "Elegir otro ejercicio",
  },
};
