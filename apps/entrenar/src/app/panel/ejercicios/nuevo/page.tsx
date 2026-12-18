import { redirect } from "next/navigation";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { equiposDelCatalogo, puedeEditarCatalogo } from "@/server/ejercicios";
import { Cabecera } from "../../ui";
import { EjercicioForm } from "../EjercicioForm";

export const dynamic = "force-dynamic";

export default async function PanelEjercicioNuevo() {
  const coachId = await requireCoach();
  if (!(await puedeEditarCatalogo(coachId))) redirect("/panel/ejercicios");
  const [t, equipos] = await Promise.all([getDict(), equiposDelCatalogo()]);
  const f = t.panel.ejercicios.form;

  return (
    <>
      <Cabecera titulo={f.nuevo} ayuda={f.nuevoAyuda} volver={{ href: "/panel/ejercicios", texto: t.panel.ejercicios.titulo }} />
      <EjercicioForm equipos={equipos} volver="/panel/ejercicios" />
    </>
  );
}
