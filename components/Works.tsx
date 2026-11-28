"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { works, type Work } from "@/data/content";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useTilt } from "@/hooks/useTilt";
import SectionHeading from "./SectionHeading";

function WorkCard({ work, index }: { work: Work; index: number }) {
  const tilt = useTilt<HTMLAnchorElement>(4);
  return (
    <div data-work className={`h-[118vw] max-h-[620px] md:h-auto md:max-h-none ${work.span}`}>
      <motion.a
        ref={tilt.ref}
        href="#studi-kasus"
        data-cursor="Lihat"
        {...tilt.handlers}
        style={tilt.style}
        className="group relative block h-full w-full overflow-hidden rounded-[6px] bg-cream-deep shadow-soft outline-offset-4"
        aria-label={`${work.client}, ${work.city} — ${work.metric}`}
      >
        <Image
          src={work.image.src}
          alt={work.image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/0 to-charcoal/0" />
        <div className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-charcoal backdrop-blur md:left-5 md:top-5">
          {work.category}
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-cream md:p-7">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-cream/70">
              {String(index + 1).padStart(2, "0")} — {work.city}
            </p>
            <h3 className="font-display mt-2 text-[clamp(1.6rem,2.6vw,2.6rem)] leading-none">{work.client}</h3>
          </div>
          <p className="shrink-0 rounded-full bg-terracotta px-3.5 py-1.5 text-xs font-medium md:text-sm">
            {work.metric}
          </p>
        </div>
      </motion.a>
    </div>
  );
}

/** Grid bento karya terpilih — kartu muncul bertahap (stagger) saat di-scroll. */
export default function Works() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root, { start: "top 75%" });

  useGsapContext(root, () => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-work]", { autoAlpha: 0, y: 70, clipPath: "inset(12% 0% 0% 0%)" });
      ScrollTrigger.batch("[data-work]", {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "expo.out",
            stagger: 0.12,
          }),
      });
    });
  });

  return (
    <section id="karya" ref={root} className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
      <SectionHeading
        index="01"
        label="Karya terpilih"
        title={
          <>
            Brand lokal, <em className="italic text-brown">hasil nyata.</em>
          </>
        }
        aside="Sebagian kecil dari 120+ proyek bareng UMKM, pengrajin, dan brand yang tumbuh dari Jogja dan sekitarnya."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[clamp(260px,27vw,430px)] md:gap-5">
        {works.map((w, i) => (
          <WorkCard key={w.client} work={w} index={i} />
        ))}
      </div>
    </section>
  );
}
