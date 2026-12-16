import Link from "next/link";
import { navLinks, site, supportLinks } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-4 py-12 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-xl">{site.shortName}</p>
          <p className="mt-1 text-sm text-gold-light">RC: {site.rc}</p>
          <p className="mt-3 text-sm text-white/80">{site.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gold-light">
            Support
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {supportLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gold-light">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gold-light">
            Contact
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.whatsappUrl}>
                WhatsApp: {site.whatsappDisplay}
              </a>
            </li>
            <li>
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
            <li>
              {site.hoursLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
            <li>
              <a className="hover:text-white" href={site.instagramUrl}>
                Instagram @ilyfeglobal
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-[1360px] px-4 py-6 text-xs text-white/70 sm:px-8">
          <p>
            We provide advisory and administrative support. Visa decisions are
            made solely by the relevant authorities, and we cannot guarantee
            outcomes.
          </p>
          <p className="mt-2">
            &copy; {site.copyrightYear} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
