import { MARCA } from "@/lib/marca";
import type { Dict } from "@/i18n";

/**
 * El casco de Guerreras Fit. Es negro: va sobre un círculo blanco para que en
 * el tema oscuro no se pierda (en claro el círculo no se nota).
 */
export function Casco({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full bg-white ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/marca/casco-160.png" alt="" width={size} height={size} className="h-[84%] w-[84%] object-contain" />
    </span>
  );
}

/** El casco con el nombre de la app al lado. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Casco />
      <span className="font-display text-[17px] tracking-[-0.01em]">{MARCA.app}</span>
    </span>
  );
}

/** «Karin Schröder», en la letra de los títulos. */
export function Firma({ className = "" }: { className?: string }) {
  return <span className={`font-display tracking-[-0.01em] ${className}`}>{MARCA.coach}</span>;
}

/** El filtro de `.contorno`: deja sólo el borde blanco de lo que se le aplique. */
function Contorno() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <filter id="contorno" x="-5%" y="-10%" width="110%" height="120%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="1.1" result="gordo" />
        <feComposite in="gordo" in2="SourceAlpha" operator="out" result="borde" />
        <feFlood floodColor="#fff" />
        <feComposite in2="borde" operator="in" />
      </filter>
    </svg>
  );
}

/** Las tres flechas del kit, una debajo de la otra. */
function Flechas({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 46" className={className} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M4 4l16 12L36 4M4 17l16 12 16-12M4 30l16 12 16-12" />
    </svg>
  );
}

/**
 * La portada del kit, para las pantallas de entrada (docs/marca.md §3): la foto
 * de Karin, la ola que la corta y el título en cursiva con la última palabra en
 * contorno. `compacta` es la versión baja, para cuando el formulario es lo
 * importante; la completa suma las flechas y el botón que baja al formulario.
 */
export function Portada({
  t,
  titulo,
  destacado,
  compacta = false,
}: {
  t: Dict;
  titulo: string;
  /** El final del título, que va sólo en contorno. */
  destacado?: string;
  compacta?: boolean;
}) {
  return (
    <header className="-mx-5 -mt-4">
      <Contorno />
      <div className="flex h-14 items-center px-5">
        <Logo />
      </div>
      <div className={`relative overflow-hidden bg-[#0b0b0b] ${compacta ? "h-[260px]" : "h-[470px]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/marca/fotos/portada.webp"
          alt={t.acceso.portada.foto}
          width={1080}
          height={1613}
          className={`absolute inset-0 h-full w-full object-cover ${compacta ? "object-[center_22%]" : "object-[center_30%]"}`}
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.6)_8%,rgba(0,0,0,0)_62%)]" />
        <h1
          className={`absolute inset-x-5 text-white ${
            compacta ? "bottom-[64px] text-[28px] leading-[1.08]" : "bottom-[112px] text-[34px] leading-[1.05]"
          }`}
        >
          {titulo}
          {destacado && <span className="contorno block">{destacado}</span>}
        </h1>
        <svg
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          className={`absolute inset-x-0 bottom-[-1px] w-full fill-background ${compacta ? "h-[54px]" : "h-[100px]"}`}
          aria-hidden
        >
          <path d="M0 24C20 8 40 10 58 22c14 9 30 6 42-22v40H0z" />
        </svg>
      </div>
      {!compacta && (
        <div className="relative -mt-7 flex flex-col items-center gap-3 pb-1">
          <Flechas className="h-9 w-8 text-faint" />
          <a href="#entrar" className="boton-kit text-accent">
            {t.acceso.portada.empezar}
          </a>
        </div>
      )}
    </header>
  );
}
