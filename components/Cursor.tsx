"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer, usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Kursor kustom: titik kecil + cincin yang tertinggal.
 * Elemen dengan atribut `data-cursor="Lihat"` mengubah cincin
 * menjadi lingkaran berlabel. Tidak dirender di perangkat sentuh.
 */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: reduced ? 1000 : 260, damping: reduced ? 60 : 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: reduced ? 1000 : 260, damping: reduced ? 60 : 28, mass: 0.6 });
  const [label, setLabel] = useState<string | null>(null);
  const [hoverLink, setHoverLink] = useState(false);
  const [visible, setVisible] = useState(false);
  const last = useRef<Element | null>(null);

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as Element | null;
      if (t === last.current) return;
      last.current = t;
      const target = t?.closest<HTMLElement>("[data-cursor]");
      setLabel(target?.dataset.cursor || null);
      setHoverLink(!target && !!t?.closest("a, button, [role=button]"));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  const ringSize = label ? 96 : hoverLink ? 56 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]" style={{ opacity: visible ? 1 : 0, transition: "opacity .3s" }}>
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full border"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          backgroundColor: label ? "rgba(196,88,58,1)" : "rgba(196,88,58,0)",
          borderColor: label ? "rgba(196,88,58,0)" : "rgba(196,88,58,0.7)",
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13px] font-medium tracking-wide text-cream"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-terracotta mix-blend-multiply"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: label ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      />
    </div>
  );
}
