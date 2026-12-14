import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Tick() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 text-gold-text"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M5.2 8.2l1.9 1.9 3.7-3.9" />
    </svg>
  );
}

export default function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text sm:text-xs sm:tracking-[0.22em]">
              Our services
              <span aria-hidden className="h-px w-14 bg-gold" />
            </p>
            <h2
              id="services-title"
              className="mt-3 font-display text-5xl font-normal leading-[1.1] text-navy lg:text-7xl"
            >
              Services
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg lg:pb-2">
            End-to-end international consultancy services to help you work,
            study, visit and live abroad with clarity and confidence.
          </p>
        </div>

        <ol className="mt-10 space-y-3 lg:mt-12">
          {services.map((s, i) => {
            const featured = i === 0;
            return (
              <li
                key={s.slug}
                className={`group relative rounded-2xl border p-4 shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-navy hover:shadow-md sm:px-6 ${
                  featured
                    ? "border-gold/20 bg-gradient-to-r from-gold/15 to-cream"
                    : "border-line bg-white"
                }`}
              >
                <div className="grid gap-4 sm:grid-cols-[3.5rem_11rem_1fr_auto] sm:items-center sm:gap-6 lg:grid-cols-[5rem_15rem_1fr_auto] lg:gap-8">
                  <span
                    aria-hidden
                    className={`text-2xl font-semibold tabular-nums lg:text-3xl ${
                      featured ? "text-gold-text" : "text-muted"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}/
                  </span>

                  <div
                    className={`relative overflow-hidden rounded-xl aspect-[16/9] ${
                      featured ? "sm:aspect-[1.6/1]" : "sm:aspect-[2.3/1]"
                    }`}
                  >
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 240px, (min-width: 640px) 176px, 90vw"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-normal leading-tight text-navy lg:text-3xl">
                      {/* The ::after covers the whole card, so the entire card is one click target. */}
                      <Link
                        href={`/services#${s.slug}`}
                        className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none"
                      >
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                      {s.description}
                    </p>
                    {s.highlights && (
                      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-ink">
                        {s.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <Tick />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <span
                    aria-hidden
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors max-sm:justify-self-end group-hover:bg-navy group-hover:text-white ${
                      featured ? "bg-gold text-navy" : "bg-ink/5 text-ink"
                    }`}
                  >
                    <Arrow />
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
