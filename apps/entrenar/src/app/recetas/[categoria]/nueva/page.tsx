import { notFound, redirect } from "next/navigation";
import { getDict } from "@/i18n";
import { categoriaDe } from "@/lib/recetas";
import { requireUserId } from "@/lib/session";
import { esCoach } from "@/server/acceso";
import { PageHeader } from "@/components/ui";
import { RecetaForm } from "../../RecetaForm";

export const dynamic = "force-dynamic";

export default async function NuevaRecetaPage({ params }: PageProps<"/recetas/[categoria]/nueva">) {
  const { categoria } = await params;
  if (!categoriaDe(categoria)) notFound();
  const userId = await requireUserId();
  if (!(await esCoach(userId))) redirect(`/recetas/${categoria}`);
  const t = await getDict();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.recetas.form.nueva} backHref={`/recetas/${categoria}`} />
      <RecetaForm categoria={categoria} />
    </div>
  );
}
