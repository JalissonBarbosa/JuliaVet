import { site, whatsappLink } from "@/config/site";
import { showReviewMarkers } from "@/config/publication";
import { ReviewMarker } from "@/components/ui/ReviewMarker";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-graphite text-cream/80 pb-24 md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-cream text-3xl">{site.name}</p>
          <p className="mt-2 text-sm">{site.role}</p>
          {site.professional.showRegistry &&
            (site.professional.crmv ? (
              <p className="mt-1 text-sm">
                {site.fullName}, {site.professional.crmv}
              </p>
            ) : (
              showReviewMarkers && (
                <p className="mt-1 text-sm">
                  <ReviewMarker label={site.ui.about.registryLabel} tone="dark" />
                </p>
              )
            ))}
          {!site.professional.showRegistry && site.review.registryPending && showReviewMarkers && (
            <p className="mt-2 text-sm">
              <ReviewMarker label={site.review.registryPendingLabel} tone="dark" />
            </p>
          )}
        </div>
        <ul className="flex flex-col gap-1 text-[0.95rem] sm:flex-row sm:gap-6">
          <li>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream inline-flex min-h-11 items-center gap-2"
            >
              <WhatsAppIcon size={18} /> {site.contact.whatsappDisplay}
            </a>
          </li>
          <li>
            <a
              href={site.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream inline-flex min-h-11 items-center gap-2"
            >
              <InstagramIcon size={18} /> @{site.contact.instagramHandle}
            </a>
          </li>
        </ul>
      </div>
      <div className="border-cream/10 border-t">
        <p className="text-cream/60 mx-auto max-w-7xl px-5 py-6 text-sm sm:px-8">
          © {year} {site.name}. {site.ui.footer.rights}
        </p>
      </div>
    </footer>
  );
}
