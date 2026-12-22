import { site, type InfoBlock } from "@/config/site";
import { showReviewMarkers } from "@/config/publication";
import { Icon } from "@/components/ui/icons";
import { ReviewMarker } from "@/components/ui/ReviewMarker";

/**
 * Faixa "Como funciona o atendimento" (opção A aprovada na Fase 04):
 * área de atendimento, horários e valores, abaixo dos cartões de serviço.
 * Blocos sem resumo ficam ocultos; sem nenhum preenchido, a faixa inteira some.
 * Blocos com `hidden: true` (decisão da cliente) nunca aparecem, nem como marcador de revisão.
 */
export function ServiceInfoBand() {
  const { info } = site.services;
  const { serviceInfo: t } = site.ui;

  const blocks: { key: string; icon: string; label: string; data: InfoBlock }[] = [
    { key: "area", icon: "map-pin", label: t.areaLabel, data: info.area },
    { key: "hours", icon: "clock", label: t.hoursLabel, data: info.hours },
    { key: "pricing", icon: "wallet", label: t.pricingLabel, data: info.pricing },
  ];
  const visible = blocks.filter((b) => !b.data.hidden && (b.data.summary || showReviewMarkers));

  if (visible.length === 0) return null;

  return (
    <div className="border-olive mt-12 border-t-2 pt-8 sm:mt-16">
      <h3 className="text-subtitle text-graphite">{t.title}</h3>
      <ul className={`mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 ${visible.length >= 3 ? "lg:grid-cols-3" : ""}`}>
        {visible.map((b) => (
          <li key={b.key} className="flex gap-4">
            <span className="bg-sage text-olive-deep grid size-11 shrink-0 place-items-center rounded-full">
              <Icon name={b.icon} size={20} strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-semibold">{b.label}</p>
              {b.data.summary ? (
                <p className="text-graphite/80 mt-1">{b.data.summary}</p>
              ) : (
                <p className="mt-1">
                  <ReviewMarker label={b.label} />
                </p>
              )}
              {b.data.details.length > 0 && (
                <ul className="text-graphite/70 mt-2 flex flex-col gap-1 text-[0.95rem]">
                  {b.data.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
