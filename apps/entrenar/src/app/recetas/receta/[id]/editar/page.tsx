import { notFound } from "next/navigation";
import { getDict } from "@/i18n";
import { fotoDeReceta } from "@/lib/recetas";
import { requireUserId } from "@/lib/session";
import { recetaPara } from "@/server/recetas";
import { PageHeader } from "@/components/ui";
import { RecetaForm } from "../../../RecetaForm";

export const dynamic = "force-dynamic";

export default async function EditarRecetaPage({ params }: PageProps<"/recetas/receta/[id]/editar">) {
  const { id } = await params;
  const userId = await requireUserId();
  const receta = await recetaPara(userId, id);
  // Sólo quien la cargó: para los demás, esta página no existe.
  if (!receta || receta.coachId !== userId) notFound();
  const t = await getDict();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.recetas.form.editar} backHref={`/recetas/receta/${receta.id}`} />
      <RecetaForm
        categoria={receta.category}
        receta={{
          id: receta.id,
          title: receta.title,
          minutes: receta.minutes,
          servings: receta.servings,
          ingredients: receta.ingredients,
          steps: receta.steps,
          note: receta.note,
          foto: fotoDeReceta(receta.id, receta.photoUpdatedAt),
        }}
      />
    </div>
  );
}
