import type { Layer, Point } from "./types";
import { shapeCenter } from "./circle";

export const MIN_TORUS = 15;
export const MAX_TORUS = 512;
export const MIN_TUBE = 2;
export const MAX_TUBE = 64;

/**
 * Torus (donut): a ring of tubes. The centerline radius is R = (outer - tube)/2
 * and the tube half-thickness is tube/2. Each z slice is an annulus whose
 * inner and outer radii shrink toward the top and bottom, producing the
 * curved tube profile.
 */
export function torusLayers(outerD: number, tube: number): Layer[] {
  const rt = tube / 2;
  const R = (outerD - tube) / 2;
  const c = shapeCenter(outerD);
  const maxZ = Math.round(rt);
  const layers: Layer[] = [];
  for (let z = -maxZ; z <= maxZ; z++) {
    const chord2 = rt * rt - z * z;
    if (chord2 < 0) continue;
    const rz = Math.max(0.5, Math.sqrt(chord2)); // tangent layer keeps the centerline ring
    // Same center-inside convention as circles: a cell is in the slice
    // when its center distance is within (R - rz, R + rz]. The old
    // +-0.5 distance band thickened the ring diagonally.
    const lo = R - rz;
    const hi = R + rz;
    const points: Point[] = [];
    const min = -Math.floor(outerD / 2);
    const max = Math.ceil(outerD / 2) - 1;
    for (let y = min; y <= max; y++) {
      for (let x = min; x <= max; x++) {
        const dx = x - c;
        const dy = y - c;
        const dist2 = dx * dx + dy * dy;
        if (dist2 > lo * lo && dist2 <= hi * hi) {
          points.push({ x, y });
        }
      }
    }
    layers.push({ z, points, blockCount: points.length });
  }
  return layers;
}
