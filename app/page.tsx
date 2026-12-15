import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TrustStrip from "@/components/TrustStrip";
import WhyTrust from "@/components/WhyTrust";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <TrustStrip />
      <Services />
      <WhyTrust />
      {/* FAQ goes here. Intentionally blank for now; the footer link points to it. */}
      <section id="faq" className="scroll-mt-24" />
    </main>
  );
}
