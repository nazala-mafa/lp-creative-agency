/**
 * SEMUA foto ada di sini — ganti `src`, `alt`, dan `credit` untuk mengganti gambar.
 * Gunakan URL CDN langsung (images.unsplash.com / images.pexels.com) tanpa query
 * string; ukuran diatur otomatis oleh lib/imageLoader.ts.
 * Semua foto default: Unsplash License (gratis untuk komersial).
 */
export type Photo = {
  src: string;
  alt: string;
  credit: { name: string; url: string; source: "Unsplash" | "Pexels" | "Own" };
};

export const images = {
  // Hero reel (landscape, golden hour Jogja & sekitarnya)
  hero: [
    {
      src: "https://images.unsplash.com/photo-1780748780448-a103bcd9cea2",
      alt: "Stupa batu Candi Borobudur saat matahari terbit",
      credit: { name: "Rowan Heuvel", url: "https://unsplash.com/photos/wYaK7nokuc8", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1780748792257-afe82a6ccf7c",
      alt: "Kompleks Candi Borobudur di waktu senja",
      credit: { name: "Rowan Heuvel", url: "https://unsplash.com/photos/8Eb-cKqoZp0", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1543874768-af0b9c4090d5",
      alt: "Papan nama Jalan Malioboro, Yogyakarta",
      credit: { name: "Agto Nugroho", url: "https://unsplash.com/photos/NYMRvWePmn8", source: "Unsplash" },
    },
  ] as Photo[],
  // Selected Works — urutan sama dengan `works` di content.ts
  works: [
    {
      src: "https://images.unsplash.com/photo-1727398072125-e12237a79771",
      alt: "Fasad kedai kopi dengan jendela besar dan papan nama",
      credit: { name: "jaka syahrul", url: "https://unsplash.com/photos/AEVZw1YgY_Q", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1604973104381-870c92f10343",
      alt: "Perajin batik memegang canting di Yogyakarta",
      credit: { name: "Mahmur Marganti", url: "https://unsplash.com/photos/8Bg8N8HtiWI", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1787547285863-7c63b6356af4",
      alt: "Gerobak kaki lima bubur ayam dengan tulisan merek di kaca",
      credit: { name: "Rendy Novantino", url: "https://unsplash.com/photos/t-mEVheJvJQ", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1597129778410-0e4932adbd77",
      alt: "Pelaku UMKM duduk di antara kardus paket pesanan",
      credit: { name: "Alametric", url: "https://unsplash.com/photos/PaPLgIO6mTg", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1543487945-139a97f387d5",
      alt: "Poster tipografi alfabet Helvetica di dinding ruang tamu",
      credit: { name: "Martin P\u00e9chy", url: "https://unsplash.com/photos/iXHdGk8JVYU", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1560005046-8fcfa2addf38",
      alt: "Makanan tradisional berbungkus daun pisang di keranjang anyaman",
      credit: { name: "Afdan Rojabi", url: "https://unsplash.com/photos/5o0Y83DalqM", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1636247499180-13285c86be9b",
      alt: "Mockup branding buku biru dengan logo",
      credit: { name: "MK", url: "https://unsplash.com/photos/pbeeiz966S4", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1595246007497-15e0ed4b8d96",
      alt: "Kotak kemasan kardus cokelat di atas meja putih",
      credit: { name: "Mildlee", url: "https://unsplash.com/photos/fMveBTz2qWw", source: "Unsplash" },
    },
  ] as Photo[],
  // Studi kasus: sketsa → draft → final
  process: [
    {
      src: "https://images.unsplash.com/photo-1498075702571-ecb018f3752d",
      alt: "Sketsa lettering di kertas kalkir dengan pensil mekanik",
      credit: { name: "Kelly Sikkema", url: "https://unsplash.com/photos/o2TRWThve_I", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1790861286837-3580e5c91683",
      alt: "Sketsa wireframe website di kertas titik dengan pensil",
      credit: { name: "Vitalii Abakumov", url: "https://unsplash.com/photos/ii_KJyGe2ew", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1636247499734-893da2bcfc1c",
      alt: "Hasil cetak brosur brand yang sudah jadi",
      credit: { name: "MK", url: "https://unsplash.com/photos/E6XStmd5wfk", source: "Unsplash" },
    },
  ] as Photo[],
  // Layanan: Branding, Website, Konten, Fotografi
  services: [
    {
      src: "https://images.unsplash.com/photo-1632062549850-44a0a6eede16",
      alt: "Tangan memegang buku mockup identitas brand",
      credit: { name: "pmv chamara", url: "https://unsplash.com/photos/qomIC8mCr0Y", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1541462608143-67571c6738dd",
      alt: "MacBook dan iMac di meja kerja desain website",
      credit: { name: "Lubos Volkov / UX Store", url: "https://unsplash.com/photos/jJT2r2n7lYA", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1695408246612-584543865997",
      alt: "Proses syuting konten di dapur untuk media sosial",
      credit: { name: "Wesley Tingey", url: "https://unsplash.com/photos/K2eShE-1yGw", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9",
      alt: "Kamera DSLR Canon di atas meja kayu",
      credit: { name: "Hanson Lu", url: "https://unsplash.com/photos/gGgoDJRD2WM", source: "Unsplash" },
    },
  ] as Photo[],
  // Galeri horizontal Studio Kami
  studio: [
    {
      src: "https://images.unsplash.com/photo-1768471125958-78556538fadc",
      alt: "Perempuan bekerja di meja studio kreatif penuh tanaman",
      credit: { name: "Hanna Lazar", url: "https://unsplash.com/photos/laGC9MKgHIY", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
      alt: "Tim desainer bekerja bersama di depan laptop",
      credit: { name: "Annie Spratt", url: "https://unsplash.com/photos/MChSQHxGZrQ", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1572021335469-31706a17aaef",
      alt: "Rapat tim yang ceria di sekitar laptop",
      credit: { name: "Jud Mackrill", url: "https://unsplash.com/photos/Of_m3hMsoAA", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1763307411452-43cfd9f516ce",
      alt: "Moodboard kolase kertas, swatch kain, dan gambar",
      credit: { name: "Brooke Balentine", url: "https://unsplash.com/photos/A-tyzwJLUCg", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1613759612065-d5971d32ca49",
      alt: "Dinding penuh cetakan gambar dan logo di studio",
      credit: { name: "Brands&People", url: "https://unsplash.com/photos/8ryz8T0bWx4", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1758691737045-3ece61135061",
      alt: "Tim brainstorming dengan sticky notes di dinding kaca",
      credit: { name: "Vitaly Gariev", url: "https://unsplash.com/photos/Jv0HtxvVduI", source: "Unsplash" },
    },
  ] as Photo[],
  // Cadangan: suasana Yogyakarta
  yogya: [
    {
      src: "https://images.unsplash.com/photo-1591674585153-ca78d0339b09",
      alt: "Siluet Candi Borobudur saat matahari terbenam",
      credit: { name: "Yi Mun Loo", url: "https://unsplash.com/photos/vFTSt4auehU", source: "Unsplash" },
    },
    {
      src: "https://images.unsplash.com/photo-1763734551479-fbb6db22eec6",
      alt: "Tugu Yogyakarta di malam hari dengan lalu lintas",
      credit: { name: "Zulfikar Arifuzzaki", url: "https://unsplash.com/photos/ASC8_pvHPQY", source: "Unsplash" },
    },
  ] as Photo[],
};

/** Daftar fotografer unik untuk baris kredit di footer. */
export const photoCredits = Array.from(
  new Map(
    Object.values(images)
      .flat()
      .filter((p) => p.credit.source !== "Own")
      .map((p) => [p.credit.name, p.credit] as const),
  ).values(),
);
