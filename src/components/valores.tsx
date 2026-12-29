export type Valor = { titulo: string; texto: string };

/** Sección clara, como una lámina de acero: título a un lado y lista con renglones al otro. */
export function Valores({ titulo, valores }: { titulo: string; valores: Valor[] }) {
  return (
    <section className="sombra bg-lamina text-tinta">
      <div className="contenedor grid gap-x-16 gap-y-12 py-20 md:grid-cols-[1fr_1.5fr] md:py-32">
        <h2 className="titulo-seccion">{titulo}</h2>
        <dl>
          {valores.map(({ titulo, texto }) => (
            <div
              key={titulo}
              className="grid gap-x-8 gap-y-1.5 border-t border-tinta/30 py-6 last:border-b lg:grid-cols-[1fr_1.2fr] lg:items-baseline"
            >
              <dt className="font-titulo text-[1.75rem] leading-tight font-medium">{titulo}</dt>
              <dd className="text-[17px] leading-snug text-tinta/80">{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
