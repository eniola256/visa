import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import { opportunities } from "@/lib/opportunities";

export default function OpportunityList() {
  return (
    <section aria-label="Available opportunities" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-10 lg:px-14 lg:py-12">
        <ol className="space-y-4">
          {opportunities.map((o, i) => (
            <li
              key={o.slug}
              className="reveal-item rounded-2xl border border-line bg-white p-4 shadow-sm lg:p-5"
            >
              <div className="grid gap-4 lg:grid-cols-[11rem_minmax(0,0.95fr)_minmax(0,1.35fr)_auto] lg:items-center lg:gap-6">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl lg:aspect-[2.3/1]">
                  <Image
                    src={o.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 176px, 90vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-start gap-4">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-base font-semibold tabular-nums text-gold-text"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-normal leading-snug text-navy lg:text-2xl">
                      {o.title}
                    </h2>
                    <p className="mt-1 text-sm italic leading-snug text-muted">
                      {o.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-muted lg:border-l lg:border-line lg:pl-6">
                  {o.description}
                </p>

                {/* The contact page will read ?opportunity=<slug> to pre-select this opportunity. */}
                <Link
                  href={`/contact?opportunity=${o.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 btn rounded-lg bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90 lg:w-auto"
                >
                  Enquiry <span className="sr-only">about {o.title}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
