import Link from "next/link";
import { fotos } from "@/lib/fotos";
import { Foto } from "./foto";

const especialidades = [
  { titulo: "Cocinas y restaurantes", foto: "estufa", alt: "Estufa industrial de acero inoxidable", ancla: "cocinas-y-restaurantes", ancho: "md:col-span-7" },
  { titulo: "Salud y laboratorios", foto: "lavamanos-quirurgico", alt: "Lavamanos quirúrgico de doble tarja", ancla: "salud-y-laboratorios", ancho: "md:col-span-5" },
  { titulo: "Vitrinas y exhibición", foto: "vitrina-curva", alt: "Vitrina de cristal curvo con pasteles", ancla: "vitrinas-y-exhibicion-comercial", ancho: "md:col-span-5" },
  { titulo: "Hogar", foto: "forro-paredes", alt: "Cocina residencial con pared forrada en acero", ancla: "hogar-y-diseno-residencial", ancho: "md:col-span-7" },
];

export function Especialidades() {
  return (
    <section className="sombra contenedor pb-24 md:pb-40">
      <h2 className="titulo-seccion">Qué fabricamos</h2>
      <ul className="mt-10 grid gap-x-6 gap-y-10 md:mt-14 md:grid-cols-12 md:gap-y-14">
        {especialidades.map(({ titulo, foto, alt, ancla, ancho }) => {
          const src = fotos[foto];
          return (
            <li key={titulo} className={ancho}>
              <Link href={`/catalogo#${ancla}`} className="group/foto block">
                {src && (
                  <Foto
                    src={src}
                    descripcion={alt}
                    sizes="(min-width: 48rem) 58vw, 100vw"
                    className="aspect-[4/3] md:aspect-auto md:h-[clamp(18rem,34vw,31rem)]"
                  />
                )}
                <span className="mt-4 block font-titulo text-[1.75rem] leading-tight font-medium transition-colors group-hover/foto:text-oro-claro">
                  {titulo}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-10 text-[15px] text-suave">Imágenes ilustrativas.</p>
    </section>
  );
}
