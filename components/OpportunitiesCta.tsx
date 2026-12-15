import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import { disclaimer, site } from "@/lib/site";

export default function OpportunitiesCta() {
  return (
    <section aria-labelledby="opportunities-cta-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 sm:px-10 lg:px-14 lg:pb-16">
        <div className="relative overflow-hidden rounded-2xl bg-navy text-white">
          {/* Aeroplane photo on the right on large screens (temporary mockup crop). */}
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[45%] lg:block">
            <Image
              src="/images/opp-cta.jpg"
              alt=""
              fill
              sizes="45vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/60 to-transparent" />
          </div>

          <div className="relative grid gap-6 px-6 py-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10 lg:px-12 lg:pr-[26%]">
            <div>
              <h2
                id="opportunities-cta-title"
                className="font-display text-3xl font-normal leading-tight lg:text-4xl"
              >
                Not sure which opportunity is right for you?
              </h2>
              <span aria-hidden className="mt-4 block h-px w-12 bg-gold" />
            </div>

            <div className="lg:border-l lg:border-white/20 lg:pl-10">
              <p className="max-w-xs text-base leading-relaxed text-white/90">
                Speak with ILYFE about your goals and explore the available
                options.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:bg-gold-light"
                >
                  Book a consultation <ArrowIcon />
                </Link>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn rounded-lg border-2 border-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white hover:text-navy"
                >
                  Chat on WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-muted">
          {disclaimer}
        </p>
      </div>
    </section>
  );
}
