import { getImageProps } from "next/image";
import { Boton } from "@/components/boton";

const medidas = { pc: { width: 2400, height: 1200 }, cel: { width: 1200, height: 1100 } };

/** Mismo encuadre con dos luces: "luz" va encima y la sombra la va borrando hasta dejar "filo". */
function Mueble({ luz, className }: { luz: "luz" | "filo"; className: string }) {
  const comun = { alt: "", sizes: "100vw", loading: "eager" } as const;
  const pc = getImageProps({ ...comun, ...medidas.pc, src: `/portada/mesa-${luz}.webp` }).props;
  const cel = getImageProps({ ...comun, ...medidas.cel, src: `/portada/mesa-${luz}-cel.webp` }).props;
  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={pc.srcSet} sizes={pc.sizes} width={2400} height={1200} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt viene en las props */}
      <img {...cel} fetchPriority={luz === "luz" ? "high" : "auto"} className={className} />
    </picture>
  );
}

const pasos = ["Medimos,", "fabricamos", "e instalamos."];

export function Portada() {
  return (
    <section className="escena">
      <div className="escena-fija flex flex-col overflow-hidden">
        <div className="escena-titulo contenedor relative z-10 grid gap-x-12 gap-y-5 pt-9 md:grid-cols-[1fr_auto] md:pt-[clamp(1.5rem,5svh,3.5rem)]">
          <h1 className="text-[clamp(2.9rem,13.2vw,4rem)] leading-[0.96] tracking-[-0.015em] md:text-[clamp(3.5rem,min(6.4vw,11.5svh),6.75rem)]">
            Fabricamos equipos <span className="md:block">en acero inoxidable</span>
          </h1>
          <div className="md:max-w-[15rem] md:pt-3">
            <p className="text-lg leading-snug text-suave">A la medida de tus necesidades</p>
            <Boton href="/contacto" className="mt-5">
              Solicita tu cotización
            </Boton>
          </div>
        </div>

        <div aria-hidden className="escena-mueble relative -mt-16 flex-1 content-end origin-bottom md:-mt-[4vw] md:min-h-0">
          <div className="relative -ml-[26%] w-[150%] shrink-0 md:ml-0 md:w-full">
            <Mueble luz="filo" className="escena-filo block h-auto w-full max-w-none" />
            <div className="escena-luz absolute inset-0">
              <Mueble luz="luz" className="block h-auto w-full max-w-none" />
            </div>
          </div>
        </div>

        <div className="escena-frase z-10">
          <p className="contenedor font-titulo text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] font-medium tracking-[-0.015em]">
            {pasos.map((paso, i) => (
              <span key={paso} className="escena-paso block" style={{ "--i": i } as React.CSSProperties}>
                {paso}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
