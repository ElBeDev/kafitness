"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Las direcciones del panel (docs/app/plan-panel-app.md). */
export const esDelPanel = (pathname: string) => pathname === "/panel" || pathname.startsWith("/panel/");

/**
 * El marco de cada pantalla. La app es una columna del ancho de un teléfono, con
 * lugar abajo para la barra; el panel ocupa toda la pantalla y trae su menú.
 */
export function Marco({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (esDelPanel(pathname)) return <main className="flex flex-1 flex-col">{children}</main>;
  return <main className="mx-auto w-full max-w-md flex-1 px-5 pb-32 pt-4">{children}</main>;
}
