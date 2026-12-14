export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-3xl flex-1 p-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-gold-text">
        Token check
      </p>
      <h1 className="mt-2 font-display text-4xl text-navy">
        Your Trusted Pathway to Global Opportunities
      </h1>
      <p className="mt-4 text-muted">
        Body text in Inter, muted colour. Heading above in Fraunces.
      </p>
      <div className="mt-6 rounded-xl bg-navy p-6 text-white">
        <p className="text-gold-light">Gold text on navy</p>
        <a
          href="#"
          className="mt-4 inline-block rounded-lg bg-gold px-5 py-3 font-semibold text-navy"
        >
          Book a Consultation
        </a>
      </div>
    </main>
  );
}
