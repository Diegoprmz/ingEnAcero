"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { enlaces, negocio } from "@/lib/negocio";
import { Boton } from "./boton";

export function Navegacion() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const cerrar = () => setAbierto(false);

  useEffect(() => {
    if (!abierto) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  const lista = enlaces.map(({ href, texto }) => (
    <li key={href}>
      <Link
        href={href}
        onClick={cerrar}
        aria-current={ruta === href ? "page" : undefined}
        className="relative block py-3 text-[15px] transition-colors after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-oro max-lg:after:hidden after:transition-transform after:duration-300 hover:text-oro-claro hover:after:scale-x-100 active:opacity-70 aria-[current=page]:text-oro"
      >
        {texto}
      </Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 bg-fondo">
      <div className="contenedor flex h-16 items-center justify-between lg:h-[77px]">
        <Link href="/" onClick={cerrar} aria-label={`${negocio.nombre}, inicio`}>
          <Image
            src="/logo.svg"
            alt=""
            width={984}
            height={188}
            unoptimized
            loading="eager"
            className="h-7 w-auto lg:h-[34px]"
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-[34px] lg:flex">
          <ul className="flex gap-[34px]">{lista}</ul>
          <Boton href="/contacto" className="min-h-11">Solicitar cotización</Boton>
        </nav>

        <button
          ref={boton}
          type="button"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto(!abierto)}
          className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center transition active:scale-90 lg:hidden"
        >
          {abierto ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label="Principal"
        hidden={!abierto}
        className="border-t border-linea lg:hidden"
      >
        <div className="contenedor py-4">
          <ul>{lista}</ul>
          <Boton href="/contacto" className="mt-3 w-full">
            Solicitar cotización
          </Boton>
        </div>
      </nav>
    </header>
  );
}
