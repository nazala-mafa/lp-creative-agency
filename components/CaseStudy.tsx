"use client";
import Image from "next/image";
import { useRef } from "react";
import { caseStudy } from "@/data/content";
import { gsap } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import BatikPattern from "./BatikPattern";

/**
 * Section ter-pin: teks kiri tetap (sticky) sementara foto proses
 * di kanan di-scroll (sketsa → draft → final). Garis progres terisi
 * sesuai posisi scroll, dan penanda langkah aktif ikut berganti.
 */
export default function CaseStudy() {
  const root = useRef<HTMLElement>(null);
  useScrollReveal(root, { start: "top 70%" });

  useGsapContext(root, () => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        "[data-progress]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: 0.4 },
        },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
        const img = step.querySelector("[data-step-img]");
        gsap.fromTo(
          img,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: "none",
            scrollTrigger: { trigger: step, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        gsap.to(`[data-step-dot="${i}"]`, {
          color: "#C4583A",
          opacity: 1,
          duration: 0.4,
          scrollTrigger: {
            trigger: step,
            start: "top 60%",
            end: "bottom 60%",
            toggleActions: "play reverse play reverse",
          },
        });
      });
    });
  });

  return (
    <section id="studi-kasus" ref={root} className="relative bg-cream-deep">
      <BatikPattern opacity={0.022} />
      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:gap-10 md:px-10 md:py-40">
        {/* Kolom kiri: tetap */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p data-reveal className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-brown">
              <span className="text-terracotta">02</span>
              <span className="h-px w-8 bg-brown/40" />
              {caseStudy.label} — {caseStudy.client}
            </p>
            <h2 data-reveal className="font-display text-[clamp(2.4rem,4.6vw,4.5rem)] leading-[0.98]">
              {caseStudy.title}
            </h2>
            <p data-reveal className="mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/70 md:text-base">
              {caseStudy.body}
            </p>

            <div data-reveal className="mt-10 flex gap-6">
              {/* garis progres */}
              <div className="relative w-px bg-charcoal/15">
                <div data-progress className="absolute inset-0 origin-top bg-terracotta" />
              </div>
              <ol className="space-y-4">
                {caseStudy.steps.map((s, i) => (
                  <li key={s.kicker} data-step-dot={i} className="text-sm uppercase tracking-[0.2em] text-charcoal opacity-40">
                    {s.kicker}
                  </li>
                ))}
              </ol>
            </div>

            <div data-reveal className="mt-10 flex gap-10 border-t border-charcoal/10 pt-8">
              {caseStudy.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-5xl text-terracotta">{s.value}</p>
                  <p className="mt-1 text-sm text-charcoal/60">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom kanan: foto proses */}
        <div data-steps className="space-y-16 md:col-span-6 md:col-start-7 md:space-y-28">
          {caseStudy.steps.map((s) => (
            <figure key={s.kicker} data-step>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-cream shadow-soft">
                <div data-step-img className="absolute inset-0 will-change-transform">
                  <Image src={s.image.src} alt={s.image.alt} fill quality={80} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover saturate-[0.55] sepia-[0.18]" />
                </div>
              </div>
              <figcaption className="mt-5 grid gap-2 md:grid-cols-[1fr_1.4fr] md:gap-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-terracotta">{s.kicker}</p>
                  <h3 className="font-display mt-2 text-3xl">{s.title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-charcoal/70">{s.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
