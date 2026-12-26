import { site } from "@/config/site";
import { fill } from "@/lib/text";
import { OrganicImage } from "@/components/ui/OrganicImage";
import { InstagramIcon } from "@/components/ui/icons";
import { PendingApproval } from "@/components/ui/PendingApproval";
import { ProfessionalDetails } from "./ProfessionalDetails";

export function About() {
  const { about, contact } = site;
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="section-y">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="relative mx-auto w-[84%] max-w-sm sm:w-full lg:order-1 lg:col-span-5 lg:max-w-none">
          <OrganicImage
            image={about.image}
            shape="leaf-alt"
            sizes="(min-width: 1024px) 36vw, (min-width: 640px) 24rem, 88vw"
            className="aspect-[4/5] w-full"
          />
          <div aria-hidden="true" className="shape-pebble bg-sage absolute -bottom-8 -left-8 -z-10 size-40" />
        </div>

        <div className="lg:order-2 lg:col-span-7">
          <h2 id="sobre-titulo" className="text-title text-graphite">
            {about.title}
          </h2>
          <div className="text-lead text-graphite/80 mt-7 max-w-[36rem] space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <PendingApproval area="about" className="mt-4" />
          <ProfessionalDetails />
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-olive-deep decoration-olive/30 hover:decoration-olive-deep mt-8 inline-flex min-h-11 items-center gap-3 py-2 font-semibold underline decoration-2 underline-offset-[6px] transition-colors"
          >
            <InstagramIcon size={20} />
            {fill(site.ui.about.instagramLink, { handle: contact.instagramHandle })}
          </a>
        </div>
      </div>
    </section>
  );
}
