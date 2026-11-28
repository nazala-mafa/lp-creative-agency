type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Custom loader untuk next/image (static export).
 * Unsplash (imgix) & Pexels menerima parameter resize di query string.
 */
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  const q = quality ?? 72;
  if (src.includes("images.unsplash.com")) {
    const base = src.split("?")[0];
    return `${base}?w=${width}&q=${q}&auto=format&fit=crop`;
  }
  if (src.includes("images.pexels.com")) {
    const base = src.split("?")[0];
    return `${base}?auto=compress&cs=tinysrgb&w=${width}`;
  }
  return src;
}
