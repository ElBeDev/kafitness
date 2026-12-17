import type { Dict } from "../dicts";

/** The recipes section: categories, recipe and the coach's editor. */
export const recetas: Dict["recetas"] = {
  titulo: "Recipes",
  subtitulo: "Eat well and back up your training.",
  pistaCoach: "Tap a category to add your recipes. Your whole group sees them.",
  sinCoach: "Recipes are shared by your coach. Join their group from Profile to see them.",
  irAPerfil: "Go to Profile",

  categorias: {
    desayunos: "Breakfast and snacks",
    almuerzos: "Lunch and dinner",
    ensaladas: "Salads and dressings",
    "meal-prep": "Meal prep",
    vegan: "Vegan",
    snacks: "Snacks",
    postres: "Desserts",
    bebidas: "Drinks",
  },

  cuantas: (n) => (n === 1 ? "1 recipe" : `${n} recipes`),
  vacioCoach: "No recipes here yet. Tap + to add the first one.",
  vacioAlumna: "No recipes in this category yet. When your coach adds one, it shows up here.",
  agregar: "Add recipe",

  minutos: (n) => `${n} min`,
  porciones: (n) => (n === 1 ? "1 serving" : `${n} servings`),
  ingredientes: "Ingredients",
  preparacion: "Method",
  nota: "Note",
  editar: "Edit",
  borrar: "Delete recipe",
  borrarConfirmar: "Yes, delete it",

  form: {
    nueva: "New recipe",
    editar: "Edit recipe",
    titulo: "Name",
    categoria: "Category",
    foto: "Photo",
    elegirFoto: "Choose photo",
    cambiarFoto: "Change photo",
    quitarFoto: "Remove",
    fotoAyuda: "Optional. Without one, the category photo is used.",
    minutos: "Minutes",
    porciones: "Servings",
    ingredientes: "Ingredients",
    ingredientesAyuda: "One per line. E.g.: 2 eggs",
    preparacion: "Method",
    preparacionAyuda: "One step per line.",
    nota: "Note (optional)",
    notaAyuda: "A tip, what to serve it with or how to store it.",
    guardar: "Save recipe",
    guardando: "Saving…",
    errores: {
      titulo: "Give the recipe a name.",
      foto: "That photo couldn't be used. Try another one.",
      general: "It couldn't be saved. Check the details and try again.",
    },
  },
};
