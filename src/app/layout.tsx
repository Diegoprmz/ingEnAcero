import type { Metadata, Viewport } from "next";
import { EB_Garamond, Fira_Sans } from "next/font/google";
import { Navegacion } from "@/components/navegacion";
import { Pie } from "@/components/pie";
import { indexable, negocio, urlSitio } from "@/lib/negocio";
import "./globals.css";

// Las letras de la marca: EB Garamond es la del logo y Fira Sans, la más cercana a la de la papelería.
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond" });
const fira = Fira_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-fira" });

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  title: {
    default: `${negocio.nombre} | Muebles y equipos a la medida en CDMX`,
    template: `%s | ${negocio.nombre}`,
  },
  description: negocio.descripcion,
  openGraph: { type: "website", locale: "es_MX", siteName: negocio.nombre },
  twitter: { card: "summary_large_image" },
  robots: indexable ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0a0a0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${garamond.variable} ${fira.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a
          href="#contenido"
          className="sr-only z-[60] bg-oro px-4 py-2 text-tinta focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Saltar al contenido
        </a>
        <Navegacion />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie />
      </body>
    </html>
  );
}
