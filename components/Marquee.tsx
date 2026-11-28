"use client";
import { useRef } from "react";
import { marqueeItems } from "@/data/content";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";

/**
 * Marquee tak berujung. Kecepatan & arah merespons kecepatan scroll
 * (ScrollTrigger.getVelocity), lalu pelan-pelan kembali normal.
 */
export default function Marquee() {
  const root = useRef<HTMLElement>(null);

  useGsapContext(root, () => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const loop = gsap.to("[data-marquee-track]", {
        xPercent: -50,
        ease: "none",
        duration: 38,
        repeat: -1,
      });
      let dir = 1;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          const v = self.getVelocity();
          if (Math.abs(v) < 5) return;
          dir = v < 0 ? -1 : 1;
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 450);
          gsap.to(loop, { timeScale: dir * boost, duration: 0.25, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1.4, delay: 0.25, ease: "power2.out" });
        },
      });
      return () => st.kill();
    });
  });

  const Row = () => (
    <div className="flex shrink-0 items-center">
      {marqueeItems.concat(marqueeItems).map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="font-display px-6 text-[clamp(3rem,8vw,7.5rem)] leading-none md:px-10">
            {i % 2 === 1 ? <em className="italic text-brown">{item}</em> : item}
          </span>
          <span aria-hidden className="text-terracotta text-[clamp(1.5rem,3vw,2.5rem)]">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <section ref={root} aria-label="Layanan kami" className="overflow-hidden border-y border-charcoal/10 py-8 md:py-12">
      <p className="sr-only">{marqueeItems.join(", ")}</p>
      <div aria-hidden data-marquee-track className="flex w-max will-change-transform">
        <Row />
        <Row />
      </div>
    </section>
  );
}
