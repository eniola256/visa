import AboutEyebrow from "@/components/AboutEyebrow";
import { coreValues } from "@/lib/about";

export default function AboutValues() {
  return (
    <section aria-labelledby="values-title" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-14">
        <div className="border-t border-line py-12 lg:py-16">
          <AboutEyebrow>Our core values</AboutEyebrow>
          <h2
            id="values-title"
            className="mt-4 font-display text-3xl font-normal leading-tight text-navy sm:text-4xl lg:text-5xl"
          >
            The principles behind everything we do
            <span className="text-gold-display">.</span>
          </h2>

          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-0 lg:gap-y-10">
            {coreValues.map((v, i) => (
              <li
                key={v.title}
                className="reveal-item border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:nth-[3n+1]:border-l-0 lg:nth-[3n+1]:pl-0"
              >
                <span aria-hidden className="text-xs font-medium tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl font-normal leading-snug text-navy">
                  {v.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
