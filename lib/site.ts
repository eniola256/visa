// Single source of truth for business facts. Change a detail here and it updates everywhere.
// Source: docs/content-facts.md (taken from the old site).

export const site = {
  name: "ILYFE Global Consults Ltd",
  shortName: "ILYFE Global Consults",
  rc: "9589900",
  tagline: "Your Trusted Pathway to Global Opportunities",
  email: "ilyfetravels@outlook.com",
  whatsappDisplay: "0812 508 9923",
  whatsappUrl: "https://wa.me/2348125089923",
  addressLines: ["2nd Floor, 52-54 Isaac John Street", "Ikeja GRA, Lagos"],
  hours: "Mon to Fri, 9am to 5pm",
  instagramUrl: "https://www.instagram.com/ilyfeglobal",
  // Update each January. A fixed value keeps the footer prerenderable (new Date() is not allowed there).
  copyrightYear: 2026,
} as const;

// Header nav, as in the approved hero mockup.
// Destinations points at /opportunities for now. /resources has no page yet.
export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/opportunities", label: "Destinations" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
] as const;

// Footer "Explore" column. Includes pages the header does not list.
export const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceNames = [
  "Immigration and visa application support",
  "International employment guidance",
  "Study abroad and educational advisory",
  "Travel documentation and admin support",
  "Profile assessment and consultation",
] as const;
