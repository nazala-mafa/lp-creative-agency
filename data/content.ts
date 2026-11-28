/**
 * Semua copy halaman ada di sini. Gambar dirujuk lewat `images` (data/images.ts)
 * supaya teks dan foto bisa diganti terpisah.
 */
import { images } from "./images";

export const nav = [
  { label: "Karya", href: "#karya" },
  { label: "Layanan", href: "#layanan" },
  { label: "Studio", href: "#studio" },
  { label: "Kontak", href: "#kontak" },
];

export const hero = {
  eyebrow: "Studio kreatif — Yogyakarta, sejak 2016",
  // Tiap item = satu baris yang di-reveal bergantian
  lines: ["Kami bikin brand", "lokal tampil", "percaya diri."],
  intro:
    "Branding, website, konten, dan foto untuk usaha yang tumbuh dari bawah. Rapi, jujur, dan nggak lebay.",
  reel: images.hero,
};

export const marqueeItems = ["Branding", "Website", "Konten", "Fotografi"];

export type Work = {
  client: string;
  city: string;
  category: string;
  metric: string;
  image: (typeof images.works)[number];
  /** Kelas grid bento untuk layar lebar */
  span: string;
};

export const works: Work[] = [
  {
    client: "Kopi Lereng",
    city: "Sleman",
    category: "Branding & Packaging",
    metric: "Omzet naik 2x",
    image: images.works[0],
    span: "md:col-span-7 md:row-span-2",
  },
  {
    client: "Batik Sekar Jagad",
    city: "Bantul",
    category: "Website & Katalog",
    metric: "+340% order online",
    image: images.works[1],
    span: "md:col-span-5",
  },
  {
    client: "Gudeg Bu Tum",
    city: "Yogyakarta",
    category: "Rebranding",
    metric: "3 cabang baru",
    image: images.works[2],
    span: "md:col-span-5",
  },
  {
    client: "Kirana Craft",
    city: "Kasongan",
    category: "Toko Online & Foto Produk",
    metric: "Konversi naik 68%",
    image: images.works[3],
    span: "md:col-span-4",
  },
  {
    client: "Festival Kampung",
    city: "Kotagede",
    category: "Poster & Kampanye",
    metric: "12rb pengunjung",
    image: images.works[4],
    span: "md:col-span-4",
  },
  {
    client: "Rasa Wedangan",
    city: "Klaten",
    category: "Konten Sosmed",
    metric: "Follower 5x lipat",
    image: images.works[5],
    span: "md:col-span-4",
  },
  {
    client: "Tenun Laras",
    city: "Gunungkidul",
    category: "Brand Identity",
    metric: "Masuk 2 marketplace ekspor",
    image: images.works[6],
    span: "md:col-span-6",
  },
  {
    client: "Roti Sae",
    city: "Magelang",
    category: "Packaging",
    metric: "Repeat order 74%",
    image: images.works[7],
    span: "md:col-span-6",
  },
];

export const caseStudy = {
  label: "Studi kasus",
  client: "Kopi Lereng",
  title: "Dari karung kopi lereng Merapi ke rak kafe Jakarta.",
  body: "Kopi Lereng punya biji kopi juara tapi kemasan seadanya. Kami mulai dari obrolan di kebun, sketsa di buku tulis, sampai sistem identitas yang bikin mereka berani masuk ritel modern.",
  stats: [
    { value: "2x", label: "omzet dalam 6 bulan" },
    { value: "14", label: "kafe partner baru" },
  ],
  steps: [
    {
      kicker: "01 — Sketsa",
      title: "Mulai dari tangan.",
      text: "Riset di kebun, wawancara petani, lalu puluhan sketsa logo dari motif daun kopi dan garis gunung.",
      image: images.process[0],
    },
    {
      kicker: "02 — Draft",
      title: "Uji, buang, ulangi.",
      text: "Tiga arah visual diuji ke pelanggan setia. Yang menang: tipografi hangat dengan warna tanah vulkanik.",
      image: images.process[1],
    },
    {
      kicker: "03 — Final",
      title: "Siap tampil.",
      text: "Sistem kemasan, signage kedai, dan template konten — semua konsisten, semua gampang dipakai tim mereka.",
      image: images.process[2],
    },
  ],
};

