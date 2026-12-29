import type { Metadata } from "next";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { Foto } from "@/components/foto";
import { Valores } from "@/components/valores";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Más de 20 años fabricando muebles y equipos de acero inoxidable a la medida para restaurantes, escuelas, clínicas y hogares.",
  alternates: { canonical: "/nosotros" },
};

const enfoque = [
  {
    titulo: "Durabilidad",
    texto: "Cada soldadura y cada acabado están pensados para resistir el uso intensivo.",
  },
  { titulo: "Precisión", texto: "Trabajamos con medidas exactas para que cada pieza encaje." },
  { titulo: "Higiene", texto: "Fácil de limpiar. Cumplimos las normas de COFEPRIS." },
];

const subtitulo = "text-[28px] leading-tight font-bold tracking-tight";

export default function Nosotros() {
  return (
    <>
      <EncabezadoPagina
        titulo="Nosotros"
        texto="Somos fabricantes especializados en equipos de acero inoxidable"
      />

      <section className="fundido contenedor grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className={subtitulo}>Nuestra historia</h2>
          <div className="mt-5 space-y-[18px] text-[15px] leading-[25px] text-suave">
            <p>
              Todo empezó con la idea de crear los mejores muebles de acero inoxidable, hechos a las
              necesidades de cada persona. El taller nació por 2003.
            </p>
            <p>
              Con el tiempo llegaron proyectos más grandes, privados y residenciales, y trabajos por
              contrato para el gobierno de Querétaro.
            </p>
            <p>
              Hoy un equipo de más de 10 personas, con ingenieros, operadores y pulidores, equipa a
              clientes como House Roll y Kabuki Sushi.
            </p>
          </div>
        </div>
        <Foto
          descripcion="soldadura en el taller"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-[280px] rounded-xl md:h-[460px]"
        />
      </section>

      <section className="fundido contenedor py-[72px] md:pt-[102px] md:pb-20">
        <h2 className={`${subtitulo} mb-9 text-center`}>Lo que nos distingue</h2>
        <Valores
          valores={[
            { titulo: "Calidad superior", texto: "Acero inoxidable 304 para durar y resistir." },
            {
              titulo: "Personalización total",
              texto: "Cada pieza se fabrica según las especificaciones del cliente.",
            },
            { titulo: "Confianza", texto: "Relaciones duraderas basadas en la transparencia." },
            {
              titulo: "Experiencia",
              texto: "Más de 20 años equipando restaurantes, escuelas y clínicas.",
            },
          ]}
        />
      </section>

      <section className="fundido bg-tarjeta pt-10 pb-12 md:pt-16">
        <div className="contenedor text-center">
          <h2 className={subtitulo}>Nuestro enfoque</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {enfoque.map(({ titulo, texto }) => (
              <li key={titulo}>
                <h3 className="text-lg font-semibold text-oro">{titulo}</h3>
                <p className="mt-2 text-sm leading-[18px] text-suave">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
