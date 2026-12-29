import Image from "next/image";

type Props = {
  /** Qué debe mostrar la foto. Sirve de texto alternativo cuando ya existe. */
  descripcion: string;
  /** Ruta dentro de /public. Sin ella se muestra el espacio reservado. */
  src?: string;
  sizes?: string;
  className?: string;
};

export function Foto({ descripcion, src, sizes = "100vw", className = "" }: Props) {
  return (
    <div className={`acero relative flex items-center justify-center overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={descripcion} fill sizes={sizes} className="object-cover" />
      ) : (
        <span className="px-4 text-center text-[11px] text-suave">Foto: {descripcion}</span>
      )}
    </div>
  );
}
