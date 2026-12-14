import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { terms } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions | ILYFE Global Consults",
};

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" sections={terms} />;
}
