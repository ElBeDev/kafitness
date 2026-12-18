import Link from "next/link";
import { Eye, EyeOff, Pencil, Plus, Search } from "lucide-react";
import { ExerciseThumb } from "@/components/ExerciseThumb";
import { PendingButton } from "@/components/PendingButton";
import { getDict } from "@/i18n";
import { BODY_PARTS, bodyPartLabel } from "@/lib/body-parts";
import { requireCoach } from "@/lib/coach";
import { equipoLabel } from "@/lib/equipos";
import { equiposDelCatalogo, FILTROS, listarCatalogo, puedeEditarCatalogo, type Filtro } from "@/server/ejercicios";
import { Filtros } from "../Filtros";
import { botonChico, botonIcono, botonPrimario, Cabecera, campo, Marca, Paginas, Tabla, td, th, Vacio } from "../ui";
import { alternarOculto } from "./actions";

export const dynamic = "force-dynamic";

/** El catálogo de ejercicios, para corregirlo (docs/app/plan-panel-app.md, fase 3). */
export default async function PanelEjercicios({ searchParams }: PageProps<"/panel/ejercicios">) {
  const coachId = await requireCoach();
  const sp = await searchParams;
  const uno = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string).trim().slice(0, 80) : "");
  const q = uno("q");
  const zona = BODY_PARTS.some((b) => b.value === uno("zona")) ? uno("zona") : "";
  const equipo = uno("equipo");
  const filtro = (FILTROS as readonly string[]).includes(uno("mostrar")) ? (uno("mostrar") as Filtro) : "todos";
  const pagina = Math.max(1, Number.parseInt(uno("pagina"), 10) || 1);

  const [t, puede, equipos, lista] = await Promise.all([
    getDict(),
    puedeEditarCatalogo(coachId),
    equiposDelCatalogo(),
    listarCatalogo({ q, bodyPart: zona, equipment: equipo, filtro, pagina }),
  ]);
  const p = t.panel.ejercicios;
  const params = { q, zona, equipo, mostrar: filtro === "todos" ? "" : filtro };
  const filtrando = Boolean(q || zona || equipo || filtro !== "todos");
  // Para volver de la edición a esta misma página de resultados.
  const aca = new URLSearchParams(Object.entries({ ...params, pagina: lista.pagina > 1 ? String(lista.pagina) : "" }).filter(([, v]) => v)).toString();
  const editar = (id: string) => `/panel/ejercicios/${id}${aca ? `?de=${encodeURIComponent(aca)}` : ""}`;

  return (
    <>
      <Cabecera titulo={p.titulo} ayuda={puede ? p.ayuda : p.soloLectura}>
        {puede && (
          <Link href="/panel/ejercicios/nuevo" className={botonPrimario}>
            <Plus className="h-4 w-4" />
            {p.nuevo}
          </Link>
        )}
      </Cabecera>

      <Filtros ruta="/panel/ejercicios">
        <label className="relative flex-1 sm:min-w-56">
          <span className="sr-only">{p.buscar}</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input name="q" type="search" defaultValue={q} placeholder={p.buscar} className={`${campo} pl-10`} />
        </label>
        <label className="sm:w-44">
          <span className="sr-only">{p.zona}</span>
          <select name="zona" defaultValue={zona} className={campo}>
            <option value="">{`${p.zona}: ${t.panel.comun.todas.toLowerCase()}`}</option>
            {BODY_PARTS.map((b) => (
              <option key={b.value} value={b.value}>
                {bodyPartLabel(b.value, t)}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:w-48">
          <span className="sr-only">{p.equipo}</span>
          <select name="equipo" defaultValue={equipos.includes(equipo) ? equipo : ""} className={campo}>
            <option value="">{`${p.equipo}: ${t.panel.comun.todos.toLowerCase()}`}</option>
            {equipos
              .map((e) => ({ valor: e, nombre: equipoLabel(e, t) }))
              .sort((a, b) => a.nombre.localeCompare(b.nombre))
              .map((e) => (
                <option key={e.valor} value={e.valor}>
                  {e.nombre}
                </option>
              ))}
          </select>
        </label>
        <label className="sm:w-60">
          <span className="sr-only">{p.mostrar}</span>
          <select name="mostrar" defaultValue={filtro === "todos" ? "" : filtro} className={campo}>
            {FILTROS.map((f) => (
              <option key={f} value={f === "todos" ? "" : f}>
                {f === "todos" ? `${p.mostrar}: ${p.filtros.todos.toLowerCase()}` : p.filtros[f]}
              </option>
            ))}
          </select>
        </label>
      </Filtros>

      <p className="mb-3 text-[14px] text-muted">
        {p.cuantos(lista.total)}
        {filtrando && (
          <>
            {" · "}
            <Link href="/panel/ejercicios" className="font-semibold text-accent hover:underline">
              {t.panel.comun.limpiar}
            </Link>
          </>
        )}
      </p>

      {lista.filas.length === 0 ? (
        <Vacio>{p.sinResultados}</Vacio>
      ) : (
        <Tabla>
          <thead>
            <tr>
              <th className={th}>{p.col.ejercicio}</th>
              <th className={th}>{p.col.zonaYEquipo}</th>
              <th className={th}>{p.col.medida}</th>
              <th className={th}>{p.col.estado}</th>
              <th className={`${th} text-right`}>{t.panel.comun.acciones}</th>
            </tr>
          </thead>
          <tbody>
            {lista.filas.map((e) => (
              <tr key={e.id} className={`transition hover:bg-surface-2/60 [&:last-child>td]:border-b-0 ${e.hidden ? "opacity-60" : ""}`}>
                <td className={`${td} w-[36%] min-w-[260px]`}>
                  <Link href={editar(e.id)} className="flex items-center gap-3 hover:text-accent">
                    <ExerciseThumb src={e.gifUrl} alt="" className="h-12 w-12 shrink-0 rounded-lg" aire={!e.conFoto} />
                    <span className="min-w-0">
                      <span className="block font-semibold first-letter:uppercase">{e.nameEs ?? e.name}</span>
                      {e.nameEs && !e.propio && <span className="block text-[12px] text-faint">{e.name}</span>}
                    </span>
                  </Link>
                </td>
                <td className={`${td} whitespace-nowrap`}>
                  <span className="block text-muted">{bodyPartLabel(e.bodyPart, t) || "—"}</span>
                  {e.equipment && <span className="block text-[12px] text-faint">{equipoLabel(e.equipment, t)}</span>}
                </td>
                <td className={`${td} whitespace-nowrap text-muted`}>{p.medidas[e.measure] ?? e.measure}</td>
                <td className={td}>
                  <div className="flex flex-wrap gap-1.5">
                    {e.hidden && <Marca tono="negro">{p.estados.oculto}</Marca>}
                    {e.propio && <Marca tono="rosa">{p.estados.propio}</Marca>}
                    {e.conFoto && <Marca tono="rosa">{p.estados.conFoto}</Marca>}
                    {!e.conEs && !e.propio && <Marca>{p.estados.sinEs}</Marca>}
                  </div>
                </td>
                <td className={`${td} whitespace-nowrap`}>
                  <div className="flex items-center justify-end gap-2">
                    {puede && (
                      <form action={alternarOculto.bind(null, e.id, !e.hidden)}>
                        <PendingButton className={botonIcono} aria-label={e.hidden ? p.mostrarDeNuevo : p.ocultar} title={e.hidden ? p.mostrarDeNuevo : p.ocultar} pendingLabel="">
                          {e.hidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        </PendingButton>
                      </form>
                    )}
                    <Link href={editar(e.id)} className={botonChico}>
                      <Pencil className="h-3.5 w-3.5" />
                      {t.panel.comun.editar}
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}

      <Paginas ruta="/panel/ejercicios" params={params} pagina={lista.pagina} paginas={lista.paginas} textos={t.panel.comun} />
    </>
  );
}
