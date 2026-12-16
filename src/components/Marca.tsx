import { MARCA } from "@/lib/marca";
import type { Dict } from "@/i18n";

/** «Karin Schröder» como en la barra del sitio: el apellido con más peso. */
export function Firma({ className = "" }: { className?: string }) {
  const [nombre, ...apellido] = MARCA.coach.split(" ");
  return (
    <span className={`font-display font-medium tracking-[-0.01em] ${className}`}>
      {nombre} <b className="font-bold">{apellido.join(" ")}</b>
    </span>
  );
}

/**
 * La portada del sitio en chico, para las pantallas de entrada: la foto de
 * Karin a sangre, el degradado y el título encima (docs/marca.md §3).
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
  /** La parte del título que va en rosa, como «es posible» en el sitio. */
  destacado?: string;
  compacta?: boolean;
}) {
  return (
    <header
      className={`relative -mx-5 -mt-4 flex items-end overflow-hidden rounded-b-[28px] bg-[#201c18] ${
        compacta ? "min-h-[300px]" : "min-h-[520px]"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/marca/karin.jpg"
        alt={t.acceso.portada.foto}
        width={558}
        height={745}
        className={`absolute inset-0 h-full w-full object-cover ${compacta ? "object-[center_6%]" : "object-top"}`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,26,22,0.28)_0%,rgba(30,26,22,0)_24%,rgba(30,26,22,0.5)_54%,rgba(30,26,22,0.92)_100%)]" />
      <div className="relative flex w-full flex-col gap-3 px-5 pb-6 pt-24 text-[#f6f1e9]">
        {!compacta && <p className="eyebrow text-[#eda9be]">{t.acceso.portada.rol}</p>}
        <h1
          className={`font-bold leading-[0.92] tracking-[-0.045em] ${compacta ? "text-[38px]" : "text-[54px]"}`}
        >
          {titulo}
          {destacado && <span className="block text-[#eda9be]">{destacado}</span>}
        </h1>
        {!compacta && <p className="max-w-[34ch] text-[15px] text-[#f6f1e9]/90">{t.acceso.portada.bajada}</p>}
      </div>
      <Firma className="absolute left-5 top-5 text-[19px] text-[#f6f1e9]" />
    </header>
  );
}
