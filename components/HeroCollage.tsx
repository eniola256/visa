import Image from "next/image";

// Circle collage from the approved hero mockup. Positions are percentages of the
// container, so the whole collage scales as one piece on any screen width.
// Photos are TEMPORARY crops from the mockup screenshot. Replace with the original files.
type Circle = { src: string; alt: string; style: React.CSSProperties };

const circles: Circle[] = [
  {
    src: "/images/hero-graduate.jpg",
    alt: "A smiling graduate looking upward",
    style: { left: "25%", top: "1%", width: "64.6%" },
  },
  {
    src: "/images/hero-wing.jpg",
    alt: "An aeroplane wing above the clouds at sunset",
    style: { left: "3%", top: "10.5%", width: "29.3%" },
  },
  {
    src: "/images/hero-traveller.jpg",
    alt: "A young traveller with a backpack looking ahead",
    style: { left: "0.2%", top: "48%", width: "46.3%" },
  },
  {
    src: "/images/hero-passport.jpg",
    alt: "A passport",
    style: { left: "47.8%", top: "67.2%", width: "29.6%" },
  },
];

// Decorative arcs: a ring around one circle with only two sides coloured.
const arcs = [
  { style: { left: "22%", top: "-2%", width: "70.6%" }, cls: "border-t-navy border-r-navy" },
  { style: { left: "20%", top: "-3%", width: "70.6%" }, cls: "border-l-gold-light/40 border-b-gold-light/40" },
  { style: { left: "-3%", top: "45%", width: "52%" }, cls: "border-b-navy border-r-navy" },
  { style: { left: "45%", top: "64.5%", width: "35%" }, cls: "border-t-gold-light/40 border-r-gold-light/40" },
];

export default function HeroCollage() {
  return (
    <div className="relative mx-auto aspect-[820/830] w-full max-w-[560px] lg:ml-auto lg:max-w-[500px] xl:max-w-[520px]">
      {arcs.map((a, i) => (
        <div
          key={i}
          aria-hidden
          style={{ ...a.style, aspectRatio: "1" }}
          className={`absolute rounded-full border-[12px] border-transparent ${a.cls}`}
        />
      ))}
      {circles.map((c, i) => (
        <div
          key={c.src}
          style={{ ...c.style, aspectRatio: "1" }}
          className="absolute overflow-hidden rounded-full ring-[5px] ring-white"
        >
          <Image
            src={c.src}
            alt={c.alt}
            fill
            sizes="(min-width: 1024px) 35vw, 80vw"
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  );
}
