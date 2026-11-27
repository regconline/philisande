"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, CalendarCheck, CalendarDays, CircleCheck, Clock, ExternalLink, FlaskConical, LayoutDashboard,
  LoaderCircle, LogIn, LogOut, Phone, User, UserPlus,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import clsx from "clsx";
import { buttonClass } from "../ui";
import { WhatsAppIcon } from "../icons";
import { navitasConfig } from "@/lib/navitas/config";
import { getNavitasClient, type Appointment, type AppointmentType, type PatientProfile, type Slot } from "@/lib/navitas/client";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type View = "register" | "login" | "book" | "confirm" | "dashboard";
const STEPS: { key: View; label: string }[] = [
  { key: "login", label: "Sign in" },
  { key: "book", label: "Choose slot" },
  { key: "confirm", label: "Confirmation" },
  { key: "dashboard", label: "Dashboard" },
];

export default function NavitasPortal() {
  if (navitasConfig.mode === "live") return <LivePortal />;
  return <DemoPortal />;
}

/* ---------------------------- LIVE (authorised) ---------------------------- */

function LivePortal() {
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-navy-100 bg-medical-50/60 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">Secure patient portal</p>
          <h2 className="mt-1 text-2xl font-bold">Navitas Patient Portal</h2>
          <p className="mt-1 text-sm text-ink-soft">You’ll sign in on the official Navitas platform. Philasande Medicare’s website never sees your password.</p>
        </div>
        <a href={navitasConfig.portalUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
          Open patient portal <ExternalLink className="h-4 w-4" />
        </a>
      </div>
      {navitasConfig.embedUrl && (
        <iframe title="Navitas appointment booking" src={navitasConfig.embedUrl} className="h-[760px] w-full" loading="lazy" />
      )}
    </div>
  );
}

/* --------------------------------- DEMO --------------------------------- */

function DemoBanner() {
  return (
    <div role="note" className="flex flex-col gap-2 rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 sm:flex-row sm:items-center sm:gap-4">
      <span className="demo-chip w-fit"><FlaskConical className="h-3.5 w-3.5" /> Demo mode</span>
      <p className="text-sm text-amber-950">
        This is a <strong>demonstration</strong> of the booking experience. It is <strong>not connected to Navitas</strong>, no appointment is made and nothing you type is stored or sent. Please use sample details only.
      </p>
    </div>
  );
}

