import Link from "next/link";
import { enlaces, negocio, urlCorreo, urlTelefono } from "@/lib/negocio";

const titulo = "mb-3 text-[1.375rem] text-texto";
const enlace = "inline-block py-0.5 transition-colors hover:text-oro-claro";

export function Pie() {
  return (
    <footer className="border-t border-linea text-[15px] leading-[22px] text-suave">
      <div className="contenedor pt-14 pb-14">
        <div className="grid gap-7 md:grid-cols-3 md:gap-12">
          <nav aria-label="Enlaces rápidos">
            <h2 className={titulo}>Enlaces rápidos</h2>
            <ul>
              {enlaces.map(({ href, texto }) => (
                <li key={href}>
                  <Link href={href} className={enlace}>
                    {texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={titulo}>Contacto</h2>
            <p className="py-0.5">Ciudad de México</p>
            <p>
              <a href={urlTelefono} className={enlace}>
                {negocio.telefono}
              </a>
            </p>
            <p>
              <a href={urlCorreo} className={enlace}>
                {negocio.correo}
              </a>
            </p>
          </div>
          <div>
            <h2 className={titulo}>Sobre nosotros</h2>
            <p className="max-w-[22rem]">
              Especialistas en fabricación de equipos en acero inoxidable a la medida.
            </p>
          </div>
        </div>
        <p className="mt-9 text-[13px]">© 2026 {negocio.nombre} · Desarrollado por Dipzon.Dev</p>
      </div>
    </footer>
  );
}
