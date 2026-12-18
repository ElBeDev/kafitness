import { BlobDiagnostics } from "@/components/BlobDiagnostics";
import { MirrorGifsButton } from "@/components/MirrorGifsButton";
import { getDict } from "@/i18n";
import { blobConfigured, pendingGifIds } from "@/lib/blob";
import { requireCoach } from "@/lib/coach";
import { getActor } from "@/server/acceso";
import { Cabecera, Caja, Vacio } from "../ui";

export const dynamic = "force-dynamic";
// Cada tanda de copiado baja unos gifs del catálogo externo antes de responder.
export const maxDuration = 30;

/** Lo técnico (`users.is_admin`): el respaldo de las animaciones del catálogo. */
export default async function PanelMantenimiento() {
  const coachId = await requireCoach();
  const [t, actor] = await Promise.all([getDict(), getActor(coachId)]);
  const p = t.panel.mantenimiento;

  if (!actor?.isAdmin) {
    return (
      <>
        <Cabecera titulo={p.titulo} />
        <Vacio>{p.sinPermiso}</Vacio>
      </>
    );
  }

  const pendientes = blobConfigured() ? (await pendingGifIds(coachId)).length : 0;
  return (
    <>
      <Cabecera titulo={p.titulo} ayuda={p.ayuda} />
      <Caja className="flex max-w-2xl flex-col gap-3 p-5">
        <h2 className="text-[17px] leading-tight">{p.gifs}</h2>
        <p className="text-[14px] text-muted">{t.admin.respaldoExplicacion}</p>
        {blobConfigured() ? (
          <MirrorGifsButton pending={pendientes} />
        ) : (
          <p className="rounded-lg bg-warning/12 px-3 py-2 text-[13px] font-semibold text-warning">{t.admin.respaldoSinToken}</p>
        )}
        <BlobDiagnostics />
      </Caja>
    </>
  );
}
