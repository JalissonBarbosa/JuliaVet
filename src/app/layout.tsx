import type { Metadata, Viewport } from "next";
import "./globals.css";
import { allServices, site } from "@/config/site";
import { assertPublishable, siteMode } from "@/config/publication";

// Trava de publicação: interrompe o build de produção enquanto houver pendências.
assertPublishable(siteMode);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#657B50",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.seo.businessName,
  description: site.seo.description,
  url: site.url,
  telephone: `+${site.contact.whatsappNumber}`,
  sameAs: [site.contact.instagramUrl],
  founder: {
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    honorificPrefix: site.honorific,
    jobTitle: site.profession,
  },
  ...(site.services.info.area.summary ? { areaServed: site.services.info.area.summary } : {}),
  ...(site.professional.showRegistry && site.professional.crmv ? { identifier: site.professional.crmv } : {}),
  makesOffer: allServices.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, description: s.summary },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a
          href="#conteudo"
          className="focus:bg-graphite focus:text-cream sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:px-5 focus:py-3"
        >
          {site.ui.skipToContent}
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
