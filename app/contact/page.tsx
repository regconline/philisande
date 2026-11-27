import type { Metadata } from "next";
import { CalendarCheck, Mail, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { ContactList, DirectionsButton, HoursCard, MapEmbed, PageHero } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Directions — Doctor in KwaMashu, Durban",
  description: `Contact Philasande Medicare: call ${site.contact.phoneDisplay}, WhatsApp, email ${site.contact.email} or visit us at ${fullAddress}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch with Philasande Medicare" intro="Call, WhatsApp, email or visit us in KwaMashu. For appointments, you can also book online.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.contact.phoneHref}><Phone className="h-4 w-4" /> Call {site.contact.phoneDisplay}</ButtonLink>
          <ButtonLink href={site.contact.whatsappHref} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</ButtonLink>
          <ButtonLink href={`mailto:${site.contact.email}`} variant="secondary"><Mail className="h-4 w-4" /> Email us</ButtonLink>
          <ButtonLink href="/book" variant="secondary"><CalendarCheck className="h-4 w-4" /> Book Now</ButtonLink>
        </div>
      </PageHero>

      <section className="section pt-4">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <Reveal>
              <SectionHeading eyebrow="Practice details" title={site.name} intro={<>{site.doctor.name} · {site.doctor.title}</>} />
            </Reveal>
            <Reveal delay={0.05}><ContactList compact /></Reveal>
            <Reveal delay={0.1}><HoursCard /></Reveal>
          </div>
          <div>
            <Reveal>
              <h2 className="mb-5 text-2xl font-bold">Send us a message</h2>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="map-heading">
        <div className="container">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="map-heading" className="text-2xl font-bold">Find us</h2>
              <p className="mt-1 text-ink-soft">{fullAddress}</p>
            </div>
            <DirectionsButton />
          </div>
          <Reveal><MapEmbed className="h-[440px]" /></Reveal>
        </div>
      </section>
    </>
  );
}
