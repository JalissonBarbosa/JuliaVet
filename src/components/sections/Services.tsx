import { Check } from "lucide-react";
import { nameVars, site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicImage } from "@/components/ui/OrganicImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon, WhatsAppIcon } from "@/components/ui/icons";
import { ServiceInfoBand } from "./ServiceInfoBand";

const tones = [
  { panel: "bg-sage", chip: "bg-olive-deep text-cream", check: "text-olive-deep" },
  { panel: "bg-[#F8DCCB]", chip: "bg-coral-deep text-cream", check: "text-coral-deep" },
];

export function Services() {
  const { services, ui } = site;
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="section-y">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id="servicos-titulo" title={services.title} intro={services.intro} />

        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-2 lg:gap-8">
          {services.items.map((service, i) => {
            const tone = tones[i % tones.length];
            return (
              <article
                key={service.id}
                aria-labelledby={`servico-${service.id}`}
                className={`flex min-w-0 flex-col rounded-[2.5rem] p-3 sm:p-4 ${tone.panel}`}
              >
                <div className="relative">
                  <OrganicImage
                    image={service.image}
                    shape="soft"
                    sizes="(min-width: 1024px) 38rem, 94vw"
                    className="aspect-[3/2] w-full"
                  />
                  <span
                    className={`absolute bottom-0 left-5 inline-grid size-14 translate-y-1/2 place-items-center rounded-full ring-[6px] sm:left-7 ${tone.chip} ${
                      i % 2 === 0 ? "ring-sage" : "ring-[#F8DCCB]"
                    }`}
                  >
                    <Icon name={service.icon} size={24} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-3 pt-12 pb-4 sm:px-5 sm:pb-6">
                  <h3 id={`servico-${service.id}`} className="text-[clamp(1.85rem,1.5rem+1.2vw,2.6rem)] leading-[1.1]">
                    {service.title}
                  </h3>
                  <p className="text-lead text-graphite/80 mt-4 max-w-md">{service.summary}</p>

                  <ul className="border-graphite/10 mt-7 flex flex-col gap-3.5 border-t pt-7">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check size={20} aria-hidden="true" className={`mt-0.5 shrink-0 ${tone.check}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-9">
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

        <ServiceInfoBand />
      </div>
    </section>
  );
}
