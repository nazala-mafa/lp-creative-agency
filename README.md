# Laras Studio — Landing Page Creative Agency (Yogyakarta)

Landing page "portfolio-first dengan sentuhan Jawa yang halus" untuk studio kreatif
di Yogyakarta. Dibangun dengan **Next.js (App Router) + TypeScript + Tailwind CSS v4**,
**GSAP + ScrollTrigger**, **Lenis**, dan **Framer Motion**, lalu di-export
sebagai HTML statis (`out/`) yang disajikan nginx.

- Site lokal: https://6.lp.localhost (lihat `../list-of-contents.md`)
- Build directory: `out/`

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export -> out/
```

Setelah `npm run build`, nginx langsung menyajikan folder `out/` (sudah di-mount di
`docker-compose.yml`). Tidak perlu restart container — cukup build ulang.

## Struktur

```
app/
  layout.tsx        font (Fraunces + Inter via next/font), metadata, grain overlay
  page.tsx          urutan section
  globals.css       design tokens (@theme), preloader, hero reveal, blob, outline text,
                    aturan prefers-reduced-motion
components/         satu komponen per section
  Preloader  Hero  Marquee  Works  CaseStudy  Services  Numbers
  Studio  Testimonials  CTA  Footer
  + Header, Cursor, SmoothScroll (Lenis), BatikPattern (SVG parang), SectionHeading
hooks/
  useGsapContext.ts         gsap.context() yang otomatis revert saat unmount
  useScrollReveal.ts        fade/slide-up sekali saat masuk viewport ([data-reveal])
  useMagnetic.ts            tombol magnetik (Framer Motion spring)
  useTilt.ts                tilt 3D halus (maks 4°)
  usePrefersReducedMotion.ts  reduced-motion & deteksi pointer halus
lib/
  gsap.ts           registrasi ScrollTrigger + easing bersama
  imageLoader.ts    loader next/image untuk CDN Unsplash/Pexels
data/
  site.ts           nama agensi, WhatsApp, alamat, sosial
  content.ts        SEMUA copy (Bahasa Indonesia) per section
  images.ts         SEMUA foto + kredit fotografer
```

## Mengganti nama agensi, kontak, alamat

Edit `data/site.ts`:

- `name` (dipakai preloader, header, footer raksasa) dan `fullName`
- `whatsapp.number` (format `62…` tanpa `+`) dan `whatsapp.message`
- `address`, `email`, `socials`

## Mengganti copy

Semua teks ada di `data/content.ts` — headline hero (per baris di `hero.lines`),
daftar karya (`works`: klien, kota, kategori, metrik, ukuran grid bento `span`),
studi kasus, layanan, angka, testimoni, dan CTA.

## Mengganti gambar

Semua foto ada di `data/images.ts`, dikelompokkan per slot (`hero`, `works`,
`process`, `services`, `studio`). Tiap entri:

```ts
{
  src: "https://images.unsplash.com/photo-XXXXXXXX-XXXX", // tanpa query string
  alt: "Deskripsi singkat",
  credit: { name: "Nama Fotografer", url: "https://unsplash.com/photos/...", source: "Unsplash" },
}
```

- Gunakan URL CDN langsung (`images.unsplash.com/photo-…` atau
  `images.pexels.com/photos/ID/pexels-photo-ID.jpeg`), **bukan** `source.unsplash.com`.
- Ukuran & kompresi diatur otomatis oleh `lib/imageLoader.ts`
  (`?w=…&q=…&auto=format` untuk Unsplash, `?auto=compress&w=…` untuk Pexels).
- Kredit di footer dibuat otomatis dari field `credit`.
- Untuk foto sendiri: taruh di `public/img/…` lalu pakai `src: "/img/nama.jpg"`
  (loader mengembalikan path apa adanya).
- Jumlah foto `works` minimal 8, `process` 3, `services` 4 — sesuai `data/content.ts`.

## Mengganti warna & font

Warna ada di blok `@theme` pada `app/globals.css`:

| Token                | Default   | Dipakai untuk              |
| -------------------- | --------- | -------------------------- |
| `--color-cream`      | `#F4EEE4` | background                 |
| `--color-cream-deep` | `#EBE2D3` | section alternatif         |
| `--color-charcoal`   | `#1C1B19` | teks & section gelap       |
| `--color-brown`      | `#6B4F3A` | aksen italic, motif batik  |
| `--color-terracotta` | `#C4583A` | aksen utama, CTA, kursor   |

Tailwind otomatis membuat utility-nya (`bg-cream`, `text-terracotta`, dst).
Beberapa nilai RGBA di `globals.css` (blob, kursor di `components/Cursor.tsx`)
perlu disesuaikan manual jika warna diganti.

Font diatur di `app/layout.tsx` (`next/font/google`, self-hosted saat build).
Ganti `Fraunces`/`Inter` dengan font Google lain lalu sesuaikan nama variabelnya.

## Catatan animasi & performa

- Preloader dan reveal headline hero murni CSS sehingga tetap jalan sebelum
  JavaScript ter-hydrate (≈1.45 detik total) — bagus untuk LCP.
- Semua animasi scroll hanya sekali (`once: true`) dan memakai `expo.out`/`power3.out`.
- `prefers-reduced-motion`: preloader dilewati, Lenis & semua animasi scroll
  dimatikan, galeri studio jadi geser native.
- Kursor kustom hanya muncul pada perangkat dengan pointer halus (mouse/trackpad).
- Gambar di bawah fold di-lazy-load oleh `next/image`; semua frame gambar punya
  ukuran/aspect-ratio tetap untuk menghindari layout shift.
- Motif batik parang (`components/BatikPattern.tsx`) hanya dipakai di section
  Studi Kasus dan Angka dengan opacity ±3–4%.
