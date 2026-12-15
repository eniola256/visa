import Link from "next/link";
import AboutEyebrow from "@/components/AboutEyebrow";
import ArrowIcon from "@/components/ArrowIcon";

// Compact two-column introduction. Deliberately NOT image-led (the About page hero is).
export default function ServicesIntro() {
  return (
    <section aria-labelledby="services-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-14">
        <div className="grid gap-8 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-0 lg:py-14">
          <div className="lg:pr-12">
            <AboutEyebrow>Our services</AboutEyebrow>
            <h1
              id="services-title"
              className="mt-4 font-display text-4xl font-normal leading-[1.12] text-balance text-navy sm:text-5xl lg:text-[3.25rem]"
            >
              Services Designed for Your Global Goals
              <span className="text-gold-display">.</span>
            </h1>
          </div>

          <div className="lg:border-l lg:border-line lg:pl-12">
            <p className="max-w-md text-base leading-relaxed text-ink sm:text-lg">
              From education and admissions to visas, employment, travel and
              passport services, we provide practical support to help you
              explore and access opportunities across international
              destinations.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
            >
              Enquire About a Service
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
