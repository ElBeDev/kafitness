import Link from "next/link";
import { ExternalLink, Pencil, Plus, Search } from "lucide-react";
import { borrarRecetaEnPanel } from "@/app/recetas/actions";
import { getDict } from "@/i18n";
import { requireCoach } from "@/lib/coach";
import { fmtDate } from "@/lib/dates";
import { CATEGORIAS, categoriaDe, fotoDeReceta, portadaDeCategoria } from "@/lib/recetas";
import { todasLasRecetas } from "@/server/recetas";
import { Confirmar } from "../Confirmar";
import { Filtros } from "../Filtros";
import { botonChico, botonIcono, botonPrimario, Cabecera, campo, Tabla, td, th, Vacio } from "../ui";

export const dynamic = "force-dynamic";

/** Todas las recetas del coach en una tabla (docs/app/plan-panel-app.md, fase 2). */
export default async function PanelRecetas({ searchParams }: PageProps<"/panel/recetas">) {
  const coachId = await requireCoach();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const categoria = typeof sp.categoria === "string" && categoriaDe(sp.categoria) ? sp.categoria : "";
  const t = await getDict();
  const p = t.panel.recetas;
  const recetas = await todasLasRecetas(coachId, { q, category: categoria });
  const filtrando = Boolean(q || categoria);

  return (
    <>
      <Cabecera titulo={p.titulo} ayuda={p.ayuda}>
        <Link href={categoria ? `/panel/recetas/nueva?categoria=${categoria}` : "/panel/recetas/nueva"} className={botonPrimario}>
          <Plus className="h-4 w-4" />
          {p.nueva}
        </Link>
      </Cabecera>

      <Filtros ruta="/panel/recetas">
        <label className="relative flex-1 sm:max-w-xs">
          <span className="sr-only">{p.buscar}</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input name="q" type="search" defaultValue={q} placeholder={p.buscar} className={`${campo} pl-10`} />
        </label>
        <label className="sm:w-60">
          <span className="sr-only">{p.categoria}</span>
          <select name="categoria" defaultValue={categoria} className={campo}>
            <option value="">{`${p.categoria}: ${t.panel.comun.todas.toLowerCase()}`}</option>
            {CATEGORIAS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {t.recetas.categorias[c.slug]}
              </option>
            ))}
          </select>
        </label>
        <p className="text-[14px] text-muted sm:ml-auto sm:self-center">{p.cuantas(recetas.length)}</p>
      </Filtros>

      {recetas.length === 0 ? (
        <Vacio>
          {filtrando ? p.sinResultados : p.vacio}
          {filtrando && (
            <Link href="/panel/recetas" className="mt-3 block font-semibold text-accent hover:underline">
              {t.panel.comun.limpiar}
            </Link>
          )}
        </Vacio>
      ) : (
        <Tabla>
          <thead>
            <tr>
              <th className={th}>{p.col.receta}</th>
              <th className={th}>{p.col.categoria}</th>
              <th className={th}>{p.col.tiempo}</th>
              <th className={th}>{p.col.porciones}</th>
              <th className={th}>{p.col.cambio}</th>
              <th className={`${th} text-right`}>{t.panel.comun.acciones}</th>
            </tr>
          </thead>
          <tbody>
            {recetas.map((r) => (
              <tr key={r.id} className="transition hover:bg-surface-2/60 [&:last-child>td]:border-b-0">
                <td className={`${td} w-[38%] min-w-[260px]`}>
                  <Link href={`/panel/recetas/${r.id}`} className="flex items-center gap-3 font-semibold hover:text-accent">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={fotoDeReceta(r.id, r.photoUpdatedAt) ?? portadaDeCategoria(r.category)}
                      alt=""
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <span className="min-w-0">{r.title}</span>
                  </Link>
                </td>
                <td className={`${td} whitespace-nowrap text-muted`}>{t.recetas.categorias[r.category] ?? r.category}</td>
                <td className={`${td} whitespace-nowrap text-muted`}>{r.minutes ? t.recetas.minutos(r.minutes) : "—"}</td>
                <td className={`${td} whitespace-nowrap text-muted`}>{r.servings ?? "—"}</td>
                <td className={`${td} whitespace-nowrap text-muted`}>{fmtDate(r.updatedAt, { day: "numeric", month: "short" }, t.comun.intl)}</td>
                <td className={`${td} whitespace-nowrap`}>
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/recetas/receta/${r.id}`} aria-label={t.panel.comun.verEnLaApp} title={t.panel.comun.verEnLaApp} className={botonIcono}>
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                    <Link href={`/panel/recetas/${r.id}`} className={botonChico}>
                      <Pencil className="h-3.5 w-3.5" />
                      {t.panel.comun.editar}
                    </Link>
                    <Confirmar icono texto={t.recetas.borrar} pregunta={p.borrarPregunta(r.title)} si={p.borrarSi} accion={borrarRecetaEnPanel.bind(null, r.id)} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Tabla>
      )}
    </>
  );
}
