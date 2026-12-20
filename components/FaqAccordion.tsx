"use client"; // one useState: which question is open

import { useState } from "react";
import { faqs } from "@/lib/faq";

// Same behaviour as the homepage Services list: all closed to start, clicking the open one closes it,
// clicking another moves the highlight. The whole row is the click target.
export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null) // all rows start closed;

  return (
    <ol className="space-y-3">
      {faqs.map((f, i) => {
        const open = openId === f.id;
        const btnId = `faq-btn-${f.id}`;
        const panelId = `faq-panel-${f.id}`;
        return (
          <li
            key={f.id}
            className={`reveal-item relative rounded-2xl border px-4 py-4 shadow-sm transition-[background-color,box-shadow] duration-300 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-navy hover:shadow-md sm:px-6 ${
              open ? "border-gold/20 bg-gradient-to-r from-gold/15 to-cream" : "border-line bg-white"
            }`}
          >
            <div className="grid grid-cols-[2.25rem_1fr_auto] items-start gap-3 sm:grid-cols-[3rem_1fr_auto] sm:gap-5">
              <span
                aria-hidden
                className={`pt-0.5 text-lg font-semibold tabular-nums transition-colors ${
                  open ? "text-gold-text" : "text-muted"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-base font-semibold leading-snug text-navy sm:text-lg">
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : f.id)}
                    className="text-left after:absolute after:inset-0 after:rounded-2xl focus:outline-none"
                  >
                    {f.question}
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  inert={!open}
                  className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pt-3 text-base leading-relaxed text-ink">{f.answer}</p>
                  </div>
                </div>
              </div>

              <span aria-hidden className="pt-0.5 text-navy">
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 10h12" />
                  <path
                    d="M10 4v12"
                    className={`origin-center transition-transform duration-300 motion-reduce:transition-none ${
                      open ? "scale-y-0" : "scale-y-100"
                    }`}
                    style={{ transformBox: "fill-box" }}
                  />
                </svg>
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
