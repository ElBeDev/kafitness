"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ArrowLeft, Dumbbell, LayoutDashboard, LayoutGrid, Trophy, Users, Utensils, Wrench } from "lucide-react";
import { Casco } from "@/components/Marca";
import { useT } from "@/i18n/client";
import { MARCA } from "@/lib/marca";

const SECCIONES = [
  { href: "/panel", clave: "inicio", icon: LayoutDashboard },
  { href: "/panel/alumnos", clave: "alumnos", icon: Users },
  { href: "/panel/recetas", clave: "recetas", icon: Utensils },
  { href: "/panel/ejercicios", clave: "ejercicios", icon: Dumbbell },
  { href: "/panel/programas", clave: "programas", icon: LayoutGrid },
  { href: "/panel/desafios", clave: "desafios", icon: Trophy },
  { href: "/panel/mantenimiento", clave: "mantenimiento", icon: Wrench },
] as const;

/**
 * El menú del panel: columna negra a la izquierda en computadora, franja arriba
 * en el teléfono. Va siempre en negro, con el rosa del casco en lo activo, sea
 * cual sea el tema de la app.
 */
export function Menu({ admin, solicitudes }: { admin: boolean; solicitudes: number }) {
  const pathname = usePathname();
  const t = useT();
  const secciones = SECCIONES.filter((s) => admin || s.clave !== "mantenimiento");
  const activa = (href: string) => (href === "/panel" ? pathname === "/panel" : pathname.startsWith(href));
  // En el teléfono el menú es una franja que se desliza: que la sección abierta quede a la vista.
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname]);

  return (
    <aside className="sticky top-0 z-40 flex shrink-0 flex-col bg-[#0b0b0b] text-white lg:h-dvh lg:w-60">
      <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-3 lg:px-5 lg:pb-5 lg:pt-6">
        <Link href="/panel" className="flex items-center gap-2.5">
          <Casco size={38} />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] tracking-[-0.01em]">{MARCA.app}</span>
            <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f568a7]">{t.panel.nombre}</span>
          </span>
        </Link>
        <Link href="/" className="flex h-9 items-center gap-1.5 rounded-full border border-white/20 px-3 text-[12px] font-semibold text-white/80 lg:hidden">
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.panel.volverALaApp}
        </Link>
      </div>

      <nav ref={nav} aria-label={t.panel.nombre} className="flex gap-1 overflow-x-auto px-3 pb-3 [scrollbar-width:none] lg:flex-1 lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {secciones.map((s) => {
          const Icon = s.icon;
          const on = activa(s.href);
          return (
            <Link
              key={s.href}
              href={s.href}
              aria-current={on ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-semibold transition lg:rounded-lg lg:py-2.5 ${
                on ? "bg-[#ea0975] text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={on ? 2.5 : 2} />
              {t.panel.menu[s.clave]}
              {s.clave === "alumnos" && solicitudes > 0 && (
                <span className={`ml-auto grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] font-bold ${on ? "bg-white text-[#ea0975]" : "bg-[#ea0975] text-white"}`}>
                  {solicitudes}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        className="m-3 hidden items-center gap-2 rounded-lg px-3.5 py-2.5 text-[14px] font-semibold text-white/75 transition hover:bg-white/10 hover:text-white lg:flex"
      >
        <ArrowLeft className="h-[18px] w-[18px]" />
        {t.panel.volverALaApp}
      </Link>
    </aside>
  );
}
