import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function OpportunitiesHero() {
  return (
    <section
      aria-labelledby="opportunities-title"
      className="relative overflow-hidden bg-cream"
    >
      {/* Photo on the right on large screens, fading into the cream background (temporary mockup crop). */}
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[58%] lg:block">
        <Image
          src="/images/opp-hero.jpg"
          alt=""
          fill
          priority
          sizes="58vw"
          className="object-cover object-left"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-cream)_0%,transparent_28%)]" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 pb-12 pt-6 sm:px-10 lg:px-14 lg:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs text-muted">
            <li>
              <Link href="/" className="hover:text-navy">
                Home
              </Link>
            </li>
            <li aria-hidden>&rsaquo;</li>
            <li aria-current="page" className="text-ink">
              Opportunities
            </li>
          </ol>
        </nav>

        <div className="mt-6 lg:mt-8 lg:max-w-[46%]">
          <p className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text sm:text-xs sm:tracking-[0.22em]">
            Explore your options
            <span aria-hidden className="h-px w-14 bg-gold" />
          </p>
          <h1
            id="opportunities-title"
            className="mt-3 font-display text-4xl font-normal leading-[1.1] text-navy sm:text-5xl lg:text-6xl"
          >
            Opportunities Beyond Borders
            <span className="text-gold-display">.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink lg:mt-6">
            Explore international opportunities across destinations worldwide.
            Whether your goal is to work, study, travel or explore other
            pathways abroad, {site.name} provides professional guidance and
            application support tailored to your goals.
          </p>
        </div>

        {/* Photo below the text on small screens. */}
        <div
          aria-hidden
          className="relative mt-8 aspect-[16/8] overflow-hidden rounded-2xl lg:hidden"
        >
          <Image
            src="/images/opp-hero.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
