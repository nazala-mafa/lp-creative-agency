import type { ReactNode } from "react";

/** Label kecil bernomor + judul display besar, gaya editorial. */
export default function SectionHeading({
  index,
  label,
  title,
  aside,
  dark = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p
          data-reveal
          className={`mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] ${dark ? "text-cream/60" : "text-brown"}`}
        >
          <span className="text-terracotta">{index}</span>
          <span className={`h-px w-8 ${dark ? "bg-cream/30" : "bg-brown/40"}`} />
          {label}
        </p>
        <h2 data-reveal className="font-display text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.95]">
          {title}
        </h2>
      </div>
      {aside && (
        <div data-reveal className={`text-[15px] leading-relaxed md:col-span-4 md:pb-3 ${dark ? "text-cream/70" : "text-charcoal/70"}`}>
          {aside}
        </div>
      )}
    </div>
  );
}
