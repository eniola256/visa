import Link from "next/link";
import HeroCollage from "@/components/HeroCollage";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pb-20 lg:pt-12">
        <div>
          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.22em] text-ink">
            International opportunities consultancy
            <span aria-hidden className="hidden h-px w-14 bg-gold sm:block" />
          </p>

          <h1
            id="hero-title"
            className="mt-10 font-display text-5xl font-normal leading-[1.08] text-ink sm:text-6xl lg:text-7xl"
          >
            <span className="block">Make Your</span>
            <span className="block">Next Move Abroad</span>
            <span className="block">
              with{" "}
              <em className="text-gold-display">
                Clarity and
                <span className="block">Confidence.</span>
              </em>
            </span>
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink">
            Guidance for visas, international work, study opportunities and
            travel.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
            >
              Book a consultation <span aria-hidden>&#8599;</span>
            </Link>
            <Link
              href="/services"
              className="rounded-lg border-2 border-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:bg-navy hover:text-white"
            >
              Explore our services
            </Link>
          </div>
        </div>

        <HeroCollage />
      </div>
    </section>
  );
}
