import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Boton } from "@/components/boton";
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

      <div className="contenedor space-y-5">
        {catalogo.map(({ nombre, productos }, i) => (
          <details key={nombre} open={i === 0} className="fundido group rounded-xl border border-linea bg-tarjeta">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-5 transition-colors hover:bg-white/5 active:bg-white/10 md:px-6">
              <div>
                <h2 className="text-base font-semibold text-oro md:text-[19px]">{nombre}</h2>
                <p className="mt-1.5 text-xs text-suave">{productos.length} productos disponibles</p>
              </div>
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 text-azul transition-transform group-open:rotate-180"
              />
            </summary>
            <ul className="grid gap-5 px-3 pb-3 sm:grid-cols-2 md:px-6 md:pb-6 lg:grid-cols-3">
              {productos.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-linea bg-fondo"
                >
                  <Foto
                    descripcion={p.nombre}
                    src={p.foto}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-[190px] md:h-[230px]"
                  />
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-[15px] font-semibold">{p.nombre}</h3>
                    <p className="mt-2 mb-2 text-xs leading-snug text-suave">{p.descripcion}</p>
                    <Boton
                      href={`/contacto?producto=${p.id}`}
                      variante="contorno"
                      className="mt-auto w-full"
                      aria-label={`Solicitar cotización: ${p.nombre}`}
                    >
                      Solicitar cotización
                    </Boton>
                  </div>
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
