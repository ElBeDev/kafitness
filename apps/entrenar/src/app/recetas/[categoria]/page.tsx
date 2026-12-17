import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Plus } from "lucide-react";
import { getDict } from "@/i18n";
import { bandaDeCategoria, categoriaDe, fotoDeReceta, portadaDeCategoria } from "@/lib/recetas";
import { requireUserId } from "@/lib/session";
import { esCoach } from "@/server/acceso";
import { coachDeRecetas, recetasDe } from "@/server/recetas";
import { Card, GroupedList, PageHeader } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function CategoriaPage({ params }: PageProps<"/recetas/[categoria]">) {
  const { categoria } = await params;
  if (!categoriaDe(categoria)) notFound();
  const userId = await requireUserId();
  const t = await getDict();
  const r = t.recetas;
  const [coach, coachId] = await Promise.all([esCoach(userId), coachDeRecetas(userId)]);
  const lista = coachId ? await recetasDe(coachId, categoria) : [];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={r.categorias[categoria]}
        backHref="/recetas"
        entero
        right={
          coach && (
            <Link
              href={`/recetas/${categoria}/nueva`}
              aria-label={r.agregar}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition active:scale-95"
            >
              <Plus className="h-5 w-5" strokeWidth={2.5} />
            </Link>
          )
        }
      />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bandaDeCategoria(categoria)} alt="" className="-mt-2 aspect-[16/9] w-full rounded-card object-cover" />

      {lista.length === 0 ? (
        <Card className="p-5 text-center text-[15px] text-muted">{coach ? r.vacioCoach : r.vacioAlumna}</Card>
      ) : (
        <GroupedList>
          {lista.map((receta) => (
            <Link
              key={receta.id}
              href={`/recetas/receta/${receta.id}`}
              className="flex items-center gap-3 p-3 transition active:bg-surface-2"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fotoDeReceta(receta.id, receta.photoUpdatedAt) ?? portadaDeCategoria(categoria)}
                alt=""
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-tile object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-[17px] font-semibold leading-snug">{receta.title}</p>
                <p className="text-[13px] text-muted">
                  {[receta.minutes && r.minutos(receta.minutes), receta.servings && r.porciones(receta.servings)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-faint" />
            </Link>
          ))}
        </GroupedList>
      )}
    </div>
  );
}
