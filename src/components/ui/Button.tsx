import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "coral" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.98rem] font-semibold transition-[background-color,color,transform,box-shadow] duration-300 active:scale-[0.98] min-h-12";

const variants: Record<Variant, string> = {
  primary: "bg-olive-deep text-cream hover:bg-graphite",
  coral: "bg-coral text-graphite hover:bg-[#e98f68]",
  ghost: "text-graphite ring-1 ring-graphite/25 hover:bg-graphite hover:text-cream hover:ring-graphite",
  light: "bg-cream text-graphite hover:bg-sage",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant = "primary", className = "", external, children, ...rest }: Props) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className={buttonClass(variant, className)} {...ext} {...rest}>
      {children}
    </a>
  );
}
