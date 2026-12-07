import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ id, title, intro, tone = "dark", align = "left", className = "" }: Props) {
  const center = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-2xl ${center} ${className}`}>
      <h2 id={id} className={`text-title ${tone === "light" ? "text-cream" : "text-graphite"}`}>
        {title}
      </h2>
      {intro && <p className={`text-lead mt-5 ${tone === "light" ? "text-cream/80" : "text-graphite/75"}`}>{intro}</p>}
    </div>
  );
}
