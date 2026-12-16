import { validateEnquiry } from "@/lib/enquiry";
import { sendEnquiryEmail } from "@/lib/send-enquiry-email";

// POST /api/enquiry. Receives the form as JSON, validates it again on the server,
// then emails it to ILYFE. Replies { ok: true } ONLY if the email was actually accepted for delivery.

const MAX_BODY_BYTES = 10_000;

function lagosToday(): string {
  // "en-CA" formats dates as yyyy-mm-dd.
  return new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
}

export async function POST(request: Request) {
  // Browsers cannot send JSON cross-site without permission, so this blocks simple forged form posts.
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return Response.json({ ok: false, error: "Unsupported request." }, { status: 415 });
  }
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this hidden field, bots usually do.
  // Pretend it worked so the bot moves on, but send nothing.
  if (typeof (body as { website?: unknown })?.website === "string" && (body as { website: string }).website !== "") {
    return Response.json({ ok: true });
  }

  const result = validateEnquiry(body, lagosToday());
  if (!result.ok) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const sent = await sendEnquiryEmail(result.data);
  if (!sent.ok) {
    return Response.json(
      {
        ok: false,
        error:
          "We could not send your request right now. Please try again, or contact us on WhatsApp or by email.",
      },
      { status: sent.reason === "not_configured" ? 503 : 502 },
    );
  }

  return Response.json({ ok: true });
}
