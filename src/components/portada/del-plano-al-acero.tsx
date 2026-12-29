"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Props = { plano: React.ReactNode; acero: React.ReactNode; className?: string };

/** Porcentaje ya fabricado cuando nadie mueve el corte. */
const REPOSO = 66;

export function DelPlanoAlAcero({ plano, acero, className = "" }: Props) {
  const corte = useMotionValue(REPOSO);
  const izquierda = useMotionTemplate`${corte}%`;
  const recorteAcero = useMotionTemplate`inset(0 calc(100% - ${corte}%) 0 0)`;
  const recortePlano = useMotionTemplate`inset(0 0 0 ${corte}%)`;
  const sinMovimiento = useReducedMotion();
  const animacion = useRef<ReturnType<typeof animate> | null>(null);

  const mover = (destino: number, duracion: number) => {
    animacion.current?.stop();
    animacion.current = animate(corte, destino, {
      duration: sinMovimiento ? 0 : duracion,
      ease: [0.22, 1, 0.36, 1],
    });
  };

  useEffect(() => {
    if (sinMovimiento) return;
    const entrada = animate(corte, [0, REPOSO], { duration: 2.8, ease: [0.45, 0, 0.15, 1] });
    animacion.current = entrada;
    return () => entrada.stop();
  }, [corte, sinMovimiento]);

  const seguir = (e: React.PointerEvent<HTMLDivElement>) => {
    const caja = e.currentTarget.getBoundingClientRect();
    mover(Math.min(100, Math.max(0, ((e.clientX - caja.left) / caja.width) * 100)), 0.5);
  };

  return (
    <div
      aria-hidden
      onPointerDown={seguir}
      onPointerMove={seguir}
      onPointerLeave={() => mover(REPOSO, 1.4)}
      className={`relative touch-pan-y overflow-hidden mask-[linear-gradient(transparent,#000_16%)] select-none ${className}`}
    >
      <motion.div className="absolute inset-0" style={{ clipPath: recortePlano }}>
        {plano}
      </motion.div>
      <motion.div className="absolute inset-0" style={{ clipPath: recorteAcero }}>
        {acero}
      </motion.div>
      <motion.div className="pointer-events-none absolute inset-y-0 w-0" style={{ left: izquierda }}>
        <div className="absolute inset-y-0 -left-10 w-20 bg-[radial-gradient(closest-side,rgb(14_157_245/0.35),transparent)]" />
        <div className="absolute inset-y-0 -left-px w-0.5 bg-linear-to-b from-transparent via-[#bfe6ff] to-white" />
        <div className="absolute bottom-[6%] -left-2 size-4 rounded-full bg-white shadow-[0_0_22px_8px_var(--color-azul)]" />
      </motion.div>
    </div>
  );
}
