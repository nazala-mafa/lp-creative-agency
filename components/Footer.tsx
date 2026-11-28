import { photoCredits } from "@/data/images";
import { site, whatsappHref } from "@/data/site";

/** Footer: nama agensi raksasa (outline → terisi saat hover), kontak, sosial, kredit foto. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-charcoal text-cream">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 border-b border-cream/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl leading-tight md:text-4xl">
              Studio kecil, kerja serius,
              <br />
              <em className="italic text-terracotta">dari Jogja.</em>
            </p>
          </div>
          <div className="text-sm leading-relaxed md:col-span-3 md:col-start-7">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-cream/40">Alamat</p>
            <address className="not-italic text-cream/80">
              {site.fullName}
              <br />
              {site.address.line1}
              <br />
              {site.address.line2}
            </address>
            <a href={site.address.mapsUrl} target="_blank" rel="noopener" className="mt-3 inline-block text-terracotta underline-offset-4 hover:underline">
              Lihat peta ↗
            </a>
          </div>
          <div className="text-sm md:col-span-3">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-cream/40">Kontak & sosial</p>
            <ul className="space-y-1.5 text-cream/80">
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener" className="hover:text-terracotta">WhatsApp</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-terracotta">{site.email}</a>
              </li>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" className="hover:text-terracotta">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p
        aria-label={site.fullName}
        className="outline-fill font-display select-none whitespace-nowrap px-3 pt-6 text-center text-[clamp(6rem,30vw,30rem)] leading-[0.85]"
      >
        {site.name}
      </p>

      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-5 pb-8 pt-10 text-xs text-cream/45 md:flex-row md:items-start md:justify-between md:px-10">
        <p className="shrink-0">© {year} {site.fullName}. Dibuat dengan kopi di Yogyakarta.</p>
        <p className="max-w-3xl md:text-right">
          Foto:{" "}
          {photoCredits.map((c, i) => (
            <span key={c.name}>
              <a href={c.url} target="_blank" rel="noopener" className="underline-offset-2 hover:text-cream hover:underline">
                {c.name}
              </a>
              {i < photoCredits.length - 1 ? ", " : ""}
            </span>
          ))}{" "}
          via Unsplash.
        </p>
      </div>
    </footer>
  );
}