function Stepper({ view }: { view: View }) {
  const idx = STEPS.findIndex((s) => s.key === (view === "register" ? "login" : view));
  return (
    <ol className="flex items-center gap-2 overflow-x-auto pb-1" aria-label="Booking progress">
      {STEPS.map((s, i) => (
        <li key={s.key} className="flex shrink-0 items-center gap-2">
          <span className={clsx("inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition", i < idx ? "bg-teal text-white" : i === idx ? "bg-navy text-white" : "bg-navy-50 text-ink-muted")} aria-current={i === idx ? "step" : undefined}>
            {i < idx ? "✓" : i + 1}
          </span>
          <span className={clsx("text-sm font-medium", i === idx ? "text-navy-900" : "text-ink-muted")}>{s.label}</span>
          {i < STEPS.length - 1 && <span className="mx-1 h-px w-6 bg-navy-100 sm:w-10" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

function Panel({ children, k }: { children: ReactNode; k: string }) {
  return (
    <motion.div key={k} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }}>
      {children}
    </motion.div>
  );
}

function DemoPortal() {
  const client = useMemo(() => getNavitasClient(), []);
  const params = useSearchParams();
  const preselected = services.find((s) => s.slug === params.get("service"));

  const [view, setView] = useState<View>("login");
  const [patient, setPatient] = useState<PatientProfile | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);

  const signOut = () => { setPatient(null); setAppointment(null); setView("login"); };

  return (
    <div className="space-y-6">
      <DemoBanner />
      <div className="card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-navy-100 bg-gradient-to-r from-medical-50 to-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">Navitas patient portal · preview</p>
            <h2 className="mt-1 text-xl font-bold sm:text-2xl">Book an appointment</h2>
          </div>
          {patient && (
            <div className="flex items-center gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-navy-100"><User className="h-4 w-4 text-medical" />{patient.firstName}</span>
              <button type="button" onClick={signOut} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-ink-soft hover:bg-medical-50"><LogOut className="h-4 w-4" />Sign out</button>
            </div>
          )}
        </div>
        <div className="border-b border-navy-100 px-5 py-4 sm:px-6"><Stepper view={view} /></div>
        {preselected && view !== "dashboard" && (
          <p className="border-b border-navy-100 bg-teal-50/60 px-6 py-3 text-sm text-teal-600">You selected: <strong>{preselected.title}</strong></p>
        )}
        <div className="p-5 sm:p-8">
          <AnimatePresence mode="wait">
            {view === "login" && <Panel k="login"><LoginView client={client} onDone={(p) => { setPatient(p); setView("book"); }} onRegister={() => setView("register")} /></Panel>}
            {view === "register" && <Panel k="register"><RegisterView client={client} onDone={(p) => { setPatient(p); setView("book"); }} onLogin={() => setView("login")} /></Panel>}
            {view === "book" && patient && <Panel k="book"><BookView client={client} patient={patient} onBooked={(a) => { setAppointment(a); setView("confirm"); }} /></Panel>}
            {view === "confirm" && appointment && <Panel k="confirm"><ConfirmView appt={appointment} onDashboard={() => setView("dashboard")} /></Panel>}
            {view === "dashboard" && patient && <Panel k="dash"><DashboardView patient={patient} appt={appointment} onBook={() => setView("book")} onSignOut={signOut} /></Panel>}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

type C = ReturnType<typeof getNavitasClient>;

function Field({ id, label, children, hint }: { id: string; label: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}

function LoginView({ client, onDone, onRegister }: { client: C; onDone: (p: PatientProfile) => void; onRegister: () => void }) {
  const [email, setEmail] = useState("demo.patient@example.com");
  const [pw, setPw] = useState("demo1234");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email) || pw.length < 4) { setErr("Enter an email and a password of at least 4 characters (sample details only)."); return; }
    setErr(""); setLoading(true);
    onDone(await client.login(email, pw));
  }
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <form onSubmit={submit} noValidate className="space-y-4">
        <h3 className="flex items-center gap-2 text-lg font-bold"><LogIn className="h-5 w-5 text-medical" /> Patient sign in</h3>
        <Field id="lg-email" label="Email"><input id="lg-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" /></Field>
        <Field id="lg-pw" label="Password" hint="Demo: any password with 4+ characters works."><input id="lg-pw" type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="off" /></Field>
        {err && <p role="alert" className="field-error">{err}</p>}
        <button type="submit" disabled={loading} className={buttonClass("primary", "w-full")}>
          {loading ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Signing in…</> : <>Sign in (demo)</>}
        </button>
      </form>
      <div className="flex flex-col justify-center rounded-3xl bg-medical-50/70 p-6">
        <UserPlus className="h-8 w-8 text-medical" />
        <h3 className="mt-3 text-lg font-bold">New patient?</h3>
        <p className="mt-2 text-sm text-ink-soft">Preview how new patients will register for online access.</p>
        <button type="button" onClick={onRegister} className={buttonClass("secondary", "mt-5 w-fit")}>Create an account (demo)</button>
      </div>
    </div>
  );
}

function RegisterView({ client, onDone, onLogin }: { client: C; onDone: (p: PatientProfile) => void; onLogin: () => void }) {
  const [f, setF] = useState<PatientProfile>({ firstName: "Demo", lastName: "Patient", email: "demo.patient@example.com", phone: "000 000 0000" });
  const [pw, setPw] = useState("demo1234");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.firstName || !f.lastName || !/^\S+@\S+\.\S+$/.test(f.email) || pw.length < 4) { setErr("Please complete all fields (sample details only)."); return; }
    if (!agree) { setErr("Please tick the box to confirm you are using sample details."); return; }
    setErr(""); setLoading(true);
    onDone(await client.register(f, pw));
  }
  const up = (k: keyof PatientProfile) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-2xl space-y-4">
      <button type="button" onClick={onLogin} className="inline-flex items-center gap-1 text-sm font-semibold text-medical-600"><ArrowLeft className="h-4 w-4" /> Back to sign in</button>
      <h3 className="flex items-center gap-2 text-lg font-bold"><UserPlus className="h-5 w-5 text-medical" /> Patient registration</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="rg-fn" label="First name"><input id="rg-fn" className="input" value={f.firstName} onChange={up("firstName")} autoComplete="off" /></Field>
        <Field id="rg-ln" label="Surname"><input id="rg-ln" className="input" value={f.lastName} onChange={up("lastName")} autoComplete="off" /></Field>
        <Field id="rg-em" label="Email"><input id="rg-em" type="email" className="input" value={f.email} onChange={up("email")} autoComplete="off" /></Field>
        <Field id="rg-ph" label="Mobile number"><input id="rg-ph" className="input" value={f.phone} onChange={up("phone")} autoComplete="off" /></Field>
        <Field id="rg-pw" label="Password"><input id="rg-pw" type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="off" /></Field>
        <div className="rounded-2xl bg-navy-50 p-4 text-xs text-ink-soft">In the live portal, ID number and medical aid details would be captured securely by Navitas — never by this website.</div>
      </div>
      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-5 w-5 accent-navy" />
        I understand this is a demo and I have used sample details only.
      </label>
      {err && <p role="alert" className="field-error">{err}</p>}
      <button type="submit" disabled={loading} className={buttonClass("primary")}>
        {loading ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Creating account…</> : <>Register (demo)</>}
      </button>
    </form>
  );
}

