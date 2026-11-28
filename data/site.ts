/**
 * Identitas agensi. Ganti nama, kontak, dan alamat di sini saja —
 * semua section membaca dari file ini.
 */
export const site = {
  name: "Laras",
  fullName: "Laras Studio",
  // "Laras" (Jawa): selaras, nada yang pas — filosofi kerja kami.
  tagline: "Studio kreatif dari Yogyakarta",
  description:
    "Laras Studio — studio branding, website, konten, dan fotografi dari Yogyakarta. Kami bikin brand lokal tampil percaya diri.",
  url: "https://6.lp.localhost",
  whatsapp: {
    number: "6281234567890", // format internasional tanpa "+"
    message: "Halo Laras Studio! Saya mau ngobrolin proyek brand saya.",
  },
  email: "halo@larasstudio.id",
  address: {
    line1: "Jl. Prawirotaman II No. 18",
    line2: "Mergangsan, Yogyakarta 55153",
    mapsUrl: "https://maps.google.com/?q=Prawirotaman+Yogyakarta",
  },
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Behance", href: "https://behance.net/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
  site.whatsapp.message,
)}`;
