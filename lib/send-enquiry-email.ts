// Sends the enquiry to ILYFE by email. Server only (called from app/api/enquiry/route.ts).
//
// Provider: Resend, called with plain fetch (no extra package). The owner has not chosen a provider yet
// (README, open questions). To switch to another provider, only this file needs to change.
//
// Environment variables (set in .env.local and in Vercel):
//   RESEND_API_KEY       secret key from resend.com
//   ENQUIRY_FROM_EMAIL   sender, e.g. "ILYFE Website <enquiries@yourdomain.com>" (domain must be verified in Resend)
//   ENQUIRY_TO_EMAIL     where enquiries go. Optional, defaults to the business email in lib/site.ts.

import { enquiryOptionLabel } from "@/lib/enquiry-options";
import { formatEnquiry, type EnquiryValues } from "@/lib/enquiry";
import { site } from "@/lib/site";

export type SendResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

// Names go into the subject line, so strip anything that is not a plain character.
const clean = (s: string) => s.replace(/[\r\n\t]+/g, " ").slice(0, 100);

export async function sendEnquiryEmail(data: EnquiryValues): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const to = process.env.ENQUIRY_TO_EMAIL || site.email;

  if (!apiKey || !from) {
    console.error("[enquiry] Email delivery is not configured (RESEND_API_KEY / ENQUIRY_FROM_EMAIL missing).");
    return { ok: false, reason: "not_configured" };
  }

  const subject = `New consultation request (${enquiryOptionLabel(data.service)}): ${clean(data.name)}`;

  const text = `${formatEnquiry(data)}\n\n--\nSent from the ${site.shortName} website contact form.`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      // reply_to lets the team answer the visitor by just pressing Reply.
      body: JSON.stringify({ from, to: [to], reply_to: data.email, subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[enquiry] Resend responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[enquiry] Email request failed:", err instanceof Error ? err.message : err);
    return { ok: false, reason: "failed" };
  }
}
