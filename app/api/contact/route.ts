import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact-validation";

/**
 * Contact form handler.
 * - Validates on the server (never trusts the browser).
 * - Stores nothing: messages are relayed by email only (POPIA data minimisation).
 * - Email delivery uses Resend when RESEND_API_KEY + CONTACT_TO_EMAIL are configured.
 *   Without them it returns 503 and the browser falls back to the visitor's email app.
 */

const hits = new Map<string, { n: number; t: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > 10 * 60_000) { hits.set(ip, { n: 1, t: now }); return false; }
  h.n += 1;
  return h.n > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: ContactInput;
  try {
    body = (await req.json()) as ContactInput;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending.
  if (body.website) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many messages. Please try again later or call the practice." }, { status: 429 });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return NextResponse.json({ ok: false, fallback: "mailto", error: "Online delivery is not configured yet." }, { status: 503 });
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Philasande Website <onboarding@resend.dev>";
  const html = `
    <h2>New website enquiry — Philasande Medicare</h2>
    <p><strong>Name:</strong> ${esc(body.name)}<br/>
    <strong>Telephone:</strong> ${esc(body.phone)}<br/>
    <strong>Email:</strong> ${esc(body.email)}<br/>
    <strong>Subject:</strong> ${esc(body.subject)}</p>
    <p style="white-space:pre-wrap">${esc(body.message)}</p>
    <hr/><p style="color:#666;font-size:12px">Sent from the website contact form. The sender consented to being contacted about this enquiry.</p>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: body.email, subject: `Website enquiry: ${body.subject} — ${body.name}`, html }),
    });
    if (!r.ok) throw new Error(String(r.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, fallback: "mailto", error: "We couldn’t send your message right now." }, { status: 502 });
  }
}
