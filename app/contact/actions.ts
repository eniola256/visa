"use server";

import { readBooking, validateBooking, type BookingErrors } from "@/lib/booking";
import { opportunities } from "@/lib/opportunities";
import { serviceDetails } from "@/lib/service-details";
import { site } from "@/lib/site";

export type BookingState = {
  status: "idle" | "invalid" | "failed" | "sent";
  errors?: BookingErrors;
};

// The domain is verified in Resend, so any address on it can send. Replies go to the visitor (reply_to).
const FROM = "ILYFE Website <bookings@ilyfeglobalconsults.com>";

export async function sendBooking(_previous: BookingState, formData: FormData): Promise<BookingState> {
  // Honeypot: people never see this field, simple bots fill it in. Pretend it worked.
  if (formData.get("referral_code")) return { status: "sent" };

  const booking = readBooking(formData);
  const errors = validateBooking(booking);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Booking email not sent: RESEND_API_KEY is not set.");
    return { status: "failed" };
  }

  const service =
    [...opportunities, ...serviceDetails].find((o) => o.slug === booking.service)?.title ?? "Other";
  const name = booking.name.replace(/\s+/g, " "); // no line breaks in the subject

  const text = [
    "New consultation request from the website.",
    "",
    `Name: ${name}`,
    `Email: ${booking.email}`,
    `Phone / WhatsApp: ${booking.phone}`,
    `Service: ${service}`,
    `Preferred date: ${booking.date}`,
    `Preferred time: ${booking.time} (Lagos time)`,
    `Mode: ${booking.mode === "online" ? "Online" : "In person (Ikeja office)"}`,
    "",
    "Message:",
    booking.message || "(none)",
    "",
    "This is a request, not a confirmed booking. Reply to this email to confirm with the visitor.",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "ilyfe-website/1.0", // Resend rejects requests without one
      },
      body: JSON.stringify({
        from: FROM,
        to: site.infoEmail,
        reply_to: booking.email,
        subject: `Consultation request: ${name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      // Status and Resend's error text only, never the visitor's details or the key.
      console.error("Booking email rejected by Resend:", response.status, await response.text());
      return { status: "failed" };
    }
  } catch (error) {
    console.error("Booking email request failed:", error instanceof Error ? error.name : "unknown");
    return { status: "failed" };
  }

  return { status: "sent" };
}
