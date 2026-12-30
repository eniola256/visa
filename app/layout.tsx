import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import { site } from "@/lib/site";
import "./globals.css";

// Two fonts only: a serif for headings, a clean sans for everything else.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"], // italic is used for the gold accent phrase in headlines
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const description =
  "ILYFE Global Consults Ltd guides individuals and families through visas, international jobs and study abroad, with honest advice and clear processes. Based in Ikeja, Lagos.";

// SEO: metadataBase makes every relative URL absolute. alternates.canonical "./" gives each page its own
// canonical link. The share image is public/og.png (1200x630). Pages set their own title and description.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "ILYFE Global Consults | Visas, Jobs and Study Abroad",
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.shortName,
    locale: "en_NG",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "ILYFE Global Consults Ltd. Your Trusted Pathway to Global Opportunities." },
    ],
  },
  twitter: { card: "summary_large_image" },
};

// Business details for Google (schema.org), taken only from lib/site.ts. No ratings, reviews or claims.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo-gold.png`,
  image: `${site.url}/og.png`,
  description,
  email: site.email,
  telephone: "+2348125089923",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2nd Floor, 52-54 Isaac John Street",
    addressLocality: "Ikeja GRA",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "12:00",
      closes: "16:00",
    },
  ],
  sameAs: [site.tiktokUrl.split("?")[0], site.facebookUrl.split("?")[0]],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <ScrollReveal />
        <script
          type="application/ld+json"
          // "<" is escaped so the JSON can never close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
