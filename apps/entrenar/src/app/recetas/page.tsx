import Link from "next/link";
import { getDict } from "@/i18n";
import { CATEGORIAS, portadaDeCategoria } from "@/lib/recetas";
import { requireUserId } from "@/lib/session";
import { esCoach } from "@/server/acceso";
import { coachDeRecetas, contarPorCategoria } from "@/server/recetas";
import { PageHeader } from "@/components/ui";

export const dynamic = "force-dynamic";

/** Las categorías de recetas, con las portadas del kit (docs/app/plan-kit-guerreras.md, fase 6). */
export default async function RecetasPage() {
  const userId = await requireUserId();
  const t = await getDict();
  const r = t.recetas;
  const [coach, coachId] = await Promise.all([esCoach(userId), coachDeRecetas(userId)]);
  const cuantas = coachId ? await contarPorCategoria(coachId) : {};

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={r.titulo} subtitle={coach ? r.pistaCoach : r.subtitulo} />

      {!coachId && (
        <p className="rounded-card bg-surface-2 px-4 py-3 text-[14px] text-muted">
          {r.sinCoach}{" "}
          <Link href="/perfil" className="font-semibold text-accent">
            {r.irAPerfil}
          </Link>
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        {CATEGORIAS.map((c) => (
          <Link
            key={c.slug}
            href={`/recetas/${c.slug}`}
            aria-label={r.categorias[c.slug]}
            className="relative block aspect-[4/5] overflow-hidden rounded-card bg-surface-3 transition active:opacity-80"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portadaDeCategoria(c.slug)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            {(cuantas[c.slug] ?? 0) > 0 && (
              <span className="absolute bottom-2 right-2 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#0b0b0b]">
                {r.cuantas(cuantas[c.slug])}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
