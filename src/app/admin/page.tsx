import { requireOwner } from "@/lib/coach";
import { getDict } from "@/i18n";
import { blobConfigured, pendingGifIds } from "@/lib/blob";
import { Card, PageHeader } from "@/components/ui";
import { MirrorGifsButton } from "@/components/MirrorGifsButton";
import { BlobDiagnostics } from "@/components/BlobDiagnostics";

export const dynamic = "force-dynamic";
// Cada tanda de copiado baja unos gifs de ExerciseDB antes de responder.
export const maxDuration = 30;

/**
 * Mantenimiento técnico (`users.is_admin`): el respaldo de los gifs del
 * catálogo. No da acceso a los datos de nadie; los alumnos se ven en /coach.
 */
export default async function AdminPage() {
  const adminId = await requireOwner();
  const t = await getDict();
  const pendingGifs = blobConfigured() ? (await pendingGifIds(adminId)).length : 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t.admin.mantenimiento} backHref="/perfil" />
      <Card className="flex flex-col gap-3 p-4">
        <p className="text-[13px] text-muted">{t.admin.respaldoExplicacion}</p>
        {blobConfigured() ? (
          <MirrorGifsButton pending={pendingGifs} />
        ) : (
          <p className="rounded-xl bg-warning/12 px-3 py-2 text-[13px] font-semibold text-warning">
            {t.admin.respaldoSinToken}
          </p>
        )}
        <BlobDiagnostics />
      </Card>
    </div>
  );
}
