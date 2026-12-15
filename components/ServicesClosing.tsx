import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import { disclaimer } from "@/lib/site";

export default function ServicesClosing() {
  return (
    <section aria-labelledby="services-closing-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-col gap-6 rounded-2xl border border-gold/20 bg-gold/10 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-10">
          <div>
            <span aria-hidden className="block h-px w-10 bg-gold" />
            <h2
              id="services-closing-title"
              className="mt-4 font-display text-3xl font-normal leading-tight text-navy lg:text-4xl"
            >
              Not Sure Which Service You Need
              <span className="text-gold-display">?</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink">
              Speak with our team to get personalised guidance based on your goals.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
          >
            Get in Touch
            <ArrowIcon />
          </Link>
        </div>
        <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">{disclaimer}</p>
      </div>
    </section>
  );
}
