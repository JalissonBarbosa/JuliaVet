import { nameVars, site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { ContactForm } from "@/components/forms/ContactForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Contact() {
  const { contactSection, contact, ui } = site;
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="section-y bg-olive-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 id="contato-titulo" className="text-title">
            {contactSection.title}
          </h2>
          <p className="text-lead text-cream/85 mt-6 max-w-md">{fill(contactSection.intro, nameVars)}</p>

          {/* Sequência real do atendimento: por isso a numeração */}
          <ol aria-label={ui.contact.stepsLabel} className="mt-10 flex flex-col gap-5">
            {contactSection.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="bg-coral font-display text-graphite grid size-10 shrink-0 place-items-center rounded-full text-lg"
                >
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <p className="text-cream font-semibold">{step.title}</p>
                  <p className="text-cream/75 mt-0.5">{fill(step.text, nameVars)}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-10 hidden flex-col gap-3 lg:flex">
            <ContactLink
              href={whatsappLink()}
              label={ui.contact.whatsappLabel}
              value={contact.whatsappDisplay}
              icon={<WhatsAppIcon size={22} />}
            />
            <ContactLink
              href={contact.instagramUrl}
              label={ui.contact.instagramLabel}
              value={`@${contact.instagramHandle}`}
              icon={<InstagramIcon size={22} />}
            />
          </ul>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />

          <ul className="mt-6 flex flex-col gap-3 lg:hidden">
            <ContactLink
              href={whatsappLink()}
              label={ui.contact.whatsappLabel}
              value={contact.whatsappDisplay}
              icon={<WhatsAppIcon size={22} />}
            />
            <ContactLink
              href={contact.instagramUrl}
              label={ui.contact.instagramLabel}
              value={`@${contact.instagramHandle}`}
              icon={<InstagramIcon size={22} />}
            />
          </ul>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  label,
  value,
  icon,
}: {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-cream/10 hover:bg-cream/18 flex items-center gap-4 rounded-3xl p-4 transition-colors"
      >
        <span className="bg-cream text-olive-deep grid size-12 shrink-0 place-items-center rounded-full">{icon}</span>
        <span>
          <span className="text-cream/75 block text-sm">{label}</span>
          <span className="block text-lg font-semibold">{value}</span>
        </span>
      </a>
    </li>
  );
}
