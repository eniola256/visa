"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import { sendBooking, type BookingState } from "@/app/contact/actions";
import type { BookingField } from "@/lib/booking";
import { opportunities } from "@/lib/opportunities";
import { serviceDetails } from "@/lib/service-details";
import { site } from "@/lib/site";

// Booking form. Sending and the real validation happen in app/contact/actions.ts.

const field =
  "mt-2 w-full rounded-lg border border-muted/80 bg-white px-4 py-3 text-base text-ink";
const label = "block text-sm font-semibold text-ink";

function Required() {
  // Screen readers already announce "required" from the input attribute.
  return (
    <span aria-hidden className="text-red-700">
      {" "}
      *
    </span>
  );
}

// defaultService: a value from lib/enquiry-options.ts (e.g. from ?service=), or "" for nothing selected.
export default function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [state, formAction, pending] = useActionState(sendBooking, { status: "idle" } as BookingState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const errors = state.errors ?? {};

  // Submitting this way (not through `action` alone) stops React clearing the fields after an error.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  // Grey out past dates. Done in the browser because the page is prerendered.
  useEffect(() => {
    const date = formRef.current?.elements.namedItem("date");
    if (date instanceof HTMLInputElement)
      date.min = new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10);
  }, []);

  // Move focus to what changed, for keyboard and screen reader users.
  useEffect(() => {
    if (state.status === "sent") successRef.current?.focus();
    if (state.status === "invalid")
      formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  // Props that tie a field to its error message.
  function invalid(name: BookingField, hint?: string) {
    const describedBy = [errors[name] ? `${name}-error` : "", hint ?? ""].filter(Boolean).join(" ");
    return { "aria-invalid": errors[name] ? true : undefined, "aria-describedby": describedBy || undefined };
  }

  function error(name: BookingField) {
    return errors[name] ? (
      <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
        {errors[name]}
      </p>
    ) : null;
  }

  if (state.status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="mt-6 rounded-lg border border-line p-6">
        <p className="font-display text-xl text-ink">Request sent.</p>
        <p className="mt-2 text-sm text-ink">
          Thank you. We will contact you to confirm a time. Your booking is not confirmed until you hear
          from us.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={handleSubmit} className="mt-2">
      <p className="text-sm text-muted">Fields marked * are required.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full Name
            <Required />
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} {...invalid("name")} className={field} />
          {error("name")}
        </div>

        <div>
          <label htmlFor="email" className={label}>
            Email Address
            <Required />
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} {...invalid("email")} className={field} />
          {error("email")}
        </div>

        <div>
          <label htmlFor="phone" className={label}>
            Phone / WhatsApp Number
            <Required />
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} {...invalid("phone", "phone-hint")} className={field} />
          {error("phone")}
          <p id="phone-hint" className="mt-1 text-xs text-muted">
            Include your country code, e.g. +234.
          </p>
        </div>

        <div>
          <label htmlFor="service" className={label}>
            Preferred Service
            <Required />
          </label>
          <select id="service" name="service" required defaultValue={defaultService} {...invalid("service")} className={field}>
            <option value="" disabled>
              Select an option
            </option>
            <optgroup label="Opportunities">
              {opportunities.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.title}
                </option>
              ))}
            </optgroup>
            <optgroup label="Our services">
              {serviceDetails.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </optgroup>
            <option value="other">Other</option>
          </select>
          {error("service")}
        </div>

        <div>
          <label htmlFor="date" className={label}>
            Preferred Date
            <Required />
          </label>
          <input id="date" name="date" type="date" required {...invalid("date", "time-hint")} className={field} />
          {error("date")}
        </div>

        <div>
          <label htmlFor="time" className={label}>
            Preferred Time
            <Required />
          </label>
          <input id="time" name="time" type="time" required min="09:00" max="18:00" {...invalid("time", "time-hint")} className={field} />
          {error("time")}
        </div>

        <p id="time-hint" className="-mt-3 text-xs text-muted sm:col-span-2">
          Our hours: {site.hours}. This is a request, not a confirmed booking.
        </p>

        <fieldset className="sm:col-span-2">
          <legend className={label}>Consultation Mode</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {[
              { value: "online", text: "Online" },
              { value: "in-person", text: "In person (Ikeja office)" },
            ].map((mode) => (
              <label
                key={mode.value}
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-muted/80 px-4 py-3 text-sm text-ink has-checked:border-navy has-checked:bg-cream"
              >
                <input type="radio" name="mode" value={mode.value} defaultChecked={mode.value === "online"} className="size-4 accent-navy" />
                {mode.text}
              </label>
            ))}
          </div>
          {error("mode")}
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Additional Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea id="message" name="message" rows={4} maxLength={1000} {...invalid("message")} className={field} />
          {error("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people, filled in by simple bots. */}
      <div aria-hidden className="hidden">
        <input type="text" name="referral_code" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn mt-6 w-full rounded-lg bg-navy px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:cursor-wait disabled:opacity-50 sm:w-auto"
      >
        {pending ? "Sending..." : "Book a consultation"}
      </button>

      <div role="alert" className="mt-3 text-sm text-red-700">
        {state.status === "invalid" && <p>Please check the highlighted fields.</p>}
        {state.status === "failed" && !pending && (
          <p>
            We could not send your request. Please try again, or{" "}
            <a href={site.whatsappUrl} className="underline">
              message us on WhatsApp
            </a>{" "}
            or email{" "}
            <a href={`mailto:${site.infoEmail}`} className="wrap-break-word underline">
              {site.infoEmail}
            </a>
            .
          </p>
        )}
      </div>
      <p className="mt-2 text-xs text-muted">
        We use your details to respond to your request. See our{" "}
        <Link href="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
