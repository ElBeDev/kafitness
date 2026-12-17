import Link from "next/link";
import { getRoutineSummaries } from "@/db/queries";
import { requireUserId } from "@/lib/session";
import { daysAgo } from "@/lib/dates";
import { getDict } from "@/i18n";
import { PageHeader } from "@/components/ui";
import { esCoach } from "@/server/acceso";
import { PROGRAMAS, mismoNombre } from "@/lib/portadas";
import { PortadaRutina } from "@/components/PortadaRutina";
import { NewRoutineSheet } from "./NewRoutineSheet";
import { Programas } from "./Programas";

export const dynamic = "force-dynamic";

export default async function RutinasPage() {
  const userId = await requireUserId();
  const myRoutines = await getRoutineSummaries(userId);
  const t = await getDict();
  // Los programas del kit: el coach ve los que le falta armar; una alumna, todos
  // mientras no tenga ninguna rutina (docs/app/plan-kit-guerreras.md, fase 8).
  const coach = await esCoach(userId);
  const faltan = PROGRAMAS.filter((p) => !myRoutines.some((r) => mismoNombre(r.name, p)));
  const programas = coach ? faltan : myRoutines.length === 0 ? [...PROGRAMAS] : [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={t.rutinas.lista.titulo}
        subtitle={
          myRoutines.length === 0
            ? t.rutinas.lista.sinRutinas
            : t.rutinas.lista.cuantasRutinas(myRoutines.length)
        }
        right={<NewRoutineSheet />}
      />

      {myRoutines.length > 0 && (
        <div className="grid grid-cols-2 gap-x-3 gap-y-5">
          {myRoutines.map((routine) => {
            const days = routine.days
              .map((d) => t.rutinas.dias.corto(d))
              .filter(Boolean)
              .join(" · ");
            return (
              <Link key={routine.id} href={`/rutinas/${routine.id}`} className="flex flex-col gap-2 transition active:opacity-80">
                <div className="relative">
                  <PortadaRutina rutina={routine} className="aspect-[4/5] rounded-card" />
                  {routine.fromCoach && (
                    <span className="absolute left-2 top-2 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground">
                      {t.coach.deTuCoach}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-bold">{routine.name}</p>
                  <p className="text-[12px] text-muted">
                    {t.rutinas.lista.ejerciciosYSeries(routine.exerciseCount, routine.totalSets)}
                  </p>
                  <p className="text-[12px] text-faint">
                    {days ? `${days} · ` : ""}
                    {t.rutinas.lista.ultimaVez(routine.lastDoneAt ? daysAgo(routine.lastDoneAt) : null)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {programas.length > 0 && <Programas nombres={programas} coach={coach} t={t} />}
    </div>
  );
}
