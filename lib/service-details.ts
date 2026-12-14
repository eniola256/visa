// Content for the /services page: the six detailed services, in the order the owner supplied.
// The text is transcribed from the owner's approved Services mockup and written brief. Do not add
// services, partnerships, guarantees, approvals or success rates that the owner has not supplied.
//
// NOT the same list as lib/services.ts (the five short cards on the homepage). See README section 15.

export type ServiceDetail = {
  slug: string; // anchor on /services (#slug) and the value sent to the enquiry form (?service=slug)
  title: string;
  summary: string; // short description, left column
  intro: string; // first paragraph, right column
  includes: readonly string[]; // "Our support includes" bullets
};

export const serviceDetails: readonly ServiceDetail[] = [
  {
    slug: "international-education-admissions",
    title: "International Education & Admissions",
    summary:
      "Guidance and support to help you secure admission into recognised institutions abroad.",
    intro:
      "We support individuals who want to study abroad by providing end-to-end guidance through the education and admission process.",
    includes: [
      "Identifying suitable courses, institutions and destinations.",
      "Guidance on admission requirements and application procedures.",
      "Assistance with preparing and submitting a complete application.",
      "Ongoing support until you receive an admission decision.",
    ],
  },
  {
    slug: "scholarship-education-financing",
    title: "Scholarship & Education Financing",
    summary:
      "Support in accessing scholarship opportunities and practical education financing options.",
    intro:
      "We help you explore and apply for scholarship opportunities and understand available education financing options to make your study plans more attainable.",
    includes: [
      "Identifying relevant scholarships based on your profile and study goals.",
      "Guidance on scholarship eligibility and application requirements.",
      "Support with preparing strong and complete applications.",
      "Information on education financing options where applicable.",
    ],
  },
  {
    slug: "visa-application-support",
    title: "Visa Application Support",
    summary:
      "Professional assistance with visa requirements, documentation and application processes.",
    intro:
      "We provide structured support to help you navigate visa application requirements for study, work and travel.",
    includes: [
      "Guidance on the appropriate visa type and requirements.",
      "A checklist of required documentation.",
      "Assistance with completing and submitting your application.",
      "Preparation for visa interviews where applicable.",
    ],
  },
  {
    slug: "employment-work-permit-pathways",
    title: "Employment & Work-Permit Pathways",
    summary:
      "Guidance on international employment opportunities and work-permit requirements.",
    intro:
      "We support individuals seeking employment opportunities abroad by providing the right information, guidance and application support.",
    includes: [
      "Exploring suitable employment opportunities and pathways.",
      "Guidance on work-permit requirements and eligibility.",
      "Support with application preparation and required documentation.",
      "Information on employer and country-specific processes.",
    ],
  },
  {
    slug: "international-travel-coordination",
    title: "International Travel Coordination",
    summary:
      "Comprehensive travel support, including flight reservations and trip planning.",
    intro:
      "We assist with the practical aspects of international travel to ensure a smooth and well-coordinated journey.",
    includes: [
      "Flight search, reservation and booking assistance.",
      "Travel planning and itinerary coordination.",
      "Guidance on travel requirements and regulations.",
      "Support with related travel arrangements where needed.",
    ],
  },
  {
    slug: "passport-related-assistance",
    title: "Passport-Related Assistance",
    summary:
      "Guidance and support for passport applications, renewals and related services.",
    intro:
      "We provide assistance with passport-related processes to help you meet travel, study or work requirements.",
    includes: [
      "Guidance on new passport applications.",
      "Support with passport renewal.",
      "Information on required documentation and application procedures.",
      "Assistance with other passport-related enquiries.",
    ],
  },
];
