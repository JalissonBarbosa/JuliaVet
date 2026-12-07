import Image from "next/image";
import type { ImageAsset } from "@/config/site";

type Shape = "pebble" | "pebble-alt" | "leaf" | "leaf-alt" | "soft";

const shapeClass: Record<Shape, string> = {
  pebble: "shape-pebble",
  "pebble-alt": "shape-pebble-alt",
  leaf: "shape-leaf",
  "leaf-alt": "shape-leaf-alt",
  soft: "rounded-[2rem]",
};

type Props = {
  image: ImageAsset;
  shape?: Shape;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Fotografia com recorte orgânico. Ao trocar o placeholder por uma foto real,
 * basta atualizar `src` e `placeholder: false` em src/config/site.ts.
 */
export function OrganicImage({ image, shape = "soft", sizes, priority, className = "" }: Props) {
  const isSvg = image.src.endsWith(".svg");
  return (
    <div className={`bg-sage relative overflow-hidden ${shapeClass[shape]} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={isSvg}
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </div>
  );
}
