import { Leaf } from "lucide-react";
import { allServices, nameVars, site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { ButtonLink } from "@/components/ui/Button";
import { OrganicImage } from "@/components/ui/OrganicImage";
import { PendingApproval } from "@/components/ui/PendingApproval";
import { Icon, WhatsAppIcon } from "@/components/ui/icons";

/** Cores dos ícones no cartão de serviços: a consulta em destaque, depois o pet sitter */
const chipTones = ["bg-olive-deep text-cream", "bg-sage text-olive-deep", "bg-coral/35 text-coral-deep"];

export function Hero() {
  const { hero, ui } = site;
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:flex lg:min-h-[min(100svh,52rem)] lg:items-center lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:gap-14 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <PendingApproval area="hero" className="mb-4" />
          <h1 id="hero-titulo" className="animate-rise text-display text-graphite max-w-[15ch]">
            {hero.title}
          </h1>
          <p className="animate-rise text-lead text-graphite/80 mt-6 max-w-xl [animation-delay:120ms] sm:mt-7">
            {hero.description}
          </p>

          <div className="animate-rise mt-8 flex flex-col items-stretch gap-2 [animation-delay:220ms] sm:mt-10 sm:flex-row sm:items-center sm:gap-3">
            <ButtonLink href={whatsappLink(fill(ui.consultation.whatsappMessage, nameVars))} external variant="primary">
              <WhatsAppIcon size={20} />
              {ui.consultation.cta}
            </ButtonLink>
            {/* No celular vira link discreto: a barra fixa já oferece os dois caminhos */}
            <a
              href="#contato"
              className="text-graphite decoration-graphite/30 sm:ring-graphite/25 sm:hover:bg-graphite sm:hover:text-cream inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold underline decoration-2 underline-offset-[6px] sm:no-underline sm:ring-1 sm:transition-colors"
            >
              {ui.cta.contact}
            </a>
          </div>

          <ul
            aria-label={ui.hero.highlightsLabel}
            className="animate-rise border-graphite/10 text-graphite/80 mt-10 hidden flex-wrap gap-x-7 gap-y-3 border-t pt-6 text-[0.95rem] font-medium [animation-delay:320ms] sm:flex"
          >
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Leaf size={16} aria-hidden="true" className="text-olive" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-[84%] max-w-[26rem] sm:w-full lg:col-span-5 lg:max-w-none">
          {/* fundo orgânico restrito à foto */}
          <div aria-hidden="true" className="shape-pebble-alt bg-sage absolute -inset-[7%] -z-10 translate-x-[5%]" />
          <div aria-hidden="true" className="bg-coral absolute -top-2 -right-2 z-10 size-14 rounded-full sm:size-20" />

          <OrganicImage
            image={hero.image}
            shape="pebble"
            priority
            sizes="(min-width: 1024px) 36vw, (min-width: 640px) 26rem, 84vw"
            className="animate-bloom aspect-[4/5] w-full shadow-[0_40px_80px_-40px_rgba(52,59,50,0.45)]"
          />

          <ul
            aria-label={ui.hero.servicesLabel}
            className="animate-rise bg-cream absolute -bottom-5 -left-[8%] flex flex-col gap-1.5 rounded-3xl p-3.5 shadow-[0_20px_50px_-24px_rgba(52,59,50,0.45)] [animation-delay:500ms] sm:-bottom-6 sm:p-5"
          >
            {allServices.map((service, i) => (
              <li key={service.id} className="flex items-center gap-3 text-[0.95rem] font-medium">
                <span className={`${chipTones[i % chipTones.length]} grid size-9 place-items-center rounded-full`}>
                  <Icon name={service.icon} size={18} />
                </span>
                {service.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
