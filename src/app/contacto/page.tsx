import type { Metadata } from "next";
import { Suspense } from "react";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { FormularioConProducto, FormularioCotizacion } from "@/components/formulario-cotizacion";
import { negocio, urlCorreo, urlMapa, urlWhatsApp } from "@/lib/negocio";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Solicita tu cotización por WhatsApp o correo. Medición gratis en CDMX y área metropolitana, envíos a toda la República.",
  alternates: { canonical: "/contacto" },
};

const medios = [
  { titulo: "Ubicación", texto: `${negocio.direccion} · ${negocio.horario}`, href: urlMapa, externo: true },
  { titulo: "WhatsApp", texto: negocio.telefono, href: urlWhatsApp(), externo: true },
  { titulo: "Correo electrónico", texto: negocio.correo, href: urlCorreo, externo: false },
];

export default function Contacto() {
  return (
    <>
      <EncabezadoPagina
        titulo="Contacto"
        texto="Medición gratis en CDMX y área metropolitana. Envíos a toda la República (logística con costo fuera del área)."
      />
      <div className="contenedor pb-24 md:pb-32">
        <div className="grid items-start gap-x-16 gap-y-14 border-t border-linea pt-12 md:grid-cols-[1fr_1.2fr] md:pt-16">
          <ul className="space-y-9">
            {medios.map(({ titulo, texto, href, externo }) => (
              <li key={titulo}>
                <h2 className="text-[1.75rem]">{titulo}</h2>
                <a
                  href={href}
                  {...(externo && { target: "_blank", rel: "noopener noreferrer" })}
                  className="mt-2 inline-block max-w-[24rem] text-[17px] leading-snug break-words text-suave underline decoration-linea underline-offset-4 transition-colors hover:text-oro-claro hover:decoration-oro"
                >
                  {texto}
                </a>
              </li>
            ))}
          </ul>
          <Suspense fallback={<FormularioCotizacion />}>
            <FormularioConProducto />
          </Suspense>
        </div>
      </div>
    </>
  );
}
