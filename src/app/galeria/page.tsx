import type { Metadata } from "next";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { Llamada } from "@/components/llamada";

// PENDIENTE: diseñar la galería cuando lleguen las fotos y quitar el noindex.
export const metadata: Metadata = {
  title: "Galería",
  robots: { index: false, follow: true },
};

export default function Galeria() {
  return (
    <>
      <EncabezadoPagina titulo="Galería" texto="Estamos reuniendo fotos de nuestros trabajos" />
      <Llamada
        titulo="¿Tienes un proyecto en mente?"
        texto="Cuéntanos qué necesitas y lo fabricamos a la medida."
        boton="Solicitar cotización"
      />
    </>
  );
}
