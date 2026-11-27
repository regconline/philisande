import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/figtree";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingUI from "@/components/FloatingUI";
import JsonLd from "@/components/JsonLd";
import MotionProvider from "@/components/MotionProvider";
import { getSiteUrl, site } from "@/lib/site";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Philasande Medicare | Doctor & General Practitioner in KwaMashu, Durban",
    template: "%s | Philasande Medicare, KwaMashu",
  },
  description:
    "Philasande Medicare is a medical practice in KwaMashu, Durban led by Dr T.G. Dlamini. Book a GP appointment, get directions to E1016 Ntombela Road, or contact us on 078 494 9024.",
  keywords: ["Doctor in KwaMashu", "General Practitioner KwaMashu", "Philasande Medicare", "Medical practice KwaMashu Durban", "Dr T.G. Dlamini", "GP Durban"],
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: site.name,
    url: siteUrl,
    title: "Philasande Medicare | Doctor in KwaMashu, Durban",
    description: "General practice care in KwaMashu, Durban, led by Dr T.G. Dlamini. Book online, call or WhatsApp.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#0F3F80",
  width: "device-width",
  initialScale: 1,
};

const clinicLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": `${siteUrl}/#clinic`,
  name: site.name,
  legalName: site.legalName,
  url: siteUrl,
  logo: `${siteUrl}/images/philasande-logo.png`,
  image: `${siteUrl}/images/dr-tg-dlamini.jpg`,
  telephone: site.contact.phoneE164,
  email: site.contact.email,
  medicalSpecialty: "PrimaryCare",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.address.street,
    addressLocality: `${site.contact.address.suburb}, ${site.contact.address.city}`,
    addressRegion: site.contact.address.province,
    postalCode: site.contact.address.postalCode,
    addressCountry: site.contact.address.countryCode,
  },
  areaServed: ["KwaMashu", "Durban", "eThekwini"],
  employee: {
    "@type": "Physician",
    name: site.doctor.name,
    jobTitle: site.doctor.title,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <JsonLd data={clinicLd} />
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <FloatingUI />
        </MotionProvider>
      </body>
    </html>
  );
}
