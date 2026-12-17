import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Pencil, Trash2, Users } from "lucide-react";
import { getDict } from "@/i18n";
import { bandaDeCategoria, fotoDeReceta, renglones } from "@/lib/recetas";
import { requireUserId } from "@/lib/session";
import { recetaPara } from "@/server/recetas";
import { Card, PageHeader, SectionTitle } from "@/components/ui";
import { borrarReceta } from "../../actions";

export const dynamic = "force-dynamic";

export default async function RecetaPage({ params }: PageProps<"/recetas/receta/[id]">) {
  const { id } = await params;
  const userId = await requireUserId();
  const receta = await recetaPara(userId, id);
  if (!receta) notFound();
  const t = await getDict();
  const r = t.recetas;
  const esSuya = receta.coachId === userId;
  const ingredientes = renglones(receta.ingredients);
  const pasos = renglones(receta.steps);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={receta.title} backHref={`/recetas/${receta.category}`} entero />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fotoDeReceta(receta.id, receta.photoUpdatedAt) ?? bandaDeCategoria(receta.category)}
        alt=""
        className="-mt-2 aspect-[4/3] w-full rounded-card object-cover"
      />

      <div className="flex flex-wrap gap-2 text-[14px] font-semibold">
        <span className="rounded-full bg-accent/12 px-3 py-1.5 text-accent">{r.categorias[receta.category]}</span>
        {receta.minutes && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5">
            <Clock className="h-4 w-4" />
            {r.minutos(receta.minutes)}
          </span>
        )}
        {receta.servings && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5">
            <Users className="h-4 w-4" />
            {r.porciones(receta.servings)}
          </span>
        )}
      </div>

      {ingredientes.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionTitle>{r.ingredientes}</SectionTitle>
          <Card className="p-4">
            <ul className="flex flex-col gap-2.5 text-[16px]">
              {ingredientes.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </section>
      )}

      {pasos.length > 0 && (
        <section className="flex flex-col gap-3">
          <SectionTitle>{r.preparacion}</SectionTitle>
          <ol className="flex flex-col gap-4">
            {pasos.map((paso, i) => (
              <li key={i} className="flex gap-3 text-[16px] leading-relaxed">
                <span className="font-display text-[22px] leading-none text-accent">{i + 1}</span>
                <span className="pt-0.5">{paso}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {receta.note && (
        <section className="flex flex-col gap-3">
          <SectionTitle>{r.nota}</SectionTitle>
          <p className="rounded-card bg-surface-2 px-4 py-3 text-[15px] text-muted">{receta.note}</p>
        </section>
      )}

      {esSuya && (
        <div className="flex flex-col gap-3 border-t border-border pt-5">
          <Link
            href={`/recetas/receta/${receta.id}/editar`}
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-surface-2 text-[15px] font-semibold transition active:scale-[0.98]"
          >
            <Pencil className="h-4 w-4" />
            {r.editar}
          </Link>
          {/* Borrar pide un segundo toque: el primero sólo abre la confirmación. */}
          <details className="group">
            <summary className="flex h-12 cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-border text-[15px] font-semibold text-danger [&::-webkit-details-marker]:hidden">
              <Trash2 className="h-4 w-4" />
              {r.borrar}
            </summary>
            <form action={borrarReceta.bind(null, receta.id)} className="mt-3">
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center rounded-full bg-danger-solid text-[15px] font-semibold text-white transition active:scale-[0.98]"
              >
                {r.borrarConfirmar}
              </button>
            </form>
          </details>
        </div>
      )}
    </div>
  );
}
