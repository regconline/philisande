/**
 * Central practice configuration.
 * Update this file as new, verified practice information becomes available.
 * Anything marked `pending` is shown on the site as a clearly-labelled placeholder.
 */

export const site = {
  name: "Philasande Medicare",
  legalName: "Dr TG Dlamini & Partners Inc",
  tagline: "Health Care Trust",
  doctor: {
    name: "Dr T.G. Dlamini",
    title: "Medical Practitioner",
    hpcsaNumber: "MP0947555",
    practiceNumber: "1325930",
    photo: "/images/dr-tg-dlamini.jpg",
  },
  contact: {
    phoneDisplay: "078 494 9024",
    phoneHref: "tel:+27784949024",
    phoneE164: "+27784949024",
    whatsappDisplay: "+27 78 494 9024",
    whatsappHref: "https://wa.me/27784949024",
    email: "philasandemedicare@gmail.com",
    address: {
      street: "E1016 Ntombela Road",
      suburb: "KwaMashu",
      city: "Durban",
      postalCode: "4360",
      province: "KwaZulu-Natal",
      country: "South Africa",
      countryCode: "ZA",
    },
  },
  /** Trading hours still need confirmation from the practice. */
  hours: {
    pending: true,
    rows: [
      { day: "Monday – Friday", time: "To be confirmed" },
      { day: "Saturday", time: "To be confirmed" },
      { day: "Sunday & public holidays", time: "To be confirmed" },
    ],
  },
  /** Add the real URLs once the practice pages exist. Empty = shown as "coming soon". */
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    google: "",
  },
} as const;

export const fullAddress = `${site.contact.address.street}, ${site.contact.address.suburb}, ${site.contact.address.city}, ${site.contact.address.postalCode}, ${site.contact.address.country}`;

const mapsQuery = encodeURIComponent(
  `${site.contact.address.street}, ${site.contact.address.suburb}, ${site.contact.address.city} ${site.contact.address.postalCode}`,
);

export const maps = {
  embed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  place: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
};

export const whatsappWithText = (text: string) =>
  `${site.contact.whatsappHref}?text=${encodeURIComponent(text)}`;

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Health Blog" },
  { href: "/contact", label: "Contact" },
] as const;
