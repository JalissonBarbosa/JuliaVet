"use client";

import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Barra fixa de conversão, apenas no celular.
 * - Aparece depois que o hero (que já tem os mesmos botões) sai da tela.
 * - Some quando a seção de contato está visível, para não cobrir o formulário.
 */
export function MobileCtaBar() {
  const [pastHero, setPastHero] = useState(false);
  const [inContact, setInContact] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const contact = document.getElementById("contato");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const o = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: "-40% 0px 0px 0px" });
      o.observe(hero);
      observers.push(o);
    }
    if (contact) {
      const o = new IntersectionObserver(([e]) => setInContact(e.isIntersecting), { rootMargin: "0px 0px -15% 0px" });
      o.observe(contact);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const visible = pastHero && !inContact;

  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={`border-graphite/10 bg-cream/95 fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-[transform,opacity] duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="flex gap-3">
        <a
          href="#contato"
          className="text-graphite ring-graphite/25 flex min-h-12 flex-1 items-center justify-center rounded-full text-[0.95rem] font-semibold ring-1"
        >
          {site.ui.cta.contact}
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={fill(site.ui.cta.whatsappWithPhone, { phone: site.contact.whatsappDisplay })}
          className="bg-olive-deep text-cream flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full text-[0.95rem] font-semibold"
        >
          <WhatsAppIcon size={18} />
          {site.ui.cta.whatsappShort}
        </a>
      </div>
    </div>
  );
}
