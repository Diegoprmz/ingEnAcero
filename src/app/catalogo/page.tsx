import type { Metadata } from "next";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { AbrirCategoria } from "@/components/abrir-categoria";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { Foto } from "@/components/foto";
import { Llamada } from "@/components/llamada";
import { catalogo, type Producto } from "@/lib/catalogo";
import { fotos } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Mesas de trabajo, fregaderos, campanas, vitrinas, barandales y más equipos de acero inoxidable fabricados a la medida.",
  alternates: { canonical: "/catalogo" },
};

/** "Hogar y Diseño Residencial" → "hogar-y-diseno-residencial" */
const aAncla = (nombre: string) =>
  nombre
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replaceAll(" ", "-");

function Cotizar() {
  return (
    <span className="flex shrink-0 items-center gap-2 pt-0.5 text-[15px] text-oro transition-transform duration-300 ease-out group-hover/foto:translate-x-1 group-active/foto:translate-x-2">
      Cotizar
      <ArrowRight aria-hidden strokeWidth={1.75} className="size-4" />
    </span>
  );
}

function Texto({ nombre, descripcion }: Producto) {
  return (
    <span className="flex-1">
      <span className="block text-lg leading-snug font-medium transition-colors group-hover/foto:text-oro-claro">
        {nombre}
      </span>
      <span className="mt-1 block text-[15px] leading-snug text-suave">{descripcion}</span>
    </span>
  );
}

/** Primero los productos con foto, en cuadrícula; los que aún no tienen van abajo como lista. */
function Productos({ productos }: { productos: Producto[] }) {
  const sinFoto = productos.filter((p) => !fotos[p.id]);
  return (
    <div className="pb-14 md:pb-24">
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 md:gap-y-14 lg:grid-cols-3">
        {productos.map((p) => {
          const foto = fotos[p.id];
          return (
            foto && (
              <li key={p.id}>
                <Link href={`/contacto?producto=${p.id}`} className="group/foto block">
                  <Foto
                    src={foto}
                    descripcion={p.nombre}
                    sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 50vw, 100vw"
                    className="aspect-[4/3]"
                  />
                  <span className="mt-4 flex items-start justify-between gap-6">
                    <Texto {...p} />
                    <Cotizar />
                  </span>
                </Link>
              </li>
            )
          );
        })}
      </ul>
      {sinFoto.length > 0 && (
        <ul className="mt-12 grid gap-x-6 md:mt-16 lg:grid-cols-2">
          {sinFoto.map((p) => (
            <li key={p.id} className="border-t border-linea">
              <Link
                href={`/contacto?producto=${p.id}`}
                className="group/foto flex h-full items-start justify-between gap-6 py-5"
              >
                <Texto {...p} />
                <Cotizar />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Catalogo() {
  return (
    <>
      <EncabezadoPagina
        titulo="Catálogo"
        texto="Equipos en acero inoxidable fabricados a la medida para cada sector"
      />

      <div className="contenedor">
        {catalogo.map(({ nombre, productos }, i) => (
          <details key={nombre} id={aAncla(nombre)} open={i === 0} className={`group border-t border-linea last:border-b ${i > 0 ? "sombra" : ""}`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-colors hover:text-oro-claro active:text-oro md:py-8">
              <h2 className="text-[clamp(1.75rem,3.4vw,3rem)]">{nombre}</h2>
              <span className="flex shrink-0 items-center gap-4 text-suave">
                <span className="text-[15px]">
                  {productos.length}
                  <span className="max-sm:sr-only"> productos</span>
                </span>
                <Plus
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-7 transition-transform duration-300 group-open:rotate-45"
                />
              </span>
            </summary>
            <Productos productos={productos} />
          </details>
        ))}
        <p className="mt-8 text-[15px] text-suave">
          Imágenes ilustrativas. Cada pieza se fabrica según tus medidas.
        </p>
      </div>
      <AbrirCategoria />

      <Llamada
        titulo="¿No encuentras lo que buscas?"
        texto="Fabricamos cualquier equipo en acero inoxidable a la medida. Cuéntanos tu proyecto y lo haremos realidad."
        boton="Cotizar proyecto a la medida"
      />
    </>
  );
}
