import { ArrowRight } from "lucide-react";
import Link from "next/link";

const base =
  "group/boton inline-flex min-h-12 cursor-pointer items-center justify-between gap-6 whitespace-nowrap bg-oro px-5 text-[15px] font-medium text-tinta transition-colors duration-200 hover:bg-oro-claro active:bg-texto";

function Flecha() {
  return (
    <ArrowRight
      aria-hidden
      strokeWidth={1.75}
      className="size-[18px] shrink-0 transition-transform duration-300 ease-out group-hover/boton:translate-x-1 group-active/boton:translate-x-2"
    />
  );
}

type Props = { children: React.ReactNode; className?: string };

export function Boton({ href, children, className = "" }: Props & { href: string }) {
  return (
    <Link href={href} className={`${base} ${className}`}>
      {children}
      <Flecha />
    </Link>
  );
}

export function BotonEnviar({ children, className = "" }: Props) {
  return (
    <button type="submit" className={`${base} ${className}`}>
      {children}
      <Flecha />
    </button>
  );
}
