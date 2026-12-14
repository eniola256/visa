import type { Metadata } from "next";
import AboutCta from "@/components/AboutCta";
import AboutHero from "@/components/AboutHero";
import AboutIntro from "@/components/AboutIntro";
import AboutValues from "@/components/AboutValues";

export const metadata: Metadata = {
  title: "About Us | ILYFE Global Consults",
  description:
    "ILYFE Global Consults Ltd is an international mobility, travel and education consultancy in Ikeja, Lagos, helping people connect with opportunities abroad.",
};

export default function AboutPage() {
  return (
    <main id="main" className="flex-1">
      <AboutHero />
      <AboutIntro />
      <AboutValues />
      <AboutCta />
    </main>
  );
}
