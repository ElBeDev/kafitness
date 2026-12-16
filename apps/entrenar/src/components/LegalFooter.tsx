import Link from "next/link";
import { Firma } from "@/components/Marca";
import { MARCA, whatsappDeKarin } from "@/lib/marca";
import type { Dict } from "@/i18n";

/** Pie de las páginas de entrada, los legales y Perfil: Karin, cómo contactarla, términos y privacidad. */
export function LegalFooter({ t }: { t: Dict }) {
  const enlaces = [
    { href: whatsappDeKarin(t.acceso.portada.mensajeWhatsapp), label: "WhatsApp" },
    { href: MARCA.instagram, label: "Instagram" },
    { href: MARCA.sitio, label: "kafitness.com.ar" },
  ];
  return (
    <footer className="flex flex-col items-center gap-2 text-center text-[13px] text-muted">
      <Firma className="text-[18px] text-foreground" />
      <p>{t.acceso.portada.rol}</p>
      <p className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {enlaces.map((e) => (
          <a key={e.label} href={e.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent">
            {e.label}
          </a>
        ))}
      </p>
      <p className="flex gap-3">
        <Link href="/terminos">{t.publico.legal.terminos}</Link>
        <Link href="/privacidad">{t.publico.legal.privacidad}</Link>
      </p>
    </footer>
  );
}
