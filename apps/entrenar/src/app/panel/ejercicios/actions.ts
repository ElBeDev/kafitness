"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sniffImage } from "@/lib/avatar";
import { requireCoach } from "@/lib/coach";
import { equipoDesde } from "@/lib/equipos";
import type { Measure } from "@/lib/measure";
import { dePasos } from "@/lib/pasos";
import { RECETA_FOTO_MAX_BYTES } from "@/lib/recetas";
import { borrarEjercicio, equiposDelCatalogo, guardarEjercicio, MEDIDAS, ocultarEjercicio } from "@/server/ejercicios";

export type ErrorEjercicio = "nombre" | "zona" | "foto" | "permiso" | "general";

/** Sólo se vuelve a la tabla de ejercicios, con los filtros que tenía. */
const tablaDesde = (volver: FormDataEntryValue | null) =>
  typeof volver === "string" && /^\/panel\/ejercicios(\?[^#\\]*)?$/.test(volver) ? volver : "/panel/ejercicios";

/** Crea o cambia un ejercicio del catálogo y vuelve a la tabla. Si algo no va, devuelve qué. */
export async function guardarEjercicioAccion(formData: FormData): Promise<{ error: ErrorEjercicio }> {
  const coachId = await requireCoach();
  const texto = (campo: string, max: number) => String(formData.get(campo) ?? "").trim().slice(0, max);
  const medida = texto("measure", 20) as Measure;

  let foto: { image: Buffer; mime: string } | "quitar" | null = formData.get("quitarFoto") === "1" ? "quitar" : null;
  const archivo = formData.get("foto");
  if (archivo instanceof File && archivo.size > 0) {
    if (archivo.size > RECETA_FOTO_MAX_BYTES) return { error: "foto" };
    const bytes = new Uint8Array(await archivo.arrayBuffer());
    const mime = sniffImage(bytes);
    if (!mime) return { error: "foto" };
    foto = { image: Buffer.from(bytes), mime };
  }

  const r = await guardarEjercicio(
    coachId,
    texto("id", 40) || null,
    {
      nameEs: texto("nameEs", 120),
      bodyPart: texto("bodyPart", 40),
      equipment: equipoDesde(texto("equipment", 60), await equiposDelCatalogo()),
      measure: MEDIDAS.includes(medida) ? medida : "reps",
      instructionsEs: dePasos(String(formData.get("pasos") ?? "").slice(0, 6000)),
      hidden: formData.get("hidden") === "on",
    },
    foto,
  );
  if (!r.ok) return { error: r.error };
  revalidatePath("/panel", "layout");
  redirect(tablaDesde(formData.get("volver")));
}

/** Ocultar o volver a mostrar, desde la tabla. */
export async function alternarOculto(id: string, hidden: boolean) {
  const coachId = await requireCoach();
  await ocultarEjercicio(coachId, id, hidden);
  revalidatePath("/panel", "layout");
}

export async function borrarEjercicioAccion(id: string) {
  const coachId = await requireCoach();
  const r = await borrarEjercicio(coachId, id);
  revalidatePath("/panel", "layout");
  redirect(r === "en_uso" ? `/panel/ejercicios/${id}?error=en_uso` : "/panel/ejercicios");
}
