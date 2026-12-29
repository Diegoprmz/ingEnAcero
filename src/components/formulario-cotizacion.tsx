"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { buscarProducto } from "@/lib/catalogo";
import { urlWhatsApp } from "@/lib/negocio";
import { claseBoton } from "./boton";

const campo =
  "mt-1.5 block w-full rounded-lg border border-linea bg-fondo px-3 py-2.5 text-base font-normal placeholder:text-suave md:text-[13px]";

/** Lee ?producto= para precargar el mensaje. Debe ir dentro de <Suspense>. */
export function FormularioConProducto() {
  const producto = buscarProducto(useSearchParams().get("producto"));
  return <FormularioCotizacion key={producto?.id} producto={producto?.nombre} />;
}

export function FormularioCotizacion({ producto }: { producto?: string }) {
  const [enlace, setEnlace] = useState("");

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const leer = (nombre: string) => String(datos.get(nombre) ?? "").trim();
    const telefono = leer("telefono");

    const url = urlWhatsApp(
      [
        "Hola, quiero solicitar una cotización.",
        "",
        `Nombre: ${leer("nombre")}`,
        `Correo: ${leer("correo")}`,
        ...(telefono ? [`Teléfono: ${telefono}`] : []),
        "",
        leer("proyecto"),
      ].join("\n"),
    );
    setEnlace(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={enviar} className="rounded-xl border border-linea bg-tarjeta p-6">
      <h2 className="text-[19px] font-semibold">Solicita tu cotización</h2>
      <div className="mt-3 space-y-3.5 text-xs font-semibold">
        <label className="block">
          Nombre completo *
          <input name="nombre" required pattern=".*\S.*" autoComplete="name" placeholder="Tu nombre" className={campo} />
        </label>
        <label className="block">
          Correo electrónico *
          <input name="correo" type="email" required autoComplete="email" placeholder="tu@correo.com" className={campo} />
        </label>
        <label className="block">
          Teléfono
          <input name="telefono" type="tel" autoComplete="tel" placeholder="+52 55 1234 5678" className={campo} />
        </label>
        <label className="block">
          Cuéntanos sobre tu proyecto *
          <textarea
            name="proyecto"
            required
            rows={4}
            maxLength={1500}
            defaultValue={producto ? `Me interesa: ${producto}.\n` : undefined}
            placeholder="Equipo, medidas, cantidad..."
            className={`${campo} min-h-[110px] resize-y`}
          />
        </label>
      </div>
      <button type="submit" className={`${claseBoton()} mt-3.5 w-full cursor-pointer`}>
        Enviar solicitud
      </button>
      <p role="status" className="mt-3 text-xs leading-snug text-suave">
        {enlace ? (
          <>
            Falta un paso: envía el mensaje en WhatsApp. ¿No se abrió?{" "}
            <a href={enlace} target="_blank" rel="noopener noreferrer" className="text-azul underline">
              Abrir WhatsApp
            </a>
          </>
        ) : (
          "Se abrirá WhatsApp con tu solicitud lista para enviar."
        )}
      </p>
    </form>
  );
}
