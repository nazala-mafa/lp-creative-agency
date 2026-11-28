"use client";
import { useRef, type PointerEvent } from "react";
import { useMotionValue, useSpring } from "framer-motion";

/**
 * Efek magnetik: elemen sedikit mengikuti kursor saat di-hover.
 * `strength` = fraksi jarak kursor dari pusat (0.3 = 30%).
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 150, damping: 15, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const onPointerMove = (e: PointerEvent<Element>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, style: { x: sx, y: sy }, handlers: { onPointerMove, onPointerLeave } };
}
