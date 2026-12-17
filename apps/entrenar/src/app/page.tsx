import Link from "next/link";
import { eq } from "drizzle-orm";
import { Play, ChevronRight, Flame, Timer, Check } from "lucide-react";
import { db } from "@/db";
import { users } from "@/db/schema";
import {
  getRoutineSummaries,
  getOpenSession,
  getWeeklyStats,
  getWeeklyRings,
  type RoutineSummary,
} from "@/db/queries";
import { requireUserId } from "@/lib/session";
import { daysAgo, fmtDate, todayWeekday, weekRangeLabel } from "@/lib/dates";
import { fmtKg, fmtNumber } from "@/lib/format";
import { getDict, type Dict } from "@/i18n";
import { Card, GroupedList, PageHeader, SectionTitle } from "@/components/ui";
import { RingTrio, RingLegend, type RingDatum } from "@/components/Rings";
import { MiniaturaRutina, PortadaRutina } from "@/components/PortadaRutina";
import { DiscardSessionButton } from "@/components/DiscardSessionButton";
import { CoachInbox } from "@/components/CoachComments";
import { Avatar } from "@/components/Avatar";
import { RankCard } from "@/components/Juego";
import { getTimeline } from "@/db/timelines";
import { rankFor } from "@/lib/xp";
import { getUnreadComments } from "@/db/gym";
import { startSession } from "./entrenar/actions";

export const dynamic = "force-dynamic";

function timeAgo(date: Date, t: Dict["hoy"]) {
  const minutes = Math.max(1, Math.round((Date.now() - date.getTime()) / 60000));
  if (minutes < 60) return t.haceMinutos(minutes);
  const hours = Math.round(minutes / 60);
  if (hours < 48) return t.haceHoras(hours);
  return t.haceDias(Math.round(hours / 24));
}

