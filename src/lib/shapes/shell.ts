import type { Layer, Point } from "./types";

/**
 * Voxel-shell engine shared by sphere, dome, ellipsoid and torus.
 *
 * Convention (same cell-center rule as the flat shapes): a cell belongs to
 * the solid when its center lies inside the geometric shape. The hollow
 * shell is the set of solid cells with at least one 6-neighbor outside the
 * solid, so the shell is closed on all sides — caps are small filled discs,
 * not single blocks, and there are no diagonal gaps. This matches the
 * published generator tables (hollow sphere d=21: 1,082 blocks, solid
 * 4,945; torus 21x7: 724 hollow / 1,696 solid).
 *
 * Slices are represented as per-row x-intervals so shell extraction stays
 * O(rows + output) instead of materializing the whole solid volume.
 */

export type Interval = [number, number];
export type SliceRows = Map<number, Interval[]>;

function intersect(a: Interval[], b: Interval[]): Interval[] {
  const out: Interval[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const lo = Math.max(a[i][0], b[j][0]);
    const hi = Math.min(a[i][1], b[j][1]);
    if (lo <= hi) out.push([lo, hi]);
    if (a[i][1] < b[j][1]) i++;
    else j++;
  }
  return out;
}

function subtract(a: Interval[], b: Interval[]): Interval[] {
  const out: Interval[] = [];
  let j = 0;
  for (const [lo0, hi0] of a) {
    let lo = lo0;
    while (j < b.length && b[j][1] < lo) j++;
    let k = j;
    while (k < b.length && b[k][0] <= hi0) {
      if (b[k][0] > lo) out.push([lo, Math.min(hi0, b[k][0] - 1)]);
      lo = Math.max(lo, b[k][1] + 1);
      if (lo > hi0) break;
      k++;
    }
    if (lo <= hi0) out.push([lo, hi0]);
  }
  return out;
}

function shrink(intervals: Interval[]): Interval[] {
  const out: Interval[] = [];
  for (const [a, b] of intervals) {
    if (a + 1 <= b - 1) out.push([a + 1, b - 1]);
  }
  return out;
}

function expand(rows: SliceRows): Point[] {
  const points: Point[] = [];
  for (const y of rows.keys()) {
    for (const [a, b] of rows.get(y)!) {
      for (let x = a; x <= b; x++) points.push({ x, y });
    }
  }
  return points;
}

/**
 * Build layers from solid slices. `sliceAt(z)` returns the solid footprint
 * rows at height z (empty map outside the shape). With `filled`, layers are
 * the solid slices; otherwise each layer is the shell cells of that slice:
 * solid cells missing a neighbor in-plane or in the slices above/below.
 */
export function shellLayers(
  zs: number[],
  sliceAt: (z: number) => SliceRows,
  filled = false
): Layer[] {
  const slices = zs.map(sliceAt);
  return zs.map((z, idx) => {
    const slice = slices[idx];
    if (filled) {
      const points = expand(slice);
      return { z, points, blockCount: points.length };
    }
    const prev = slices[idx - 1];
    const next = slices[idx + 1];
    const shell: SliceRows = new Map();
    for (const [y, intervals] of slice) {
      // Interior cells have all six neighbors inside the solid.
      const neighbors = [
        slice.get(y - 1),
        slice.get(y + 1),
        prev?.get(y),
        next?.get(y),
      ];
      if (
        intervals.length === 1 &&
        neighbors.every((n) => n !== undefined && n.length === 1)
      ) {
        // Fast path (disc/oval slices): interior is one interval.
        const [a, b] = intervals[0];
        let lo = a + 1;
        let hi = b - 1;
        for (const n of neighbors) {
          lo = Math.max(lo, n![0][0]);
          hi = Math.min(hi, n![0][1]);
        }
        const edge: Interval[] = [];
        if (lo > hi) edge.push([a, b]);
        else {
          if (a < lo) edge.push([a, lo - 1]);
          if (hi < b) edge.push([hi + 1, b]);
        }
        if (edge.length > 0) shell.set(y, edge);
        continue;
      }
      let interior = shrink(intervals);
      for (const n of neighbors) interior = intersect(interior, n ?? []);
      const edge = subtract(intervals, interior);
      if (edge.length > 0) shell.set(y, edge);
    }
    const points = expand(shell);
    return { z, points, blockCount: points.length };
  });
}

/** Erode a 2D footprint by one cell (4-neighbor) — one wall layer. */
export function erodeRows(rows: SliceRows): SliceRows {
  const out: SliceRows = new Map();
  for (const [y, intervals] of rows) {
    let interior = shrink(intervals);
    interior = intersect(interior, rows.get(y - 1) ?? []);
    interior = intersect(interior, rows.get(y + 1) ?? []);
    if (interior.length > 0) out.set(y, interior);
  }
  return out;
}

/**
 * Wall of the given thickness: footprint minus itself eroded `thickness`
 * times. Thickness 1 is exactly the outline at every size; a radial
 * distance band would thicken diagonally at large diameters.
 */
export function wallPoints(rows: SliceRows, thickness: number): Point[] {
  let inner = rows;
  for (let i = 0; i < Math.max(1, thickness); i++) inner = erodeRows(inner);
  const wall: SliceRows = new Map();
  for (const [y, intervals] of rows) {
    const edge = subtract(intervals, inner.get(y) ?? []);
    if (edge.length > 0) wall.set(y, edge);
  }
  return expand(wall);
}

export function rowsOf(points: Point[]): SliceRows {
  const rows: SliceRows = new Map();
  const byRow = new Map<number, number[]>();
  for (const p of points) {
    const xs = byRow.get(p.y) ?? [];
    xs.push(p.x);
    byRow.set(p.y, xs);
  }
  for (const [y, xs] of byRow) {
    xs.sort((a, b) => a - b);
    const intervals: Interval[] = [];
    let start = xs[0];
    let prevX = xs[0];
    for (let i = 1; i < xs.length; i++) {
      if (xs[i] === prevX + 1) {
        prevX = xs[i];
      } else {
        intervals.push([start, prevX]);
        start = prevX = xs[i];
      }
    }
    intervals.push([start, prevX]);
    rows.set(y, intervals);
  }
  return rows;
}

/** Cell coordinates along one axis of length `size` (center between cells when even). */
export function axisCells(size: number): number[] {
  const out: number[] = [];
  for (let i = -Math.floor(size / 2); i <= Math.ceil(size / 2) - 1; i++) {
    out.push(i);
  }
  return out;
}
