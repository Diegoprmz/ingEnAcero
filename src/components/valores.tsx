import { CircleCheck, Settings, Shield, Users } from "lucide-react";

const iconos = [CircleCheck, Settings, Shield, Users];

export type Valor = { titulo: string; texto: string };

export function Valores({ valores }: { valores: [Valor, Valor, Valor, Valor] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
      {valores.map(({ titulo, texto }, i) => {
        const Icono = iconos[i];
        return (
          <li key={titulo} className="rounded-xl border border-linea bg-tarjeta px-6 py-7 text-center">
            <span className="mx-auto flex size-[52px] items-center justify-center rounded-full bg-azul/15">
              <Icono aria-hidden className="size-6 text-azul" />
            </span>
            <h3 className="mt-3 text-lg font-semibold">{titulo}</h3>
            <p className="mt-2 text-[13px] leading-snug text-suave">{texto}</p>
          </li>
        );
      })}
    </ul>
  );
}
