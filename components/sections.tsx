import { ArrowRight, CalendarCheck, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandArcs, BrandCross } from "./brand";
import { iconMap, WhatsAppIcon } from "./icons";
import { HoverLift, Reveal } from "./motion";
import { ButtonLink, PendingChip } from "./ui";
import { fullAddress, maps, site } from "@/lib/site";
import type { Service } from "@/lib/services";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-medical-50 via-white to-white">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <BrandArcs className="pointer-events-none absolute -right-24 -top-16 h-[420px] w-[420px] opacity-[0.12]" />
      <div className="container relative py-16 sm:py-20">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
            <Link href="/" className="hover:text-navy">Home</Link> <span aria-hidden="true">/</span> <span className="text-navy">{eyebrow}</span>
          </nav>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  const Icon = iconMap[service.icon];
  return (
    <Reveal delay={Math.min(index * 0.06, 0.3)} className="h-full">
      <HoverLift className="card group relative flex h-full flex-col overflow-hidden p-7 transition-shadow hover:shadow-lift">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-medical-50 transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-3">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-medical to-navy text-white shadow-card">
            <Icon className="h-6 w-6" />
          </span>
          {!service.confirmed && <PendingChip />}
        </div>
        <h3 className="relative mt-6 text-xl font-bold">{service.title}</h3>
        <p className="relative mt-3 flex-1 leading-relaxed text-ink-soft">{service.description}</p>
        <Link href={`/book?service=${service.slug}`} className="relative mt-6 inline-flex items-center gap-1.5 font-semibold text-medical-600 hover:text-navy">
          Book an appointment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </HoverLift>
    </Reveal>
  );
}

export function CtaBand({ title = "Ready to see the doctor?", text = "Book your appointment online, call the practice or send us a WhatsApp message." }: { title?: string; text?: string }) {
  return (
    <section className="container section">
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-navy via-navy-800 to-navy-950 px-8 py-14 text-white sm:px-14">
          <BrandArcs className="pointer-events-none absolute -right-16 -top-10 h-[360px] w-[360px] opacity-25" />
          <BrandCross className="pointer-events-none absolute bottom-6 right-[30%] h-16 w-16 opacity-10" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-lg text-white/80">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book" variant="light"><CalendarCheck className="h-4 w-4" /> Book Now</ButtonLink>
              <ButtonLink href={site.contact.whatsappHref} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</ButtonLink>
              <a href={site.contact.phoneHref} className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10">
                <Phone className="h-4 w-4" /> {site.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-3xl border border-navy-100 bg-medical-50 shadow-card ${className}`}>
      <iframe
        title={`Map showing ${site.name} at ${fullAddress}`}
        src={maps.embed}
        className="h-full min-h-[340px] w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

export function ContactList({ compact = false }: { compact?: boolean }) {
  const items = [
    { Icon: Phone, label: "Telephone", value: site.contact.phoneDisplay, href: site.contact.phoneHref },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: site.contact.whatsappDisplay, href: site.contact.whatsappHref },
    { Icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { Icon: MapPin, label: "Address", value: fullAddress, href: maps.directions },
  ];
  return (
    <ul className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
      {items.map(({ Icon, label, value, href }) => (
        <li key={label}>
          <a
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex gap-4 rounded-2xl border border-navy-100 bg-white p-4 transition hover:border-medical-300 hover:shadow-card"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-medical-50 text-medical-600 transition group-hover:bg-medical group-hover:text-white">
              <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wider text-ink-muted">{label}</span>
              <span className="mt-0.5 block break-words font-medium text-navy-900">{value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HoursCard() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 font-display font-semibold text-navy-900"><Clock className="h-4 w-4 text-medical" /> Consulting hours</p>
        {site.hours.pending && <PendingChip>To be confirmed</PendingChip>}
      </div>
      <dl className="mt-3 divide-y divide-navy-100/70 text-sm">
        {site.hours.rows.map((r) => (
          <div key={r.day} className="flex justify-between gap-4 py-2">
            <dt className="text-ink-soft">{r.day}</dt>
            <dd className="font-medium text-navy-900">{r.time}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-ink-muted">Please call ahead to confirm availability.</p>
    </div>
  );
}

export function DirectionsButton({ className }: { className?: string }) {
  return (
    <ButtonLink href={maps.directions} variant="secondary" className={className}>
      <Navigation className="h-4 w-4" /> Get Directions
    </ButtonLink>
  );
}
