import Image from "next/image";

type Props = {
  /** Texto alternativo: qué se ve en la foto. */
  descripcion: string;
  /** Ruta dentro de /public. */
  src: string;
  sizes?: string;
  className?: string;
};

export function Foto({ descripcion, src, sizes = "100vw", className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt={descripcion} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
