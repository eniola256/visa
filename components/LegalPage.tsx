import type { LegalSection } from "@/lib/legal";
import { site } from "@/lib/site";

// Turns the business email address into a link wherever it appears in the text.
function withEmailLink(text: string) {
  const [before, after] = text.split(site.email);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <a href={`mailto:${site.email}`} className="wrap-break-word underline">
        {site.email}
      </a>
      {after}
    </>
  );
}

export default function LegalPage({
  title,
  sections,
}: {
  title: string;
  sections: readonly LegalSection[];
}) {
  return (
    <main id="main" className="flex-1">
      <article className="mx-auto max-w-3xl px-5 py-12 sm:px-10 lg:py-16">
        <h1 className="font-display text-4xl text-ink sm:text-5xl">{title}</h1>

        {sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-2xl text-navy">{section.heading}</h2>
            {section.blocks.map((block, i) =>
              typeof block === "string" ? (
                <p key={i} className="mt-4 leading-relaxed">
                  {withEmailLink(block)}
                </p>
              ) : (
                <ul key={i} className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
                  {block.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
