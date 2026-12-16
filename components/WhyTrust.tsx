import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import { trustPoints } from "@/lib/why-trust";
import { disclaimer, site } from "@/lib/site";

// Homepage "Why trust us". Light section on the page background (white) like the rest of the site. Editorial: numbered points
// separated by thin lines, no cards, no icons, no imagery. Content lives in lib/why-trust.ts.
export default function WhyTrust() {
  return (
    <section id="why-trust" aria-labelledby="why-trust-title" className="scroll-mt-24 bg-white text-ink">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-10 lg:px-14 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span aria-hidden className="block h-px w-10 bg-gold" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-text">
              Why trust us
            </p>
            <h2
              id="why-trust-title"
              className="mt-4 font-display text-4xl font-normal leading-[1.12] text-balance text-navy sm:text-5xl"
            >
              Why Trust ILYFE Global Consults
              <span className="text-gold-display">.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink">
              Moving abroad is a big decision. Here is how we work, so you know what to expect
              before you speak to us.
            </p>
            <p className="mt-6 inline-block border-l-2 border-gold pl-4 text-sm text-muted">
              <span className="font-semibold text-navy">Visit our office</span>
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <div>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 btn rounded-lg bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
              >
                Book a Consultation
                <ArrowIcon />
              </Link>
            </div>
          </div>

          <div>
            <ol className="grid gap-x-12 sm:grid-cols-2">
              {trustPoints.map((p, i) => (
                <li key={p.title} className="reveal-item border-t border-line py-7 lg:py-8">
                  <span aria-hidden className="text-sm font-medium tabular-nums text-gold-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-normal leading-snug text-navy">{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted">{p.detail}</p>
                </li>
              ))}
            </ol>
            <div className="border-t border-line pt-7">
              <p className="font-display text-2xl text-gold-display">{site.tagline}</p>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted">{disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
