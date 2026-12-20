"use client"; // watches the page as you scroll (IntersectionObserver)

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Adds the scroll fade-in / fade-out to every page without editing each component.
// It marks content blocks inside each page section (two levels below the section's container), the
// footer columns, and anything with the .reveal-item class. The CSS is in app/globals.css (data-sr, data-sr-in).
// The state is a data attribute, NOT a class: React rewrites className whenever a component re-renders
// (for example when an accordion row opens), which wiped a class and made the whole row vanish.
//
// - Blocks already on screen when the page opens are left visible (no flash).
// - Blocks off screen start hidden, fade in as they enter and fade out as they leave, so scrolling back
//   replays the effect. Siblings are staggered a little.
// - Does nothing for visitors who ask for reduced motion, or when IntersectionObserver is missing.
const SELECTOR = [
  "main section > div > *",
  "main section > div > * > *",
  "footer > div > *",
  ".reveal-item",
].join(",");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const all = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.matches(".hero-in") && !el.querySelector(".hero-in"),
    );
    // Keep only the innermost blocks, so nested blocks do not fade twice.
    const targets = all.filter((el) => !all.some((other) => other !== el && el.contains(other)));

    // Stagger siblings (0, 90, 180 ... up to 450 ms).
    const seen = new Map<Element, number>();
    for (const el of targets) {
      const parent = el.parentElement as Element;
      const i = seen.get(parent) ?? 0;
      seen.set(parent, i + 1);
      el.style.setProperty("--sr-delay", `${Math.min(i, 5) * 90}ms`);
      el.setAttribute("data-sr", "");
    }

    // Anything already on screen stays visible, so there is no flash on load.
    const vh = window.innerHeight;
    for (const el of targets) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) el.setAttribute("data-sr-in", "");
    }
    document.documentElement.classList.add("sr-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-sr-in", e.isIntersecting);
      },
      { rootMargin: "-4% 0px -8% 0px", threshold: 0 },
    );
    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.documentElement.classList.remove("sr-ready");
      for (const el of targets) {
        el.removeAttribute("data-sr");
        el.removeAttribute("data-sr-in");
        el.style.removeProperty("--sr-delay");
      }
    };
  }, [pathname]);

  return null;
}
