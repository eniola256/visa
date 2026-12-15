import Link from "next/link";
import AboutEyebrow from "@/components/AboutEyebrow";
import ArrowIcon from "@/components/ArrowIcon";
import { disclaimer } from "@/lib/site";

export default function AboutCta() {
  return (
    <section aria-labelledby="about-cta-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-10 lg:px-14 lg:pb-20">
        <div className="border-t border-line py-12 lg:py-16">
          <AboutEyebrow>Work with us</AboutEyebrow>
          <h2
            id="about-cta-title"
            className="mt-4 font-display text-3xl font-normal leading-tight text-navy sm:text-4xl lg:text-5xl"
          >
            Our Values. Our Commitment. Our Standard
            <span className="text-gold-display">.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
            The principles that define how we work, the relationships we build
            and the standard of service we uphold.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
          >
            Get in Touch
            <ArrowIcon />
          </Link>
          <p className="mt-8 max-w-2xl text-xs leading-relaxed text-muted">{disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
