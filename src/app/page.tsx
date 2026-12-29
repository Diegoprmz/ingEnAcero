import { Boton } from "@/components/boton";
import { Llamada } from "@/components/llamada";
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

      <section className="relative flex min-h-[560px] items-center md:min-h-[720px]">
        {/* Aquí va la foto del taller. Al ponerla, quitar la leyenda de abajo. */}
        <div aria-hidden className="acero absolute inset-0" />
        <div className="contenedor relative text-center">
          <h1 className="mx-auto max-w-[1000px] text-[39px] leading-[1.17] font-bold tracking-tight md:text-[66px]">
            <span className="metal">Fabricamos equipos en acero inoxidable</span>
          </h1>
          <p className="mt-5 text-base md:text-[21px]">A la medida de tus necesidades</p>
          <Boton href="/contacto" className="mt-5">
            Solicita tu cotización
          </Boton>
          <p className="mt-5 text-[11px] text-suave">Foto de fondo: taller</p>
        </div>
      </section>

      <section className="contenedor py-14 md:py-[86px]">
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

      <section className="bg-tarjeta py-10 text-center">
        <div className="contenedor">
          <h2 className="text-[22px] font-bold text-oro md:text-[28px]">Confían en nosotros</h2>
          <ul className="mt-3 flex flex-col justify-center text-xl font-semibold md:flex-row md:text-2xl">
            <li>House Roll</li>
            <li className="md:before:mx-4 md:before:content-['·']">Kabuki Sushi</li>
          </ul>
          <p className="mt-4 text-sm font-semibold text-suave">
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
