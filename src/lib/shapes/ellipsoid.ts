import type { Layer } from "./types";
import { ovalPoints } from "./oval";

export const MIN_ELLIPSOID = 5;
export const MAX_ELLIPSOID = 256;

/**
 * Three-axis ellipsoid (scaled sphere): width (x), height (y), depth (z).
 * Each z slice is an oval whose semi-axes scale by sqrt(1 - (z/rz)^2),
 * shrinking from the equator to the poles.
 */
export function ellipsoidLayers(w: number, h: number, dp: number): Layer[] {
  const rz = (dp - 1) / 2;
  const maxZ = Math.round(rz);
  const layers: Layer[] = [];
  for (let z = -maxZ; z <= maxZ; z++) {
    const k = Math.sqrt(Math.max(0, 1 - (z * z) / (rz * rz)));
    // Layer footprint scales with the full width so the equator layer is
    // exactly w x h (the previous (w-1) scaling made it one block short).
    const lw = Math.max(1, Math.round(w * k));
    const lh = Math.max(1, Math.round(h * k));
    const points =
      lw <= 1 || lh <= 1 ? [{ x: 0, y: 0 }] : ovalPoints(lw, lh, "outline");
    layers.push({ z, points, blockCount: points.length });
  }
  return layers;
}
