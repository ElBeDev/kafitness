import { notFound } from "next/navigation";
import { RecetaForm } from "@/app/recetas/RecetaForm";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { fotoDeReceta } from "@/lib/recetas";
import { recetaPara } from "@/server/recetas";
import { Cabecera } from "../../ui";

export const dynamic = "force-dynamic";

export default async function PanelRecetaEditar({ params }: PageProps<"/panel/recetas/[id]">) {
  const coachId = await requireCoach();
  const { id } = await params;
  const receta = await recetaPara(coachId, id);
  // Sólo quien la cargó: para los demás, esta página no existe.
  if (!receta || receta.coachId !== coachId) notFound();
  const t = await getDict();

  return (
    <>
      <Cabecera titulo={t.recetas.form.editar} ayuda={receta.title} volver={{ href: "/panel/recetas", texto: t.panel.recetas.titulo }} />
      <RecetaForm
        enPanel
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
    </>
  );
}
