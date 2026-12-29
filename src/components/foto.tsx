import Image, { type StaticImageData } from "next/image";

type Props = { src: StaticImageData; descripcion: string; sizes: string; className?: string };

/** Foto un poco apagada, que se enciende al pasar el cursor por su enlace (group/foto). */
export function Foto({ src, descripcion, sizes, className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden bg-linea ${className}`}>
      <Image
        src={src}
        alt={descripcion}
        fill
        sizes={sizes}
        placeholder="blur"
        className="object-cover brightness-[.86] saturate-[.8] transition duration-500 ease-out group-hover/foto:scale-[1.03] group-hover/foto:brightness-100 group-hover/foto:saturate-100"
      />
    </div>
  );
}
