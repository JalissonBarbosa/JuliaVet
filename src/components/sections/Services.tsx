import { Check } from "lucide-react";
import { nameVars, site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicImage } from "@/components/ui/OrganicImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon, WhatsAppIcon } from "@/components/ui/icons";
import { PendingApproval } from "@/components/ui/PendingApproval";

const tones = [
  { panel: "bg-sage", chip: "bg-olive-deep text-cream", check: "text-olive-deep" },
  { panel: "bg-[#F8DCCB]", chip: "bg-coral-deep text-cream", check: "text-coral-deep" },
];

/** Pet sitter: serviço secundário desde 26/12/2026, abaixo do "Sobre" */
export function Services() {
  const { services, ui } = site;
  return (
    <section id="pet-sitter" aria-labelledby="pet-sitter-titulo" className="section-y scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="pet-sitter-titulo" title={services.title} intro={services.intro} />
        <PendingApproval area="petSitter" className="mt-4" />

        {/* Cartões um abaixo do outro; a partir do tablet, foto vertical (4:5) ao lado do texto,
            para o animal aparecer inteiro (ajuste de 27/12/2026) */}
        <div className="mt-12 grid gap-6 sm:mt-16 lg:gap-8">
          {services.items.map((service, i) => {
            const tone = tones[i % tones.length];
            return (
              <article
                key={service.id}
                aria-labelledby={`servico-${service.id}`}
                className={`flex min-w-0 flex-col rounded-[2.5rem] p-3 sm:p-4 md:grid md:items-center md:gap-4 ${i % 2 === 1 ? "md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : "md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"} ${tone.panel}`}
              >
                <div className={`relative ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <OrganicImage
                    image={service.image}
                    shape="soft"
                    sizes="(min-width: 1280px) 29rem, (min-width: 768px) 38vw, 94vw"
                    className="aspect-[4/5] w-full"
                  />
                  <span
                    className={`absolute bottom-0 left-5 inline-grid size-14 translate-y-1/2 place-items-center rounded-full ring-[6px] sm:left-7 ${tone.chip} ${
                      i % 2 === 0 ? "ring-sage" : "ring-[#F8DCCB]"
                    }`}
                  >
                    <Icon name={service.icon} size={24} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-3 pt-12 pb-4 sm:px-5 sm:pb-6 md:px-6 md:py-8 lg:px-10">
                  <h3 id={`servico-${service.id}`} className="text-subtitle">
                    {service.title}
                  </h3>
                  <p className="text-graphite/80 mt-3 max-w-md">{service.summary}</p>

                  <ul className="border-graphite/10 mt-6 flex flex-col gap-2.5 border-t pt-6 text-[0.95rem]">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check size={20} aria-hidden="true" className={`mt-0.5 shrink-0 ${tone.check}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7 md:mt-0">
                    <ButtonLink
                      href={whatsappLink(
                        fill(ui.services.whatsappMessage, { ...nameVars, service: service.title.toLowerCase() }),
                      )}
                      external
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      <WhatsAppIcon size={20} />
                      <span className="sm:hidden">{ui.services.askShort}</span>
                      <span className="hidden sm:inline">
                        {fill(ui.services.askLong, { service: service.title.toLowerCase() })}
                      </span>
                    </ButtonLink>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="border-olive text-graphite/80 mt-10 max-w-3xl border-l-2 pl-5 sm:mt-12">{services.emergency}</p>
        <PendingApproval area="emergency" className="mt-3 pl-5" />
      </div>
    </section>
  );
}
