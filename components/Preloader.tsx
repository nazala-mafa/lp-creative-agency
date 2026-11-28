import { site } from "@/data/site";

/**
 * Preloader murni CSS (lihat .preloader di globals.css):
 * huruf nama agensi muncul satu per satu, lalu tirai menyapu ke atas.
 * Total < 1.5 detik, dan tetap jalan walau JS belum ter-hydrate.
 */
export default function Preloader() {
  const letters = site.name.split("");
  return (
    <div
      aria-hidden
      className="preloader pointer-events-none fixed inset-0 z-[95] flex flex-col items-center justify-center bg-charcoal text-cream"
    >
      <div className="font-display flex overflow-hidden text-[clamp(4rem,14vw,11rem)] leading-[0.95]">
        {letters.map((l, i) => (
          <span key={i} className="preloader__letter" style={{ ["--i" as string]: i }}>
            {l}
          </span>
        ))}
      </div>
      <div className="mt-6 h-px w-40 overflow-hidden bg-cream/15">
        <div className="preloader__bar h-full w-full bg-terracotta" />
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-cream/50">Yogyakarta</p>
    </div>
  );
}
