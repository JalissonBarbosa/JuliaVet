import { Check } from "lucide-react";
import { nameVars, site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/icons";
import { PendingApproval } from "@/components/ui/PendingApproval";
import { ServiceInfoBand } from "./ServiceInfoBand";

/**
 * Seção principal: consulta domiciliar.
 * Usa o visual da antiga seção "O olhar veterinário" (aprovado na V3), agora logo abaixo do hero.
 */
export function Consultation() {
  const { consultation, ui } = site;
  return (
    <section id="consulta" aria-labelledby="consulta-titulo" className="scroll-mt-20 px-3 sm:px-5">
      <div className="bg-graphite text-cream relative mx-auto max-w-[90rem] overflow-hidden rounded-[2.5rem] px-5 py-[clamp(4rem,2.5rem+5vw,7rem)] sm:rounded-[3.5rem] sm:px-8">
        <div aria-hidden="true" className="shape-pebble bg-olive/30 absolute -top-40 -right-32 size-[26rem]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sage flex items-center gap-2.5 font-semibold">
              <Icon name={consultation.icon} size={20} strokeWidth={1.7} />
              {consultation.title}
            </p>
            <h2 id="consulta-titulo" className="text-title mt-4">
              {consultation.sectionTitle}
            </h2>
            <p className="text-lead text-cream/75 mt-6">{consultation.intro}</p>
            <PendingApproval area="consultation" tone="dark" className="mt-4" />
          </div>

          <ul className="mt-12 grid gap-10 sm:mt-16 md:grid-cols-3 md:gap-8">
            {consultation.points.map((point) => (
              <li key={point.title} className="md:border-cream/15 md:border-t md:pt-8">
                <span className="bg-sage text-olive-deep grid size-14 place-items-center rounded-full">
                  <Icon name={point.icon} size={24} strokeWidth={1.6} />
                </span>
                <h3 className="text-subtitle mt-5">{point.title}</h3>
                <p className="text-cream/75 mt-3 max-w-sm">{point.text}</p>
              </li>
            ))}
          </ul>

          <div className="bg-cream/12 mt-14 grid gap-px overflow-hidden rounded-[2rem] sm:mt-20 md:grid-cols-[1.4fr_1fr]">
            <div className="bg-[#3D453A] p-6 sm:p-8">
              <h3 className="text-xl">{consultation.includesTitle}</h3>
              <PendingApproval area="includes" tone="dark" className="mt-3" />
              <p className="text-cream/75 mt-3 max-w-md">{consultation.summary}</p>
              <ul className="border-cream/15 mt-6 flex flex-col gap-4 border-t pt-6 text-[1.05rem]">
                {consultation.includes.map((item) => (
                  <li key={item} className="text-cream/85 flex gap-3">
                    <Check size={20} aria-hidden="true" className="text-sage mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col bg-[#3D453A] p-6 sm:p-8">
              <h3 className="text-xl">{consultation.infoTitle}</h3>
              <PendingApproval area="area" tone="dark" className="mt-3" />
              <ServiceInfoBand />
              <div className="mt-auto pt-7">
                <ButtonLink
                  href={whatsappLink(fill(ui.consultation.whatsappMessage, nameVars))}
                  external
                  variant="coral"
                  className="w-full sm:w-auto"
                >
                  <WhatsAppIcon size={20} />
                  <span className="sm:hidden">{ui.consultation.ctaShort}</span>
                  <span className="hidden sm:inline">{ui.consultation.cta}</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
