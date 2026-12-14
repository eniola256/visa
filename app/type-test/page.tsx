import type { Metadata } from "next";
import {
  DM_Sans,
  Fraunces,
  Inter,
  Instrument_Serif,
  Manrope,
  Playfair_Display,
} from "next/font/google";

// TEMPORARY specimen page for choosing fonts. Delete this folder once a choice is made.
export const metadata: Metadata = {
  title: "Type test",
  robots: { index: false, follow: false },
};

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--f-playfair",
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--f-instrument",
});
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--f-fraunces",
});
const inter = Inter({ subsets: ["latin"], variable: "--f-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope" });
const dmsans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans" });

const serifs = [
  { name: "Playfair Display", v: "--f-playfair" },
  { name: "Instrument Serif", v: "--f-instrument" },
  { name: "Fraunces (current)", v: "--f-fraunces" },
];
const sans = [
  { name: "Inter (current)", v: "--f-inter" },
  { name: "Manrope", v: "--f-manrope" },
  { name: "DM Sans", v: "--f-dmsans" },
];

function Specimen({ serif, sansVar }: { serif: string; sansVar: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
      <p
        className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-text"
        style={{ fontFamily: `var(${sansVar})` }}
      >
        International opportunities consultancy
      </p>
      <h2
        className="mt-3 text-5xl leading-[1.05] text-navy sm:text-6xl"
        style={{ fontFamily: `var(${serif})` }}
      >
        Clarity for your{" "}
        <em className="text-gold-text">global ambitions.</em>
      </h2>
      <h3
        className="mt-8 text-3xl text-navy"
        style={{ fontFamily: `var(${serif})` }}
      >
        End-to-end support for your global journey
      </h3>
      <p
        className="mt-6 max-w-xl text-base leading-relaxed text-ink"
        style={{ fontFamily: `var(${sansVar})` }}
      >
        Trusted guidance for your visa, study, work and relocation journey,
        with clear information, transparent processes and personalised support.
        Fees: &#8358;150,000. Call 0812 508 9923.
      </p>
      <h4
        className="mt-6 text-lg font-semibold text-navy"
        style={{ fontFamily: `var(${sansVar})` }}
      >
        Study abroad
      </h4>
      <button
        className="mt-6 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white"
        style={{ fontFamily: `var(${sansVar})` }}
      >
        Book a consultation
      </button>
    </div>
  );
}

export default function TypeTest() {
  const vars = [playfair, instrument, fraunces, inter, manrope, dmsans]
    .map((f) => f.variable)
    .join(" ");
  return (
    <main
      id="main"
      className={`${vars} mx-auto w-full max-w-5xl flex-1 space-y-12 p-6 sm:p-8`}
    >
      <h1 className="text-2xl font-semibold text-navy">Typography test</h1>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-navy">
          A. Serif headings (body fixed to Inter)
        </h2>
        {serifs.map((s) => (
          <div key={s.v}>
            <p className="mb-2 text-sm font-semibold text-muted">{s.name}</p>
            <Specimen serif={s.v} sansVar="--f-inter" />
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-navy">
          B. Sans body (heading fixed to Playfair Display)
        </h2>
        {sans.map((s) => (
          <div key={s.v}>
            <p className="mb-2 text-sm font-semibold text-muted">{s.name}</p>
            <Specimen serif="--f-playfair" sansVar={s.v} />
          </div>
        ))}
      </section>
    </main>
  );
}
