"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nameVars, site, whatsappLink } from "@/config/site";
import { fill } from "@/lib/text";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/Button";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca no menu a seção que está na tela
  useEffect(() => {
    // O hero entra na observação para limpar o destaque quando o topo está na tela
    const sections = ["#inicio", ...site.nav.map((item) => item.href)]
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "inicio" ? "" : `#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-cream/92 shadow-[0_1px_0_rgba(52,59,50,0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex min-h-12 flex-col justify-center leading-none"
          aria-label={fill(site.ui.header.homeLabel, nameVars)}
        >
          <span className="font-display text-graphite text-[1.45rem]">{site.name}</span>
          <span className="text-olive-deep mt-1 text-[0.8125rem] font-medium">{site.role}</span>
        </a>

        <nav aria-label={site.ui.header.navLabel} className="hidden md:block">
          <ul className="flex items-center gap-2 text-[0.95rem] font-medium">
            {site.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors ${
                      isActive ? "bg-sage text-olive-deep" : "text-graphite/80 hover:text-olive-deep"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden md:block">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary", "!min-h-11 !py-2.5")}
          >
            <WhatsAppIcon size={18} />
            {site.ui.cta.whatsappShort}
          </a>
        </div>

        <button
          type="button"
          className="text-graphite -mr-2 grid size-12 place-items-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? site.ui.header.closeMenu : site.ui.header.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="menu-mobile"
        aria-label={site.ui.header.mobileNavLabel}
        hidden={!open}
        className="bg-cream h-[calc(100dvh-4.5rem)] overflow-y-auto px-5 pb-10 md:hidden"
      >
        <ul className="border-graphite/10 flex flex-col border-t pt-2">
          {site.nav.map((item) => (
            <li key={item.href} className="border-graphite/10 border-b">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active === item.href ? "location" : undefined}
                className="font-display text-graphite aria-[current=location]:text-olive-deep flex min-h-16 items-center text-[2rem]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("primary", "mt-8 w-full")}
        >
          <WhatsAppIcon size={20} />
          {site.ui.cta.whatsapp}
        </a>
        <a
          href={site.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("ghost", "mt-3 w-full")}
        >
          <InstagramIcon size={20} />@{site.contact.instagramHandle}
        </a>
      </nav>
    </header>
  );
}
