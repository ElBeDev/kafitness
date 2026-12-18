"use client";

import { usePathname } from "next/navigation";
import { esDelPanel } from "@/components/Marco";

/**
 * Lo que se ve en cuanto tocas algo, mientras el servidor arma la pantalla
 * (docs/PLAN.md, notas de infra, 2026-10-15). Sin esto, Next no muestra nada
 * ni precarga las páginas dinámicas: el botón parecía no responder. La barra
 * de abajo vive en el layout y sigue funcionando mientras carga.
 */
export default function Loading() {
  const pathname = usePathname();
  const bloque = "animate-pulse rounded-card bg-surface-2";
  // Entrando al panel: su forma (menú negro y contenido ancho), no la del teléfono.
  if (esDelPanel(pathname)) {
    return (
      <div className="flex min-h-dvh flex-1 flex-col lg:flex-row" aria-busy="true" aria-live="polite">
        <div className="h-[104px] shrink-0 bg-[#0b0b0b] lg:h-dvh lg:w-60" />
        <div className="flex flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <div className="h-9 w-56 animate-pulse rounded-lg bg-surface-2" />
          <div className={`h-96 ${bloque}`} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-live="polite">
      <div className="flex flex-col gap-2 pt-11">
        <div className="h-9 w-2/3 animate-pulse rounded-xl bg-surface-2" />
        <div className="h-4 w-1/2 animate-pulse rounded-lg bg-surface-2" />
      </div>
      <div className={`h-40 ${bloque}`} />
      <div className="grid grid-cols-2 gap-3">
        <div className={`h-24 ${bloque}`} />
        <div className={`h-24 ${bloque}`} />
      </div>
      <div className={`h-56 ${bloque}`} />
    </div>
  );
}
