import { nav } from "@/data/content";
import { site, whatsappHref } from "@/data/site";

/** Bar navigasi tipis; mix-blend-difference agar terbaca di atas foto & krem. */
export default function Header() {
  return (
    <header className="fade-in-late fixed inset-x-0 top-0 z-50 mix-blend-difference" style={{ ["--i" as string]: 2 }}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 text-[#f4eee4] md:px-10">
        <a href="#top" className="font-display text-2xl leading-none" aria-label={`${site.fullName} — kembali ke atas`}>
          {site.name}
          .
        </a>
        <nav aria-label="Navigasi utama" className="hidden gap-8 text-sm md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="group relative">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <a href={whatsappHref} target="_blank" rel="noopener" className="rounded-full border border-current px-4 py-2 text-sm">
          Ngobrol yuk
        </a>
      </div>
    </header>
  );
}
