import Link from "next/link";
import { site } from "@/lib/site";

// Trust points shown under the hero. Only claims we can stand behind.
const trustPoints = [
  { title: "CAC registered", detail: `RC: ${site.rc}` },
  { title: "Transparent process", detail: "Clear steps, no hidden fees" },
  { title: "Expert guidance", detail: "From application to next steps" },
  { title: "Ongoing support", detail: "We stay with you through the journey" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-text">
            International opportunities consultancy
            <span aria-hidden className="hidden h-px w-12 bg-gold sm:block" />
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-display text-5xl leading-[1.05] text-navy sm:text-6xl lg:text-7xl"
          >
            Clarity for your <em className="text-gold-text">global ambitions.</em>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink">
            Trusted guidance for your visa, study, work and relocation journey,
            with clear information, transparent processes and personalised
            support.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-gold px-6 py-3 font-semibold text-navy hover:brightness-95"
            >
              Book a consultation
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white"
            >
              Explore our services
            </Link>
          </div>
        </div>

        {/*
          Image slot. The mockup uses photography here. We have no approved photos yet,
          so this is a plain branded panel. When real images exist, put them in /public
          and replace this block with next/image.
        */}
        <div
          aria-hidden
          className="relative hidden min-h-[360px] overflow-hidden rounded-3xl bg-navy lg:block"
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/90" />
          <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full border-[28px] border-gold-light/30" />
          <p className="absolute bottom-8 left-8 max-w-[14rem] font-display text-2xl italic text-white/90">
            Your next move, planned properly.
          </p>
        </div>
      </div>

      <div className="border-y border-line bg-white">
        <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {trustPoints.map((p) => (
            <li key={p.title} className="border-l-2 border-gold pl-4">
              <p className="text-sm font-semibold text-navy">{p.title}</p>
              <p className="mt-0.5 text-sm text-muted">{p.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
