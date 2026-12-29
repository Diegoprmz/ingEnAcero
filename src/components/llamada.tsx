import { Boton } from "./boton";

type Props = { titulo: string; texto: string; boton: string };

export function Llamada({ titulo, texto, boton }: Props) {
  return (
    <section className="fundido contenedor py-16 text-center md:py-20">
      <h2 className="text-2xl font-bold tracking-tight md:text-[33px] md:leading-tight">{titulo}</h2>
      <p className="mx-auto mt-4 max-w-[640px] text-[15px] leading-snug text-suave">{texto}</p>
      <Boton href="/contacto" className="mt-5">
        {boton}
      </Boton>
    </section>
  );
}
