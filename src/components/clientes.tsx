import { ExternalLink } from "lucide-react";

const clientes = [
  { nombre: "House Roll", url: "https://www.houseroll.mx/", dominio: "houseroll.mx" },
  { nombre: "Kabuki Sushi", url: "https://www.kabuki.mx/", dominio: "kabuki.mx" },
];

/**
 * Vista en vivo del sitio de cada cliente. El iframe es solo visual (inert): no
 * atrapa el scroll ni el teclado, y toda la tarjeta enlaza al sitio original.
 * Se dibuja a 3x (2x en pantallas grandes) y se reduce para ver la versión amplia.
 */
export function Clientes() {
  return (
    <ul className="mx-auto mt-7 grid max-w-[1100px] gap-5 md:grid-cols-2 md:gap-6">
      {clientes.map(({ nombre, url, dominio }) => (
        <li
          key={dominio}
          className="group relative overflow-hidden rounded-xl border border-linea bg-fondo text-left transition-colors hover:border-azul"
        >
          <div className="acero relative aspect-[16/10] overflow-hidden">
            <iframe
              src={url}
              title={`Sitio web de ${nombre}`}
              loading="lazy"
              inert
              tabIndex={-1}
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="strict-origin-when-cross-origin"
              className="pointer-events-none absolute top-0 left-0 h-[300%] w-[300%] origin-top-left scale-[0.33334] border-0 lg:h-[200%] lg:w-[200%] lg:scale-50"
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-linea p-4">
            <div>
              <h3 className="text-lg font-semibold">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0"
                >
                  {nombre}
                  <span className="sr-only"> (abre su sitio en otra pestaña)</span>
                </a>
              </h3>
              <p className="mt-0.5 text-xs text-suave">{dominio}</p>
            </div>
            <ExternalLink aria-hidden className="size-5 shrink-0 text-azul" />
          </div>
        </li>
      ))}
    </ul>
  );
}
