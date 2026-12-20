import Image from "next/image";
import { images, type SlotId } from "@/lib/images";

type Props = {
  slot: SlotId;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Imagen a sangre dentro de un contenedor `relative`.
 * Sin `src` configurado muestra un marcador claramente identificado (nunca una foto inventada).
 */
export function Photo({ slot, priority = false, sizes = "100vw", className = "" }: Props) {
  const img = images[slot];
  const focus = img.focus ?? "50% 50%";

  if (img.src) {
    return (
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={90}
        className={`object-cover ${className}`}
        style={{ objectPosition: focus }}
      />
    );
  }

  const isOmar = img.kind === "omar";
  return (
    <div
      role="img"
      aria-label={`Marcador de imagen pendiente: ${img.alt}`}
      data-slot={slot}
      className={`absolute inset-0 flex items-start justify-start overflow-hidden ${className}`}
      style={{
        background: isOmar
          ? "radial-gradient(120% 90% at 70% 20%, #3a342c 0%, #1b1a18 55%, #0e0e0c 100%)"
          : "radial-gradient(110% 90% at 30% 15%, #5a5044 0%, #2a2621 55%, #14130f 100%)",
      }}
    >
      <div className="m-4 mt-20 max-w-[34ch] border border-dashed border-bone/25 p-3 text-bone/60 sm:m-6 sm:mt-24">
        <p className="eyebrow !text-[0.62rem] text-clay">
          {isOmar ? "Foto real de Omar · pendiente" : "Imagen complementaria · pendiente"}
        </p>
        <p className="mt-1.5 font-sans text-[0.72rem] leading-snug">{img.hint}</p>
        <p className="mt-1.5 font-mono text-[0.62rem] text-bone/35">slot: {slot}</p>
      </div>
    </div>
  );
}
