import type { Metadata } from "next";
import OpportunitiesDisclaimer from "@/components/OpportunitiesDisclaimer";
import OpportunitiesHero from "@/components/OpportunitiesHero";
import OpportunitiesProcess from "@/components/OpportunitiesProcess";
import OpportunityList from "@/components/OpportunityList";

export const metadata: Metadata = {
  title: "Opportunities | ILYFE Global Consults",
  description:
    "Explore international work, study and travel opportunities with ILYFE Global Consults Ltd. Professional guidance and application support tailored to your goals.",
};

export default function OpportunitiesPage() {
  return (
    <main id="main" className="flex-1">
      <OpportunitiesHero />
      <OpportunityList />
      <OpportunitiesProcess />
      <OpportunitiesDisclaimer />
    </main>
  );
}
