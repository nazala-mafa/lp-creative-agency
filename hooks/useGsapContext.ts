"use client";
import { useLayoutEffect, type DependencyList, type RefObject } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Menjalankan animasi GSAP dalam gsap.context() yang otomatis di-revert
 * saat unmount (aman untuk StrictMode & HMR). Selector di dalam callback
 * otomatis di-scope ke `scope`.
 */
export function useGsapContext(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void | (() => void),
  deps: DependencyList = [],
) {
  useLayoutEffect(() => {
    if (!scope.current) return;
    const ctx = gsap.context((self) => setup(self), scope.current);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
