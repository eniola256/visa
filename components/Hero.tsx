import Link from "next/link";
import HeroCollage from "@/components/HeroCollage";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-cream">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-16 pt-8 sm:px-10 lg:px-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-16 lg:pt-6">
        <div className="text-center lg:text-left">
          <p style={{ "--d": "0ms" } as React.CSSProperties} className="hero-in flex items-center justify-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-ink sm:text-xs sm:tracking-[0.22em] lg:justify-start">
            International opportunities consultancy
            <span aria-hidden className="hidden h-px w-14 bg-gold sm:block" />
          </p>

          <h1
            id="hero-title"
            style={{ "--d": "100ms" } as React.CSSProperties}
            className="hero-in mt-4 font-display text-4xl font-normal leading-[1.1] text-ink sm:text-5xl lg:mt-5 lg:text-6xl"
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

          <p style={{ "--d": "220ms" } as React.CSSProperties} className="hero-in mx-auto mt-6 max-w-md text-base leading-relaxed text-ink sm:text-lg lg:mx-0 lg:mt-8">
            Guidance for visas, international work, study opportunities and
            travel.
          </p>

          <div style={{ "--d": "340ms" } as React.CSSProperties} className="hero-in mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 lg:mt-10 lg:justify-start">
            <Link
              href="/contact"
              className="btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
            >
              Book a consultation <span aria-hidden>&#8599;</span>
            </Link>
            <Link
              href="/services"
              className="btn rounded-lg border-2 border-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:bg-navy hover:text-white"
            >
              Explore our services
            </Link>
          </div>
        </div>

        <div style={{ "--d": "250ms" } as React.CSSProperties} className="hero-in">
          <HeroCollage />
        </div>
      </div>
    </section>
  );
}
