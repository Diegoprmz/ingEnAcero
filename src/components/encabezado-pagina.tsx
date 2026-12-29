export function EncabezadoPagina({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <header className="sombra-encabezado contenedor pt-14 pb-14 md:pt-24 md:pb-20">
      <h1 className="text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.02em]">{titulo}</h1>
      <p className="mt-9 max-w-[34rem] text-lg leading-snug text-suave md:text-xl">{texto}</p>
    </header>
  );
}
