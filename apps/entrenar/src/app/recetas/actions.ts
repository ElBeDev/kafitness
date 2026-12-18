"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { sniffImage } from "@/lib/avatar";
import { CATEGORIAS, RECETA_FOTO_MAX_BYTES } from "@/lib/recetas";
import { requireUserId } from "@/lib/session";
import { borrar, guardar } from "@/server/recetas";

const entero = (max: number) =>
  z.preprocess((v) => (v === "" || v == null ? null : Number(v)), z.number().int().min(1).max(max).nullable());

const Receta = z.object({
  category: z.enum(CATEGORIAS.map((c) => c.slug) as [string, ...string[]]),
  title: z.string().trim().min(1).max(120),
  minutes: entero(1440),
  servings: entero(99),
  ingredients: z.string().trim().max(4000),
  steps: z.string().trim().max(8000),
  note: z.preprocess((v) => (typeof v === "string" && v.trim() ? v.trim() : null), z.string().max(600).nullable()),
});

export type ErrorReceta = "titulo" | "foto" | "general";

/** Crea o cambia una receta y lleva a verla. Si algo no va, devuelve qué. */
export async function guardarReceta(formData: FormData): Promise<{ error: ErrorReceta }> {
  const userId = await requireUserId();
  const datos = Receta.safeParse(Object.fromEntries(formData));
  if (!datos.success) {
    return { error: datos.error.issues.some((i) => i.path[0] === "title") ? "titulo" : "general" };
  }

  let foto: { image: Buffer; mime: string } | "quitar" | null = formData.get("quitarFoto") === "1" ? "quitar" : null;
  const archivo = formData.get("foto");
  if (archivo instanceof File && archivo.size > 0) {
    if (archivo.size > RECETA_FOTO_MAX_BYTES) return { error: "foto" };
    const bytes = new Uint8Array(await archivo.arrayBuffer());
    const mime = sniffImage(bytes);
    if (!mime) return { error: "foto" };
    foto = { image: Buffer.from(bytes), mime };
  }

  const id = String(formData.get("id") ?? "") || null;
  const recetaId = await guardar(userId, id, datos.data, foto);
  if (!recetaId) return { error: "general" };
  revalidatePath("/recetas", "layout");
  revalidatePath("/panel", "layout");
  // Desde el panel se vuelve a su tabla; desde la app, a ver la receta.
  redirect(formData.get("destino") === "panel" ? "/panel/recetas" : `/recetas/receta/${recetaId}`);
}

export async function borrarReceta(id: string) {
  const userId = await requireUserId();
  const categoria = await borrar(userId, id);
  revalidatePath("/recetas", "layout");
  revalidatePath("/panel", "layout");
  redirect(categoria ? `/recetas/${categoria}` : "/recetas");
}

/** Lo mismo desde la tabla del panel: se queda en la tabla. */
export async function borrarRecetaEnPanel(id: string) {
  const userId = await requireUserId();
  await borrar(userId, id);
  revalidatePath("/recetas", "layout");
  revalidatePath("/panel", "layout");
}
