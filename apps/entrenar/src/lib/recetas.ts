/**
 * Las categorías de recetas del kit (docs/app/plan-kit-guerreras.md). El nombre
 * que se muestra está en `t.recetas.categorias`; acá van el slug de la dirección
 * y las portadas, que ya traen el nombre escrito.
 */
export const CATEGORIAS = [
  { slug: "desayunos", portada: "v-1", banda: "h-09" },
  { slug: "almuerzos", portada: "v-2", banda: "h-10" },
  { slug: "ensaladas", portada: "v-3", banda: "h-11" },
  { slug: "meal-prep", portada: "v-4", banda: "h-12" },
  { slug: "vegan", portada: "v-5", banda: "h-13" },
  { slug: "snacks", portada: "v-6", banda: "h-14" },
  { slug: "postres", portada: "v-7", banda: "h-15" },
  { slug: "bebidas", portada: "v-8", banda: "h-16" },
] as const;

export type CategoriaSlug = (typeof CATEGORIAS)[number]["slug"];

export const categoriaDe = (slug: string) => CATEGORIAS.find((c) => c.slug === slug) ?? null;
export const portadaDeCategoria = (slug: string) => `/marca/recetas/${categoriaDe(slug)?.portada ?? "v-1"}.webp`;
export const bandaDeCategoria = (slug: string) => `/marca/recetas/${categoriaDe(slug)?.banda ?? "h-09"}.webp`;

/** Lado mayor de la foto que manda el teléfono, y el tope por si se saltea ese paso. */
export const RECETA_FOTO_LADO = 1200;
export const RECETA_FOTO_MAX_BYTES = 700 * 1024;

export function fotoDeReceta(id: string, updatedAt: Date | null | undefined): string | null {
  return updatedAt ? `/api/receta/${id}/foto?v=${updatedAt.getTime()}` : null;
}

/** Texto de varios renglones → lista, sin renglones vacíos ni viñetas escritas a mano. */
export const renglones = (texto: string) =>
  texto
    .split(/\r?\n/)
    .map((r) => r.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean);
