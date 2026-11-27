import type { Metadata } from "next";
import { Suspense } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import NavitasPortal, { OtherWaysToBook } from "@/components/navitas/NavitasPortal";
import { HoursCard, PageHero } from "@/components/sections";
import { navitasConfig } from "@/lib/navitas/config";

export const metadata: Metadata = {
  title: "Book an Appointment — Navitas Patient Portal",
  description: "Book an appointment with Dr T.G. Dlamini at Philasande Medicare, KwaMashu, through the Navitas patient portal, by phone or on WhatsApp.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  const live = navitasConfig.mode === "live";
  return (
    <>
      <PageHero
        eyebrow="Book Now"
        title="Book your appointment"
        intro={live
          ? "Sign in to the secure Navitas patient portal to book and manage your appointments."
          : "Online booking through the Navitas patient portal is being set up. Preview the experience below, or book now by phone or WhatsApp."}
      />
      <section className="section pt-2">
        <div className="container grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <Suspense fallback={<div className="h-[520px] animate-pulse rounded-3xl bg-medical-50" />}>
              <NavitasPortal />
            </Suspense>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <OtherWaysToBook />
            <HoursCard />
            <div className="rounded-2xl bg-navy-50 p-5 text-sm text-ink-soft">
              <p className="flex items-center gap-2 font-semibold text-navy-900"><ShieldCheck className="h-4 w-4 text-teal" /> Your privacy</p>
              <p className="mt-2">Patient records are managed in the practice’s authorised Navitas system. This website does not store patient information.</p>
              <p className="mt-2 flex items-center gap-2"><Lock className="h-3.5 w-3.5" /> Connections are encrypted (HTTPS).</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
