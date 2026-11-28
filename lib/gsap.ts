"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
}

/** Easing bersama — dipakai juga oleh Framer Motion. */
type Bezier = [number, number, number, number];
export const EASE_OUT_EXPO: Bezier = [0.16, 1, 0.3, 1];
export const EASE_OUT_QUART: Bezier = [0.25, 1, 0.5, 1];

export { gsap, ScrollTrigger };
