import type { Layer } from "./types";
import { rowRange, shapeCenter } from "./circle";
import { axisCells, shellLayers, type SliceRows } from "./shell";

export const MIN_SPHERE = 5;
export const MAX_SPHERE = 128;

/**
 * Voxel sphere shell: a cell is solid when its center lies inside a sphere
 * of diameter d; the hollow shell keeps solid cells with a 6-neighbor
 * outside, so caps are small filled discs and the shell is closed.
 * Diameter is exact for odd and even sizes (d layers, d wide).
 * Canonical counts: d=15 hollow 530, d=21 hollow 1,082 / solid 4,945.
 */
function sphereSlice(d: number, z: number): SliceRows {
  const c = shapeCenter(d);
  const rest = (d / 2) ** 2 - (z - c) ** 2;
  const rows: SliceRows = new Map();
  if (rest < 0) return rows;
  const r = Math.sqrt(rest);
  for (const y of axisCells(d)) {
    const range = rowRange(c, r, y);
    if (range && range[0] <= range[1]) rows.set(y, [range]);
  }
  return rows;
}

export function sphereLayers(d: number, filled = false): Layer[] {
  return shellLayers(axisCells(d), (z) => sphereSlice(d, z), filled);
}

/**
 * Dome: the upper half of the sphere shell (base ring at the equator),
 * built from the ground up. Height is ceil(d / 2) layers.
 * Canonical count: d=21 dome 569 blocks.
 */
export function domeLayers(d: number, filled = false): Layer[] {
  const base = Math.ceil(shapeCenter(d));
  // Include one slice below the base so base-ring shell cells are judged
  // against the full sphere, then drop it.
  const zs = axisCells(d).filter((z) => z >= base - 1);
  return shellLayers(zs, (z) => sphereSlice(d, z), filled).filter(
    (layer) => layer.z >= base
  );
}
