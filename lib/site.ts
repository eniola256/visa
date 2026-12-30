// Single source of truth for business facts. Change a detail here and it updates everywhere.
// Source: docs/content-facts.md (taken from the old site).

export const site = {
  // The live address. Used for canonical links, the sitemap, share previews and structured data.
  url: "https://ilyfeglobalconsults.com",
  name: "ILYFE Global Consults Ltd",
  shortName: "ILYFE Global Consults",
  rc: "9589900",
  tagline: "Your Trusted Pathway to Global Opportunities",
  email: "ilyfetravels@outlook.com",
  // Domain mailbox (Zoho), shown under the main address.
  infoEmail: "info@ilyfeglobalconsults.com",
  whatsappDisplay: "0812 508 9923",
  whatsappUrl: "https://wa.me/2348125089923",
  addressLines: ["2nd Floor, 52-54 Isaac John Street", "Ikeja GRA, Lagos"],
  // Opening hours. hoursLines is for the footer (one line each); hours is the same on one line for text.
  hoursLines: [
    "Mon to Fri: 9:00AM to 6:00PM (WAT)",
    "Sat to Sun: 12:00PM to 4:00PM (WAT)",
  ],
  hours: "Mon to Fri 9:00AM to 6:00PM (WAT), Sat to Sun 12:00PM to 4:00PM (WAT)",
  tiktokUrl: "https://www.tiktok.com/@ilyfeglobalconsults.com?_r=1&_t=ZS-9CHTFWIaKdI",
  facebookUrl: "https://www.facebook.com/share/1FpEJYZxw7/?mibextid=wwXIfr",
  // Update each January. A fixed value keeps the footer prerenderable (new Date() is not allowed there).
  copyrightYear: 2026,
} as const;

// Keep this wording (README, section 6). Shown near calls to action.
export const disclaimer =
  "We provide advisory and administrative support. Visa decisions are made solely by the relevant authorities, and we cannot guarantee outcomes.";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/contact", label: "Contact" },
] as const;

// Footer "Support" column.
export const supportLinks = [
  { href: "/#faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/refund-policy", label: "Refund Policy" },
] as const;

export const serviceNames = [
  "Immigration and visa application support",
  "International employment guidance",
  "Study abroad and educational advisory",
  "Travel documentation and admin support",
  "Profile assessment and consultation",
] as const;
