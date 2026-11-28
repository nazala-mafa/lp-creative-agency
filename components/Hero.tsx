"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";

const SLIDE_MS = 6500;

/**
 * Hero layar penuh: reel foto karya dengan Ken Burns pelan (CSS) dan
 * headline yang muncul baris per baris dengan mask slide-up (CSS, setelah preloader).
 * Saat di-scroll, konten sedikit parallax & memudar (GSAP scrub).
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [runs, setRuns] = useState(() => hero.reel.map(() => 0));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActive((a) => {
        const next = (a + 1) % hero.reel.length;
        setRuns((r) => r.map((v, i) => (i === next ? v + 1 : v)));
        return next;
      });
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  useGsapContext(root, () => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-media]", { yPercent: 12, ease: "none", scrollTrigger: st });
      gsap.to("[data-hero-content]", { yPercent: -18, autoAlpha: 0.2, ease: "none", scrollTrigger: st });
    });
  });

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-charcoal text-cream"
      aria-label="Pembuka"
    >
      <div data-hero-media className="absolute inset-0 will-change-transform">
        {hero.reel.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-[var(--ease-out-quart)]"
            style={{ opacity: i === active ? 1 : 0 }}
            aria-hidden={i !== active}
          >
            <div key={runs[i]} className="kenburns absolute inset-0">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "lazy"}
                sizes="100vw"
                quality={70}
                className="object-cover"
              />
            </div>
          </div>
        ))}
        {/* gradient untuk keterbacaan */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/40" />
      </div>

      <div
        data-hero-content
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14"
      >
        <p className="fade-in-late mb-6 text-xs uppercase tracking-[0.3em] text-cream/70" style={{ ["--i" as string]: 0 }}>
          {hero.eyebrow}
        </p>
        <h1 className="font-display text-[clamp(3rem,10.5vw,10.5rem)] leading-[0.92]">
          {hero.lines.map((line, i) => (
            <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
              <span className="reveal-line" style={{ ["--i" as string]: i }}>
                {i === hero.lines.length - 1 ? (
                  <>
                    <em className="text-terracotta not-italic md:italic">{line.replace(".", "")}</em>.
                  </>
                ) : (
                  line
                )}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex items-end justify-between gap-8">
          <p
            className="fade-in-late max-w-sm text-[15px] leading-relaxed text-cream/80 md:text-base"
            style={{ ["--i" as string]: 1 }}
          >
            {hero.intro}
          </p>
          <a
            href="#karya"
            className="fade-in-late flex shrink-0 flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-cream/70"
            style={{ ["--i" as string]: 2 }}
          >
            <span>Scroll</span>
            <span className="scroll-indicator relative block h-14 w-px overflow-hidden bg-cream/20 text-cream" />
          </a>
        </div>

        {/* indikator slide reel */}
        <div className="fade-in-late absolute right-5 top-28 hidden gap-2 md:right-10 md:flex" style={{ ["--i" as string]: 3 }}>
          {hero.reel.map((_, i) => (
            <span
              key={i}
              className="h-px w-10 bg-cream/25 transition-colors duration-700"
              style={{ backgroundColor: i === active ? "var(--color-terracotta)" : undefined }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
