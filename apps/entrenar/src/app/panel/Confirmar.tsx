"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { PendingButton } from "@/components/PendingButton";
import { useT } from "@/i18n/client";

/**
 * Botón de borrar que pregunta antes: se abre en su lugar con la pregunta y el
 * botón rojo. `icono` lo deja como un botón redondo, para las filas de una tabla.
 */
export function Confirmar({
  texto,
  pregunta,
  si,
  accion,
  icono = false,
}: {
  texto: string;
  pregunta: string;
  si: string;
  accion: () => Promise<void>;
  icono?: boolean;
}) {
  const t = useT();
  const [abierto, setAbierto] = useState(false);

  if (!abierto) {
    return icono ? (
      <button
        type="button"
        aria-label={texto}
        title={texto}
        onClick={() => setAbierto(true)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-danger transition hover:bg-danger/10"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    ) : (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 text-[14px] font-semibold text-danger transition hover:bg-danger/10"
      >
        <Trash2 className="h-4 w-4" />
        {texto}
      </button>
    );
  }

  return (
    <div className={`flex flex-col gap-2 rounded-lg bg-danger/10 p-3 text-left ${icono ? "w-56 whitespace-normal" : "max-w-md"}`}>
      <p className="text-[13px] font-medium">{pregunta}</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setAbierto(false)}
          className="h-9 flex-1 rounded-full border border-border bg-surface px-3 text-[13px] font-semibold"
        >
          {t.panel.comun.cancelar}
        </button>
        <form action={accion} className="flex-1">
          <PendingButton className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-danger-solid px-3 text-[13px] font-bold text-white disabled:opacity-70">
            {si}
          </PendingButton>
        </form>
      </div>
    </div>
  );
}
