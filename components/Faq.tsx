import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import FaqAccordion from "@/components/FaqAccordion";
import { site } from "@/lib/site";

// Homepage FAQ (id="faq": the footer "FAQ" link points to /#faq). Questions live in lib/faq.ts.
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-10 lg:px-14 lg:py-24">
        {/* Mobile order: heading, questions, then "Still have a question?". Desktop: heading and
            "Still have a question?" stack in the left column beside the list. */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-x-20 lg:gap-y-10">
          <div className="lg:col-start-1">
            <span aria-hidden className="block h-px w-10 bg-gold" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">FAQ</p>
            <h2
              id="faq-title"
              className="mt-4 font-display text-4xl font-normal leading-[1.12] text-balance text-navy sm:text-5xl"
            >
              Frequently Asked Questions<span className="text-gold-display">.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink">
              Find quick answers to common questions about our services, process and support.
            </p>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <FaqAccordion />
          </div>

          <div className="border-t border-line pt-8 lg:col-start-1 lg:row-start-2 lg:self-end">
            <h3 className="text-lg font-semibold text-navy">Still have a question?</h3>
            <p className="mt-2 max-w-sm text-base leading-relaxed text-muted">
              We&rsquo;re here to help. Get in touch with our team for personalised guidance.
            </p>
            <div className="mt-6 flex max-w-sm flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
              >
                Book a Consultation
                <ArrowIcon />
              </Link>
              <a
                href={site.whatsappUrl}
                className="inline-flex items-center justify-center btn rounded-lg border-2 border-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:bg-navy hover:text-white"
              >
                Chat with Us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
