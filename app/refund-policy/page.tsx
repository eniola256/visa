import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { refundPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Refund Policy | ILYFE Global Consults",
};

export default function RefundPolicyPage() {
  return <LegalPage title="Refund Policy" sections={refundPolicy} />;
}
