import { and, asc, count, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { recipePhotos, recipes } from "@/db/schema";
import { coachActivoDe, esCoach } from "./acceso";

/**
 * Recetas (docs/app/plan-kit-guerreras.md, fase 6). La regla es una sola: cada
 * receta es de un coach, y la ven ese coach y sus alumnos activos. Nadie más.
 */

export type Receta = typeof recipes.$inferSelect;

/** De quién son las recetas que ve esta persona: las suyas si es coach, o las de su coach. */
export async function coachDeRecetas(userId: string): Promise<string | null> {
  return (await esCoach(userId)) ? userId : coachActivoDe(userId);
}

/** Cuántas recetas hay en cada categoría. */
export async function contarPorCategoria(coachId: string): Promise<Record<string, number>> {
  const rows = await db
    .select({ category: recipes.category, n: count() })
    .from(recipes)
    .where(eq(recipes.coachId, coachId))
    .groupBy(recipes.category);
  return Object.fromEntries(rows.map((r) => [r.category, r.n]));
}

export async function recetasDe(coachId: string, category: string): Promise<Receta[]> {
  return db
    .select()
    .from(recipes)
    .where(and(eq(recipes.coachId, coachId), eq(recipes.category, category)))
    .orderBy(asc(recipes.title));
}

/** Todas las de un coach, para la tabla del panel, por nombre. */
export async function todasLasRecetas(coachId: string, filtro: { q?: string; category?: string } = {}): Promise<Receta[]> {
  const cond: SQL[] = [eq(recipes.coachId, coachId)];
  if (filtro.category) cond.push(eq(recipes.category, filtro.category));
  if (filtro.q) cond.push(ilike(recipes.title, `%${filtro.q.replace(/[%_\\]/g, "\\$&")}%`));
  return db.select().from(recipes).where(and(...cond)).orderBy(asc(recipes.title));
}

/** La receta, sólo si quien la pide puede verla. */
export async function recetaPara(viewerId: string, id: string): Promise<Receta | null> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const [receta] = await db.select().from(recipes).where(eq(recipes.id, id));
  if (!receta) return null;
  return receta.coachId === (await coachDeRecetas(viewerId)) ? receta : null;
}

export async function fotoPara(viewerId: string, id: string) {
  if (!(await recetaPara(viewerId, id))) return null;
  const [foto] = await db.select().from(recipePhotos).where(eq(recipePhotos.recipeId, id));
  return foto ?? null;
}

export type DatosReceta = {
  category: string;
  title: string;
  minutes: number | null;
  servings: number | null;
  ingredients: string;
  steps: string;
  note: string | null;
};

/** Crea o cambia una receta. Sólo su coach; devuelve el id, o null si no le corresponde. */
export async function guardar(
  coachId: string,
  id: string | null,
  datos: DatosReceta,
  foto: { image: Buffer; mime: string } | "quitar" | null,
): Promise<string | null> {
  if (!(await esCoach(coachId))) return null;
  const ahora = new Date();
  let recetaId = id;
  if (recetaId) {
    const [actualizada] = await db
      .update(recipes)
      .set({ ...datos, updatedAt: ahora })
      .where(and(eq(recipes.id, recetaId), eq(recipes.coachId, coachId)))
      .returning({ id: recipes.id });
    if (!actualizada) return null;
  } else {
    [{ id: recetaId }] = await db.insert(recipes).values({ ...datos, coachId }).returning({ id: recipes.id });
  }
  if (foto === "quitar") {
    await db.delete(recipePhotos).where(eq(recipePhotos.recipeId, recetaId));
    await db.update(recipes).set({ photoUpdatedAt: null }).where(eq(recipes.id, recetaId));
  } else if (foto) {
    await db
      .insert(recipePhotos)
      .values({ recipeId: recetaId, ...foto })
      .onConflictDoUpdate({ target: recipePhotos.recipeId, set: foto });
    await db.update(recipes).set({ photoUpdatedAt: ahora }).where(eq(recipes.id, recetaId));
  }
  return recetaId;
}

export async function borrar(coachId: string, id: string): Promise<string | null> {
  const [borrada] = await db
    .delete(recipes)
    .where(and(eq(recipes.id, id), eq(recipes.coachId, coachId)))
    .returning({ category: recipes.category });
  return borrada?.category ?? null;
}
