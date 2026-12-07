/**
 * Marcador de campo pendente, exibido só em desenvolvimento e prévia
 * (ver src/config/publication.ts). Na produção, campos vazios ficam ocultos.
 */
export function ReviewMarker({ label, tone = "light" }: { label: string; tone?: "light" | "dark" }) {
  return (
    <span
      data-review-marker=""
      className={`inline-block rounded-md border border-dashed px-1.5 text-[0.95em] ${
        tone === "dark" ? "border-cream/40 text-cream/70" : "border-coral-deep/50 bg-coral/10 text-coral-deep"
      }`}
    >
      [{label}]
    </span>
  );
}
