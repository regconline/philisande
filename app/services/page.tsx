import type { Metadata } from "next";
import { CalendarCheck, Info, Phone } from "lucide-react";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero, ServiceCard } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Medical Services — General Practitioner in KwaMashu",
  description:
    "General practitioner services at Philasande Medicare, KwaMashu: consultations, medical certificates and more. Book an appointment with Dr T.G. Dlamini.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const hasPending = services.some((s) => !s.confirmed);
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Medical services at Philasande Medicare"
        intro="General practitioner care for you and your family in KwaMashu, Durban."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/book"><CalendarCheck className="h-4 w-4" /> Book an appointment</ButtonLink>
          <ButtonLink href={site.contact.phoneHref} variant="secondary"><Phone className="h-4 w-4" /> {site.contact.phoneDisplay}</ButtonLink>
        </div>
      </PageHero>

      <section className="section pt-6">
        <div className="container">
          {hasPending && (
            <Reveal>
              <div className="mb-10 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm text-amber-900">
                <Info className="mt-0.5 h-5 w-5 shrink-0" />
                <p>
                  Services marked <span className="pending-chip mx-1">Awaiting confirmation</span> are still being confirmed by the practice. Please call {site.contact.phoneDisplay} to check availability before your visit.
                </p>
              </div>
            </Reveal>
          )}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
          <p className="mt-10 text-sm text-ink-muted">
            Service information on this page is general and does not replace a consultation. Treatment is always based on an individual clinical assessment.
          </p>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Call or WhatsApp the practice and we’ll help you book the right appointment." />
    </>
  );
}
