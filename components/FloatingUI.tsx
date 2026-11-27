"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Cookie, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./icons";
import { site, whatsappWithText } from "@/lib/site";

const COOKIE_KEY = "pm-cookie-notice-v1";

function safeGet(key: string) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function safeSet(key: string, v: string) {
  try { window.localStorage.setItem(key, v); } catch { /* storage unavailable */ }
}

export default function FloatingUI() {
  const [showTop, setShowTop] = useState(false);
  const [showCookie, setShowCookie] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!safeGet(COOKIE_KEY)) setShowCookie(true);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismissCookie = () => { safeSet(COOKIE_KEY, "acknowledged"); setShowCookie(false); };

  return (
    <>
      {/* WhatsApp widget */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {waOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-label="WhatsApp chat"
              className="w-[300px] overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-navy-100"
            >
              <div className="flex items-center justify-between bg-[#1FAF5A] px-5 py-4 text-white">
                <div>
                  <p className="font-display font-semibold">{site.name}</p>
                  <p className="text-xs text-white/85">Typically replies during practice hours</p>
                </div>
                <button type="button" onClick={() => setWaOpen(false)} aria-label="Close WhatsApp chat" className="rounded-full p-1 hover:bg-white/15"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-3 bg-[#F1F5F1] p-5">
                <p className="rounded-2xl rounded-tl-sm bg-white p-3 text-sm text-ink shadow-sm">
                  Sawubona! 👋 How can we help you today? Please don’t share detailed medical information over WhatsApp.
                </p>
                <div className="grid gap-2">
                  {["I’d like to book an appointment", "I have a general enquiry"].map((t) => (
                    <a key={t} href={whatsappWithText(`Hello Philasande Medicare, ${t.charAt(0).toLowerCase() + t.slice(1)}.`)} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#1FAF5A]/30 bg-white px-3 py-2 text-left text-sm font-medium text-[#137a3e] transition hover:bg-green-50">
                      {t}
                    </a>
                  ))}
                </div>
              </div>
              <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white px-5 py-3.5 text-sm font-semibold text-[#137a3e] hover:bg-green-50">
                <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp chat
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-3">
          <AnimatePresence>
            {showTop && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
                aria-label="Back to top"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-lift ring-1 ring-navy-100 transition hover:bg-medical-50"
              >
                <ArrowUp className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>
          <motion.button
            type="button"
            onClick={() => setWaOpen((v) => !v)}
            aria-expanded={waOpen}
            aria-label={waOpen ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF5A] text-white shadow-[0_12px_30px_-8px_rgba(31,175,90,0.7)]"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#1FAF5A] opacity-20 motion-reduce:hidden" />
            {waOpen ? <X className="h-6 w-6" /> : <WhatsAppIcon className="h-7 w-7" />}
          </motion.button>
        </div>
      </div>

      {/* Cookie notice */}
      <AnimatePresence>
        {showCookie && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            role="region"
            aria-label="Cookie notice"
            className="fixed bottom-5 left-5 right-24 z-40 max-w-md rounded-2xl bg-white p-5 shadow-lift ring-1 ring-navy-100 sm:right-auto"
          >
            <div className="flex gap-3">
              <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-medical" />
              <div className="text-sm text-ink-soft">
                <p>
                  This website does not use advertising or tracking cookies. Embedded Google Maps may set its own cookies.
                  See our <Link href="/privacy-policy#cookies" className="font-semibold text-navy underline">Privacy Policy</Link>.
                </p>
                <button type="button" onClick={dismissCookie} className="mt-3 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800">
                  OK, got it
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
