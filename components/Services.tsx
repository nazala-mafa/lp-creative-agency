"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { services } from "@/data/content";
import { EASE_OUT_EXPO } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useFinePointer } from "@/hooks/usePrefersReducedMotion";
import SectionHeading from "./SectionHeading";

/**
 * Daftar layanan bergaya accordion. Desktop: hover membuka item + gambar kecil
 * mengikuti kursor. Sentuh/keyboard: klik/Enter untuk membuka.
 */
export default function Services() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const [open, setOpen] = useState<number | null>(0);
  const [hovering, setHovering] = useState(false);
  useScrollReveal(root, { start: "top 75%" });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.5 });
  const y = useSpring(my, { stiffness: 140, damping: 20, mass: 0.5 });

  const onMove = (e: React.PointerEvent) => {
    if (!list.current) return;
    const r = list.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section id="layanan" ref={root} className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
      <SectionHeading
        index="03"
        label="Layanan"
        title={
          <>
            Empat hal yang <em className="italic text-brown">kami kerjakan</em> dengan serius.
          </>
        }
        aside="Bisa ambil satu, bisa paket lengkap. Kami sesuaikan dengan tahap dan budget usahamu."
      />

      <div
        ref={list}
        className="relative border-t border-charcoal/15"
        onPointerMove={fine ? onMove : undefined}
        onPointerEnter={() => fine && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
      >
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <div
              key={s.title}
              data-reveal
              className="border-b border-charcoal/15"
              onPointerEnter={() => fine && setOpen(i)}
            >
              <button
                type="button"
                className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-5 py-7 text-left md:grid-cols-[6rem_1fr_1fr_auto] md:py-9"
                aria-expanded={isOpen}
                aria-controls={`layanan-${i}`}
                onClick={() => setOpen(isOpen && !fine ? null : i)}
              >
                <span className="text-sm text-terracotta">{s.no}</span>
                <span
                  className={`font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-none transition-[color,transform] duration-700 ease-[var(--ease-out-expo)] ${
                    isOpen ? "translate-x-2 text-charcoal" : "text-charcoal/45"
                  }`}
                >
                  {s.title}
                </span>
                <span className="hidden text-[15px] text-charcoal/60 md:block">{s.summary}</span>
                <span
                  aria-hidden
                  className={`relative h-4 w-4 transition-transform duration-700 ease-[var(--ease-out-expo)] ${isOpen ? "rotate-45" : ""}`}
                >
                  <span className="absolute left-0 top-1/2 h-px w-full bg-charcoal" />
                  <span className="absolute left-1/2 top-0 h-full w-px bg-charcoal" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`layanan-${i}`}
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-9 md:grid-cols-[6rem_1fr_1fr_auto] md:gap-5">
                      <span className="hidden md:block" />
                      <p className="max-w-xl text-[15px] leading-relaxed text-charcoal/75 md:text-base">{s.detail}</p>
                      <ul className="flex flex-wrap content-start gap-2">
                        {s.tags.map((t) => (
                          <li key={t} className="rounded-full border border-charcoal/15 px-3 py-1 text-xs text-charcoal/70">
                            {t}
                          </li>
                        ))}
                      </ul>
                      {/* gambar inline untuk layar sentuh */}
                      {!fine && (
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[6px]">
                          <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" className="object-cover" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Gambar kecil mengikuti kursor (desktop) */}
        {fine && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 h-56 w-44 overflow-hidden rounded-[6px] shadow-soft"
            style={{ x, y, translateX: "-50%", translateY: "-115%" }}
            animate={{ opacity: hovering && open !== null ? 1 : 0, scale: hovering && open !== null ? 1 : 0.85 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                className="absolute inset-0"
                animate={{ opacity: open === i ? 1 : 0, scale: open === i ? 1 : 1.15 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                <Image src={s.image.src} alt="" fill sizes="180px" className="object-cover" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
