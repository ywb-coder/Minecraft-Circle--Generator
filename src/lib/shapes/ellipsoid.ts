import type { Layer } from "./types";
import { shapeCenter } from "./circle";
import { axisCells, shellLayers, type SliceRows } from "./shell";

export const MIN_ELLIPSOID = 5;
export const MAX_ELLIPSOID = 256;

/**
 * Three-axis ellipsoid shell: width (x), height (y), depth (z). A cell is
 * solid when its center satisfies the ellipsoid equation; the hollow shell
 * keeps solid cells with a 6-neighbor outside. Layer count is exactly the
 * depth and the equator footprint is exactly w x h, for both parities.
 */
function ellipsoidSlice(w: number, h: number, dp: number, z: number): SliceRows {
  const cx = shapeCenter(w);
  const cy = shapeCenter(h);
  const cz = shapeCenter(dp);
  const rows: SliceRows = new Map();
  const kz = 1 - ((z - cz) / (dp / 2)) ** 2;
  if (kz < 0) return rows;
  for (const y of axisCells(h)) {
    const rest = kz - ((y - cy) / (h / 2)) ** 2;
    if (rest < 0) continue;
    const dx = (w / 2) * Math.sqrt(rest);
    const range: [number, number] = [Math.ceil(cx - dx), Math.floor(cx + dx)];
    if (range[0] <= range[1]) rows.set(y, [range]);
  }
  return rows;
}

export function ellipsoidLayers(
  w: number,
  h: number,
  dp: number,
  filled = false
): Layer[] {
  return shellLayers(axisCells(dp), (z) => ellipsoidSlice(w, h, dp, z), filled);
}
