"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { buscarProducto } from "@/lib/catalogo";
import { urlWhatsApp } from "@/lib/negocio";
import { BotonEnviar } from "./boton";

const campo =
  "mt-1 block w-full border-b border-suave/60 bg-transparent py-2.5 text-lg text-texto transition-colors placeholder:text-suave/70 hover:border-suave focus:border-oro focus:outline-none";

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
    <form onSubmit={enviar}>
      <h2 className="text-[1.75rem]">Solicita tu cotización</h2>
      <div className="mt-6 space-y-7 text-[15px] text-suave">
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
      <BotonEnviar className="mt-8 w-full sm:w-auto">Enviar solicitud</BotonEnviar>
      <p role="status" className="mt-4 text-[15px] leading-snug text-suave">
        {enlace ? (
          <>
            Falta un paso: envía el mensaje en WhatsApp. ¿No se abrió?{" "}
            <a href={enlace} target="_blank" rel="noopener noreferrer" className="text-oro underline">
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
