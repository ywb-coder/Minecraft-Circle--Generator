import type { CircleStyle, Point } from "./types";
import { wallPoints, type SliceRows } from "./shell";

export const MIN_DIAMETER = 3;
export const MAX_DIAMETER = 512;

/**
 * Counting convention (industry standard, matches the published circle
 * charts): the diameter is the width in blocks. A cell belongs to the
 * filled disc when its center lies inside a circle of that diameter, i.e.
 * center distance <= d / 2. The outline is the edge of that disc: filled
 * cells with at least one 4-neighbor outside the disc. This gives the
 * canonical counts, e.g. d=21 outline 56 / filled 349 and
 * d=101 outline 284 / filled 8,021.
 *
 * Coordinates are integer cell offsets. For odd diameters the center cell
 * is (0, 0); for even diameters the center falls between the four middle
 * cells, so coordinates run -d/2 .. d/2-1 and the shape center is at
 * (-0.5, -0.5). Width is exactly d blocks for both parities.
 *
 * Implementation works on per-row x-intervals of the disc, so outline and
 * ring generation stay O(d + output) instead of scanning the whole disc.
 */
export function shapeCenter(d: number): number {
  return d % 2 === 0 ? -0.5 : 0;
}

function axisRange(d: number): [number, number] {
  return [-Math.floor(d / 2), Math.ceil(d / 2) - 1];
}

/** X-interval of cells in row y whose center is within radius r of center c. */
export function rowRange(
  c: number,
  r: number,
  y: number
): [number, number] | null {
  const dy = y - c;
  const rest = r * r - dy * dy;
  if (rest < 0) return null;
  const dx = Math.sqrt(rest);
  return [Math.ceil(c - dx), Math.floor(c + dx)];
}

/** Per-row x-intervals of the filled disc, top row first. */
function discRows(d: number): { y: number; range: [number, number] }[] {
  const c = shapeCenter(d);
  const [min, max] = axisRange(d);
  const rows: { y: number; range: [number, number] }[] = [];
  for (let y = min; y <= max; y++) {
    const range = rowRange(c, d / 2, y);
    if (range) rows.push({ y, range });
  }
  return rows;
}

/**
 * Legacy band primitive: cells whose center distance from the origin falls
 * in [lo, hi). No longer used by circle variants because a distance band
 * thickens diagonally at large diameters; kept for compatibility.
 */
export function bandPoints(lo: number, hi: number): Point[] {
  const cells: Point[] = [];
  const max = Math.ceil(hi);
  for (let y = -max; y <= max; y++) {
    for (let x = -max; x <= max; x++) {
      const dist2 = x * x + y * y;
      if (dist2 >= lo * lo && dist2 < hi * hi) {
        cells.push({ x, y });
      }
    }
  }
  return cells;
}

/** Solid disc: every cell whose center is within d / 2 of the shape center. */
export function filledCircle(d: number): Point[] {
  if (d <= 1) return [{ x: 0, y: 0 }];
  const cells: Point[] = [];
  for (const { y, range } of discRows(d)) {
    for (let x = range[0]; x <= range[1]; x++) cells.push({ x, y });
  }
  return cells;
}

/** Edge cells of a filled set: cells with a 4-neighbor outside the set. */
export function edgePoints(filled: Point[]): Point[] {
  const set = new Set(filled.map((p) => `${p.x},${p.y}`));
  return filled.filter(
    (p) =>
      !set.has(`${p.x + 1},${p.y}`) ||
      !set.has(`${p.x - 1},${p.y}`) ||
      !set.has(`${p.x},${p.y + 1}`) ||
      !set.has(`${p.x},${p.y - 1}`)
  );
}

/**
 * Edge cells from per-row intervals: a cell is on the edge when it is at a
 * row end or the row above/below does not cover its x.
 */
export function edgeFromRows(
  rows: { y: number; range: [number, number] }[]
): Point[] {
  const cells: Point[] = [];
  for (let i = 0; i < rows.length; i++) {
    const { y, range } = rows[i];
    const [a, b] = range;
    const prev = rows[i - 1]?.range;
    const next = rows[i + 1]?.range;
    // Interior x covered by both neighbors are not edge cells; the edge
    // segments are the parts of [a, b] outside the neighbor intersection,
    // plus the row ends.
    const coverLo = Math.max(prev?.[0] ?? Infinity, next?.[0] ?? Infinity);
    const coverHi = Math.min(prev?.[1] ?? -Infinity, next?.[1] ?? -Infinity);
    for (let x = a; x <= b; x++) {
      if (x === a || x === b || x < coverLo || x > coverHi) {
        cells.push({ x, y });
      }
    }
  }
  return cells;
}

/** Thin outline: the edge of the filled disc (one block thick). */
export function outlineCircle(d: number): Point[] {
  if (d <= 1) return [{ x: 0, y: 0 }];
  return edgeFromRows(discRows(d));
}

/** Disc rows minus an inner disc of radius innerR (same center). */
function ringFromInnerRadius(d: number, innerR: number): Point[] {
  const c = shapeCenter(d);
  const cells: Point[] = [];
  for (const { y, range } of discRows(d)) {
    const inner = rowRange(c, innerR, y);
    if (!inner) {
      for (let x = range[0]; x <= range[1]; x++) cells.push({ x, y });
      continue;
    }
    for (let x = range[0]; x < inner[0]; x++) cells.push({ x, y });
    for (let x = inner[1] + 1; x <= range[1]; x++) cells.push({ x, y });
  }
  return cells;
}

/**
 * Ring of the given wall thickness: the disc minus itself eroded by
 * `thickness` cells, so thickness 1 is exactly the outline at every size.
 * (Disc minus a smaller disc is a radial band that thickens diagonally:
 * at d=101 it gave 316 cells for a "1-block" wall instead of 284.)
 */
export function ringPoints(d: number, thickness: number): Point[] {
  if (d <= 1) return [{ x: 0, y: 0 }];
  const rows: SliceRows = new Map(discRows(d).map(({ y, range }) => [y, [range]]));
  return wallPoints(rows, thickness);
}

/**
 * Hollow ring: outer disc with an inner disc of diameter innerD removed.
 * The inner diameter is explicit, so this stays disc-minus-disc; innerD
 * of 0 removes nothing and 1 removes just the center cell (odd sizes).
 */
export function annulusPoints(outerD: number, innerD: number): Point[] {
  if (outerD <= 1) return [{ x: 0, y: 0 }];
  if (innerD <= 0) return filledCircle(outerD);
  return ringFromInnerRadius(outerD, innerD / 2);
}

/**
 * Classic Minecraft circle chart: the filled disc minus its center column
 * (the center row and the cap rows keep their center cell), leaving a
 * reference gap to build against. Even diameters have no single center
 * column, so the chart is the filled disc.
 */
export function chartCircle(d: number): Point[] {
  const filled = filledCircle(d);
  if (d % 2 === 0) return filled;
  const r = (d - 1) / 2;
  return filled.filter(
    (p) => !(p.x === 0 && p.y !== 0 && Math.abs(p.y) < r)
  );
}

export function circlePoints(d: number, style: CircleStyle): Point[] {
  if (style === "filled") return filledCircle(d);
  if (style === "chart") return chartCircle(d);
  return outlineCircle(d);
}
