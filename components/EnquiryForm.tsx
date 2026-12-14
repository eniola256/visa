import { opportunities } from "@/lib/opportunities";
import { serviceDetails } from "@/lib/service-details";
import { site } from "@/lib/site";

// Step 1: layout and fields only. Nothing is sent yet, so the button stays disabled.
// A disabled submit button also stops the Enter key from submitting the form.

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
  return (
    <form method="post" className="mt-2">
      <p className="text-sm text-muted">Fields marked * are required.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full Name
            <Required />
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} className={field} />
        </div>

        <div>
          <label htmlFor="email" className={label}>
            Email Address
            <Required />
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} className={field} />
        </div>

        <div>
          <label htmlFor="phone" className={label}>
            Phone / WhatsApp Number
            <Required />
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} aria-describedby="phone-hint" className={field} />
          <p id="phone-hint" className="mt-1 text-xs text-muted">
            Include your country code, e.g. +234.
          </p>
        </div>

        <div>
          <label htmlFor="service" className={label}>
            Preferred Service
            <Required />
          </label>
          <select id="service" name="service" required defaultValue={defaultService} className={field}>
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
        </div>

        <div>
          <label htmlFor="date" className={label}>
            Preferred Date
            <Required />
          </label>
          <input id="date" name="date" type="date" required aria-describedby="time-hint" className={field} />
        </div>

        <div>
          <label htmlFor="time" className={label}>
            Preferred Time
            <Required />
          </label>
          <input id="time" name="time" type="time" required min="09:00" max="17:00" aria-describedby="time-hint" className={field} />
        </div>

        <p id="time-hint" className="-mt-3 text-xs text-muted sm:col-span-2">
          {site.hours}, Lagos time. This is a request, not a confirmed booking.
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
          <textarea id="message" name="message" rows={4} maxLength={1000} className={field} />
        </div>
      </div>

      <button
        type="submit"
        disabled
        aria-describedby="send-status"
        className="mt-6 w-full rounded-lg bg-navy px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        Book a consultation
      </button>
      <p id="send-status" className="mt-3 text-sm text-ink">
        Online booking is not switched on yet. Please{" "}
        <a href={site.whatsappUrl} className="underline">
          message us on WhatsApp
        </a>{" "}
        or email{" "}
        <a href={`mailto:${site.email}`} className="wrap-break-word underline">
          {site.email}
        </a>
        .
      </p>
      <p className="mt-2 text-xs text-muted">We use your details to respond to your request.</p>
    </form>
  );
}
