const TMDB_SIZES = [92, 154, 185, 342, 500, 780];

/** Serve TMDB posters at TMDB's nearest pre-rendered width instead of via /_next/image. */
export default function tmdbLoader({ src, width }: { src: string; width: number }): string {
  const size = TMDB_SIZES.find((w) => w >= width);
  return src.replace(/\/t\/p\/[^/]+\//, `/t/p/${size ? `w${size}` : "original"}/`);
}
