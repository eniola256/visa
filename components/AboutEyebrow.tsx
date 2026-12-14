// Editorial label used above every About heading: a short gold rule, then a small uppercase label.
export default function AboutEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <span aria-hidden className="block h-px w-10 bg-gold" />
      <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text sm:text-xs sm:tracking-[0.22em]">
        {children}
      </p>
    </div>
  );
}
