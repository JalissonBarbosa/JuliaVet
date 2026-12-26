import { Check, Minus } from "lucide-react";
import { site } from "@/config/site";
import { Icon } from "@/components/ui/icons";

export function VetEye() {
  const { vetEye } = site;
  return (
    <section aria-labelledby="olhar-titulo" className="px-3 sm:px-5">
      <div className="bg-graphite text-cream relative mx-auto max-w-[90rem] overflow-hidden rounded-[2.5rem] px-5 py-[clamp(4rem,2.5rem+5vw,7rem)] sm:rounded-[3.5rem] sm:px-8">
        <div aria-hidden="true" className="shape-pebble bg-olive/30 absolute -top-40 -right-32 size-[26rem]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 id="olhar-titulo" className="text-title">
              {vetEye.title}
            </h2>
            <p className="text-lead text-cream/75 mt-6">{vetEye.intro}</p>
          </div>

          <ul className="mt-12 grid gap-10 sm:mt-16 md:grid-cols-3 md:gap-8">
            {vetEye.points.map((point) => (
              <li key={point.title} className="md:border-cream/15 md:border-t md:pt-8">
                <span className="bg-sage text-olive-deep grid size-14 place-items-center rounded-full">
                  <Icon name={point.icon} size={24} strokeWidth={1.6} />
                </span>
                <h3 className="text-subtitle mt-5">{point.title}</h3>
                <p className="text-cream/75 mt-3 max-w-sm">{point.text}</p>
              </li>
            ))}
          </ul>

          {/* Escopo do serviço: o diferencial é o olhar, não o atendimento clínico */}
          <div className="bg-cream/12 mt-14 grid gap-px overflow-hidden rounded-[2rem] sm:mt-20 md:grid-cols-[1.6fr_1fr]">
            <div className="bg-[#3D453A] p-6 sm:p-8">
              <h3 className="text-xl">{vetEye.scope.includesTitle}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {vetEye.scope.includes.map((item) => (
                  <li key={item} className="text-cream/85 flex gap-3">
                    <Check size={20} aria-hidden="true" className="text-sage mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              {vetEye.scope.emergency && (
                <p className="border-cream/15 text-cream/75 mt-6 max-w-[38rem] border-t pt-5">
                  {vetEye.scope.emergency}
                </p>
              )}
            </div>
            <div className="bg-[#3D453A] p-6 sm:p-8">
              <h3 className="text-xl">{vetEye.scope.excludesTitle}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {vetEye.scope.excludes.map((item) => (
                  <li key={item} className="text-cream/85 flex gap-3">
                    <Minus size={20} aria-hidden="true" className="text-coral mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
