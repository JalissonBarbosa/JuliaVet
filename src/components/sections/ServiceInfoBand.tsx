import { site, type InfoBlock } from "@/config/site";
import { showReviewMarkers } from "@/config/publication";
import { Icon } from "@/components/ui/icons";
import { ReviewMarker } from "@/components/ui/ReviewMarker";

/**
 * Área de atendimento, horários e valores (faixa aprovada na Fase 04).
 * Desde 26/12/2026 aparece no bloco "Como agendar" da consulta domiciliar, sobre fundo escuro,
 * e vale para todos os serviços.
 * Blocos sem resumo ficam ocultos; sem nenhum preenchido, a faixa inteira some.
 * Blocos com `hidden: true` (decisão da cliente) nunca aparecem, nem como marcador de revisão.
 */
export function ServiceInfoBand() {
  const { info } = site.services;
  const { serviceInfo: t } = site.ui;

  const blocks: { key: string; icon: string; label: string; data: InfoBlock }[] = [
    { key: "area", icon: "map-pin", label: t.areaLabel, data: info.area },
    { key: "species", icon: "paw-print", label: t.speciesLabel, data: info.species },
    { key: "hours", icon: "clock", label: t.hoursLabel, data: info.hours },
    { key: "pricing", icon: "wallet", label: t.pricingLabel, data: info.pricing },
  ];
  const visible = blocks.filter((b) => !b.data.hidden && (b.data.summary || showReviewMarkers));

  if (visible.length === 0) return null;

  return (
    <ul className="mt-5 flex flex-col gap-5">
      {visible.map((b) => (
        <li key={b.key} className="flex gap-4">
          <span className="bg-sage text-olive-deep grid size-11 shrink-0 place-items-center rounded-full">
            <Icon name={b.icon} size={20} strokeWidth={1.7} />
          </span>
          <div>
            <p className="text-cream font-semibold">{b.label}</p>
            {b.data.summary ? (
              <p className="text-cream/80 mt-1">{b.data.summary}</p>
            ) : (
              <p className="mt-1">
                <ReviewMarker label={b.label} />
              </p>
            )}
            {b.data.details.length > 0 && (
              <ul className="text-cream/65 mt-1.5 flex flex-col gap-1 text-[0.95rem]">
                {b.data.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
