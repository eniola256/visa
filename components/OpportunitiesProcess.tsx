import { opportunitySteps } from "@/lib/opportunities";

// Simple line icons, one per step (Choose, Enquire, Assessment, Next steps).
const icons = [
  <path key="choose" d="M5 3l13 6.5-5.5 1.8L10.5 17 5 3z" />,
  <g key="enquire">
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 8h6M9 12h6M9 16h4" />
  </g>,
  <g key="assess">
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M16 14.2c2.9.1 5 2.3 5 5.8" />
  </g>,
  <g key="next">
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4" />
  </g>,
];

export default function OpportunitiesProcess() {
  return (
    <section aria-labelledby="process-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-10 lg:px-14">
        <div className="grid gap-8 rounded-2xl border border-gold/20 bg-gold/10 px-6 py-8 lg:grid-cols-[0.75fr_1.6fr] lg:items-center lg:gap-10 lg:px-10 lg:py-10">
          <div>
            <p className="flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text sm:text-xs sm:tracking-[0.22em]">
              How it works
              <span aria-hidden className="h-px w-10 bg-gold" />
            </p>
            <h2
              id="process-title"
              className="mt-3 font-display text-3xl font-normal leading-tight text-navy lg:text-4xl"
            >
              From Enquiry to Opportunity
              <span className="text-gold-display">.</span>
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              A simple and guided process to help you explore and pursue the
              right opportunity abroad.
            </p>
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {opportunitySteps.map((s, i) => (
              <li key={s.title} className="reveal-item relative text-center">
                <span
                  aria-hidden
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-gold-text shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {icons[i]}
                  </svg>
                </span>
                <h3 className="mt-3 text-sm font-semibold text-navy">
                  {i + 1}. {s.title}
                </h3>
                <p className="mx-auto mt-1 max-w-[12rem] text-xs leading-relaxed text-muted">
                  {s.detail}
                </p>
                {i < opportunitySteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -right-2 top-5 hidden text-gold lg:block"
                  >
                    &rarr;
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
