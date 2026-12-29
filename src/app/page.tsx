import { Clientes } from "@/components/clientes";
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

      <section className="fundido contenedor py-14 md:py-[86px]">
        <h2 className="mb-9 text-center text-[29px] font-bold tracking-tight md:text-[35px]">
          <span className="metal inline-block">Nuestros valores</span>
        </h2>
        <Valores
          valores={[
            { titulo: "Calidad", texto: "Materiales de primera calidad y acabados impecables" },
            { titulo: "Personalización", texto: "Diseños adaptados a tus necesidades específicas" },
            { titulo: "Confianza", texto: "Compromisos claros que se cumplen" },
            { titulo: "Experiencia", texto: "Más de 20 años en el oficio" },
          ]}
        />
      </section>

      <section className="fundido bg-tarjeta py-10 text-center">
        <div className="contenedor">
          <h2 className="text-[22px] font-bold text-oro md:text-[28px]">Confían en nosotros</h2>
          <Clientes />
          <p className="mt-6 text-sm font-semibold text-suave">
            Además de escuelas de gobierno y clínicas privadas
          </p>
        </div>
      </section>

      <Llamada
        titulo="¿Listo para tu proyecto personalizado?"
        texto="Medimos gratis en CDMX y área metropolitana. Cuéntanos qué necesitas."
        boton="Contactar ahora"
      />
    </>
  );
}
