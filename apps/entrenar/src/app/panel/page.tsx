import Link from "next/link";
import { ArrowUpRight, CircleAlert, Dumbbell, LayoutGrid, Plus, Trophy, UserPlus, Users, Utensils } from "lucide-react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { getAllChallenges, getMemberStatuses, INACTIVE_DAYS } from "@/db/gym";
import { getRoutineSummaries } from "@/db/queries";
import { users } from "@/db/schema";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { todayYmd } from "@/lib/dates";
import { alumnosDe } from "@/server/acceso";
import { resumenDelCatalogo } from "@/server/ejercicios";
import { contarPorCategoria } from "@/server/recetas";
import { solicitudesDe } from "@/server/vinculos";
import { Cabecera, Caja } from "./ui";

export const dynamic = "force-dynamic";

/** Inicio del panel: los números de un vistazo y lo que está esperando. */
export default async function PanelInicio() {
  const coachId = await requireCoach();
  const t = await getDict();
  const p = t.panel.inicio;

  const ids = await alumnosDe(coachId);
  const [yo, alumnos, solicitudes, porCategoria, catalogo, rutinas, desafios] = await Promise.all([
    db.select({ displayName: users.displayName, username: users.username }).from(users).where(eq(users.id, coachId)),
    getMemberStatuses(ids),
    solicitudesDe(coachId),
    contarPorCategoria(coachId),
    resumenDelCatalogo(),
    getRoutineSummaries(coachId),
    getAllChallenges(coachId),
  ]);

  const crudo = yo[0]?.displayName?.trim().split(/\s+/)[0] || yo[0]?.username?.split("@")[0] || "";
  const nombre = crudo.charAt(0).toUpperCase() + crudo.slice(1);
  const recetas = Object.values(porCategoria).reduce((a, b) => a + b, 0);
  const sinVenir = alumnos.filter((m) => m.daysSince === null || m.daysSince >= INACTIVE_DAYS).length;
  const hoy = todayYmd();
  const activos = desafios.filter((d) => d.startsOn <= hoy && d.endsOn >= hoy).length;
  const vacios = rutinas.filter((r) => r.exerciseCount === 0).length;

  const tarjetas = [
    { href: "/panel/alumnos", icon: Users, n: alumnos.length, texto: p.tarjetas.alumnos, nota: solicitudes.length ? p.solicitudesCorto(solicitudes.length) : null },
    { href: "/panel/recetas", icon: Utensils, n: recetas, texto: p.tarjetas.recetas, nota: null },
    { href: "/panel/ejercicios", icon: Dumbbell, n: catalogo.total, texto: p.tarjetas.ejercicios, nota: catalogo.ocultos ? p.ocultos(catalogo.ocultos) : null },
    { href: "/panel/programas", icon: LayoutGrid, n: rutinas.length, texto: p.tarjetas.programas, nota: null },
    { href: "/panel/desafios", icon: Trophy, n: activos, texto: p.tarjetas.desafios, nota: null },
  ];

  const pendientes = [
    solicitudes.length > 0 && { href: "/panel/alumnos", texto: p.solicitudes(solicitudes.length) },
    sinVenir > 0 && { href: "/panel/alumnos", texto: p.sinVenir(sinVenir, INACTIVE_DAYS) },
    alumnos.length === 0 && { href: "/panel/alumnos", texto: p.sinAlumnos },
    recetas === 0 && { href: "/panel/recetas/nueva", texto: p.sinRecetas },
    vacios > 0 && { href: "/panel/programas", texto: p.programasVacios(vacios) },
  ].filter((x): x is { href: string; texto: string } => Boolean(x));

  const accesos = [
    { href: "/panel/recetas/nueva", icon: Plus, texto: p.nuevaReceta },
    { href: "/panel/ejercicios/nuevo", icon: Plus, texto: p.nuevoEjercicio },
    { href: "/panel/desafios", icon: Trophy, texto: p.nuevoDesafio },
    { href: "/panel/alumnos", icon: UserPlus, texto: p.invitar },
  ];

  return (
    <>
      <Cabecera titulo={p.titulo(nombre)} ayuda={p.ayuda} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {tarjetas.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.href} href={c.href} className="group rounded-card border border-border bg-surface p-4 transition hover:border-accent">
              <div className="flex items-center justify-between text-muted">
                <Icon className="h-5 w-5" />
                <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
              </div>
              <p className="mt-4 font-display text-[34px] leading-none tracking-[-0.02em]">{c.n}</p>
              <p className="mt-1.5 text-[14px] font-semibold">{c.texto}</p>
              {c.nota && <p className="mt-0.5 text-[13px] font-semibold text-accent">{c.nota}</p>}
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="label mb-3 text-muted">{p.paraHacer}</h2>
          <Caja>
            {pendientes.length === 0 ? (
              <p className="p-5 text-[15px] text-muted">{p.alDia}</p>
            ) : (
              <ul className="divide-y divide-border">
                {pendientes.map((x) => (
                  <li key={x.texto}>
                    <Link href={x.href} className="flex items-center gap-3 px-4 py-3.5 text-[15px] font-medium transition hover:bg-surface-2">
                      <CircleAlert className="h-5 w-5 shrink-0 text-accent" />
                      <span className="min-w-0 flex-1">{x.texto}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-faint" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Caja>
        </section>

        <section>
          <h2 className="label mb-3 text-muted">{p.accesos}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {accesos.map((a) => {
              const Icon = a.icon;
              return (
                <Link
                  key={a.texto}
                  href={a.href}
                  className="flex items-center gap-3 rounded-card border border-border bg-surface px-4 py-3.5 text-[15px] font-semibold transition hover:border-accent"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  {a.texto}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