export default async function HomePage() {
  const userId = await requireUserId();
  const dict = await getDict();
  const t = dict.hoy;
  const [user] = await db.select().from(users).where(eq(users.id, userId));
  const [myRoutines, openSession, weekly, rings, coachComments, timeline] = await Promise.all([
    getRoutineSummaries(userId),
    getOpenSession(userId),
    getWeeklyStats(userId),
    getWeeklyRings(userId, {
      volumeKg: user?.goalWeeklyVolumeKg ?? 5000,
      sets: user?.goalWeeklySets ?? 60,
      days: user?.goalWeeklyDays ?? 4,
    }),
    getUnreadComments(userId),
    getTimeline(userId),
  ]);

  const today = todayWeekday();
  const crudo = user?.displayName?.trim().split(/\s+/)[0] || user?.username || "";
  const nombre = crudo.charAt(0).toUpperCase() + crudo.slice(1);
  const todayName = t.diaSemana(today);
  const planned = myRoutines.filter((r) => r.days.includes(today));
  const others = myRoutines.filter((r) => !r.days.includes(today));

  const volume = fmtKg(rings.volumeKg, dict.comun.intl);
  const goalVolume = fmtKg(rings.volumeGoal, dict.comun.intl);
  const ringData: RingDatum[] = [
    {
      tone: "load",
      // La unidad va en la etiqueta: "7,200/5,000 kg" no cabe en la leyenda.
      label: t.carga(volume.unit),
      value: rings.volumeKg,
      goal: rings.volumeGoal,
      display: `${volume.value}/${goalVolume.value}`,
    },
    {
      tone: "sets",
      label: t.series,
      value: rings.sets,
      goal: rings.setsGoal,
      display: `${fmtNumber(rings.sets, dict.comun.intl)}/${fmtNumber(rings.setsGoal, dict.comun.intl)}`,
    },
    {
      tone: "days",
      label: t.dias,
      value: rings.days,
      goal: rings.daysGoal,
      display: `${rings.days}/${rings.daysGoal}`,
    },
  ];

  return (
    <div className="flex flex-col gap-7">
      <PageHeader
        eyebrow={fmtDate(new Date(), { weekday: "long", day: "numeric", month: "long" }, dict.comun.intl)}
        title={t.hola(nombre)}
        right={
          <Link href="/perfil" aria-label={t.perfil} className="rounded-full transition active:scale-95">
            <Avatar userId={userId} name={user?.username ?? "?"} updatedAt={user?.avatarUpdatedAt} size={40} />
          </Link>
        }
      />

      {/* La semana a la vista: los días entrenados, en rosa. */}
      <section aria-label={t.tuSemana} className="-mt-2 flex justify-between">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => {
          const hecho = weekly.days.includes(d);
          return (
            <span key={d} className="flex flex-col items-center gap-1.5">
              <span className={`text-[11px] font-bold ${d === today ? "text-foreground" : "text-faint"}`}>
                {dict.rutinas.dias.corto(d)}
              </span>
              <span
                className={`grid h-9 w-9 place-items-center rounded-full ${
                  hecho
                    ? "bg-accent text-accent-foreground"
                    : d === today
                      ? "border-2 border-foreground"
                      : "bg-surface-2"
                }`}
              >
                {hecho && <Check className="h-4 w-4" strokeWidth={3} />}
              </span>
            </span>
          );
        })}
      </section>

      {openSession && (
        <Card className="border-accent/40 p-4">
          <div className="flex items-center gap-3">
            <span className="animate-dot h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
            <p className="label text-accent">{t.enCurso}</p>
            <p className="ml-auto inline-flex items-center gap-1 text-[13px] font-semibold text-muted">
              <Timer className="h-3.5 w-3.5" />
              {timeAgo(openSession.startedAt, t)}
            </p>
          </div>
          <p className="mt-2 truncate font-display text-[22px] font-bold tracking-[-0.02em]">
            {openSession.routineName ?? t.rutinaEliminada}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Link
              href={`/entrenar/${openSession.id}`}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-accent text-[17px] font-semibold text-accent-foreground transition active:scale-[0.98]"
            >
              <Play className="h-4 w-4" fill="currentColor" />
              {t.continuar}
            </Link>
            <DiscardSessionButton sessionId={openSession.id} compact />
          </div>
        </Card>
      )}

      {planned.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionTitle>{t.hoyToca(todayName)}</SectionTitle>
          <div className="flex flex-col gap-3">
            {planned.map((routine) => (
              <TodayCard key={routine.id} routine={routine} t={t} />
            ))}
          </div>
        </section>
      )}

      <Card hero className="p-5">
        <div className="flex items-center gap-5">
          <RingTrio data={ringData} size={148} />
          <RingLegend data={ringData} />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3">
          <p className="text-[13px] text-muted">{weekRangeLabel(new Date(), dict.comun.intl)}</p>
          {weekly.streakWeeks >= 2 ? (
            <p className="inline-flex items-center gap-1 text-[13px] font-semibold text-load">
              <Flame className="h-4 w-4" />
              {t.rachaSemanas(weekly.streakWeeks)}
            </p>
          ) : (
            <p className="text-[13px] font-semibold text-muted">
              {t.porcentajeMetas(Math.round(Math.min(rings.overall, 9.99) * 100))}
            </p>
          )}
        </div>
      </Card>

      <RankCard rank={rankFor(timeline.totalXp)} t={dict} href="/perfil#logros" />

      <CoachInbox comments={coachComments} t={dict} />

      {myRoutines.length === 0 ? (
        <section className="flex flex-col gap-3">
          <SectionTitle>{t.tusRutinas}</SectionTitle>
          <Card className="overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marca/fotos/patada.webp" alt="" className="aspect-[16/9] w-full object-cover object-[center_35%]" />
            <div className="flex flex-col items-start gap-3 p-4">
              <p className="text-[15px] text-muted">{t.sinRutinas}</p>
              <Link
                href="/rutinas"
                className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-[15px] font-bold uppercase text-accent-foreground"
              >
                {t.verProgramas}
              </Link>
            </div>
          </Card>
        </section>
      ) : (
        <>
          {others.length > 0 && (
            <section className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <SectionTitle>{planned.length > 0 ? t.otrasRutinas : t.tusRutinas}</SectionTitle>
                <Link href="/rutinas" className="text-[13px] font-semibold text-accent">
                  {t.verTodas}
                </Link>
              </div>
              <GroupedList>
                {others.map((routine) => (
                  <Link
                    key={routine.id}
                    href={`/rutinas/${routine.id}`}
                    className="flex items-center gap-3 p-3 transition active:bg-surface-2"
                  >
                    <MiniaturaRutina rutina={routine} className="h-12 w-12 shrink-0 rounded-tile" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[17px] font-semibold">{routine.name}</p>
                      <p className="text-[13px] text-muted">
                        {t.ejerciciosYSeries(routine.exerciseCount, routine.totalSets)}
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 shrink-0 text-faint" />
                  </Link>
                ))}
              </GroupedList>
            </section>
          )}
        </>
      )}
    </div>
  );
}

/** Tarjeta grande de la rutina del día, con su foto: el CTA principal de la pantalla. */
function TodayCard({ routine, t }: { routine: RoutineSummary; t: Dict["hoy"] }) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/rutinas/${routine.id}`} className="block">
        <PortadaRutina rutina={routine} banda className="aspect-[16/9]" />
      </Link>
      <div className="flex items-center gap-3 p-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-muted">
            {t.ejerciciosYSeries(routine.exerciseCount, routine.totalSets)}
          </p>
          <p className="text-[13px] text-faint">
            {t.ultimaVez(routine.lastDoneAt ? daysAgo(routine.lastDoneAt) : null)}
          </p>
        </div>
        <form action={startSession.bind(null, routine.id)}>
          <button
            type="submit"
            aria-label={t.empezarRutina(routine.name)}
            disabled={routine.exerciseCount === 0}
            className="flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-[15px] font-bold uppercase text-accent-foreground transition active:scale-95 disabled:opacity-30"
          >
            <Play className="h-4 w-4" fill="currentColor" />
            {t.empezar}
          </button>
        </form>
      </div>
    </Card>
  );
}
