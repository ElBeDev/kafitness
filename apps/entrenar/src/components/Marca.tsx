import { MARCA } from "@/lib/marca";
import type { Dict } from "@/i18n";

/** «Karin Schröder» como en la barra de la web: en la letra de los titulares. */
export function Firma({ className = "" }: { className?: string }) {
  return <span className={`font-display tracking-[-0.03em] ${className}`}>{MARCA.coach}</span>;
}

/**
 * La portada de la web en chico, para las pantallas de entrada: la foto de
 * Karin fundida con el fondo y el título encima, en tinta (docs/marca.md §3).
 * `compacta` es la versión baja, para cuando el formulario es lo importante.
 */
export function Portada({
  t,
  titulo,
  destacado,
  compacta = false,
}: {
  t: Dict;
  titulo: string;
  /** El final del título, en su propio renglón. */
  destacado?: string;
  compacta?: boolean;
}) {
  return (
    <header className={`relative -mx-5 -mt-4 flex items-end overflow-hidden ${compacta ? "min-h-[300px]" : "min-h-[540px]"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/marca/karin.jpg"
        alt={t.acceso.portada.foto}
        width={558}
        height={745}
        className={`absolute inset-x-0 top-0 h-[82%] w-full object-cover saturate-[.85] [mask-image:linear-gradient(#000_45%,transparent)] ${
          compacta ? "object-[center_6%]" : "object-top"
        }`}
      />
      {/* El fondo sube por detrás del título y aclara la franja de la firma. */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--background)_0%,color-mix(in_srgb,var(--background)_88%,transparent)_36%,transparent_66%,transparent_84%,color-mix(in_srgb,var(--background)_60%,transparent)_100%)]" />
      <div className="relative flex w-full flex-col gap-3 px-5 pb-2 pt-24">
        <h1 className={`leading-[1.1] tracking-[-0.03em] ${compacta ? "text-[46px]" : "text-[68px]"}`}>
          {titulo}
          {destacado && <span className="block">{destacado}</span>}
        </h1>
        {!compacta && (
          <>
            <p className="eyebrow text-accent">{t.acceso.portada.rol}</p>
            <p className="max-w-[34ch] text-[15px] font-medium">{t.acceso.portada.bajada}</p>
          </>
        )}
      </div>
      <Firma className="absolute left-5 top-5 text-[22px]" />
    </header>
  );
}
