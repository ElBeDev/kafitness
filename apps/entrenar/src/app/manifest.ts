import type { MetadataRoute } from "next";
import { MARCA } from "@/lib/marca";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: MARCA.app,
    short_name: MARCA.app,
    description: "Tus rutinas, tus pesos y tu progreso, con Karin Schröder.",
    lang: "es-AR",
    start_url: "/",
    display: "standalone",
    // El manifest no admite variantes claro/oscuro: va el crema del sitio, que
    // es el modo claro y la primera impresión de la marca.
    background_color: "#f6f1e9",
    theme_color: "#f6f1e9",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
