import { describe, expect, it } from "vitest";
import { generateShape, type CircleStyle, type ShapeParams } from "./index";
import { gridLeftX, gridTopY } from "../grid";
import { pointsToCSV, pointsToJSON, toSVG } from "../export";

/**
 * Exhaustive generator sweep: every shape × style × representative sizes
 * (odd/even/tiny/large) × thickness × arc angles. Invariants: non-empty,
 * points inside the rendered grid, no duplicates, layer sums = totals,
 * exports serialize the same point set.
 */
const STYLES: CircleStyle[] = ["outline", "chart", "filled"];

function check(params: ShapeParams) {
  const shape = generateShape(params);
  const label = JSON.stringify(params);
  expect(shape.totalBlockCount, label).toBeGreaterThan(0);
  if (shape.layers.length > 0) {
    expect(
      shape.layers.reduce((s, l) => s + l.blockCount, 0),
      label
    ).toBe(shape.totalBlockCount);
    for (const layer of shape.layers) {
      expect(layer.blockCount, label).toBe(layer.points.length);
    }
  } else {
    expect(shape.blockCount, label).toBe(shape.points.length);
    expect(shape.totalBlockCount, label).toBe(shape.points.length);
  }
  const all =
    shape.layers.length > 0
      ? shape.layers.flatMap((l) => l.points)
      : shape.points;
  // every layer footprint / flat shape fits the rendered grid
  const footprints =
    shape.layers.length > 0 ? shape.layers.map((l) => l.points) : [shape.points];
  for (const fp of footprints) {
    const keys = new Set(fp.map((p) => `${p.x},${p.y}`));
    expect(keys.size, label).toBe(fp.length);
    for (const p of fp) {
      expect(p.x, label).toBeGreaterThanOrEqual(gridLeftX(shape.width));
      expect(p.x, label).toBeLessThan(gridLeftX(shape.width) + shape.width);
      expect(p.y, label).toBeLessThanOrEqual(gridTopY(shape.height));
      expect(p.y, label).toBeGreaterThan(gridTopY(shape.height) - shape.height);
    }
  }
  // exports round-trip the footprint point set
  const fp = shape.points;
  expect(pointsToCSV(fp).split("\n").length, label).toBe(fp.length + 1);
  expect(JSON.parse(pointsToJSON(fp, {})).points.length, label).toBe(fp.length);
  if (fp.length > 0) {
    expect(toSVG(fp, "#fff").match(/<rect/g)?.length, label).toBe(fp.length + 1);
  }
  return shape;
}

describe("exhaustive generator sweep", () => {
  it("circle: styles × sizes × thickness × inner", () => {
    for (const style of STYLES)
      for (const d of [3, 4, 5, 15, 20, 21, 33, 64, 101])
        check({ type: "circle", d, style });
    for (const thickness of [1, 2, 3, 6])
      for (const d of [15, 20, 21, 101])
        check({ type: "circle", d, style: "outline", thickness });
    for (const inner of [0, 2, 5, 9, 15])
      check({ type: "circle", d: 25, style: "outline", inner });
  });

  it("oval: styles × aspect ratios × thickness", () => {
    for (const style of STYLES)
      for (const [w, h] of [[25, 13], [13, 25], [20, 20], [4, 64], [64, 4], [101, 51]] as const)
        check({ type: "oval", w, h, style });
    for (const thickness of [1, 2, 6])
      check({ type: "oval", w: 41, h: 21, style: "outline", thickness });
  });

  it("sphere/dome: styles × sizes, totals known for d21", () => {
    for (const type of ["sphere", "dome"] as const)
      for (const style of STYLES)
        for (const d of [5, 6, 15, 20, 21, 33])
          check({ type, d, style });
    expect(generateShape({ type: "sphere", d: 21 }).totalBlockCount).toBe(1082);
    expect(
      generateShape({ type: "sphere", d: 21, style: "filled" }).totalBlockCount
    ).toBe(4945);
  });

  it("arc: diameters × starts × spans", () => {
    for (const d of [7, 8, 25, 64, 256])
      for (const start of [0, 30, 90, 180, 270, 359])
        for (const span of [45, 90, 135, 180, 270])
          check({ type: "arc", d, start, span });
  });

  it("torus: outer × tube × styles", () => {
    for (const style of STYLES)
      for (const [d, t] of [[41, 8], [21, 7], [20, 6], [15, 3], [64, 16]] as const)
        check({ type: "torus", d, t, style });
  });

  it("ellipsoid: axis combos × styles", () => {
    for (const style of STYLES)
      for (const [w, h, dp] of [[25, 17, 13], [21, 21, 11], [20, 14, 10], [5, 5, 5]] as const)
        check({ type: "ellipsoid", w, h, dp, style });
  });
});
