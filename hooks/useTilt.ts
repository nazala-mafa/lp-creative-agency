"use client";
import { useRef, type PointerEvent } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

/** Tilt 3D halus mengikuti posisi kursor. `max` dalam derajat. */
export function useTilt<T extends HTMLElement>(max = 4) {
  const ref = useRef<T>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 120, damping: 18, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);

  const onPointerMove = (e: PointerEvent<T>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return {
    ref,
    style: { rotateX, rotateY, transformPerspective: 1000 },
    handlers: { onPointerMove, onPointerLeave },
  };
}
