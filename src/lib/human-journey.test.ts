import { describe, expect, it } from "vitest";
import { arcPoints, chartCircle, ellipsoidLayers, filledCircle } from "./shapes";

describe("human journey regressions", () => {
  it("chart d21 leaves center-column reference gap (331 vs filled 349)", () => {
    expect(chartCircle(21)).toHaveLength(331);
    expect(filledCircle(21)).toHaveLength(349);
    expect(chartCircle(21).filter((p) => p.x === 0)).toHaveLength(3);
  });

  it("arc thickness adds blocks", () => {
    const thin = arcPoints(25, 0, 90, 1);
    const thick = arcPoints(25, 0, 90, 3);
    expect(thick.length).toBeGreaterThan(thin.length);
  });

  it("ellipsoid equator layer spans full width", () => {
    const layers = ellipsoidLayers(25, 13, 13);
    const equator = layers[Math.floor((layers.length - 1) / 2)];
    const xs = equator.points.map((p) => p.x);
    expect(Math.max(...xs) - Math.min(...xs) + 1).toBe(25);
  });
});
