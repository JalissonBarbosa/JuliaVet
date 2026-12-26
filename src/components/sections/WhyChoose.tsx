import { site } from "@/config/site";
import { Icon } from "@/components/ui/icons";
import { PendingApproval } from "@/components/ui/PendingApproval";

export function WhyChoose() {
  const { why } = site;
  return (
    <section aria-labelledby="porque-titulo" className="section-y border-graphite/10 border-y bg-[#FBF1DE]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="porque-titulo" className="text-title text-graphite max-w-xl">
          {why.title}
        </h2>
        <PendingApproval area="why" className="mt-4" />

        <ul className="mt-12 grid gap-x-10 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {why.items.map((item) => (
            <li key={item.title} className="border-olive border-t-2 pt-6">
              <Icon name={item.icon} size={28} strokeWidth={1.5} className="text-olive-deep" />
              <h3 className="text-subtitle mt-5">{item.title}</h3>
              <p className="text-graphite/75 mt-3">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
