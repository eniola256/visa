import { disclaimer } from "@/lib/site";

// Closing note on /opportunities. (The navy "Not sure which opportunity is right for you?" banner was
// removed at the client's request; the required disclaimer stays.)
export default function OpportunitiesDisclaimer() {
  return (
    <section aria-label="Important information" className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-5 pb-12 sm:px-10 lg:px-14 lg:pb-16">
        <p className="max-w-2xl text-xs leading-relaxed text-muted">{disclaimer}</p>
      </div>
    </section>
  );
}
