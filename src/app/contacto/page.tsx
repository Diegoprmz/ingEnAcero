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
      <div className="contenedor pb-16">
        <div className="mx-auto grid max-w-[960px] items-start gap-6 md:grid-cols-2">
          <ul className="space-y-4">
            {medios.map(({ titulo, texto, href, externo }) => (
              <li key={titulo} className="rounded-xl border border-linea bg-tarjeta px-[22px] py-[22px]">
                <h2 className="text-[17px] font-semibold">{titulo}</h2>
                <a
                  href={href}
                  {...(externo && { target: "_blank", rel: "noopener noreferrer" })}
                  className="mt-2 inline-block text-sm leading-snug break-words text-azul hover:underline"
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
