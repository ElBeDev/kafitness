import { and, asc, count, eq, ilike, isNotNull, isNull, like, ne, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { exerciseGif } from "@/db/exercise-gif";
import { exercisePhotos, exercises, routineExercises, setLogs } from "@/db/schema";
import { BODY_PARTS } from "@/lib/body-parts";
import type { Measure } from "@/lib/measure";
import { esCoach, getActor } from "./acceso";

/**
 * El catálogo de ejercicios visto desde el panel (docs/app/plan-panel-app.md).
 * El catálogo es de toda la app: lo ve cualquier coach y lo cambia sólo quien
 * además la administra (`users.is_admin`). Los ejercicios que cada persona se
 * creó para sí (`user_id` con valor) no entran acá: son suyos.
 */

export const POR_PAGINA = 40;
export const FILTROS = ["todos", "sin-es", "tiempo", "propios", "ocultos"] as const;
export type Filtro = (typeof FILTROS)[number];
export const MEDIDAS: readonly Measure[] = ["reps", "hold", "minutes", "seconds"];

/** Dónde vive la foto que se le sube a un ejercicio desde el panel. */
const RUTA_FOTO = "/api/ejercicio/";
const rutaFoto = (id: string, version: number) => `${RUTA_FOTO}${id}/foto?v=${version}`;

export async function puedeEditarCatalogo(userId: string): Promise<boolean> {
  const actor = await getActor(userId);
  return Boolean(actor?.isAdmin) && (await esCoach(userId));
}

const delCatalogo = isNull(exercises.userId);
const literal = (q: string) => q.replace(/[%_\\]/g, "\\$&");

export type Busqueda = { q?: string; bodyPart?: string; equipment?: string; filtro?: Filtro; pagina?: number };

export async function listarCatalogo(b: Busqueda) {
  const cond: SQL[] = [delCatalogo];
  if (b.q) cond.push(or(ilike(exercises.name, `%${literal(b.q)}%`), ilike(exercises.nameEs, `%${literal(b.q)}%`)) as SQL);
  if (b.bodyPart) cond.push(eq(exercises.bodyPart, b.bodyPart));
  if (b.equipment) cond.push(eq(exercises.equipment, b.equipment));
  if (b.filtro === "sin-es") cond.push(isNull(exercises.instructionsEs));
  if (b.filtro === "tiempo") cond.push(ne(exercises.measure, "reps"));
  if (b.filtro === "propios") cond.push(isNull(exercises.externalId));
  if (b.filtro === "ocultos") cond.push(eq(exercises.hidden, true));

  const pagina = Math.max(1, Math.floor(b.pagina ?? 1));
  const [filas, [{ n }]] = await Promise.all([
    db
      .select({
        id: exercises.id,
        name: exercises.name,
        nameEs: exercises.nameEs,
        bodyPart: exercises.bodyPart,
        equipment: exercises.equipment,
        measure: exercises.measure,
        hidden: exercises.hidden,
        gifUrl: exerciseGif,
        conEs: sql<boolean>`${exercises.instructionsEs} is not null`,
        propio: sql<boolean>`${exercises.externalId} is null`,
        conFoto: sql<boolean>`coalesce(${exercises.gifBlobUrl} like ${`${RUTA_FOTO}%`}, false)`,
      })
      .from(exercises)
      .where(and(...cond))
      .orderBy(asc(sql`coalesce(${exercises.nameEs}, ${exercises.name})`), asc(exercises.id))
      .limit(POR_PAGINA)
      .offset((pagina - 1) * POR_PAGINA),
    db.select({ n: count() }).from(exercises).where(and(...cond)),
  ]);
  return { filas, total: n, pagina, paginas: Math.max(1, Math.ceil(n / POR_PAGINA)) };
}

/** Los equipos que ya existen en el catálogo, para sugerirlos al escribir. */
export async function equiposDelCatalogo(): Promise<string[]> {
  const filas = await db
    .selectDistinct({ equipment: exercises.equipment })
    .from(exercises)
    .where(and(delCatalogo, isNotNull(exercises.equipment)))
    .orderBy(asc(exercises.equipment));
  return filas.map((f) => f.equipment).filter((e): e is string => Boolean(e));
}

export async function resumenDelCatalogo() {
  const [fila] = await db
    .select({
      total: count(),
      ocultos: sql<number>`count(*) filter (where ${exercises.hidden})::int`,
      propios: sql<number>`count(*) filter (where ${exercises.externalId} is null)::int`,
    })
    .from(exercises)
    .where(delCatalogo);
  return fila;
}

export async function ejercicioDelCatalogo(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const [fila] = await db.select().from(exercises).where(and(eq(exercises.id, id), delCatalogo));
  if (!fila) return null;
  return { ...fila, conFoto: Boolean(fila.gifBlobUrl?.startsWith(RUTA_FOTO)) };
}

/** En cuántas rutinas está y cuántas series se anotaron con él. */
export async function usosDe(id: string): Promise<{ rutinas: number; series: number }> {
  const [[r], [s]] = await Promise.all([
    db.select({ n: count() }).from(routineExercises).where(eq(routineExercises.exerciseId, id)),
    db.select({ n: count() }).from(setLogs).where(eq(setLogs.exerciseId, id)),
  ]);
  return { rutinas: r.n, series: s.n };
}

export type DatosEjercicio = {
  nameEs: string;
  bodyPart: string;
  equipment: string | null;
  measure: Measure;
  /** Ya en el formato "Step:N" (`dePasos`), o null para volver al original. */
  instructionsEs: string | null;
  hidden: boolean;
};

export type ResultadoEjercicio = { ok: true; id: string } | { ok: false; error: "permiso" | "nombre" | "zona" | "general" };

/** Crea un ejercicio para toda la app, o cambia uno del catálogo. */
export async function guardarEjercicio(
  actorId: string,
  id: string | null,
  datos: DatosEjercicio,
  foto: { image: Buffer; mime: string } | "quitar" | null,
): Promise<ResultadoEjercicio> {
  if (!(await puedeEditarCatalogo(actorId))) return { ok: false, error: "permiso" };
  if (datos.nameEs.length < 2) return { ok: false, error: "nombre" };
  if (!BODY_PARTS.some((b) => b.value === datos.bodyPart)) return { ok: false, error: "zona" };
  if (!MEDIDAS.includes(datos.measure)) return { ok: false, error: "general" };

  let ejercicioId = id;
  if (ejercicioId) {
    const actual = await ejercicioDelCatalogo(ejercicioId);
    if (!actual) return { ok: false, error: "general" };
    await db
      .update(exercises)
      // El nombre original (en inglés) se conserva en los del catálogo externo:
      // es por donde también se los busca.
      .set({ ...datos, ...(actual.externalId ? {} : { name: datos.nameEs.toLowerCase() }) })
      .where(and(eq(exercises.id, ejercicioId), delCatalogo));
  } else {
    [{ id: ejercicioId }] = await db
      .insert(exercises)
      .values({ ...datos, name: datos.nameEs.toLowerCase(), userId: null, isCustom: false })
      .returning({ id: exercises.id });
  }

  if (foto === "quitar") {
    await db.delete(exercisePhotos).where(eq(exercisePhotos.exerciseId, ejercicioId));
    await db
      .update(exercises)
      .set({ gifBlobUrl: null })
      .where(and(eq(exercises.id, ejercicioId), like(exercises.gifBlobUrl, `${RUTA_FOTO}%`)));
  } else if (foto) {
    await db
      .insert(exercisePhotos)
      .values({ exerciseId: ejercicioId, ...foto })
      .onConflictDoUpdate({ target: exercisePhotos.exerciseId, set: foto });
    await db.update(exercises).set({ gifBlobUrl: rutaFoto(ejercicioId, Date.now()) }).where(eq(exercises.id, ejercicioId));
  }
  return { ok: true, id: ejercicioId };
}

export async function ocultarEjercicio(actorId: string, id: string, hidden: boolean): Promise<boolean> {
  if (!(await puedeEditarCatalogo(actorId))) return false;
  const filas = await db.update(exercises).set({ hidden }).where(and(eq(exercises.id, id), delCatalogo)).returning({ id: exercises.id });
  return filas.length > 0;
}

/** Sólo se borra uno creado en el panel que nadie llegó a usar. */
export async function borrarEjercicio(actorId: string, id: string): Promise<"ok" | "en_uso" | "no"> {
  if (!(await puedeEditarCatalogo(actorId))) return "no";
  const actual = await ejercicioDelCatalogo(id);
  if (!actual || actual.externalId) return "no";
  const usos = await usosDe(id);
  if (usos.rutinas > 0 || usos.series > 0) return "en_uso";
  await db.delete(exercises).where(and(eq(exercises.id, id), delCatalogo, isNull(exercises.externalId)));
  return "ok";
}

/** La foto subida desde el panel. La puede ver cualquiera con sesión: el catálogo es de todos. */
export async function fotoDeEjercicio(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const [foto] = await db.select().from(exercisePhotos).where(eq(exercisePhotos.exerciseId, id));
  return foto ?? null;
}
