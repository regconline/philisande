import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandWave } from "./brand";
import { FacebookIcon, GoogleIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./icons";
import { fullAddress, maps, navLinks, site } from "@/lib/site";

const socials = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon, url: site.social.facebook },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon, url: site.social.instagram },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedInIcon, url: site.social.linkedin },
  { key: "google", label: "Google Business Profile", Icon: GoogleIcon, url: site.social.google },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto bg-navy-950 text-white/80">
      <BrandWave className="absolute -top-[39px] left-0 h-10 w-full" />
      <div className="container grid gap-12 pb-10 pt-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-block rounded-2xl bg-white p-3">
            <Image src="/images/philasande-logo.webp" alt={`${site.name} logo`} width={673} height={800} className="h-20 w-auto" sizes="80px" />
          </div>
          <p className="mt-5 max-w-sm leading-relaxed">
            General practice care for KwaMashu and surrounding communities, led by {site.doctor.name}.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {socials.map(({ key, label, Icon, url }) =>
              url ? (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-medical">
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ) : (
                <li key={key}>
                  <span title={`${label} — coming soon`} aria-label={`${label} — coming soon`} className="inline-flex h-10 w-10 cursor-default items-center justify-center rounded-full bg-white/5 text-white/35">
                    <Icon className="h-4 w-4" />
                  </span>
                </li>
              ),
            )}
          </ul>
          {!Object.values(site.social).some(Boolean) && <p className="mt-2 text-xs text-white/40">Social media pages coming soon.</p>}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {[...navLinks, { href: "/book", label: "Book Now" }].map((l) => (
              <li key={l.href}><Link href={l.href} className="transition hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li><a href={site.contact.phoneHref} className="flex gap-3 hover:text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-medical-300" />{site.contact.phoneDisplay}</a></li>
            <li><a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-medical-300" />WhatsApp {site.contact.whatsappDisplay}</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="flex gap-3 break-all hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-medical-300" />{site.contact.email}</a></li>
            <li><a href={maps.directions} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-medical-300" />{fullAddress}</a></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Practice details</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div><dt className="inline text-white/50">Practitioner: </dt><dd className="inline">{site.doctor.name}</dd></div>
            <div><dt className="inline text-white/50">HPCSA No: </dt><dd className="inline">{site.doctor.hpcsaNumber}</dd></div>
            <div><dt className="inline text-white/50">Practice No: </dt><dd className="inline">{site.doctor.practiceNumber}</dd></div>
            <div><dt className="inline text-white/50">Entity: </dt><dd className="inline">{site.legalName}</dd></div>
          </dl>
          <p className="mt-5 rounded-2xl bg-white/5 p-4 text-xs leading-relaxed text-white/60">
            In a medical emergency, call <a className="font-semibold text-white underline" href="tel:10177">10177</a> or <a className="font-semibold text-white underline" href="tel:112">112</a> from a mobile phone, or go to your nearest emergency unit.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy (POPIA)</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-white" prefetch={false}>Sitemap</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
