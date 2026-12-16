/**
 * La marca en un solo lugar (docs/marca.md). Todo sale del sitio de Karin,
 * https://kafitness.com.ar: si allá cambia un dato, se cambia aquí y nada más.
 */
export const MARCA = {
  /** Nombre de la app: pestaña, pantalla de inicio y notificaciones. No se traduce. */
  app: "KA Fitness",
  coach: "Karin Schröder",
  sitio: "https://kafitness.com.ar",
  whatsapp: "5491160531533",
  instagram: "https://instagram.com/_karinschroder",
  tiktok: "https://tiktok.com/@_karinschroder",
  correo: "kafitnessok@gmail.com",
} as const;

/** Link de WhatsApp a Karin con el mensaje ya escrito. */
export function whatsappDeKarin(mensaje: string): string {
  return `https://wa.me/${MARCA.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
