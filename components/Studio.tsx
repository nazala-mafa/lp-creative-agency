"use client";
import Image from "next/image";
import { useRef } from "react";
import { studio } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// variasi ukuran & posisi vertikal supaya galeri terasa editorial
const layout = [
  { frame: "md:h-[62vh] md:w-[44vh]", align: "md:self-start" },
  { frame: "md:h-[46vh] md:w-[62vh]", align: "md:self-end" },
  { frame: "md:h-[56vh] md:w-[40vh]", align: "md:self-center" },
  { frame: "md:h-[50vh] md:w-[70vh]", align: "md:self-start" },
  { frame: "md:h-[60vh] md:w-[42vh]", align: "md:self-end" },
  { frame: "md:h-[48vh] md:w-[64vh]", align: "md:self-center" },
];

/**
 * Galeri horizontal ter-pin (desktop): scroll vertikal menggerakkan galeri
 * ke samping. Lapisan parallax: teks latar bergerak lebih lambat, foto di dalam
 * frame bergeser berlawanan. Mobile: geser horizontal native dengan snap.
 */
export default function Studio() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root, { start: "top 70%" });

  useGsapContext(root, () => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
      const distance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-pin]",
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // lapisan latar: lebih lambat
      gsap.to("[data-bg-text]", {
        xPercent: -25,
        ease: "none",
        scrollTrigger: { trigger: "[data-pin]", start: "top top", end: () => `+=${distance()}`, scrub: 1 },
      });

      // foto di dalam frame bergeser berlawanan (parallax dalam)
      gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: -10 },
          {
            xPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    });
  });

  return (
    <section id="studio" ref={root} className="relative bg-cream">
      <div data-pin className="relative overflow-hidden md:h-[100svh]">
        <p
          data-bg-text
          aria-hidden
          className="font-display pointer-events-none absolute bottom-[4vh] left-0 hidden whitespace-nowrap text-[22vw] leading-none text-charcoal/[0.04] md:block"
        >
          Prawirotaman — Yogyakarta
        </p>

        <div
          data-track
          className="relative flex h-full snap-x snap-mandatory items-stretch gap-6 overflow-x-auto px-5 py-24 [scrollbar-width:none] md:w-max md:snap-none md:gap-12 md:overflow-visible md:px-10 md:py-[12vh]"
        >
          {/* Intro panel */}
          <div className="flex w-[82vw] shrink-0 snap-start flex-col justify-center md:w-[34vw] md:pr-10">
            <p data-reveal className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-brown">
              <span className="text-terracotta">04</span>
              <span className="h-px w-8 bg-brown/40" />
              Di balik layar
            </p>
            <h2 data-reveal className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.92]">
              {studio.title.split(" ")[0]} <em className="italic text-brown">{studio.title.split(" ").slice(1).join(" ")}</em>
            </h2>
            <p data-reveal className="mt-6 max-w-sm text-[15px] leading-relaxed text-charcoal/70">
              {studio.intro}
            </p>
            <p data-reveal className="mt-8 hidden text-xs uppercase tracking-[0.3em] text-charcoal/40 md:block">
              Scroll untuk menjelajah →
            </p>
          </div>

          {studio.photos.map((p, i) => (
            <figure
              key={p.src}
              className={`flex w-[72vw] shrink-0 snap-center flex-col md:w-auto ${layout[i % layout.length].align}`}
            >
              <div
                className={`relative h-[52vh] overflow-hidden rounded-[6px] bg-cream-deep shadow-soft ${layout[i % layout.length].frame}`}
              >
                <div data-par className="absolute inset-y-0 -left-[12%] w-[124%] will-change-transform">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 50vw, 75vw" className="object-cover" />
                </div>
              </div>
              <figcaption className="mt-3 flex justify-between text-xs uppercase tracking-[0.2em] text-charcoal/55">
                <span>{studio.captions[i] ?? ""}</span>
                <span className="text-terracotta">{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
          <div aria-hidden className="w-[10vw] shrink-0" />
        </div>
      </div>
    </section>
  );
}
