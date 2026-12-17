import { portadaDe } from "@/lib/portadas";

/**
 * La foto de una rutina, del kit de la app. Las de programa ya traen el nombre
 * escrito; en las demás se escribe encima, con la misma letra. `banda` es la
 * versión apaisada, para cabeceras: muestra sólo la parte de arriba de la foto.
 * `sinNombre` la deja limpia, para cuando el título ya está al lado.
 */
export function PortadaRutina({
  rutina,
  banda = false,
  sinNombre = false,
  className = "",
}: {
  rutina: { id: string; name: string };
  banda?: boolean;
  sinNombre?: boolean;
  className?: string;
}) {
  const { src, conNombre } = portadaDe(rutina);
  return (
    <div className={`relative overflow-hidden bg-surface-3 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover ${banda ? "object-[center_16%]" : "object-top"}`}
      />
      {!sinNombre && (!conNombre || banda) && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0)_58%)]" />
          <p
            className={`absolute inset-x-3 bottom-3 line-clamp-2 font-display leading-[1.05] text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.45)] ${
              banda ? "text-[26px]" : "text-center text-[19px]"
            }`}
          >
            {rutina.name}
          </p>
        </>
      )}
    </div>
  );
}

/** La misma foto, en miniatura cuadrada, para las listas. */
export function MiniaturaRutina({ rutina, className = "" }: { rutina: { id: string; name: string }; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={portadaDe(rutina).src} alt="" loading="lazy" className={`object-cover object-[center_12%] ${className}`} />
  );
}