function BookView({ client, patient, onBooked }: { client: C; patient: PatientProfile; onBooked: (a: Appointment) => void }) {
  const [types, setTypes] = useState<AppointmentType[]>([]);
  const [typeId, setTypeId] = useState("gp");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [date, setDate] = useState("");
  const [slotId, setSlotId] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const [t, s] = await Promise.all([client.listAppointmentTypes(), client.listSlots(new Date(), 10)]);
      setTypes(t); setSlots(s); setDate(s[0]?.date ?? ""); setLoading(false);
    })();
  }, [client]);

  const dates = Array.from(new Set(slots.map((s) => s.date)));
  const daySlots = slots.filter((s) => s.date === date);

  async function confirm() {
    if (!slotId) { setErr("Please choose an available time."); return; }
    setErr(""); setBooking(true);
    try { onBooked(await client.book({ slotId, typeId, patient, reason })); }
    catch (e) { setErr((e as Error).message); setBooking(false); }
  }

  if (loading) return <div className="flex items-center justify-center gap-3 py-16 text-ink-muted"><LoaderCircle className="h-5 w-5 animate-spin" /> Loading sample availability…</div>;

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-bold">1. Appointment type</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {types.map((t) => (
            <button key={t.id} type="button" onClick={() => setTypeId(t.id)} aria-pressed={typeId === t.id} className={clsx("rounded-2xl border p-4 text-left transition", typeId === t.id ? "border-navy bg-navy text-white" : "border-navy-100 hover:border-medical-300")}>
              <span className="block font-semibold">{t.label}</span>
              <span className={clsx("text-sm", typeId === t.id ? "text-white/75" : "text-ink-muted")}>{t.minutes} min</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="flex items-center justify-between text-lg font-bold">2. Date <span className="text-xs font-medium text-ink-muted">Sample availability</span></h3>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
          {dates.map((d) => {
            const dt = new Date(d + "T00:00:00");
            return (
              <button key={d} type="button" onClick={() => { setDate(d); setSlotId(""); }} aria-pressed={date === d} className={clsx("flex w-[72px] shrink-0 flex-col items-center rounded-2xl border py-3 transition", date === d ? "border-navy bg-navy text-white" : "border-navy-100 hover:border-medical-300")}>
                <span className="text-xs uppercase opacity-75">{dt.toLocaleDateString("en-ZA", { weekday: "short" })}</span>
                <span className="font-display text-xl font-bold">{dt.getDate()}</span>
                <span className="text-xs opacity-75">{dt.toLocaleDateString("en-ZA", { month: "short" })}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold">3. Time</h3>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {daySlots.map((s) => (
            <button key={s.id} type="button" disabled={!s.available} onClick={() => setSlotId(s.id)} aria-pressed={slotId === s.id} className={clsx("rounded-xl border py-2.5 text-sm font-semibold transition", !s.available ? "cursor-not-allowed border-dashed border-navy-100 text-ink-muted/50 line-through" : slotId === s.id ? "border-teal bg-teal text-white" : "border-navy-100 text-navy hover:border-teal hover:bg-teal-50")}>
              {s.time}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="bk-reason" className="label">4. Note for reception (optional)</label>
        <input id="bk-reason" className="input" maxLength={120} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Prefer an early slot" />
        <p className="mt-1 text-xs text-ink-muted">Please don’t enter medical details here.</p>
      </div>

      {err && <p role="alert" className="field-error">{err}</p>}
      <div className="flex justify-end">
        <button type="button" onClick={confirm} disabled={booking} className={buttonClass("primary", "min-w-[220px]")}>
          {booking ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Confirming…</> : <><CalendarCheck className="h-4 w-4" /> Confirm booking (demo)</>}
        </button>
      </div>
    </div>
  );
}

const fmtSlot = (s: Slot) => `${new Date(s.date + "T00:00:00").toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" })} at ${s.time}`;

function ConfirmView({ appt, onDashboard }: { appt: Appointment; onDashboard: () => void }) {
  return (
    <div className="mx-auto max-w-xl text-center" role="status" aria-live="polite">
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 15 }} className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 text-teal">
        <CircleCheck className="h-11 w-11" />
      </motion.span>
      <h3 className="mt-5 text-2xl font-bold">Booking confirmed <span className="demo-chip ml-1 align-middle">Demo</span></h3>
      <p className="mt-2 text-ink-soft">This is a sample confirmation — no real appointment was made.</p>
      <dl className="mt-6 divide-y divide-navy-100 rounded-2xl border border-navy-100 text-left">
        {[["Reference", appt.reference], ["Appointment", appt.type.label], ["When", fmtSlot(appt.slot)], ["Practitioner", site.doctor.name], ["Location", `${site.contact.address.street}, ${site.contact.address.suburb}`]].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 px-5 py-3 text-sm"><dt className="text-ink-muted">{k}</dt><dd className="text-right font-semibold text-navy-900">{v}</dd></div>
        ))}
      </dl>
      <button type="button" onClick={onDashboard} className={buttonClass("primary", "mt-6")}><LayoutDashboard className="h-4 w-4" /> Go to my dashboard</button>
    </div>
  );
}

