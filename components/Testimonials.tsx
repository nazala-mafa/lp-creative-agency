"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, type PanInfo } from "framer-motion";
import { testimonials } from "@/data/content";
import { EASE_OUT_EXPO } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionHeading from "./SectionHeading";

/**
 * Carousel testimoni yang bisa di-drag. Saat dilepas, posisi diproyeksikan
 * dari kecepatan drag (momentum) lalu "snap" ke slide terdekat.
 * Kutipan slide aktif tampil penuh, sisanya memudar.
 */
export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const offsets = useRef<number[]>([]);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0 });
  useScrollReveal(root, { start: "top 75%" });

  const measure = useCallback(() => {
    const first = slides.current[0];
    if (!first) return;
    offsets.current = slides.current.map((s) => (s ? s.offsetLeft - first.offsetLeft : 0));
    const last = offsets.current[offsets.current.length - 1] ?? 0;
    setBounds({ left: -last, right: 0 });
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(testimonials.length - 1, i));
      setIndex(clamped);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      animate(x, -(offsets.current[clamped] ?? 0), { duration: reduced ? 0 : 1, ease: EASE_OUT_EXPO });
    },
    [x],
  );

  useEffect(() => {
    measure();
    const onResize = () => {
      measure();
      x.set(-(offsets.current[index] ?? 0));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure, index, x]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const projected = x.get() + info.velocity.x * 0.25; // momentum
    let nearest = 0;
    offsets.current.forEach((o, i) => {
      if (Math.abs(-o - projected) < Math.abs(-offsets.current[nearest] - projected)) nearest = i;
    });
    goTo(nearest);
  };

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="Testimoni klien"
      className="overflow-hidden py-24 md:py-40"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <SectionHeading
          index="05"
          label="Kata mereka"
          title={
            <>
              Yang sudah <em className="italic text-brown">ngopi bareng.</em>
            </>
          }
          aside={
            <div className="flex items-center gap-4 md:justify-end">
              <span className="tabular-nums text-sm">
                {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Testimoni sebelumnya"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/20 transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-30"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Testimoni berikutnya"
                onClick={() => goTo(index + 1)}
                disabled={index === testimonials.length - 1}
                className="grid h-12 w-12 place-items-center rounded-full border border-charcoal/20 transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-30"
              >
                →
              </button>
            </div>
          }
        />

        <div ref={viewport} data-reveal data-cursor="Geser" className="relative">
          <motion.div
            drag="x"
            dragConstraints={bounds}
            dragElastic={0.12}
            dragMomentum={false}
            onDragEnd={onDragEnd}
            style={{ x, touchAction: "pan-y" }}
            className="flex cursor-grab gap-6 active:cursor-grabbing md:gap-10"
          >
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                ref={(el) => {
                  slides.current[i] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} dari ${testimonials.length}`}
                className="w-[86%] shrink-0 select-none md:w-[62%]"
              >
                <motion.figure
                  animate={{ opacity: i === index ? 1 : 0.18 }}
                  transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                  className="border-t border-charcoal/15 pt-8"
                >
                  <span aria-hidden className="font-display block h-12 text-7xl leading-none text-terracotta">
                    “
                  </span>
                  <blockquote className="font-display text-[clamp(1.6rem,3.4vw,3.2rem)] leading-[1.12]">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brown font-display text-lg text-cream">
                      {t.name.split(" ").pop()?.[0]}
                    </span>
                    <span>
                      <span className="block font-medium">{t.name}</span>
                      <span className="block text-sm text-charcoal/60">{t.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
