import { LightRays } from "@/components/magicui/light-rays";
import { ShimmerLink } from "@/components/magicui/shimmer-link";
import { Cocina } from "./cocina";
import { DelPlanoAlAcero } from "./del-plano-al-acero";

export function Portada() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.8rem)] flex-col overflow-hidden bg-fondo md:max-h-[1000px]">
      <LightRays className="-z-10" color="rgba(190, 222, 245, 0.28)" length="85vh" speed={12} />

      <div className="contenedor flex flex-1 flex-col items-center justify-center pt-12 pb-8 text-center">
        <h1 className="text-[9.4vw] whitespace-nowrap md:text-[clamp(3.4rem,7.2vw,6.5rem)] leading-[1.02] font-bold tracking-[-0.045em]">
          <span className="cromo block pb-[0.12em]">Fabricamos equipos</span>{" "}
          <span className="cromo -mt-[0.12em] block pb-[0.12em]">en acero inoxidable</span>
        </h1>
        <p className="mt-3 text-lg text-texto md:text-[22px]">A la medida de tus necesidades</p>
        <ShimmerLink href="/contacto" className="mt-7">
          Solicita tu cotización
        </ShimmerLink>
      </div>

      <DelPlanoAlAcero
        plano={<Cocina modo="plano" />}
        acero={<Cocina modo="acero" />}
        className="h-[clamp(270px,29.9vw,46svh)] w-full"
      />
    </section>
  );
}
