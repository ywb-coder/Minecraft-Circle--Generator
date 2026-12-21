import type { CircleStyle, Point } from "./types";
import { edgeFromRows, shapeCenter } from "./circle";
import { wallPoints, type SliceRows } from "./shell";

/**
 * Same counting convention as circles: width/height are the size in
 * blocks, a cell is filled when its center satisfies
 * (dx / (w/2))^2 + (dy / (h/2))^2 <= 1, and the outline is the edge of
 * the filled oval. Even sizes center between cells, so the footprint is
 * exactly w x h blocks for both parities.
 */
export function filledOval(w: number, h: number): Point[] {
  const cx = shapeCenter(w);
  const cy = shapeCenter(h);
  const rx = w / 2;
  const ry = h / 2;
  const cells: Point[] = [];
  for (let y = -Math.floor(h / 2); y <= Math.ceil(h / 2) - 1; y++) {
    for (let x = -Math.floor(w / 2); x <= Math.ceil(w / 2) - 1; x++) {
      const nx = (x - cx) / rx;
      const ny = (y - cy) / ry;
      if (nx * nx + ny * ny <= 1) {
        cells.push({ x, y });
      }
    }
  }
  return cells;
}

/** Thin outline: the edge of the filled oval, from per-row intervals. */
export function outlineOval(w: number, h: number): Point[] {
  const cx = shapeCenter(w);
  const cy = shapeCenter(h);
  const rx = w / 2;
  const ry = h / 2;
  const rows: { y: number; range: [number, number] }[] = [];
  for (let y = -Math.floor(h / 2); y <= Math.ceil(h / 2) - 1; y++) {
    const ny = (y - cy) / ry;
    const rest = 1 - ny * ny;
    if (rest < 0) continue;
    const dx = rx * Math.sqrt(rest);
    const range: [number, number] = [Math.ceil(cx - dx), Math.floor(cx + dx)];
    if (range[0] <= range[1]) rows.push({ y, range });
  }
  return edgeFromRows(rows);
}

/** Classic chart oval: filled oval minus its center column (odd width). */
export function chartOval(w: number, h: number): Point[] {
  const filled = filledOval(w, h);
  if (w % 2 === 0) return filled;
  const ry = Math.floor(h / 2);
  return filled.filter(
    (p) => !(p.x === 0 && p.y !== 0 && Math.abs(p.y) < ry)
  );
}

/** Oval wall of the given thickness (erosion layers; 1 = outline). */
export function ovalRingPoints(w: number, h: number, thickness: number): Point[] {
  const cx = shapeCenter(w);
  const cy = shapeCenter(h);
  const rows: SliceRows = new Map();
  for (let y = -Math.floor(h / 2); y <= Math.ceil(h / 2) - 1; y++) {
    const ny = (y - cy) / (h / 2);
    const rest = 1 - ny * ny;
    if (rest < 0) continue;
    const dx = (w / 2) * Math.sqrt(rest);
    const range: [number, number] = [Math.ceil(cx - dx), Math.floor(cx + dx)];
    if (range[0] <= range[1]) rows.set(y, [range]);
  }
  return wallPoints(rows, thickness);
}

export function ovalPoints(
  w: number,
  h: number,
  style: CircleStyle
): Point[] {
  if (style === "filled") return filledOval(w, h);
  if (style === "chart") return chartOval(w, h);
  return outlineOval(w, h);
}
