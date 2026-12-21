import type { Layer } from "./types";
import { shapeCenter } from "./circle";
import { axisCells, shellLayers, type Interval, type SliceRows } from "./shell";

export const MIN_TORUS = 15;
export const MAX_TORUS = 512;
export const MIN_TUBE = 2;
export const MAX_TUBE = 64;

/**
 * Torus shell: outer diameter and tube diameter in blocks. A cell is solid
 * when its center lies inside the tube: (dist_xy - R)^2 + dz^2 <= (tube/2)^2
 * with R = (outer - tube) / 2. The hollow shell keeps solid cells with a
 * 6-neighbor outside. Height is exactly the tube diameter and width is
 * exactly the outer diameter, for both parities.
 * Canonical counts: 21x7 hollow 724 / solid 1,696; 31x9 hollow 1,564.
 */
function torusSlice(outerD: number, tube: number, z: number): SliceRows {
  const c = shapeCenter(outerD);
  const cz = shapeCenter(tube);
  const R = (outerD - tube) / 2;
  const rest = (tube / 2) ** 2 - (z - cz) ** 2;
  const rows: SliceRows = new Map();
  if (rest < 0) return rows;
  const s = Math.sqrt(rest);
  const lo = R - s;
  const hi = R + s;
  for (const y of axisCells(outerD)) {
    const dy = y - c;
    if (Math.abs(dy) > hi) continue;
    const dxOuter = Math.sqrt(hi * hi - dy * dy);
    const intervals: Interval[] = [];
    if (lo <= 0 || Math.abs(dy) >= lo) {
      intervals.push([Math.ceil(c - dxOuter), Math.floor(c + dxOuter)]);
    } else {
      const dxInner = Math.sqrt(lo * lo - dy * dy);
      intervals.push([Math.ceil(c - dxOuter), Math.floor(c - dxInner)]);
      intervals.push([Math.ceil(c + dxInner), Math.floor(c + dxOuter)]);
    }
    const valid = intervals.filter(([a, b]) => a <= b);
    if (valid.length > 0) rows.set(y, valid);
  }
  return rows;
}

export function torusLayers(
  outerD: number,
  tube: number,
  filled = false
): Layer[] {
  const t = Math.max(1, Math.min(tube, outerD - 1));
  return shellLayers(axisCells(t), (z) => torusSlice(outerD, t, z), filled);
}
