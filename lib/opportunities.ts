// Data for the /opportunities page. One data file for now (see README, "Decisions").
// Wording comes from the approved Opportunities mockup. Photos are TEMPORARY crops from that mockup.
// The old site had 6 opportunities (see docs/content-facts.md); the mockup lists 7 different ones.
// The owner must confirm the final list before launch.

export type Opportunity = {
  slug: string; // passed to the contact form as ?opportunity=<slug>
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

export const opportunities: readonly Opportunity[] = [
  {
    slug: "work-permit",
    title: "Work Permit",
    subtitle: "Explore International Employment Opportunities",
    description:
      "For individuals seeking to work abroad through applicable employment and work authorisation routes. We provide guidance on country-specific requirements, eligibility, documentation and application procedures towards securing lawful employment abroad.",
    image: "/images/opp-work-permit.jpg",
  },
  {
    slug: "employer-sponsored-work-visa",
    title: "Employer-Sponsored Work Visa",
    subtitle: "Access Employment Opportunities with Visa Sponsorship",
    description:
      "Designed for individuals seeking international employment opportunities where an eligible employer provides visa sponsorship. We offer guidance and support with job opportunities, eligibility assessments, documentation and sponsorship-related processes.",
    image: "/images/opp-employer-sponsored.jpg",
  },
  {
    slug: "scholarship-supported-study",
    title: "Scholarship-Supported Study",
    subtitle: "Pursue International Education with Scholarship Support",
    description:
      "For prospective international students seeking partial or fully funded scholarship opportunities. We provide guidance on suitable institutions, eligible programmes, scholarship opportunities, admission requirements and application procedures.",
    image: "/images/opp-scholarship-study.jpg",
  },
  {
    slug: "loan-supported-study",
    title: "Loan-Supported Study",
    subtitle: "Finance Your International Education",
    description:
      "For students seeking financial assistance to pursue postgraduate studies abroad through eligible international education loan programmes. We provide guidance on available financing options, institutional eligibility, admission applications and loan application processes.",
    image: "/images/opp-loan-study.jpg",
  },
  {
    slug: "childbirth-abroad",
    title: "Childbirth Abroad (Birth Tourism)",
    subtitle: "Explore Childbirth and Maternity Travel Options Abroad",
    description:
      "For expectant parents considering travelling internationally for childbirth and maternity-related arrangements. We provide guidance on destination considerations, applicable visa requirements, travel documentation and relevant planning considerations.",
    image: "/images/opp-childbirth-abroad.jpg",
  },
  {
    slug: "schengen-visa-masterclass",
    title: "Schengen Visa Self-Application Masterclass",
    subtitle: "Learn to Prepare and Manage Your Schengen Visa Application",
    description:
      "An educational masterclass designed for individuals who wish to understand and independently manage their Schengen short-stay visa applications. We walk participants through the application process, documentation, appointment preparation, financial evidence and more.",
    image: "/images/opp-schengen-masterclass.jpg",
  },
  {
    slug: "tourism-international-travel",
    title: "Tourism & International Travel",
    subtitle: "Discover the World Beyond Borders",
    description:
      "For individuals, couples, families and groups seeking to explore international destinations for leisure, holidays and sightseeing. We provide travel planning guidance, visa application assistance where applicable, flight reservations and other relevant travel services.",
    image: "/images/opp-tourism-travel.jpg",
  },
];

// The four steps shown in "From Enquiry to Opportunity".
export const opportunitySteps = [
  { title: "Choose", detail: "Select the opportunity that matches your goal." },
  { title: "Enquire", detail: "Submit your enquiry with the required details." },
  {
    title: "Assessment",
    detail: "Receive an initial assessment and guidance from our team.",
  },
  {
    title: "Next steps",
    detail: "Discuss the best route forward and begin your application process.",
  },
] as const;
