import { RecetaForm } from "@/app/recetas/RecetaForm";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { CATEGORIAS, categoriaDe } from "@/lib/recetas";
import { Cabecera } from "../../ui";

export const dynamic = "force-dynamic";

export default async function PanelRecetaNueva({ searchParams }: PageProps<"/panel/recetas/nueva">) {
  await requireCoach();
  const sp = await searchParams;
  const categoria = typeof sp.categoria === "string" && categoriaDe(sp.categoria) ? sp.categoria : CATEGORIAS[0].slug;
  const t = await getDict();

  return (
    <>
      <Cabecera titulo={t.recetas.form.nueva} volver={{ href: "/panel/recetas", texto: t.panel.recetas.titulo }} />
      <RecetaForm categoria={categoria} enPanel />
    </>
  );
}
