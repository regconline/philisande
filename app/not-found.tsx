import Link from "next/link";
import { ArrowLeft, CalendarCheck } from "lucide-react";
import { BrandArcs, BrandCross } from "@/components/brand";
import { ButtonLink } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <BrandArcs className="pointer-events-none absolute -right-24 top-0 h-[520px] w-[520px] opacity-10" />
      <div className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <BrandCross className="h-20 w-20" />
        <p className="mt-8 font-display text-7xl font-extrabold text-navy sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">We couldn’t find that page</h1>
        <p className="mt-3 max-w-md text-ink-soft">The page may have moved or no longer exists. Let’s get you back on track.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/"><ArrowLeft className="h-4 w-4" /> Back to home</ButtonLink>
          <ButtonLink href="/book" variant="secondary"><CalendarCheck className="h-4 w-4" /> Book an appointment</ButtonLink>
        </div>
        <nav aria-label="Helpful links" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-medical-600">
          <Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/blog">Health Blog</Link><Link href="/contact">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
