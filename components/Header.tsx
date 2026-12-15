"use client"; // uses useState for the mobile menu

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/lib/site";

const cta =
  "btn rounded-lg bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // "/" only matches the homepage; other links also match their sub-pages.
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 sm:px-8 xl:px-12">
        <Link
          href="/"
          onClick={close}
          aria-label="ILYFE Global Consults Ltd, home"
          className="flex items-center gap-3"
        >
          {/* Gold, transparent-background version of the logo (public/logo-gold.png). Decorative: the link has the label. */}
          <Image
            src="/logo-gold.png"
            alt=""
            width={510}
            height={476}
            priority
            className="h-11 w-auto sm:h-14"
          />
          <span className="flex flex-col">
            <span className="font-display text-3xl leading-none tracking-tight text-ink sm:text-4xl">
              ILYFE
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-ink sm:text-[11px]">
              Global Consults Ltd
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`border-b-2 pb-1 text-xs font-medium uppercase tracking-[0.14em] hover:text-gold-text ${
                isActive(l.href) ? "border-gold text-navy" : "border-transparent text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className={cta}>
            Book a consultation <span aria-hidden>&#8599;</span>
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-line bg-cream px-4 pb-4 xl:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={close}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`block border-b border-line py-3 text-sm font-medium uppercase tracking-[0.14em] ${
                    isActive(l.href) ? "border-l-2 border-l-gold pl-3 text-navy" : "text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            onClick={close}
            className={`${cta} mt-4 block text-center`}
          >
            Book a consultation <span aria-hidden>&#8599;</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
