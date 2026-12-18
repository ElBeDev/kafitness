import { notFound } from "next/navigation";
import { pickGif } from "@/db/exercise-gif";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { aPasos } from "@/lib/pasos";
import { ejercicioDelCatalogo, equiposDelCatalogo, puedeEditarCatalogo, usosDe } from "@/server/ejercicios";
import { Confirmar } from "../../Confirmar";
import { Cabecera } from "../../ui";
import { borrarEjercicioAccion } from "../actions";
import { EjercicioForm } from "../EjercicioForm";

export const dynamic = "force-dynamic";

export default async function PanelEjercicioEditar({ params, searchParams }: PageProps<"/panel/ejercicios/[id]">) {
  const coachId = await requireCoach();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const ejercicio = await ejercicioDelCatalogo(id);
  if (!ejercicio) notFound();
  const [t, puede, equipos, usos] = await Promise.all([getDict(), puedeEditarCatalogo(coachId), equiposDelCatalogo(), usosDe(id)]);
  const f = t.panel.ejercicios.form;
  // De qué página de la tabla se vino, para volver ahí con sus filtros.
  const de = typeof sp.de === "string" ? sp.de : "";
  const volver = de ? `/panel/ejercicios?${de}` : "/panel/ejercicios";
  const propio = !ejercicio.externalId;
  const enUso = usos.rutinas > 0 || usos.series > 0;

  return (
    <>
      <Cabecera
        titulo={f.editar}
        ayuda={`${ejercicio.nameEs ?? ejercicio.name} · ${f.usos(usos.rutinas, usos.series)}`}
        volver={{ href: volver, texto: t.panel.ejercicios.titulo }}
      />
      {!puede && <p className="mb-5 rounded-lg bg-surface-2 px-4 py-3 text-[14px] font-semibold text-muted">{t.panel.ejercicios.soloLectura}</p>}
      {sp.error === "en_uso" && (
        <p role="alert" className="mb-5 rounded-lg bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
          {f.noSeBorra}
        </p>
      )}

      <EjercicioForm
        equipos={equipos}
        volver={volver}
        soloLectura={!puede}
        ejercicio={{
          id: ejercicio.id,
          nameEs: ejercicio.nameEs ?? ejercicio.name,
          original: propio ? null : ejercicio.name,
          bodyPart: ejercicio.bodyPart ?? "",
          equipment: ejercicio.equipment ?? "",
          measure: ejercicio.measure,
          pasos: aPasos(ejercicio.instructionsEs).join("\n"),
          enIngles: aPasos(ejercicio.instructions),
          hidden: ejercicio.hidden,
          imagen: pickGif(ejercicio),
          catalogo: ejercicio.gifUrl,
          conFoto: ejercicio.conFoto,
          series: usos.series,
        }}
      />

      {puede && propio && (
        <div className="mt-8 border-t border-border pt-6">
          {enUso ? (
            <p className="text-[14px] text-muted">{f.noSeBorra}</p>
          ) : (
            <Confirmar texto={f.borrar} pregunta={f.borrarPregunta} si={f.borrarSi} accion={borrarEjercicioAccion.bind(null, ejercicio.id)} />
          )}
        </div>
      )}
    </>
  );
}
