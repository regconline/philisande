import Image from "next/image";
import { ArrowRight, BadgeCheck, CalendarCheck, HeartHandshake, Lock, MapPin, Quote, Smartphone, Star } from "lucide-react";
import { BrandArcs, BrandCross } from "@/components/brand";
import { WhatsAppIcon, GoogleIcon } from "@/components/icons";
import { Reveal, HoverLift } from "@/components/motion";
import { ContactList, CtaBand, DirectionsButton, HoursCard, MapEmbed, ServiceCard } from "@/components/sections";
import { ButtonLink, SectionHeading } from "@/components/ui";
import HeroMotion from "@/components/HeroMotion";
import { featuredServices } from "@/lib/services";
import { testimonials } from "@/lib/testimonials";
import { site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const reasons = [
  { Icon: BadgeCheck, title: "HPCSA-registered doctor", text: `Care from ${site.doctor.name}, registered with the Health Professions Council of South Africa (${site.doctor.hpcsaNumber}).` },
  { Icon: MapPin, title: "Right here in KwaMashu", text: "A local practice on Ntombela Road, easy to reach for families in KwaMashu and surrounding areas." },
  { Icon: Smartphone, title: "Easy to book", text: "Request an appointment online, call the practice or send a WhatsApp message — whichever suits you." },
  { Icon: Lock, title: "Confidential & respectful", text: "Your personal and health information is handled with care, in line with POPIA and medical confidentiality." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-medical-50 via-white to-teal-50/40">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
        <div className="container relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <HeroMotion>
            <p className="eyebrow">KwaMashu · Durban · {site.tagline}</p>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.04] sm:text-6xl">
              Caring for <span className="relative whitespace-nowrap text-medical">
                KwaMashu
                <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true"><path d="M2 9C50 3 150 1 198 7" stroke="#1A9E9A" strokeWidth="4" fill="none" strokeLinecap="round" /></svg>
              </span>
              , one patient at a time.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Philasande Medicare is a general medical practice led by {site.doctor.name}. Book a consultation, get directions or chat to us on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book"><CalendarCheck className="h-4 w-4" /> Book Now</ButtonLink>
              <ButtonLink href={site.contact.whatsappHref} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp Us</ButtonLink>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl border border-navy-100 bg-white/80 p-4 backdrop-blur">
                <dt className="text-ink-muted">Call the practice</dt>
                <dd className="mt-1 font-display text-lg font-bold text-navy"><a href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a></dd>
              </div>
              <div className="rounded-2xl border border-navy-100 bg-white/80 p-4 backdrop-blur">
                <dt className="text-ink-muted">Visit us</dt>
                <dd className="mt-1 font-display text-lg font-bold text-navy">{site.contact.address.street}</dd>
              </div>
            </dl>
          </HeroMotion>

          <HeroMotion delay={0.15} className="relative mx-auto w-full max-w-[460px]">
            <BrandArcs className="absolute -right-10 -top-8 h-[115%] w-[115%] opacity-90" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-white bg-medical-100 shadow-lift">
              <Image
                src={site.doctor.photo}
                alt={`${site.doctor.name}, medical practitioner at Philasande Medicare, seated at his consulting desk in KwaMashu`}
                width={846}
                height={1128}
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="absolute -left-4 bottom-10 rounded-2xl bg-white p-4 shadow-lift ring-1 ring-navy-100 sm:-left-10">
              <p className="font-display font-bold text-navy-900">{site.doctor.name}</p>
              <p className="text-sm text-ink-muted">{site.doctor.title} · HPCSA {site.doctor.hpcsaNumber}</p>
            </div>
            <BrandCross className="absolute -right-3 top-10 h-14 w-14 drop-shadow-lg" />
          </HeroMotion>
        </div>
      </section>

      {/* WELCOME */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Welcome</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">A message from {site.doctor.name}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <figure className="relative rounded-4xl bg-medical-50/70 p-8 sm:p-10">
              <Quote className="absolute right-8 top-8 h-10 w-10 text-medical-200" aria-hidden="true" />
              <blockquote className="space-y-4 pr-8 text-lg leading-relaxed text-navy-900 sm:pr-12">
                <p>
                  Welcome to Philasande Medicare. Our name speaks to what we hope for every person who walks through our doors — to live well and be healthy.
                </p>
                <p>
                  Whether you are visiting for the first time or have been with us for years, my aim is to listen carefully, explain clearly and treat you with dignity and respect. Thank you for trusting us with your health and the health of your family.
                </p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <Image src={site.doctor.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover object-top" />
                <div>
                  <p className="font-display font-bold text-navy-900">{site.doctor.name}</p>
                  <p className="text-sm text-ink-muted">{site.doctor.title}, Philasande Medicare</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* INTRO + SERVICES */}
      <section className="section relative overflow-hidden bg-gradient-to-b from-white to-medical-50/60">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our services"
              title="Everyday medical care, close to home"
              intro="Philasande Medicare provides general practitioner care for individuals and families in KwaMashu and the greater Durban area."
            />
            <Reveal><ButtonLink href="/services" variant="secondary">All services <ArrowRight className="h-4 w-4" /></ButtonLink></Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-navy to-navy-950 p-10 text-white">
              <BrandArcs className="absolute -right-20 -top-20 h-80 w-80 opacity-30" />
              <HeartHandshake className="h-12 w-12 text-medical-300" />
              <p className="mt-6 font-display text-3xl font-bold leading-snug text-white">“Philasande” — a wish for good health and wellbeing for every patient.</p>
              <p className="mt-4 text-white/70">That idea guides how we care for the KwaMashu community.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why Philasande Medicare" title="Care you can trust, from people who know your community" />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {reasons.map(({ Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 0.06}>
                  <HoverLift className="h-full rounded-3xl border border-navy-100 p-6 transition-shadow hover:shadow-card">
                    <Icon className="h-7 w-7 text-teal" />
                    <h3 className="mt-4 text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
                  </HoverLift>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — verified only */}
      <section className="section bg-medical-50/60">
        <div className="container">
          <SectionHeading align="center" eyebrow="Patient reviews" title="What our patients say" />
          {testimonials.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t, i) => (
                <Reveal key={t.name + i} delay={i * 0.08}>
                  <figure className="card h-full p-7">
                    {t.rating && <div className="flex gap-0.5 text-amber-400" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>}
                    <blockquote className="mt-4 leading-relaxed text-ink-soft">“{t.quote}”</blockquote>
                    <figcaption className="mt-5 text-sm font-semibold text-navy-900">{t.name} · <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-medical-600 underline">Verified on {t.source}</a></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mx-auto mt-10 max-w-2xl rounded-4xl border border-dashed border-medical-300 bg-white p-10 text-center">
                <GoogleIcon className="mx-auto h-8 w-8 text-medical" />
                <p className="mt-4 text-lg font-semibold text-navy-900">Verified patient reviews coming soon</p>
                <p className="mt-2 text-ink-soft">We only publish genuine, verifiable reviews. If you have visited the practice, you are welcome to share your experience with us directly.</p>
                <div className="mt-6"><ButtonLink href="/contact" variant="secondary">Share feedback</ButtonLink></div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* LOCATION */}
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Find us" title="Visit the practice in KwaMashu" intro={<>We are located at <strong className="text-navy-900">E1016 Ntombela Road, KwaMashu, Durban, 4360</strong>.</>} />
            <div className="mt-8"><ContactList compact /></div>
            <div className="mt-6 flex flex-wrap gap-3">
              <DirectionsButton />
              <ButtonLink href="/contact" variant="ghost">Contact page <ArrowRight className="h-4 w-4" /></ButtonLink>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <Reveal className="flex-1"><MapEmbed className="h-full min-h-[380px]" /></Reveal>
            <Reveal delay={0.08}><HoursCard /></Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
