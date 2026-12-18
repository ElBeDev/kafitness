import Link from "next/link";
import { MessageCircle } from "lucide-react";
import QRCode from "qrcode";
import { responder } from "@/app/coach/vinculos-actions";
import { Avatar } from "@/components/Avatar";
import { CopyLink } from "@/components/CopyLink";
import { RankBadge } from "@/components/Juego";
import { PendingButton } from "@/components/PendingButton";
import { getRanks } from "@/db/gamificacion";
import { getMemberStatuses, INACTIVE_DAYS, type MemberStatus } from "@/db/gym";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { origen } from "@/lib/origen";
import { alumnosDe } from "@/server/acceso";
import { coachPorId } from "@/server/coaches";
import { solicitudesDe } from "@/server/vinculos";
import { botonChico, Cabecera, Caja, Marca, Tabla, td, th, Vacio } from "../ui";

export const dynamic = "force-dynamic";

/**
 * El grupo del coach (docs/app/coach-y-grupo.md §3): quién pidió entrar, cómo
 * invitar y la tabla de alumnos, con los que dejaron de venir arriba.
 */
export default async function PanelAlumnos() {
  const coachId = await requireCoach();
  const t = await getDict();
  const p = t.panel.alumnos;
  const v = t.vinculos.panel;

  const ids = await alumnosDe(coachId);
  const [alumnos, ranks, coach, solicitudes, base] = await Promise.all([
    getMemberStatuses(ids),
    getRanks(ids),
    coachPorId(coachId),
    solicitudesDe(coachId),
    origen(),
  ]);
  // El QR va negro sobre blanco aun en modo oscuro: los lectores no leen los invertidos.
  const link = coach ? `${base}/unirse/${coach.code}` : null;
  const qr = link ? await QRCode.toString(link, { type: "svg", margin: 1, width: 168 }) : null;
  const whatsapp = link ? `https://wa.me/?text=${encodeURIComponent(v.mensajeWhatsapp(link))}` : null;

  const sinVenir = (m: MemberStatus) => m.daysSince === null || m.daysSince >= INACTIVE_DAYS;
  // Primero quien dejó de venir (más días, más arriba), después quien nunca
  // entrenó, y al final los activos, del más reciente al más viejo.
  const orden = [
    ...alumnos.filter((m) => sinVenir(m) && m.daysSince !== null).sort((a, b) => (b.daysSince ?? 0) - (a.daysSince ?? 0)),
    ...alumnos.filter((m) => m.daysSince === null),
    ...alumnos.filter((m) => !sinVenir(m)).sort((a, b) => (a.daysSince ?? 0) - (b.daysSince ?? 0)),
  ];

  return (
    <>
      <Cabecera titulo={p.titulo} ayuda={p.ayuda} />

      <div className="grid gap-6 2xl:grid-cols-[1fr_360px] 2xl:items-start">
        <div className="flex min-w-0 flex-col gap-6">
          {solicitudes.length > 0 && (
            <section>
              <h2 className="label mb-3 text-accent">{v.solicitudesTitulo}</h2>
              <Caja className="divide-y divide-border">
                {solicitudes.map((s) => (
                  <div key={s.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-semibold capitalize">{s.nombre}</p>
                      {s.username && s.username !== s.nombre && <p className="truncate text-[12px] text-faint">{s.username}</p>}
                    </div>
                    <form action={responder.bind(null, s.id, false)}>
                      <PendingButton className={botonChico}>{v.rechazar}</PendingButton>
                    </form>
                    <form action={responder.bind(null, s.id, true)}>
                      <PendingButton className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-[13px] font-bold text-primary-foreground disabled:opacity-70">
                        {v.aceptar}
                      </PendingButton>
                    </form>
                  </div>
                ))}
              </Caja>
            </section>
          )}

          <section>
            <p className="mb-3 text-[14px] text-muted">{p.cuantas(alumnos.length)}</p>
            {orden.length === 0 ? (
              <Vacio>{v.sinAlumnos}</Vacio>
            ) : (
              <Tabla>
                <thead>
                  <tr>
                    <th className={th}>{p.col.alumno}</th>
                    <th className={th}>{p.col.ultima}</th>
                    <th className={th}>{p.col.mes}</th>
                    <th className={th}>{p.col.rutinas}</th>
                    <th className={`${th} text-right`}>{t.panel.comun.acciones}</th>
                  </tr>
                </thead>
                <tbody>
                  {orden.map((m) => {
                    const rank = ranks.get(m.userId);
                    const alerta = sinVenir(m);
                    return (
                      <tr key={m.userId} className="transition hover:bg-surface-2/60 [&:last-child>td]:border-b-0">
                        <td className={`${td} w-[38%] min-w-[260px]`}>
                          <Link href={`/coach/usuarios/${m.userId}`} className="flex items-center gap-3 hover:text-accent">
                            <Avatar userId={m.userId} name={m.name} updatedAt={m.avatarUpdatedAt} size={40} className={alerta ? "ring-2 ring-danger" : ""} />
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 font-semibold capitalize">
                                <span className="truncate">{m.name}</span>
                                {rank && rank.xp > 0 && <RankBadge rank={rank} size={18} t={t} />}
                              </span>
                              {m.username && m.username !== m.name && <span className="block truncate text-[12px] text-faint">{m.username}</span>}
                            </span>
                          </Link>
                        </td>
                        <td className={`${td} whitespace-nowrap`}>
                          {m.daysSince === null ? (
                            <Marca>{p.nunca}</Marca>
                          ) : alerta ? (
                            <Marca tono="rojo">{t.hoy.ultimaVez(m.daysSince)}</Marca>
                          ) : (
                            <span className="text-muted">{t.hoy.ultimaVez(m.daysSince)}</span>
                          )}
                        </td>
                        <td className={`${td} whitespace-nowrap text-muted`}>
                          {m.last30.days > 0 ? `${p.dias(m.last30.days)} · ${p.series(m.last30.sets)}` : "—"}
                        </td>
                        <td className={`${td} whitespace-nowrap text-muted`}>{m.routineCount}</td>
                        <td className={`${td} whitespace-nowrap text-right`}>
                          <Link href={`/coach/usuarios/${m.userId}`} className={botonChico}>
                            {p.verFicha}
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Tabla>
            )}
          </section>
        </div>

        {coach && link && (
          <Caja className="flex w-full max-w-md flex-col gap-4 p-5">
            <div>
              <h2 className="text-[17px] leading-tight">{v.invitarTitulo}</h2>
              <p className="mt-1 text-[13px] text-muted">{v.invitarAyuda}</p>
            </div>
            <div className="flex items-center gap-4">
              {qr && (
                <div
                  role="img"
                  aria-label={v.qrAlt}
                  className="h-[112px] w-[112px] shrink-0 overflow-hidden rounded-lg border border-border bg-white p-1 [&_svg]:h-full [&_svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: qr }}
                />
              )}
              <div className="min-w-0">
                <p className="label text-muted">{v.tuCodigo}</p>
                <p className="font-display text-[24px] tabular-nums">{coach.code}</p>
              </div>
            </div>
            <p className="break-all rounded-lg bg-surface-2 px-3 py-2 text-[12px] text-muted">{link}</p>
            <div className="flex gap-2">
              <CopyLink url={link} />
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[14px] font-semibold text-white transition active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {v.whatsapp}
                </a>
              )}
            </div>
          </Caja>
        )}
      </div>
    </>
  );
}
