export type ContactInput = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const SUBJECTS = ["Appointment enquiry", "General enquiry", "Medical aid / billing", "Feedback", "Other"] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SA_PHONE_RE = /^(\+27|0)[1-9]\d{8}$/;

export function normalisePhone(p: string) {
  return p.replace(/[\s()-]/g, "");
}

export function validateContact(input: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!input.name || input.name.trim().length < 2) e.name = "Please enter your full name.";
  else if (input.name.length > 80) e.name = "Name is too long.";
  if (!SA_PHONE_RE.test(normalisePhone(input.phone || ""))) e.phone = "Please enter a valid South African number, e.g. 078 494 9024.";
  if (!EMAIL_RE.test((input.email || "").trim())) e.email = "Please enter a valid email address.";
  if (!input.subject) e.subject = "Please choose a subject.";
  if (!input.message || input.message.trim().length < 10) e.message = "Please enter a message of at least 10 characters.";
  else if (input.message.length > 2000) e.message = "Please keep your message under 2000 characters.";
  if (!input.consent) e.consent = "Please confirm that we may use your details to respond.";
  return e;
}
