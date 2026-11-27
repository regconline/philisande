import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Eye, HandHeart, Lock, MessageCircle, Scale, Users } from "lucide-react";
import { BrandArcs } from "@/components/brand";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHero } from "@/components/sections";
import { PendingChip, SectionHeading } from "@/components/ui";
import JsonLd from "@/components/JsonLd";
import { getSiteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dr T.G. Dlamini & Philasande Medicare",
  description:
    "Meet Dr T.G. Dlamini, HPCSA-registered medical practitioner, and learn about Philasande Medicare — a general practice in KwaMashu, Durban.",
  alternates: { canonical: "/about" },
};

const values = [
  { Icon: HandHeart, title: "Compassion", text: "Every patient is treated with kindness, patience and dignity." },
  { Icon: MessageCircle, title: "Clear communication", text: "We take time to explain your condition and treatment in language you understand." },
  { Icon: Lock, title: "Confidentiality", text: "Your health information is private and protected in line with POPIA and HPCSA ethical rules." },
  { Icon: Scale, title: "Ethical practice", text: "Care guided by the professional and ethical standards of the HPCSA." },
  { Icon: Users, title: "Community focus", text: "A practice rooted in KwaMashu, serving local individuals and families." },
  { Icon: Eye, title: "Continuity of care", text: "Building lasting relationships so we understand your health over time." },
];

/**
 * Doctor profile. Fill in ONLY verified information supplied by Dr Dlamini.
 * Items left empty are shown as clearly-labelled placeholders.
 */
const profile = {
  qualifications: [] as string[],
  experience: "",
  interests: [] as string[],
  languages: [] as string[],
};

export default function AboutPage() {
  const url = getSiteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Physician",
          name: site.doctor.name,
          image: `${url}${site.doctor.photo}`,
          telephone: site.contact.phoneE164,
          worksFor: { "@id": `${url}/#clinic` },
          address: { "@type": "PostalAddress", streetAddress: site.contact.address.street, addressLocality: "KwaMashu, Durban", postalCode: site.contact.address.postalCode, addressCountry: "ZA" },
        }}
      />
      <PageHero
        eyebrow="About"
        title="About Philasande Medicare"
        intro="A general medical practice in KwaMashu, Durban, led by Dr T.G. Dlamini and committed to accessible, respectful and quality healthcare for our community."
      />

      <section className="section pt-4">
        <div className="container grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our practice" title="Healthcare rooted in our community" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                Philasande Medicare ({site.legalName}) is a general practice located at {site.contact.address.street}, {site.contact.address.suburb}. We provide primary healthcare consultations for individuals and families in KwaMashu and surrounding areas.
              </p>
              <p>
                Our approach is simple: listen carefully, examine thoroughly, explain clearly and refer appropriately when specialist or hospital care is needed.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="card grid grid-cols-2 gap-px overflow-hidden bg-navy-100/70 p-0">
              {[
                ["Practitioner", site.doctor.name],
                ["Registration", `HPCSA ${site.doctor.hpcsaNumber}`],
                ["Practice number", site.doctor.practiceNumber],
                ["Location", "KwaMashu, Durban"],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{k}</p>
                  <p className="mt-2 font-display text-lg font-bold text-navy-900">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DOCTOR PROFILE */}
      <section id="dr-dlamini" className="section scroll-mt-28 bg-gradient-to-b from-medical-50/70 to-white">
        <div className="container grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="relative mx-auto w-full max-w-md lg:sticky lg:top-32">
            <BrandArcs className="absolute -left-12 -top-10 h-[110%] w-[110%] -scale-x-100 opacity-80" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-lift">
              <Image
                src={site.doctor.photo}
                alt={`Portrait of ${site.doctor.name} in his consulting room at Philasande Medicare`}
                width={846}
                height={1128}
                sizes="(max-width: 1024px) 90vw, 440px"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Meet the doctor</p>
              <h2 className="mt-3 text-4xl font-extrabold">{site.doctor.name}</h2>
              <p className="mt-2 text-lg font-medium text-medical-600">{site.doctor.title}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-600">
                <BadgeCheck className="h-4 w-4" /> Registered with the HPCSA · {site.doctor.hpcsaNumber}
              </p>
            </Reveal>

            <Reveal delay={0.05} className="mt-8 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                {site.doctor.name} is the medical practitioner at Philasande Medicare in KwaMashu, providing general practice care to patients of all ages.
              </p>
              <div className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-5 text-base">
                <PendingChip>Biography awaiting confirmation</PendingChip>
                <p className="mt-2 text-amber-900">Dr Dlamini’s full professional biography will be added here once supplied and approved by the doctor.</p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {[
                { title: "Qualifications", items: profile.qualifications },
                { title: "Clinical interests", items: profile.interests },
                { title: "Experience", items: profile.experience ? [profile.experience] : [] },
                { title: "Languages", items: profile.languages },
              ].map((b, i) => (
                <Reveal key={b.title} delay={i * 0.05}>
                  <div className="card h-full p-6">
                    <h3 className="text-lg font-bold">{b.title}</h3>
                    {b.items.length ? (
                      <ul className="mt-3 space-y-1.5 text-ink-soft">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>
                    ) : (
                      <p className="mt-3"><PendingChip>To be confirmed</PendingChip></p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container">
          <SectionHeading align="center" eyebrow="Our values" title="Our philosophy of patient care" intro="Our commitment to quality healthcare is built on a few simple principles." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05}>
                <div className="group h-full rounded-3xl border border-navy-100 p-7 transition hover:-translate-y-1 hover:shadow-card">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-medical-50 text-medical-600 transition group-hover:bg-navy group-hover:text-white"><Icon className="h-6 w-6" /></span>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
