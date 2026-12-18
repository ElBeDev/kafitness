import type { Metadata } from "next";
import { requireCoach } from "@/lib/coach";
import { getDict } from "@/i18n";
import { getActor } from "@/server/acceso";
import { solicitudesDe } from "@/server/vinculos";
import { Menu } from "./Menu";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return { title: t.panel.nombre, robots: { index: false } };
}

/**
 * El panel de la app (docs/app/plan-panel-app.md). Sólo para el coach. Este
 * chequeo es para el marco: cada página y cada acción vuelve a preguntar, porque
 * al navegar dentro del panel el marco no se arma de nuevo.
 */
export default async function PanelLayout({ children }: LayoutProps<"/panel">) {
  const coachId = await requireCoach();
  const [actor, solicitudes] = await Promise.all([getActor(coachId), solicitudesDe(coachId)]);
  return (
    <div className="flex min-h-dvh flex-1 flex-col lg:flex-row">
      <Menu admin={Boolean(actor?.isAdmin)} solicitudes={solicitudes.length} />
      <div className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </div>
    </div>
  );
}
