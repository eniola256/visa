import type { Metadata } from "next";
import ServiceDetails from "@/components/ServiceDetails";
import ServicesClosing from "@/components/ServicesClosing";
import ServicesIntro from "@/components/ServicesIntro";

export const metadata: Metadata = {
  title: "Services | ILYFE Global Consults",
  description:
    "Education and admissions, scholarships and financing, visa support, employment and work-permit pathways, travel coordination and passport assistance from ILYFE Global Consults Ltd in Ikeja, Lagos.",
};

export default function ServicesPage() {
  return (
    <main id="main" className="flex-1">
      <ServicesIntro />
      <ServiceDetails />
      <ServicesClosing />
    </main>
  );
}
