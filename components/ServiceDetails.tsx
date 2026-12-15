import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import { serviceDetails } from "@/lib/service-details";

// The six services. Same two-column layout every time, separated by thin lines, never cards.
// Left: number, title, short description, enquiry link. Right: the full write-up.
export default function ServiceDetails() {
  return (
    <section aria-label="Service details" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-14">
        <ol>
          {serviceDetails.map((s, i) => (
            <li
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-title`}
              className="reveal-item scroll-mt-24 border-t border-line py-10 last:border-b lg:py-12"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-0">
                <div className="flex gap-5 lg:gap-8 lg:pr-12">
                  <span
                    aria-hidden
                    className="w-6 shrink-0 pt-2 text-sm font-medium tabular-nums text-muted"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2
                      id={`${s.slug}-title`}
                      className="font-display text-3xl font-normal leading-tight text-navy"
                    >
                      {s.title}
                    </h2>
                    <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
                      {s.summary}
                    </p>
                    <Link
                      href={`/contact?service=${s.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy underline decoration-gold decoration-2 underline-offset-8 hover:text-gold-text"
                    >
                      Enquire About This Service
                      <span className="sr-only"> ({s.title})</span>
                      <ArrowIcon />
                    </Link>
                  </div>
                </div>

                <div className="lg:border-l lg:border-line lg:pl-12">
                  <p className="text-base leading-relaxed text-ink">{s.intro}</p>
                  <h3 className="mt-5 text-sm font-semibold text-navy">Our support includes</h3>
                  <ul className="mt-3 space-y-2.5">
                    {s.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-ink">
                        <span
                          aria-hidden
                          className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
