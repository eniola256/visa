import Hero from "@/components/Hero";
import Services from "@/components/Services";
import TrustStrip from "@/components/TrustStrip";

export default function Home() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <TrustStrip />
      <Services />
    </main>
  );
}
