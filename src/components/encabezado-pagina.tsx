export function EncabezadoPagina({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <header className="fundido-encabezado contenedor pt-10 pb-14 text-center md:pt-[68px] md:pb-[88px]">
      <h1 className="text-[42px] leading-[1.2] font-bold tracking-tight md:text-[66px]">
        <span className="metal inline-block">{titulo}</span>
      </h1>
      <p className="mx-auto mt-2 max-w-5xl text-base leading-snug text-suave md:mt-4 md:text-[19px]">
        {texto}
      </p>
    </header>
  );
}
