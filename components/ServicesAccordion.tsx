"use client"; // uses useState: only one service is open at a time

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Tick() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="h-4 w-4 shrink-0 text-gold-text"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M5.2 8.2l1.9 1.9 3.7-3.9" />
    </svg>
  );
}

export default function ServicesAccordion() {
  // The first service starts open. Clicking the open one closes it; clicking another moves the highlight to it.
  const [openSlug, setOpenSlug] = useState<string | null>(null) // all rows start closed;

  return (
    <ol className="mt-10 space-y-3 lg:mt-12">
      {services.map((s, i) => {
        const open = openSlug === s.slug;
        const btnId = `service-btn-${s.slug}`;
        const panelId = `service-panel-${s.slug}`;

        return (
          <li
            key={s.slug}
            className={`reveal-item group relative rounded-2xl border p-4 shadow-sm transition-[background-color,box-shadow] duration-300 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-navy hover:shadow-md sm:px-6 ${
              open
                ? "border-gold/20 bg-gradient-to-r from-gold/15 to-cream"
                : "border-line bg-white"
            }`}
          >
            <div className="grid gap-4 sm:grid-cols-[3.5rem_11rem_1fr_auto] sm:items-center sm:gap-6 lg:grid-cols-[4.5rem_13rem_1fr_auto] lg:gap-8">
              <span
                aria-hidden
                className={`text-2xl font-semibold tabular-nums transition-colors lg:text-3xl ${
                  open ? "text-gold-text" : "text-muted"
                }`}
              >
                {String(i + 1).padStart(2, "0")}/
              </span>

              <div className="relative aspect-[16/9] overflow-hidden rounded-xl sm:aspect-[2.3/1]">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 90vw"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="font-display text-2xl font-normal leading-tight text-navy lg:text-3xl">
                  {/* The ::after covers the whole card, so the entire row is the click target. */}
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenSlug(open ? null : s.slug)}
                    className="text-left after:absolute after:inset-0 after:rounded-2xl focus:outline-none"
                  >
                    {s.title}
                  </button>
                </h3>

                {/* Grid rows 0fr -> 1fr animates the height. inert keeps closed content out of tab order and screen readers. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  inert={!open}
                  className={`relative z-10 grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-3 rounded-xl bg-white/70 p-4">
                      <p className="max-w-md text-sm leading-relaxed text-navy sm:text-base">
                        {s.description}
                      </p>
                      {/* Tags on the left, button beside them on the right. Wraps below on narrow screens. */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-ink">
                          {s.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-2">
                              <Tick />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={s.href}
                          className="ml-auto inline-flex items-center gap-2 btn rounded-lg bg-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy/90"
                        >
                          Learn more <span className="sr-only">about {s.title}</span>
                          <Arrow className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative: the arrow turns to point down when the row is open. pointer-events-none so a click on it reaches the button's full-row overlay. */}
              <span
                aria-hidden
                className={`pointer-events-none flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 max-sm:absolute max-sm:right-4 max-sm:top-4 ${
                  open
                    ? "bg-navy text-white"
                    : "bg-ink/5 text-ink group-hover:bg-navy group-hover:text-white"
                }`}
              >
                <Arrow
                  className={`transition-transform duration-300 motion-reduce:transition-none ${
                    open ? "rotate-90" : ""
                  }`}
                />
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
