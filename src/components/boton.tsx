"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { cn } from "@/lib/utils";

type Onda = { id: number; x: number; y: number; lado: number };

type Aspecto = {
  children: React.ReactNode;
  variante?: "azul" | "contorno";
  /** Luz que recorre el borde (ShimmerButton de Magic UI). Solo para el botón principal. */
  destello?: boolean;
  className?: string;
};

type PropsBoton = Aspecto & { href: string; "aria-label"?: string };

const base =
  "group/boton relative isolate inline-flex min-h-11 cursor-pointer items-center justify-center overflow-hidden rounded-lg px-7 text-sm font-semibold transition duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-100";

const variantes = {
  azul: "text-white shadow-[0_0_0_0_transparent] hover:shadow-[0_10px_30px_-8px_var(--color-azul)] active:shadow-none",
  contorno: "border border-linea text-texto hover:border-azul hover:text-white focus-visible:text-white",
};

/** Onda de clic, basada en RippleButton de Magic UI (MIT). */
function useOndas() {
  const [ondas, setOndas] = useState<Onda[]>([]);

  const alPresionar = (e: PointerEvent<HTMLElement>) => {
    const caja = e.currentTarget.getBoundingClientRect();
    const lado = Math.hypot(caja.width, caja.height) * 2;
    const onda = {
      id: e.timeStamp,
      x: e.clientX - caja.left - lado / 2,
      y: e.clientY - caja.top - lado / 2,
      lado,
    };
    setOndas((previas) => [...previas, onda]);
  };

  const quitar = (id: number) => setOndas((previas) => previas.filter((o) => o.id !== id));
  return { ondas, alPresionar, quitar };
}

function Interior({
  children,
  variante,
  destello,
  ondas,
  quitar,
}: Aspecto & { ondas: Onda[]; quitar: (id: number) => void }) {
  return (
    <>
      {destello && (
        <span aria-hidden className="@container-[size] absolute inset-0 -z-30 blur-[2px] motion-reduce:hidden">
          <span className="absolute inset-0 aspect-square h-[100cqh] animate-shimmer-slide">
            <span className="absolute -inset-full animate-spin-around bg-[conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,#fff_var(--spread),transparent_var(--spread))]" />
          </span>
        </span>
      )}
      {variante === "contorno" ? (
        <span
          aria-hidden
          className="absolute inset-0 -z-20 origin-bottom scale-y-0 bg-azul transition-transform duration-300 ease-out group-hover/boton:scale-y-100 group-focus-visible/boton:scale-y-100"
        />
      ) : (
        <span aria-hidden className={cn("absolute -z-20 overflow-hidden bg-azul", destello ? "inset-0.5 rounded-md" : "inset-0")}>
          {/* Reflejo que cruza el botón al pasar el cursor */}
          <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/45 to-transparent transition-[left] duration-0 group-hover/boton:left-[120%] group-hover/boton:duration-700" />
        </span>
      )}
      {ondas.map(({ id, x, y, lado }) => (
        <span
          key={id}
          aria-hidden
          onAnimationEnd={() => quitar(id)}
          className="pointer-events-none absolute -z-10 animate-onda rounded-full bg-white/40"
          style={{ left: x, top: y, width: lado, height: lado }}
        />
      ))}
      <span className="relative transition-transform duration-300 ease-out group-hover/boton:-translate-x-2.5 group-focus-visible/boton:-translate-x-2.5">
        {children}
        <ArrowRight
          aria-hidden
          className="absolute top-1/2 left-full ml-1.5 size-4 -translate-x-2 -translate-y-1/2 opacity-0 transition duration-300 ease-out group-hover/boton:translate-x-0 group-hover/boton:opacity-100 group-focus-visible/boton:translate-x-0 group-focus-visible/boton:opacity-100"
        />
      </span>
    </>
  );
}

const estiloDestello = { "--spread": "90deg", "--speed": "3s" } as CSSProperties;

export function Boton({ href, children, variante = "azul", destello, className, ...resto }: PropsBoton) {
  const { ondas, alPresionar, quitar } = useOndas();
  return (
    <Link
      href={href}
      onPointerDown={alPresionar}
      style={destello ? estiloDestello : undefined}
      className={cn(base, variantes[variante], className)}
      {...resto}
    >
      <Interior variante={variante} destello={destello} ondas={ondas} quitar={quitar}>
        {children}
      </Interior>
    </Link>
  );
}

export function BotonEnviar({ children, className }: Aspecto) {
  const { ondas, alPresionar, quitar } = useOndas();
  return (
    <button type="submit" onPointerDown={alPresionar} className={cn(base, variantes.azul, className)}>
      <Interior ondas={ondas} quitar={quitar}>
        {children}
      </Interior>
    </button>
  );
}
