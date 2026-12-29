import type { Metadata } from "next";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { EncabezadoPagina } from "@/components/encabezado-pagina";
import { Foto } from "@/components/foto";
import { Llamada } from "@/components/llamada";
import { catalogo } from "@/lib/catalogo";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Mesas de trabajo, fregaderos, campanas, vitrinas, barandales y más equipos de acero inoxidable fabricados a la medida.",
  alternates: { canonical: "/catalogo" },
};

export default function Catalogo() {
  return (
    <>
      <EncabezadoPagina
        titulo="Catálogo"
        texto="Equipos en acero inoxidable fabricados a la medida para cada sector"
      />

      <div className="contenedor">
        {catalogo.map(({ nombre, productos }, i) => (
          <details key={nombre} open={i === 0} className={`group border-t border-linea last:border-b ${i > 0 ? "sombra" : ""}`}>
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
            <ul className="grid gap-x-12 pb-12 md:grid-cols-2 md:pb-20">
              {productos.map((p) => (
                <li key={p.id} className="border-t border-linea">
                  <Link
                    href={`/contacto?producto=${p.id}`}
                    className="group/producto flex h-full items-start justify-between gap-6 py-5"
                  >
                    {p.foto && (
                      <Foto descripcion={p.nombre} src={p.foto} sizes="112px" className="size-28 shrink-0" />
                    )}
                    <span className="flex-1">
                      <span className="block text-lg font-medium transition-colors group-hover/producto:text-oro-claro">
                        {p.nombre}
                      </span>
                      <span className="mt-1 block text-[15px] leading-snug text-suave">{p.descripcion}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2 pt-0.5 text-[15px] text-oro transition-transform duration-300 ease-out group-hover/producto:translate-x-1 group-active/producto:translate-x-2">
                      Cotizar
                      <ArrowRight aria-hidden strokeWidth={1.75} className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>

      <Llamada
        titulo="¿No encuentras lo que buscas?"
        texto="Fabricamos cualquier equipo en acero inoxidable a la medida. Cuéntanos tu proyecto y lo haremos realidad."
        boton="Cotizar proyecto a la medida"
      />
    </>
  );
}
