// Content for the homepage FAQ (components/Faq.tsx). Questions follow the client's FAQ mockup.
// Answers only state what the business can stand behind. No fee amounts, no outcome promises.
// The mockup's answer for the consultation fee ("affordable") was replaced because no price is on file.

import { disclaimer, site } from "@/lib/site";

export type FaqItem = { id: string; question: string; answer: string };

export const faqs: readonly FaqItem[] = [
  {
    id: "consultation-cost",
    question: "How much does a consultation cost?",
    answer: `Please contact us for the current consultation fee. You can message us on WhatsApp (${site.whatsappDisplay}), email ${site.email}, or send a request through the booking page.`,
  },
  {
    id: "visa-guarantee",
    question: "Can ILYFE guarantee visa approval?",
    answer: `No. ${disclaimer} What we can do is explain the requirements, help you prepare a complete application and support you through the process.`,
  },
  {
    id: "verify-legitimacy",
    question: "How do I verify that ILYFE is legitimate?",
    answer: `ILYFE Global Consults Ltd is a registered company, RC ${site.rc}. You can check the registration yourself, and you are welcome to visit our office at ${site.addressLines.join(", ")} (${site.hours}) or contact us before you decide.`,
  },
  {
    id: "documents",
    question: "What documents do I need to get started?",
    answer:
      "It depends on the service and the destination. Tell us your goal and we will give you a checklist of what is required. A valid passport is a common starting point, but you do not need everything before your first conversation.",
  },
  {
    id: "which-country",
    question: "Can I get guidance if I'm not sure which country to choose?",
    answer:
      "Yes. In a consultation we talk through your goals and circumstances and go over the options and requirements, so you can choose with the facts in front of you.",
  },
];
