import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicImage } from "@/components/ui/OrganicImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/icons";

/**
 * Todas as fotos em formato retangular, com cantos discretos (pedido de 27/12/2026).
 * A grade se adapta à quantidade de fotos em src/config/images.ts:
 * - 5 ou mais: a primeira em destaque (2×2) e as demais em quadrados;
 * - menos de 5: fotos verticais (4:5) lado a lado; no celular, a primeira
 *   ocupa a largura toda quando a quantidade é ímpar.
 */
const columns: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

export function Gallery() {
  const { gallery, contact } = site;
  const count = gallery.images.length;
  const featured = count >= 5;
  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="section-y">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="galeria-titulo" title={gallery.title} intro={gallery.intro} />
          <ButtonLink href={contact.instagramUrl} external variant="ghost" className="self-start lg:self-auto">
            <InstagramIcon size={20} />@{contact.instagramHandle}
          </ButtonLink>
        </div>

        {featured ? (
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4">
            {gallery.images.map((image, i) => (
              <li key={image.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                <OrganicImage
                  image={image}
                  shape="rect"
                  sizes={i === 0 ? "(min-width: 1024px) 40rem, 94vw" : "(min-width: 1024px) 20rem, 46vw"}
                  className="aspect-square w-full"
                />
              </li>
            ))}
          </ul>
        ) : (
          <ul className={`mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 ${columns[count] ?? "sm:grid-cols-4"}`}>
            {gallery.images.map((image, i) => (
              <li key={image.src} className={count % 2 === 1 && i === 0 ? "col-span-2 sm:col-span-1" : ""}>
                <OrganicImage
                  image={image}
                  shape="rect"
                  sizes={`(min-width: 1280px) ${Math.round(80 / count)}rem, (min-width: 640px) ${Math.round(100 / count)}vw, ${
                    count % 2 === 1 && i === 0 ? "94vw" : "46vw"
                  }`}
                  className="aspect-[4/5] w-full"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
