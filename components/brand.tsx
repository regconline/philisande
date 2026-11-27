import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({ className = "h-14 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className="inline-flex shrink-0 items-center">
      <Image
        src="/images/philasande-logo.webp"
        alt={`${site.name} logo — ${site.tagline}`}
        width={673}
        height={800}
        priority={priority}
        className={className}
        sizes="120px"
      />
    </Link>
  );
}

/** Decorative curved lines echoing the logo's arcs. Purely presentational. */
export function BrandArcs({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <path d="M200 20a180 180 0 0 1 0 360" stroke="#0F3F80" strokeWidth="22" strokeLinecap="round" />
      <path d="M232 70a140 140 0 0 1 30 270" stroke="#3882CB" strokeWidth="14" strokeLinecap="round" />
    </svg>
  );
}

/** Decorative medical cross echoing the logo mark. */
export function BrandCross({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <rect x="36" y="8" width="28" height="84" rx="14" fill="#3882CB" />
      <rect x="8" y="36" width="84" height="28" rx="14" fill="#3882CB" />
      <rect x="36" y="36" width="28" height="28" rx="10" fill="#0F3F80" opacity="0.85" />
    </svg>
  );
}

/** Curved wave divider, as seen at the bottom of the practice stationery. */
export function BrandWave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" className={className} style={flip ? { transform: "scaleY(-1)" } : undefined}>
      <path d="M0 50C320 10 720 0 1440 20V80H0Z" fill="#3882CB" opacity="0.9" />
      <path d="M0 62C380 30 820 22 1440 40V80H0Z" fill="#0F3F80" />
    </svg>
  );
}
