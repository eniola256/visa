import { site } from "@/lib/site";

// Only claims the business can stand behind.
const trustPoints = [
  { title: "CAC registered", detail: `RC: ${site.rc}` },
  { title: "Transparent process", detail: "Clear steps, no hidden fees" },
  { title: "Expert guidance", detail: "From application to next steps" },
  { title: "Ongoing support", detail: "We stay with you through the journey" },
];

export default function TrustStrip() {
  return (
    <div className="border-y border-line bg-white">
      <ul className="mx-auto grid max-w-[1240px] gap-6 px-5 py-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-4 lg:px-14">
        {trustPoints.map((p) => (
          <li key={p.title} className="border-l-2 border-gold pl-4">
            <p className="text-sm font-semibold text-navy">{p.title}</p>
            <p className="mt-0.5 text-sm text-muted">{p.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
