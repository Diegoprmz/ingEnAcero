import { Boton } from "@/components/boton";
import { LightRays } from "@/components/magicui/light-rays";
import { Cocina } from "./cocina";
import { DelPlanoAlAcero } from "./del-plano-al-acero";

export function Portada() {
  return (
    <section className="fundido-salida fondo-portada relative isolate flex min-h-[calc(100svh-4.8rem)] flex-col overflow-hidden md:max-h-[1000px]">
      <LightRays className="-z-10" color="rgba(236, 228, 212, 0.17)" length="85vh" speed={12} />

      <div className="contenedor flex flex-1 flex-col items-center justify-center pt-10 pb-8 text-center">
        <h1 className="font-bold whitespace-nowrap">
          <span className="block text-[5.9vw] leading-tight font-medium tracking-[-0.02em] md:text-[clamp(1.75rem,3vw,2.75rem)]">
            Fabricamos equipos en
          </span>{" "}
          <span className="acero-pulido block px-[0.06em] pb-[0.1em] text-[11.4vw] leading-[1.02] tracking-[-0.055em] md:text-[clamp(4.5rem,10vw,9.25rem)]">
            acero inoxidable
          </span>
        </h1>
        <p className="mt-2 text-lg text-oro-claro md:text-[22px]">A la medida de tus necesidades</p>
        <Boton href="/contacto" destello className="mt-7 min-h-12 px-9 text-[15px]">
          Solicita tu cotización
        </Boton>
      </div>

      <DelPlanoAlAcero
        plano={<Cocina modo="plano" />}
        acero={<Cocina modo="acero" />}
        className="h-[clamp(270px,29.9vw,46svh)] w-full"
      />
    </section>
  );
}
