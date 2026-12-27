import Image from "next/image";
import type { ImageAsset } from "@/config/site";

type Shape = "pebble" | "pebble-alt" | "leaf" | "leaf-alt" | "soft" | "rect";

const shapeClass: Record<Shape, string> = {
  pebble: "shape-pebble",
  "pebble-alt": "shape-pebble-alt",
  leaf: "shape-leaf",
  "leaf-alt": "shape-leaf-alt",
  soft: "rounded-[2rem]",
  /** Retângulo com cantos discretos: usado na galeria desde 27/12/2026 */
  rect: "rounded-2xl",
};

type Props = {
  image: ImageAsset;
  shape?: Shape;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Fotografia com recorte orgânico. As fotos e seus enquadramentos
 * ficam em src/config/images.ts (guia: FOTOS.md).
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
