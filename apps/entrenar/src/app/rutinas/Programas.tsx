import { PortadaRutina } from "@/components/PortadaRutina";
import { SectionTitle } from "@/components/ui";
import type { Dict } from "@/i18n";
import { whatsappDeKarin } from "@/lib/marca";
import { crearPrograma } from "./actions";

/**
 * Los programas del kit, con su portada, para que Rutinas no quede vacía. El
 * coach toca uno y queda creada la rutina con ese nombre; una alumna que todavía
 * no tiene rutinas se lo pide a Karin por WhatsApp.
 */
export function Programas({ nombres, coach, t }: { nombres: readonly string[]; coach: boolean; t: Dict }) {
  const l = t.rutinas.lista;
  return (
    <section className="flex flex-col gap-3">
      <div>
        <SectionTitle>{l.programas}</SectionTitle>
        <p className="mt-1 text-[14px] text-muted">{coach ? l.programasCoach : l.programasAlumna}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {nombres.map((nombre) => {
          const foto = <PortadaRutina rutina={{ id: nombre, name: nombre }} className="aspect-[4/5] rounded-card" />;
          return coach ? (
            <form key={nombre} action={crearPrograma.bind(null, nombre)}>
              <button type="submit" aria-label={l.armarPrograma(nombre)} className="block w-full transition active:opacity-80">
                {foto}
              </button>
            </form>
          ) : (
            <a
              key={nombre}
              href={whatsappDeKarin(l.mensajePrograma(nombre))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.pedirPrograma(nombre)}
              className="block transition active:opacity-80"
            >
              {foto}
            </a>
          );
        })}
      </div>
    </section>
  );
}
