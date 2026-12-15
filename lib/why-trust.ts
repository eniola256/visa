// Content for the homepage "Why trust us" section (components/WhyTrust.tsx).
// Drafted from the client's "Why Trust Our Service" flyer, but only with statements the business can
// support today. Flyer claims that need proof (success record, licence, "verified" employers,
// "maximise your chances", "we deliver results") are deliberately NOT here. See README section 16.

import { site } from "@/lib/site";

export type TrustPoint = { title: string; detail: string };

export const trustPoints: readonly TrustPoint[] = [
  {
    title: "A Registered Business",
    detail: `ILYFE Global Consults Ltd is a registered company, RC ${site.rc}, with an office in Ikeja, Lagos.`,
  },
  {
    title: "Support From Start to Finish",
    detail:
      "From your first consultation through applications, documents and travel arrangements, we stay with you at each step.",
  },
  {
    title: "Clear Information on Opportunities",
    detail:
      "We explain what each opportunity involves and what it requires, so you can decide with the facts in front of you.",
  },
  {
    title: "Careful, Personal Guidance",
    detail:
      "Every application is handled with care and checked before it goes in, and your questions are answered in plain language.",
  },
  {
    title: "Honest Communication",
    detail:
      "We tell you what is possible, what is not and what happens next. Decisions rest with the relevant authorities, and we say so.",
  },
  {
    title: "A Transparent Process",
    detail:
      "Clear steps and no hidden fees. Transparency, professionalism and accountability guide how we work.",
  },
];
