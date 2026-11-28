"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { cta } from "@/data/content";
import { whatsappHref } from "@/data/site";
import { useMagnetic } from "@/hooks/useMagnetic";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/** CTA besar dengan blob gradasi terracotta yang bergerak pelan & tombol magnetik. */
export default function CTA() {
  const root = useRef<HTMLElement>(null);
  const magnet = useMagnetic<HTMLAnchorElement>(0.35);
  const label = useMagnetic<HTMLSpanElement>(0.15);
  useScrollReveal(root, { start: "top 70%", stagger: 0.1 });

  return (
    <section id="kontak" ref={root} className="relative isolate overflow-hidden px-5 py-32 md:px-10 md:py-48">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="blob absolute left-[10%] top-[5%] h-[70vmax] w-[70vmax] rounded-full" />
        <div className="blob blob--2 absolute right-[-10%] bottom-[-20%] h-[55vmax] w-[55vmax] rounded-full" />
      </div>

      <div className="mx-auto flex max-w-[1600px] flex-col items-center text-center">
        <p data-reveal className="mb-8 text-xs uppercase tracking-[0.3em] text-brown">
          {cta.eyebrow}
        </p>
        <h2 className="font-display text-[clamp(3rem,9.5vw,9.5rem)] leading-[0.92]">
          {cta.lines.map((l, i) => (
            <span key={l} data-reveal className="block">
              {i === 1 ? <em className="italic text-terracotta">{l}</em> : l}
            </span>
          ))}
        </h2>
        <p data-reveal className="mt-8 max-w-md text-[15px] leading-relaxed text-charcoal/70 md:text-base">
          {cta.body}
        </p>

        <div data-reveal className="mt-14">
          <motion.a
            ref={magnet.ref}
            href={whatsappHref}
            target="_blank"
            rel="noopener"
            style={magnet.style}
            onPointerMove={(e) => {
              magnet.handlers.onPointerMove(e);
              label.handlers.onPointerMove(e);
            }}
            onPointerLeave={() => {
              magnet.handlers.onPointerLeave();
              label.handlers.onPointerLeave();
            }}
            className="group relative grid h-44 w-44 place-items-center overflow-hidden rounded-full bg-charcoal text-cream shadow-soft md:h-52 md:w-52"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-terracotta transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
            <motion.span ref={label.ref} style={label.style} className="relative flex flex-col items-center gap-1 text-sm font-medium">
              <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3Z" />
              </svg>
              {cta.button}
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
