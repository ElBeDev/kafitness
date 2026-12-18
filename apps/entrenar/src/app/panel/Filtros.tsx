"use client";

import Form from "next/form";
import type { ReactNode } from "react";

/**
 * Los filtros de una tabla: van a la dirección (`?q=…&categoria=…`), así el
 * resultado se puede compartir y el botón de atrás funciona. Los desplegables
 * filtran al elegir; el buscador, al dar Enter.
 */
export function Filtros({ ruta, children }: { ruta: string; children: ReactNode }) {
  return (
    <Form
      action={ruta}
      className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
      onChange={(e) => {
        if (e.target instanceof HTMLSelectElement) e.currentTarget.requestSubmit();
      }}
    >
      {children}
    </Form>
  );
}
