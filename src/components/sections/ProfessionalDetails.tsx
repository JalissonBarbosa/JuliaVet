import { site } from "@/config/site";
import { showReviewMarkers } from "@/config/publication";
import { ReviewMarker } from "@/components/ui/ReviewMarker";

/**
 * Formação, experiência e registro profissional, exibidos no "Sobre".
 * Campos vazios ficam ocultos; sem nenhum campo preenchido, o bloco inteiro some.
 * Campos desativados pela profissional (show* = false) não aparecem nem como marcador de revisão.
 */
export function ProfessionalDetails() {
  const { professional, ui } = site;
  const education = professional.education.map(
    (e) => [e.title, e.institution].filter(Boolean).join(", ") + (e.year ? ` (${e.year})` : ""),
  );

  const items = [
    // Formação e experiência só entram se a profissional autorizar (showEducation / showExperience)
    ...(professional.showEducation ? [{ label: ui.about.educationLabel, values: education }] : []),
    ...(professional.showExperience
      ? [{ label: ui.about.experienceLabel, values: professional.experience ? [professional.experience] : [] }]
      : []),
    // CRMV só entra se a profissional autorizar a exibição (showRegistry)
    ...(professional.showRegistry
      ? [{ label: ui.about.registryLabel, values: professional.crmv ? [site.fullName, professional.crmv] : [] }]
      : []),
    // Exibição do CRMV em análise: na prévia aparece como marcador, na produção some
    ...(!professional.showRegistry && site.review.registryPending
      ? [{ label: ui.about.registryLabel, values: [] as string[], marker: site.review.registryPendingLabel }]
      : []),
  ].filter((item) => item.values.length > 0 || showReviewMarkers);

  if (items.length === 0) return null;

  return (
    <dl className="border-graphite/10 mt-8 grid max-w-[36rem] gap-x-8 gap-y-5 border-t pt-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-olive-deep text-sm font-semibold">{item.label}</dt>
          {item.values.length > 0 ? (
            item.values.map((v) => (
              <dd key={v} className="text-graphite/80 mt-1 [text-wrap:balance]">
                {v}
              </dd>
            ))
          ) : (
            <dd className="mt-1">
              <ReviewMarker label={"marker" in item && item.marker ? item.marker : item.label} />
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
