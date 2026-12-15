import { readFileSync } from "node:fs";
import path from "node:path";

export interface ImageSize {
  width: number;
  height: number;
}

const cache = new Map<string, ImageSize>();

function parseWebp(buf: Buffer): ImageSize | null {
  if (
    buf.length < 30 ||
    buf.toString("ascii", 0, 4) !== "RIFF" ||
    buf.toString("ascii", 8, 12) !== "WEBP"
  ) {
    return null;
  }
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  if (chunk === "VP8 ") {
    const width = (buf[26] | (buf[27] << 8)) & 0x3fff;
    const height = (buf[28] | (buf[29] << 8)) & 0x3fff;
    return { width, height };
  }
  if (chunk === "VP8L") {
    const bits =
      buf[21] | (buf[22] << 8) | (buf[23] << 16) | (buf[24] << 24);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height };
  }
  return null;
}

/**
 * Intrinsic dimensions of a bundled WebP under `public/`, read at build time
 * so content images render with width/height attributes (no layout shift and
 * no Lighthouse unsized-images warning).
 */
export function getImageSize(publicPath: string): ImageSize {
  const cached = cache.get(publicPath);
  if (cached) return cached;
  const file = path.join(
    process.cwd(),
    "public",
    publicPath.replace(/^\/+/, "")
  );
  const parsed = parseWebp(readFileSync(file));
  const size = parsed ?? { width: 400, height: 400 };
  cache.set(publicPath, size);
  return size;
}