function DashboardView({ patient, appt, onBook, onSignOut }: { patient: PatientProfile; appt: Appointment | null; onBook: () => void; onSignOut: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-ink-muted">Patient dashboard preview</p>
          <h3 className="text-2xl font-bold">Sawubona, {patient.firstName}</h3>
        </div>
        <span className="demo-chip">Sample data</span>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-3xl bg-gradient-to-br from-navy to-navy-950 p-6 text-white lg:col-span-2">
          <p className="flex items-center gap-2 text-sm text-white/70"><CalendarDays className="h-4 w-4" /> Upcoming appointment</p>
          {appt ? (
            <>
              <p className="mt-3 font-display text-2xl font-bold">{fmtSlot(appt.slot)}</p>
              <p className="mt-1 text-white/75">{appt.type.label} with {site.doctor.name} · Ref {appt.reference}</p>
            </>
          ) : <p className="mt-3 text-white/80">No upcoming appointments.</p>}
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={onBook} className={buttonClass("light", "py-2.5")}><CalendarCheck className="h-4 w-4" /> Book another</button>
            <a href={site.contact.phoneHref} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-white/30 hover:bg-white/10"><Phone className="h-4 w-4" /> Call to reschedule</a>
          </div>
        </div>
        <div className="rounded-3xl border border-navy-100 p-6">
          <p className="flex items-center gap-2 text-sm text-ink-muted"><User className="h-4 w-4" /> My profile</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div><dt className="text-ink-muted">Name</dt><dd className="font-semibold">{patient.firstName} {patient.lastName}</dd></div>
            <div><dt className="text-ink-muted">Email</dt><dd className="break-all font-semibold">{patient.email}</dd></div>
          </dl>
          <button type="button" onClick={onSignOut} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-medical-600"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      </div>
      <div className="rounded-3xl border border-navy-100 p-6">
        <p className="flex items-center gap-2 text-sm text-ink-muted"><Clock className="h-4 w-4" /> Visit history (sample)</p>
        <ul className="mt-3 divide-y divide-navy-100 text-sm">
          {["General consultation", "Follow-up visit"].map((v, i) => (
            <li key={v} className="flex justify-between py-3"><span className="font-medium">{v}</span><span className="text-ink-muted">Sample visit {i + 1}</span></li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">In the live Navitas portal, patients will see their real appointment information after secure sign-in.</p>
      </div>
    </div>
  );
}

export function OtherWaysToBook() {
  return (
    <div className="card p-6">
      <h2 className="text-lg font-bold">Prefer to book directly?</h2>
      <p className="mt-2 text-sm text-ink-soft">Until online booking goes live, please book by phone or WhatsApp.</p>
      <div className="mt-5 grid gap-3">
        <a href={site.contact.phoneHref} className={buttonClass("primary")}><Phone className="h-4 w-4" /> Call {site.contact.phoneDisplay}</a>
        <a href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hello Philasande Medicare, I would like to book an appointment.")}`} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp")}><WhatsAppIcon className="h-4 w-4" /> Book via WhatsApp</a>
      </div>
    </div>
  );
}
