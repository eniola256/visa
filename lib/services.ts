// Data for the five services. Used by the homepage Services section now and
// by the /services page later. Source of truth for wording: docs/content-facts.md.
// Card images are TEMPORARY crops from the approved mockup. Replace with original photos.

export type Service = {
  slug: string; // used as the anchor on /services (e.g. /services#study-abroad)
  title: string;
  description: string;
  image: string;
  highlights: readonly string[]; // small tags shown inside the expanded card (from docs/content-facts.md)
};

export const services: readonly Service[] = [
  {
    slug: "immigration-visa",
    title: "Immigration & Visa Support",
    description:
      "Guidance on visa requirements, eligibility and document preparation for your intended destination.",
    image: "/images/service-immigration.jpg",
    highlights: ["Visa guidance", "Document support", "Application process"],
  },
  {
    slug: "international-employment",
    title: "International Employment",
    description:
      "Support with overseas job opportunities, CV preparation, interview guidance and employer processes.",
    image: "/images/service-employment.jpg",
    highlights: ["Genuine overseas roles", "CV tailoring", "Interview and sponsorship prep"],
  },
  {
    slug: "study-abroad",
    title: "Study Abroad",
    description:
      "Guidance on school selection, admissions, scholarships and student visa requirements.",
    image: "/images/service-study.jpg",
    highlights: ["School selection", "Scholarships", "Student visa guidance"],
  },
  {
    slug: "travel-documentation",
    title: "Travel Documentation",
    description:
      "Assistance with passports, travel forms, bookings and other essential travel documents.",
    image: "/images/service-travel.jpg",
    highlights: ["Passport guidance", "Forms and supporting letters", "Bookings and document checks"],
  },
  {
    slug: "profile-assessment",
    title: "Profile Assessment & Consultation",
    description:
      "A personalised review of your goals, qualifications and options, with a clear plan for your next steps.",
    image: "/images/service-assessment.jpg",
    highlights: ["One-to-one review", "Realistic action plan"],
  },
];
