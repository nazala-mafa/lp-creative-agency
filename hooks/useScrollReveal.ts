"use client";
import type { RefObject } from "react";
import { gsap } from "@/lib/gsap";
import { useGsapContext } from "./useGsapContext";

type Options = {
  /** selector anak yang dianimasikan (default: [data-reveal]) */
  selector?: string;
  y?: number;
  stagger?: number;
  start?: string;
};

/**
 * Fade + slide-up SEKALI saat masuk viewport (tidak berulang).
 * Dimatikan otomatis untuk prefers-reduced-motion.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  { selector = "[data-reveal]", y = 40, stagger = 0.08, start = "top 85%" }: Options = {},
) {
  useGsapContext(scope, () => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const els = gsap.utils.toArray<HTMLElement>(selector);
      if (!els.length) return;
      gsap.set(els, { autoAlpha: 0, y });
      gsap.to(els, {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger,
        scrollTrigger: { trigger: scope.current, start, once: true },
      });
    });
  });
}
