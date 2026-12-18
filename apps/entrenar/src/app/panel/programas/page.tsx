import Link from "next/link";
import { Copy, Pencil, Plus } from "lucide-react";
import { crearPrograma, createRoutine } from "@/app/rutinas/actions";
import { PendingButton } from "@/components/PendingButton";
import { PortadaRutina } from "@/components/PortadaRutina";
import { getRoutineSummaries } from "@/db/queries";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { PROGRAMAS, mismoNombre } from "@/lib/portadas";
import { botonChico, botonPrimario, Cabecera, Caja, campo, Vacio } from "../ui";

export const dynamic = "force-dynamic";

/**
 * Las rutinas del coach: las arma una vez y se las copia a cada alumno
 * (docs/app/coach-y-grupo.md). El editor es el de la app.
 */
export default async function PanelProgramas() {
  const coachId = await requireCoach();
  const t = await getDict();
  const p = t.panel.programas;
  const rutinas = await getRoutineSummaries(coachId);
  const faltan = PROGRAMAS.filter((nombre) => !rutinas.some((r) => mismoNombre(r.name, nombre)));

  return (
    <>
      <Cabecera titulo={p.titulo} ayuda={p.ayuda} />

      <Caja className="mb-8 p-4">
        <form action={createRoutine} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex flex-1 flex-col gap-1.5">
            <span className="label text-muted">{p.nueva}</span>
            <input name="name" required maxLength={80} placeholder={p.nuevaPlaceholder} className={campo} />
          </label>
          <PendingButton className={botonPrimario}>
            <Plus className="h-4 w-4" />
            {p.crear}
          </PendingButton>
        </form>
      </Caja>

      <h2 className="label mb-3 text-muted">{p.tuyos}</h2>
      {rutinas.length === 0 ? (
        <Vacio>{p.vacio}</Vacio>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
          {rutinas.map((r) => (
            <div key={r.id} className="flex flex-col gap-2.5">
              <Link href={`/rutinas/${r.id}`} className="block transition hover:opacity-90">
                <PortadaRutina rutina={r} className="aspect-[4/5] rounded-card" />
              </Link>
              <div>
                <p className="truncate text-[15px] font-semibold">{r.name}</p>
                <p className={`text-[13px] ${r.exerciseCount === 0 ? "font-semibold text-accent" : "text-muted"}`}>{p.ejercicios(r.exerciseCount)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/rutinas/${r.id}`} className={botonChico}>
                  <Pencil className="h-3.5 w-3.5" />
                  {p.abrir}
                </Link>
                <Link href={`/coach/copiar/${r.id}`} className={botonChico}>
                  <Copy className="h-3.5 w-3.5" />
                  {p.copiar}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {faltan.length > 0 && (
        <section className="mt-10">
          <h2 className="label text-muted">{p.delKit}</h2>
          <p className="mb-3 mt-1 text-[14px] text-muted">{p.delKitAyuda}</p>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {faltan.map((nombre) => (
              <form key={nombre} action={crearPrograma.bind(null, nombre)}>
                <button type="submit" aria-label={t.rutinas.lista.armarPrograma(nombre)} className="block w-full transition hover:opacity-85 active:opacity-70">
                  <PortadaRutina rutina={{ id: nombre, name: nombre }} className="aspect-[4/5] rounded-card" />
                </button>
              </form>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
