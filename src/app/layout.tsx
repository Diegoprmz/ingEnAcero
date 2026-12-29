import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Navegacion } from "@/components/navegacion";
import { Pie } from "@/components/pie";
import { indexable, negocio, urlSitio } from "@/lib/negocio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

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

export const viewport: Viewport = { themeColor: "#0a0b0c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={inter.variable}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-lg bg-azul px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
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
