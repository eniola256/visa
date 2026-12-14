import ServicesAccordion from "@/components/ServicesAccordion";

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

        <ServicesAccordion />
      </div>
    </section>
  );
}
