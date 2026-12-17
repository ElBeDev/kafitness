"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { routines } from "@/db/schema";
import { requireUserId } from "@/lib/session";
import { PROGRAMAS } from "@/lib/portadas";

/** Crea la rutina de un programa del kit: el nombre exacto es el que le da su portada. */
export async function crearPrograma(nombre: string) {
  if (!PROGRAMAS.some((p) => p === nombre)) return;
  const userId = await requireUserId();
  const [routine] = await db.insert(routines).values({ userId, name: nombre }).returning({ id: routines.id });
  revalidatePath("/rutinas");
  redirect(`/rutinas/${routine.id}`);
}

export async function createRoutine(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;
  const kind = String(formData.get("kind") ?? "fuerza") === "natacion" ? "natacion" : "fuerza";

  const userId = await requireUserId();
  const [routine] = await db
    .insert(routines)
    .values({ userId, name, kind })
    .returning({ id: routines.id });

  revalidatePath("/rutinas");
  redirect(`/rutinas/${routine.id}`);
}
