import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "light";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white shadow-[0_8px_20px_-8px_rgba(15,63,128,0.6)] hover:bg-navy-800 hover:shadow-[0_12px_28px_-10px_rgba(15,63,128,0.7)]",
  secondary: "border border-navy-100 bg-white text-navy hover:border-medical-300 hover:bg-medical-50",
  ghost: "text-navy hover:bg-medical-50",
  whatsapp: "bg-[#1FAF5A] text-white shadow-[0_8px_20px_-8px_rgba(31,175,90,0.6)] hover:bg-[#1a9a4f]",
  light: "bg-white text-navy hover:bg-medical-50",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return clsx(base, variants[variant], className);
}

export function ButtonLink({
  href, children, variant = "primary", className, external, ...rest
}: { href: string; children: ReactNode; variant?: Variant; className?: string; external?: boolean; "aria-label"?: string }) {
  const cls = buttonClass(variant, className);
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow, title, intro, align = "left", className,
}: { eyebrow?: string; title: ReactNode; intro?: ReactNode; align?: "left" | "center"; className?: string }) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={clsx("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

export function PendingChip({ children = "Awaiting confirmation" }: { children?: ReactNode }) {
  return <span className="pending-chip">{children}</span>;
}
