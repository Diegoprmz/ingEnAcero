import Link from "next/link";

const estilos = {
  azul: "bg-azul text-white hover:bg-[#2babf8]",
  contorno: "border border-linea text-texto hover:border-azul",
};

export const claseBoton = (variante: keyof typeof estilos = "azul") =>
  `inline-flex min-h-11 items-center justify-center rounded-lg px-[22px] text-sm font-semibold transition-colors ${estilos[variante]}`;

type Props = {
  href: string;
  children: React.ReactNode;
  variante?: keyof typeof estilos;
  className?: string;
  "aria-label"?: string;
};

export function Boton({ href, children, variante, className = "", ...resto }: Props) {
  return (
    <Link href={href} className={`${claseBoton(variante)} ${className}`} {...resto}>
      {children}
    </Link>
  );
}
