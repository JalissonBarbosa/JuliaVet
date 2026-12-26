import { site, type PendingArea } from "@/config/site";
import { showReviewMarkers } from "@/config/publication";

/**
 * Aviso de texto aguardando aprovação, exibido só em desenvolvimento e prévia.
 * O texto vem de site.review.pendingApproval; null = sem aviso. Na produção nunca aparece.
 */
export function PendingApproval({
  area,
  tone = "light",
  className = "",
}: {
  area: PendingArea;
  tone?: "light" | "dark";
  className?: string;
}) {
  const label = site.review.pendingApproval[area];
  if (!showReviewMarkers || !label) return null;
  return (
    <p className={className}>
      <span
        data-review-marker=""
        data-pending={area}
        className={`inline-block rounded-md border border-dashed px-2 py-0.5 text-[0.8125rem] font-medium ${
          tone === "dark"
            ? "border-coral/60 bg-coral/15 text-coral"
            : "border-coral-deep/50 bg-coral/10 text-coral-deep"
        }`}
      >
        {label}
      </span>
    </p>
  );
}
