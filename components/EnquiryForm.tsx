"use client"; // sends the form with fetch and shows errors, so it needs state

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { FieldErrors } from "@/lib/enquiry";
import { opportunities } from "@/lib/opportunities";
import { serviceDetails } from "@/lib/service-details";
import { site } from "@/lib/site";

// Sends the form to POST /api/enquiry (app/api/enquiry/route.ts), which checks it again and emails the
// team. The success message only shows if the server says the email was accepted.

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
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the success message so screen reader users hear it.
  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setErrors({});
    setFormError("");

    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: FieldErrors;
        error?: string;
      };
      if (res.ok && json.ok) {
        setStatus("sent");
        return;
      }
      setStatus("idle");
      if (json.errors) {
        setErrors(json.errors);
        const first = Object.keys(json.errors)[0];
        setTimeout(() => formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(), 0);
      } else {
        setFormError(json.error ?? "Something went wrong. Please try again, or contact us on WhatsApp or by email.");
      }
    } catch {
      setStatus("idle");
      setFormError("We could not reach the server. Check your connection and try again, or contact us on WhatsApp.");
    }
  }

  const err = (name: keyof FieldErrors) =>
    errors[name] ? (
      <p id={`${name}-error`} role="alert" className="mt-1 text-sm text-red-700">
        {errors[name]}
      </p>
    ) : null;
  const inv = (name: keyof FieldErrors) =>
    errors[name] ? ({ "aria-invalid": true, "aria-errormessage": `${name}-error` } as const) : {};

  if (status === "sent") {
    return (
      <div className="mt-2 rounded-2xl border border-gold/30 bg-gold/10 p-6">
        <h3 ref={successRef} tabIndex={-1} className="font-display text-2xl text-navy focus:outline-none">
          Thank you. We have received your request.
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink">
          Our team will contact you to confirm your consultation. This is a request, not a confirmed
          booking. If it is urgent, message us on{" "}
          <a href={site.whatsappUrl} className="underline">
            WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-2">
      {/* Honeypot: hidden from people, bots tend to fill it. The server ignores any submission that has it. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="text-sm text-muted">Fields marked * are required.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full Name
            <Required />
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} className={field} {...inv("name")} />
          {err("name")}
        </div>

        <div>
          <label htmlFor="email" className={label}>
            Email Address
            <Required />
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} className={field} {...inv("email")} />
          {err("email")}
        </div>

        <div>
          <label htmlFor="phone" className={label}>
            Phone / WhatsApp Number
            <Required />
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} aria-describedby="phone-hint" className={field} {...inv("phone")} />
          {err("phone")}
          <p id="phone-hint" className="mt-1 text-xs text-muted">
            Include your country code, e.g. +234.
          </p>
        </div>

        <div>
          <label htmlFor="service" className={label}>
            Preferred Service
            <Required />
          </label>
          <select id="service" name="service" required defaultValue={defaultService} className={field} {...inv("service")}>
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
          {err("service")}
        </div>

        <div>
          <label htmlFor="date" className={label}>
            Preferred Date
            <Required />
          </label>
          <input id="date" name="date" type="date" required aria-describedby="time-hint" className={field} {...inv("date")} />
          {err("date")}
        </div>

        <div>
          <label htmlFor="time" className={label}>
            Preferred Time
            <Required />
          </label>
          <input id="time" name="time" type="time" required min="09:00" max="18:00" aria-describedby="time-hint" className={field} {...inv("time")} />
          {err("time")}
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
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Additional Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea id="message" name="message" rows={4} maxLength={1000} className={field} {...inv("message")} />
          {err("message")}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-lg bg-navy px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Book a consultation"}
      </button>
      <div aria-live="polite">
        {formError && (
          <p role="alert" className="mt-3 rounded-lg border border-red-700/30 bg-red-50 p-3 text-sm text-red-800">
            {formError} You can also{" "}
            <a href={site.whatsappUrl} className="underline">
              message us on WhatsApp
            </a>{" "}
            or email{" "}
            <a href={`mailto:${site.email}`} className="wrap-break-word underline">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
      <p className="mt-2 text-xs text-muted">We use your details to respond to your request.</p>
    </form>
  );
}
