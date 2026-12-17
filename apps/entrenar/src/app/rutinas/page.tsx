import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { getRoutineSummaries } from "@/db/queries";
import { requireUserId } from "@/lib/session";
import { daysAgo } from "@/lib/dates";
import { getDict } from "@/i18n";
import { Card, PageHeader } from "@/components/ui";
import { PortadaRutina } from "@/components/PortadaRutina";
import { NewRoutineSheet } from "./NewRoutineSheet";

export const dynamic = "force-dynamic";

export default async function RutinasPage() {
  const userId = await requireUserId();
  const myRoutines = await getRoutineSummaries(userId);
  const t = await getDict();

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

      {myRoutines.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-2 text-muted">
            <Dumbbell className="h-6 w-6" />
          </div>
          <p className="text-[15px] text-muted">{t.rutinas.lista.vacio}</p>
        </Card>
      ) : (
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
    </div>
  );
}
