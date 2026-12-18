import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Las piezas del panel (docs/app/plan-panel-app.md): el mismo diseño de la app,
 * pero pensado para una pantalla ancha. Sin estado: sirven en el servidor.
 */

/** Campo de formulario del panel: más bajo que el de la app, que es para el dedo. */
export const campo =
  "h-11 w-full rounded-lg border border-border bg-surface px-3.5 text-[15px] text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25";

export const area =
  "w-full rounded-lg border border-border bg-surface px-3.5 py-3 text-[15px] leading-relaxed text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/25";

export const botonPrimario =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-[14px] font-bold text-primary-foreground transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50";

export const botonSecundario =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 text-[14px] font-semibold text-foreground transition hover:bg-surface-2 active:scale-[0.98] disabled:opacity-50";

export const botonChico =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-border bg-surface px-3.5 text-[13px] font-semibold text-foreground transition hover:bg-surface-2 active:scale-[0.98] disabled:opacity-50";

export const botonIcono =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:bg-surface-2 active:scale-[0.98]";

/** Título de la sección, con su explicación y las acciones a la derecha. */
export function Cabecera({
  titulo,
  ayuda,
  volver,
  children,
}: {
  titulo: string;
  ayuda?: string;
  volver?: { href: string; texto: string };
  children?: ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {volver && (
          <Link href={volver.href} className="mb-2 inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:underline">
            ← {volver.texto}
          </Link>
        )}
        <h1 className="text-balance text-[28px] leading-[1.1] tracking-[-0.02em] [overflow-wrap:anywhere] lg:text-[34px]">{titulo}</h1>
        {ayuda && <p className="mt-1.5 max-w-2xl text-[15px] text-muted">{ayuda}</p>}
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

/** Caja blanca con borde: el contenedor de todo en el panel. */
export function Caja({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card border border-border bg-surface ${className}`}>{children}</div>;
}

/** Tabla dentro de su caja; en pantallas chicas se desliza de costado. */
export function Tabla({ children }: { children: ReactNode }) {
  return (
    <Caja className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">{children}</table>
    </Caja>
  );
}

export const th = "label whitespace-nowrap border-b border-border px-4 py-3 text-muted";
export const td = "border-b border-border px-4 py-3 align-middle";

/** Marca chica de estado. */
export function Marca({ children, tono = "gris" }: { children: ReactNode; tono?: "gris" | "rosa" | "rojo" | "negro" }) {
  const clase = {
    gris: "bg-surface-2 text-muted",
    rosa: "bg-accent/12 text-accent",
    rojo: "bg-danger/12 text-danger",
    negro: "bg-primary text-primary-foreground",
  }[tono];
  return <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold ${clase}`}>{children}</span>;
}

export function Vacio({ children }: { children: ReactNode }) {
  return <Caja className="px-5 py-10 text-center text-[15px] text-muted">{children}</Caja>;
}

/** Etiqueta de un campo, con su ayuda debajo. */
export function Campo({ etiqueta, ayuda, children, className = "" }: { etiqueta: string; ayuda?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="label text-muted">{etiqueta}</span>
      {children}
      {ayuda && <span className="text-[13px] text-faint">{ayuda}</span>}
    </label>
  );
}

/** Anterior / siguiente, conservando los filtros de la dirección. */
export function Paginas({
  ruta,
  params,
  pagina,
  paginas,
  textos,
}: {
  ruta: string;
  params: Record<string, string | undefined>;
  pagina: number;
  paginas: number;
  textos: { anterior: string; siguiente: string; pagina: (n: number, de: number) => string };
}) {
  if (paginas <= 1) return null;
  const hacia = (n: number) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) q.set(k, v);
    if (n > 1) q.set("pagina", String(n));
    const s = q.toString();
    return s ? `${ruta}?${s}` : ruta;
  };
  return (
    <nav className="mt-4 flex items-center justify-between gap-3 text-[14px]">
      {pagina > 1 ? (
        <Link href={hacia(pagina - 1)} className={botonChico}>
          ← {textos.anterior}
        </Link>
      ) : (
        <span />
      )}
      <span className="text-muted">{textos.pagina(pagina, paginas)}</span>
      {pagina < paginas ? (
        <Link href={hacia(pagina + 1)} className={botonChico}>
          {textos.siguiente} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
