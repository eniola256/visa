import Image from "next/image";
import Link from "next/link";
import AboutEyebrow from "@/components/AboutEyebrow";
import ArrowIcon from "@/components/ArrowIcon";
import { site } from "@/lib/site";

export default function AboutHero() {
  return (
    <section aria-labelledby="about-title" className="bg-cream">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-10 sm:px-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:px-14 lg:py-16">
        <div>
          <AboutEyebrow>About ILYFE</AboutEyebrow>
          <h1
            id="about-title"
            className="mt-4 font-display text-4xl font-normal leading-[1.12] text-navy sm:text-5xl lg:text-6xl"
          >
            Facilitating Global Mobility. Creating Access to International
            Opportunities
            <span className="text-gold-display">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink sm:text-lg">
            {site.name} is an international mobility, travel and education
            consultancy dedicated to bridging the gap between individual
            aspirations and global opportunities.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
          >
            Enquire About Our Services
            <ArrowIcon />
          </Link>
        </div>

        {/* Image supplied by the owner. See README section 14 for the rights question. */}
        <div className="relative aspect-[8/7] overflow-hidden rounded-2xl shadow-sm">
          <Image
            src="/images/about-hero.jpg"
            alt="A passenger aeroplane flying over a world map, with landmarks from different countries along the horizon."
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[80%_center]"
          />
        </div>
      </div>
    </section>
  );
}