export const services = [
  {
    no: "01",
    title: "Branding",
    summary: "Nama, logo, sistem visual, sampai suara brand.",
    detail:
      "Kami gali cerita usahamu dulu, baru turun ke visual. Hasilnya identitas yang terasa jujur dan gampang dipakai: logo, palet, tipografi, guideline, dan aplikasi kemasan.",
    tags: ["Strategi brand", "Logo & identitas", "Packaging", "Guideline"],
    image: images.services[0],
  },
  {
    no: "02",
    title: "Website",
    summary: "Situs cepat yang bikin orang betah dan beli.",
    detail:
      "Dari company profile sampai toko online. Desain rapi, ringan di HP, dan gampang kamu update sendiri tanpa harus telepon kami tiap minggu.",
    tags: ["UI/UX", "Landing page", "Toko online", "SEO dasar"],
    image: images.services[1],
  },
  {
    no: "03",
    title: "Konten",
    summary: "Konten sosmed yang konsisten, bukan asal posting.",
    detail:
      "Perencanaan pilar konten, kalender bulanan, copywriting, dan produksi video pendek. Kami bantu brand-mu ngobrol dengan cara yang pas.",
    tags: ["Strategi konten", "Reels & TikTok", "Copywriting", "Kalender"],
    image: images.services[2],
  },
  {
    no: "04",
    title: "Fotografi",
    summary: "Foto produk dan suasana yang jual.",
    detail:
      "Studio kecil kami di Prawirotaman siap untuk foto produk, makanan, sampai sesi on-location di tempat usahamu — lengkap dengan retouch.",
    tags: ["Foto produk", "Food photography", "On-location", "Retouch"],
    image: images.services[3],
  },
];

export const numbers = [
  { value: 120, suffix: "+", label: "Proyek selesai" },
  { value: 86, suffix: "", label: "Klien UMKM & brand lokal" },
  { value: 9, suffix: "", label: "Tahun berkarya" },
];

export const studio = {
  title: "Studio kami",
  intro:
    "Rumah joglo kecil di Prawirotaman. Isinya meja panjang, rak buku, mesin espresso yang kerja lembur, dan sebelas orang yang suka detail.",
  photos: images.studio,
  captions: [
    "Meja kerja pagi hari",
    "Sesi brainstorming",
    "Moodboard proyek",
    "Review desain bareng",
    "Sudut baca",
    "Kerja sampai senja",
  ],
};

export const testimonials = [
  {
    quote:
      "Laras ngerti banget usaha kecil. Mereka nggak jualan konsep ribet — yang dibikin langsung kepakai dan penjualan kami naik.",
    name: "Mbak Sari",
    role: "Pemilik, Kopi Lereng",
  },
  {
    quote:
      "Website katalog kami sekarang jadi sales paling rajin. Pembeli dari luar negeri mulai datang sendiri.",
    name: "Pak Harjo",
    role: "Pengrajin, Batik Sekar Jagad",
  },
  {
    quote:
      "Rebranding-nya halus banget. Pelanggan lama tetap merasa di rumah, pelanggan baru penasaran. Pas.",
    name: "Mas Dimas",
    role: "Generasi ketiga, Gudeg Bu Tum",
  },
  {
    quote:
      "Tim yang tenang, rapi, dan tepat waktu. Briefing sekali, hasilnya melebihi ekspektasi.",
    name: "Ibu Ratna",
    role: "Founder, Tenun Laras",
  },
];

export const cta = {
  eyebrow: "Punya proyek?",
  lines: ["Ngopi dulu,", "ngobrol proyekmu."],
  body: "Ceritakan usahamu, kami siapkan kopinya. Konsultasi awal gratis — online atau langsung di studio.",
  button: "Chat via WhatsApp",
};
