import { Clientes } from "@/components/clientes";
import { Especialidades } from "@/components/especialidades";
import { Llamada } from "@/components/llamada";
import { Portada } from "@/components/portada/portada";
import { Valores } from "@/components/valores";
import { negocio, urlSitio } from "@/lib/negocio";

const datosNegocio = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: negocio.nombre,
  description: negocio.descripcion,
  url: urlSitio,
  image: `${urlSitio}/opengraph-image.png`,
  telephone: negocio.telefono,
  email: negocio.correo,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Camino a Las Minas, Mz. 1 Lt. 2, Col. Xalpa",
    addressLocality: "Iztapalapa",
    addressRegion: "Ciudad de México",
    addressCountry: "MX",
  },
  areaServed: { "@type": "Country", name: "México" },
};

export default function Inicio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datosNegocio) }}
      />

      <Portada />

      <Especialidades />

      <Valores
        titulo="Nuestros valores"
        valores={[
          { titulo: "Calidad", texto: "Materiales de primera calidad y acabados impecables" },
          { titulo: "Personalización", texto: "Diseños adaptados a tus necesidades específicas" },
          { titulo: "Confianza", texto: "Compromisos claros que se cumplen" },
          { titulo: "Experiencia", texto: "Más de 20 años en el oficio" },
        ]}
      />

      <section className="sombra contenedor pt-24 md:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
          <h2 className="titulo-seccion">Confían en nosotros</h2>
          <p className="max-w-[20rem] text-lg leading-snug text-suave">
            Además de escuelas de gobierno y clínicas privadas
          </p>
        </div>
        <Clientes />
      </section>

      <Llamada
        titulo="¿Listo para tu proyecto personalizado?"
        texto="Medimos gratis en CDMX y área metropolitana. Cuéntanos qué necesitas."
        boton="Contactar ahora"
      />
    </>
  );
}
