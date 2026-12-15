import AboutEyebrow from "@/components/AboutEyebrow";
import { whatWeDo } from "@/lib/about";

// "What we do" and "Our approach": two editorial blocks with a heading on the left and text on the right.
export default function AboutIntro() {
  return (
    <>
      <section aria-labelledby="what-we-do-title" className="bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-14">
          <div className="border-t border-line py-12 lg:py-16">
            <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <AboutEyebrow>What we do</AboutEyebrow>
                <h2
                  id="what-we-do-title"
                  className="mt-4 font-display text-3xl font-normal leading-tight text-navy text-balance sm:text-4xl lg:text-5xl"
                >
                  Connecting you to opportunities beyond borders
                  <span className="text-gold-display">.</span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-ink lg:pb-1">
                We provide strategic advisory, professional consultancy and
                structured application support for individuals seeking to study,
                work, travel and establish opportunities across international
                destinations.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-0">
              {whatWeDo.map((item, i) => (
                <li
                  key={item.title}
                  className="reveal-item border-t border-line pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
                >
                  <span aria-hidden className="text-xs font-medium tabular-nums text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-normal leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-cream">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-10 lg:px-14">
          <div className="grid items-end gap-6 border-t border-line py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-16">
            <div>
              <AboutEyebrow>Our approach</AboutEyebrow>
              <h2
                id="approach-title"
                className="mt-4 font-display text-3xl font-normal leading-tight text-navy text-balance sm:text-4xl lg:text-5xl"
              >
                Guidance that moves you forward
                <span className="text-gold-display">.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-ink lg:pb-1">
              Every international journey requires careful planning, accurate
              documentation and informed decisions. We take time to understand
              each client&rsquo;s objectives and provide structured guidance
              tailored to their circumstances.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
