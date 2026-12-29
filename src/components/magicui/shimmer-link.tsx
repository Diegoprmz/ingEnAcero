// Adaptado de ShimmerButton de Magic UI (MIT): https://github.com/magicuidesign/magicui
import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type Props = { href: string; children: React.ReactNode; className?: string };

export function ShimmerLink({ href, children, className }: Props) {
  return (
    <Link
      href={href}
      style={{ "--spread": "90deg", "--speed": "3s", "--cut": "2px" } as CSSProperties}
      className={cn(
        "group relative z-0 inline-flex min-h-12 transform-gpu items-center justify-center overflow-hidden rounded-lg bg-azul px-7 text-[15px] font-semibold whitespace-nowrap text-white transition-transform duration-300 active:translate-y-px",
        className,
      )}
    >
      <span aria-hidden className="@container-[size] absolute inset-0 -z-30 blur-[2px] motion-reduce:hidden">
        <span className="absolute inset-0 aspect-square h-[100cqh] animate-shimmer-slide">
          <span className="absolute -inset-full animate-spin-around bg-[conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,#fff_var(--spread),transparent_var(--spread))]" />
        </span>
      </span>
      {children}
      <span aria-hidden className="absolute inset-(--cut) -z-20 rounded-[6px] bg-azul transition-colors group-hover:bg-[#2babf8]" />
    </Link>
  );
}
