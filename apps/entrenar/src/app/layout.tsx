import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Sans, Roboto_Serif } from "next/font/google";
import { BottomNav } from "@/components/BottomNav";
import { Connectivity } from "@/components/Connectivity";
import { MARCA } from "@/lib/marca";
import { themeScript } from "@/lib/theme-script";
import { getDict, getLocale } from "@/i18n";
import { I18nProvider } from "@/i18n/client";
import "./globals.css";

// Las mismas letras que la web de Karin (docs/marca.md §2): Anton para títulos
// y números, Roboto Serif fina para los acentos e Instrument Sans para leer.
const titulares = Anton({ variable: "--font-titulares", subsets: ["latin"], weight: "400" });
const acentos = Roboto_Serif({ variable: "--font-acentos", subsets: ["latin"], axes: ["wdth"] });
const texto = Instrument_Sans({ variable: "--font-texto", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDict();
  return {
    title: { default: `${MARCA.app} · ${MARCA.coach}`, template: `%s · ${MARCA.app}` },
    applicationName: MARCA.app,
    description: t.comun.meta.descripcion,
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: MARCA.app,
    },
    openGraph: {
      type: "website",
      siteName: MARCA.app,
      title: `${MARCA.app} · ${MARCA.coach}`,
      description: t.comun.meta.descripcion,
    },
    twitter: { card: "summary_large_image" },
    icons: {
      icon: [
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
  };
}

// El `theme-color` lo maneja `themeScript`: con tema forzado desde Perfil, un
// meta por media query diría lo contrario a lo que se ve en pantalla.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${titulares.variable} ${acentos.variable} ${texto.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <I18nProvider locale={locale}>
          <Connectivity />
          <main className="mx-auto w-full max-w-md flex-1 px-5 pb-32 pt-4">
            {children}
          </main>
          <BottomNav />
        </I18nProvider>
      </body>
    </html>
  );
}
