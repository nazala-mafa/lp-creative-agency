"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { numbers } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import BatikPattern from "./BatikPattern";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    const c = animate(0, to, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      <span className="text-terracotta">{suffix}</span>
    </span>
  );
}

/** Angka-angka kunci; counter berjalan dari 0 sekali saat terlihat. */
export default function Numbers() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root, { start: "top 80%", stagger: 0.12 });

  return (
    <section ref={root} aria-label="Angka" className="relative overflow-hidden bg-charcoal text-cream">
      <BatikPattern opacity={0.03} color="#F4EEE4" />
      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-3 md:gap-0 md:px-10 md:py-32">
        {numbers.map((n, i) => (
          <div
            key={n.label}
            data-reveal
            className={`md:px-10 ${i > 0 ? "md:border-l md:border-cream/15" : "md:pl-0"} border-t border-cream/15 pt-8 md:border-t-0 md:pt-0`}
          >
            <p className="font-display text-[clamp(4.5rem,10vw,9rem)] leading-none">
              <Counter to={n.value} suffix={n.suffix} />
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.25em] text-cream/60">{n.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
