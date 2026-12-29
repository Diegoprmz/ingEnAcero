import type { Metadata } from "next";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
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

export default function Nosotros() {
  return (
    <>
      <EncabezadoPagina
        titulo="Nosotros"
        texto="Somos fabricantes especializados en equipos de acero inoxidable"
      />

      {/* PENDIENTE: agregar foto de soldadura en el taller cuando exista. */}
      <section className="sombra contenedor grid gap-x-16 gap-y-8 pt-4 pb-24 md:grid-cols-[1fr_1.5fr] md:pt-8 md:pb-40">
        <h2 className="titulo-seccion">Nuestra historia</h2>
        <div className="max-w-[38rem] space-y-6 text-lg leading-relaxed">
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
      </section>

      <Valores
        titulo="Lo que nos distingue"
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

      <section className="sombra contenedor py-24 md:py-40">
        <h2 className="titulo-seccion">Nuestro enfoque</h2>
        <ul className="mt-10 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-3">
          {enfoque.map(({ titulo, texto }) => (
            <li key={titulo} className="border-t border-oro pt-5">
              <h3 className="font-titulo text-[1.75rem] leading-tight font-medium">{titulo}</h3>
              <p className="mt-3 max-w-[24rem] text-[17px] leading-snug text-suave">{texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
