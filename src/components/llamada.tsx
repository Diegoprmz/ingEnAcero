import { Boton } from "./boton";

type Props = { titulo: string; texto: string; boton: string };

export function Llamada({ titulo, texto, boton }: Props) {
  return (
    <section className="sombra contenedor grid items-end gap-x-16 gap-y-8 py-24 md:grid-cols-[1.4fr_1fr] md:py-40">
      <h2 className="titulo-seccion max-w-[14em]">{titulo}</h2>
      <div>
        <p className="max-w-[26rem] text-lg leading-snug text-suave">{texto}</p>
        <Boton href="/contacto" className="mt-6">
          {boton}
        </Boton>
      </div>
    </section>
  );
}
