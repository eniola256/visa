import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { pickEnquiryOption } from "@/lib/enquiry-options";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Consultation | ILYFE Global Consults",
  description:
    "Request a consultation with ILYFE Global Consults or ask about visas, work, study and travel opportunities. Online or at our Ikeja office.",
};

const benefits = [
  { title: "Personalised Guidance", detail: "Advice based on your goals and circumstances." },
  { title: "Clear Next Steps", detail: "Understand your options and what comes after." },
  { title: "Ongoing Support", detail: "Help from application to next steps." },
];

const nextSteps = [
  { title: "Submit", detail: "Send your booking or enquiry details." },
  { title: "Confirmation", detail: "ILYFE receives your request." },
  { title: "Consultation", detail: "Discuss your goals and available options." },
  { title: "Next Steps", detail: "Receive guidance on the appropriate pathway." },
];

// Reading searchParams makes this part dynamic, so it lives in its own Suspense boundary and the
// rest of the page stays static. ?service= (from /services) wins over ?opportunity=.
async function EnquiryFormWithPreselect({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const defaultService = pickEnquiryOption(params.service) || pickEnquiryOption(params.opportunity);
  return <EnquiryForm defaultService={defaultService} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main id="main" className="flex-1">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-12 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-14 lg:py-16">
        <section aria-labelledby="contact-title">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
            Book a consultation
          </p>
          <h1
            id="contact-title"
            className="mt-4 font-display text-4xl leading-[1.15] text-ink sm:text-5xl"
          >
            Let&rsquo;s Talk About Your{" "}
            <em className="text-gold-display">Global Goals.</em>
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-ink">
            Tell us what you are interested in and how to reach you. You can
            request a consultation, online or at our Ikeja office.
          </p>

          <ul className="mt-8 space-y-5">
            {benefits.map((b) => (
              <li key={b.title} className="border-l-2 border-gold pl-4">
                <p className="text-sm font-semibold text-navy">{b.title}</p>
                <p className="mt-0.5 text-sm text-muted">{b.detail}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-2xl border border-line bg-white p-6">
            <h2 className="font-display text-xl text-ink">Prefer WhatsApp?</h2>
            <p className="mt-2 text-sm text-muted">
              Message us on {site.whatsappDisplay}. Office hours: {site.hours}.
            </p>
            <a
              href={site.whatsappUrl}
              className="btn mt-4 inline-block btn rounded-lg border-2 border-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:bg-navy hover:text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>

        <section
          aria-labelledby="form-title"
          className="self-start rounded-2xl border border-line bg-white p-5 sm:p-8"
        >
          <h2 id="form-title" className="font-display text-2xl text-ink">
            Book a Consultation
          </h2>
          <Suspense fallback={<EnquiryForm />}>
            <EnquiryFormWithPreselect searchParams={searchParams} />
          </Suspense>
        </section>
      </div>

      <section aria-labelledby="next-title" className="border-t border-line bg-white">
        <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-10 lg:px-14">
          <h2 id="next-title" className="font-display text-3xl text-ink">
            What Happens Next?
          </h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {nextSteps.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden className="font-display text-2xl text-gold-display">
                  {i + 1}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-navy">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
