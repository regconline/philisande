"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Logo } from "./brand";
import { buttonClass } from "./ui";
import { WhatsAppIcon } from "./icons";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-navy-900 text-[13px] text-white/85 md:block">
        <div className="container flex h-9 items-center justify-between">
          <p>{site.contact.address.street}, {site.contact.address.suburb}, {site.contact.address.city}</p>
          <div className="flex items-center gap-5">
            <a href={site.contact.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white"><Phone className="h-3.5 w-3.5" />{site.contact.phoneDisplay}</a>
            <a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a>
          </div>
        </div>
      </div>

      <div className={clsx("border-b bg-white/90 backdrop-blur-xl transition-shadow duration-300", scrolled ? "border-navy-100 shadow-[0_6px_24px_-12px_rgba(15,63,128,0.25)]" : "border-transparent")}>
        <div className="container flex h-[76px] items-center justify-between gap-6">
          <Logo className="h-[58px] w-auto" priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={clsx("relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors", isActive(l.href) ? "text-navy" : "text-ink-soft hover:text-navy")}
                  >
                    {isActive(l.href) && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-medical-50" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="hidden h-11 w-11 items-center justify-center rounded-full border border-navy-100 text-[#1FAF5A] transition hover:bg-green-50 sm:inline-flex">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <Link href="/book" className={buttonClass("primary", "hidden px-5 py-2.5 sm:inline-flex")}>
              <CalendarCheck className="h-4 w-4" /> Book Now
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy-100 text-navy lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-76px)] overflow-y-auto border-t border-navy-100 bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container py-6">
              <ul className="space-y-1">
                {[...navLinks, { href: "/book", label: "Book Now" }].map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={clsx("block rounded-2xl px-4 py-3.5 font-display text-lg font-semibold", isActive(l.href) ? "bg-medical-50 text-navy" : "text-navy-900 hover:bg-medical-50")}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                <a href={site.contact.phoneHref} className={buttonClass("secondary")}><Phone className="h-4 w-4" /> Call {site.contact.phoneDisplay}</a>
                <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}><WhatsAppIcon className="h-4 w-4" /> WhatsApp us</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
