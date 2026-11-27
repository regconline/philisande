"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, LoaderCircle, Mail, Send, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { SUBJECTS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact-validation";
import { site } from "@/lib/site";
import { buttonClass } from "./ui";

const empty: ContactInput = { name: "", phone: "", email: "", subject: "", message: "", consent: false, website: "" };

type Status = "idle" | "loading" | "sent" | "mailto" | "error";

export default function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = <K extends keyof ContactInput>(k: K, v: ContactInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const openMailto = () => {
    const body = `Name: ${values.name}\nTelephone: ${values.phone}\nEmail: ${values.email}\n\n${values.message}`;
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Website enquiry: ${values.subject}`)}&body=${encodeURIComponent(body)}`;
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const v = validateContact(values);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) { setStatus("sent"); setValues(empty); return; }
      if (data.errors) { setErrors(data.errors); setStatus("idle"); return; }
      if (data.fallback === "mailto") { openMailto(); setStatus("mailto"); return; }
      setServerMsg(data.error || "Something went wrong."); setStatus("error");
    } catch {
      openMailto(); setStatus("mailto");
    }
  }

  if (status === "sent" || status === "mailto") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} role="status" aria-live="polite" className="card flex flex-col items-center p-10 text-center">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal">
          {status === "sent" ? <CircleCheck className="h-9 w-9" /> : <Mail className="h-8 w-8" />}
        </motion.span>
        <h3 className="mt-5 text-2xl font-bold">{status === "sent" ? "Thank you — message sent" : "Almost done — please press send"}</h3>
        <p className="mt-3 max-w-md text-ink-soft">
          {status === "sent"
            ? "We’ve received your message and will respond during practice hours. For urgent matters, please call the practice."
            : `Your email app has opened with your message ready to send to ${site.contact.email}. If it didn’t open, email us directly or call ${site.contact.phoneDisplay}.`}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClass("secondary", "mt-6")}>Send another message</button>
      </motion.div>
    );
  }

  const field = (k: keyof ContactInput) => ({
    id: `cf-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `cf-${k}-err` : undefined,
  });

  const Err = ({ k }: { k: keyof ContactInput }) => (
    <AnimatePresence>
      {errors[k] && (
        <motion.p id={`cf-${k}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="field-error">
          {errors[k]}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label">Full name *</label>
          <input {...field("name")} className="input" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="cf-phone" className="label">Telephone *</label>
          <input {...field("phone")} className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 078 123 4567" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="cf-email" className="label">Email *</label>
          <input {...field("email")} className="input" type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="cf-subject" className="label">Subject *</label>
          <select {...field("subject")} className="input" value={values.subject} onChange={(e) => set("subject", e.target.value)}>
            <option value="">Choose a subject…</option>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <Err k="subject" />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="label">Message *</label>
        <textarea {...field("message")} rows={5} className="input resize-y" value={values.message} onChange={(e) => set("message", e.target.value)} />
        <div className="flex justify-between gap-4">
          <Err k="message" />
          <span className="ml-auto mt-1.5 text-xs text-ink-muted">{values.message.length}/2000</span>
        </div>
        <p className="mt-1 text-xs text-ink-muted">Please don’t include detailed medical information. The doctor will discuss your health with you in person.</p>
      </div>

      {/* Honeypot (hidden from people) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
          <input {...field("consent")} type="checkbox" className="mt-0.5 h-5 w-5 rounded border-navy-100 text-navy accent-navy" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} />
          <span>I agree that Philasande Medicare may use these details to respond to my enquiry, as described in the <Link href="/privacy-policy" className="font-semibold text-navy underline">Privacy Policy</Link>. *</span>
        </label>
        <Err k="consent" />
      </div>

      {status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{serverMsg} Please try again or call {site.contact.phoneDisplay}.</p>}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-ink-muted"><ShieldCheck className="h-4 w-4 text-teal" /> Sent securely over HTTPS. We don’t store your message on this website.</p>
        <button type="submit" disabled={status === "loading"} className={buttonClass("primary", "min-w-[170px]")}>
          {status === "loading" ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Send message</>}
        </button>
      </div>
    </form>
  );
}
