import { Plus } from "lucide-react";
import { createChallenge, deleteChallenge } from "@/app/coach/actions";
import { PendingButton } from "@/components/PendingButton";
import { getAllChallenges, isMetric, METRICS } from "@/db/gym";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { addDaysYmd, todayYmd } from "@/lib/dates";
import { fmtMetricText } from "@/lib/metric-format";
import { Confirmar } from "../Confirmar";
import { botonPrimario, Cabecera, Caja, Campo, campo, Marca, Tabla, td, th, Vacio } from "../ui";

export const dynamic = "force-dynamic";

/** Alta y baja de los desafíos del grupo (docs/app/coach-y-grupo.md). */
export default async function PanelDesafios({ searchParams }: PageProps<"/panel/desafios">) {
  const coachId = await requireCoach();
  const { error } = await searchParams;
  const t = await getDict();
  const r = t.admin.retos;
  const todos = await getAllChallenges(coachId);
  const hoy = todayYmd();
  const rango = (a: string, b: string) =>
    new Intl.DateTimeFormat(t.comun.intl, { day: "numeric", month: "short", timeZone: "UTC" }).formatRange(
      new Date(`${a}T00:00:00Z`),
      new Date(`${b}T00:00:00Z`),
    );

  return (
    <>
      <Cabecera titulo={t.panel.desafios.titulo} ayuda={t.panel.desafios.ayuda} />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start">
        <Caja className="p-5">
          <h2 className="mb-4 text-[17px] leading-tight">{r.nuevo}</h2>
          {error === "fechas" && (
            <p role="alert" className="mb-4 rounded-lg bg-danger/10 px-4 py-3 text-[14px] font-semibold text-danger">
              {r.errorFechas}
            </p>
          )}
          <form action={createChallenge} className="flex flex-col gap-4">
            <Campo etiqueta={r.nombre}>
              <input name="title" required maxLength={80} placeholder={r.nombrePlaceholder} className={campo} />
            </Campo>
            <Campo etiqueta={r.metrica}>
              <select name="metric" defaultValue="days" className={campo}>
                {METRICS.map((m) => (
                  <option key={m} value={m}>
                    {t.retos.metricasLargas[m]}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo etiqueta={r.meta} ayuda={r.metaAyuda}>
              <input name="goal" type="number" min={1} inputMode="numeric" className={campo} />
            </Campo>
            <div className="grid grid-cols-2 gap-3">
              <Campo etiqueta={r.desde} className="min-w-0">
                <input name="startsOn" type="date" required defaultValue={hoy} className={`${campo} min-w-0`} />
              </Campo>
              <Campo etiqueta={r.hasta} className="min-w-0">
                <input name="endsOn" type="date" required defaultValue={addDaysYmd(hoy, 29)} className={`${campo} min-w-0`} />
              </Campo>
            </div>
            <PendingButton className={`${botonPrimario} mt-1 w-full`}>
              <Plus className="h-4 w-4" />
              {r.crear}
            </PendingButton>
          </form>
        </Caja>

        <section className="min-w-0">
          {todos.length === 0 ? (
            <Vacio>{r.sinRetos}</Vacio>
          ) : (
            <Tabla>
              <thead>
                <tr>
                  <th className={th}>{r.nombre}</th>
                  <th className={th}>{r.metrica}</th>
                  <th className={th}>
                    {r.desde} – {r.hasta}
                  </th>
                  <th className={`${th} text-right`}>{t.panel.comun.acciones}</th>
                </tr>
              </thead>
              <tbody>
                {todos.map((c) => {
                  const activo = c.startsOn <= hoy && c.endsOn >= hoy;
                  return (
                    <tr key={c.id} className="[&:last-child>td]:border-b-0">
                      <td className={td}>
                        <p className="font-semibold">{c.title}</p>
                        <div className="mt-1">
                          <Marca tono={activo ? "rosa" : "gris"}>{c.endsOn < hoy ? r.terminado : c.startsOn > hoy ? r.proximo : r.activo}</Marca>
                        </div>
                      </td>
                      <td className={`${td} text-muted`}>
                        {t.retos.metricas[c.metric] ?? c.metric}
                        {c.goal !== null && isMetric(c.metric) && ` · ${fmtMetricText(c.metric, c.goal, t)}`}
                      </td>
                      <td className={`${td} whitespace-nowrap text-muted`}>{rango(c.startsOn, c.endsOn)}</td>
                      <td className={td}>
                        <div className="flex justify-end">
                          <Confirmar icono texto={r.borrar} pregunta={t.panel.desafios.borrarPregunta(c.title)} si={t.panel.desafios.borrarSi} accion={deleteChallenge.bind(null, c.id)} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Tabla>
          )}
        </section>
      </div>
    </>
  );
}
