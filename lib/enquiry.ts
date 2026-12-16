// Checks and formatting for the booking / enquiry form on /contact.
// Used by app/api/enquiry/route.ts. The server check is the one that counts; the browser only adds
// native "required" checks. Field names match the form's input names.

import { enquiryOptionLabel, enquiryOptionValues } from "@/lib/enquiry-options";

export type EnquiryValues = {
  name: string;
  email: string;
  phone: string;
  service: string; // a value from lib/enquiry-options.ts
  date: string; // yyyy-mm-dd
  time: string; // hh:mm
  mode: "online" | "in-person";
  message: string;
};

export type FieldName = keyof EnquiryValues;
export type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Allows 0812 508 9923, +234 812 508 9923, (0812) 508-9923. Needs 7 to 15 digits.
function isValidPhone(v: string): boolean {
  if (!/^\+?[\d\s().-]+$/.test(v)) return false;
  const digits = v.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

// Office hours (WAT). Keep in step with lib/site.ts. Minutes since midnight.
const WEEKDAY = { from: 9 * 60, to: 18 * 60 }; // Mon to Fri 9:00AM to 6:00PM
const WEEKEND = { from: 12 * 60, to: 16 * 60 }; // Sat to Sun 12:00PM to 4:00PM

// today = yyyy-mm-dd in Africa/Lagos, used to reject past dates.
export function validateEnquiry(
  input: unknown,
  today: string,
): { ok: true; data: EnquiryValues } | { ok: false; errors: FieldErrors } {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof raw[k] === "string" ? (raw[k] as string).trim() : "");

  const data: EnquiryValues = {
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    service: str("service"),
    date: str("date"),
    time: str("time"),
    mode: raw.mode === "in-person" ? "in-person" : "online",
    message: str("message"),
  };

  const errors: FieldErrors = {};

  if (data.name.length < 2) errors.name = "Please enter your full name.";
  else if (data.name.length > 100) errors.name = "Name is too long (100 characters maximum).";

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > 254 || !EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";

  if (!data.phone) errors.phone = "Please enter your phone or WhatsApp number.";
  else if (!isValidPhone(data.phone)) errors.phone = "Please enter a valid phone number, e.g. +234 812 508 9923.";

  if (!data.service) errors.service = "Please choose a service.";
  else if (!enquiryOptionValues.includes(data.service)) errors.service = "Please choose one of the listed options.";

  // Date
  let dayOfWeek: number | null = null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    errors.date = "Please choose a date.";
  } else {
    const d = new Date(`${data.date}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== data.date) {
      errors.date = "Please choose a valid date.";
    } else if (data.date < today) {
      errors.date = "Please choose today or a future date.";
    } else {
      dayOfWeek = d.getUTCDay(); // 0 = Sunday, 6 = Saturday
    }
  }

  // Time (must fall inside that day's hours)
  const t = /^(\d{2}):(\d{2})$/.exec(data.time);
  if (!t || Number(t[1]) > 23 || Number(t[2]) > 59) {
    errors.time = "Please choose a time.";
  } else if (dayOfWeek !== null) {
    const minutes = Number(t[1]) * 60 + Number(t[2]);
    const hours = dayOfWeek === 0 || dayOfWeek === 6 ? WEEKEND : WEEKDAY;
    if (minutes < hours.from || minutes > hours.to) {
      errors.time =
        hours === WEEKEND
          ? "On Saturdays and Sundays we are available 12:00PM to 4:00PM (WAT)."
          : "From Monday to Friday we are available 9:00AM to 6:00PM (WAT).";
    }
  }

  if (data.message.length > 1000) errors.message = "Message is too long (1000 characters maximum).";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}

// Plain-text body of the email to the team.
export function formatEnquiry(d: EnquiryValues): string {
  return [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone / WhatsApp: ${d.phone}`,
    `Service: ${enquiryOptionLabel(d.service)}`,
    `Preferred date: ${d.date}`,
    `Preferred time: ${d.time} (WAT)`,
    `Mode: ${d.mode === "online" ? "Online" : "In person (Ikeja office)"}`,
    "",
    "Message:",
    d.message || "(none)",
  ].join("\n");
}
