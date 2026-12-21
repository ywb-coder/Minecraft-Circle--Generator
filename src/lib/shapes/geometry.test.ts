import { describe, expect, it } from "vitest";
import {
  annulusPoints,
  arcPoints,
  chartCircle,
  circlePoints,
  domeLayers,
  ellipsoidLayers,
  filledCircle,
  generateShape,
  outlineCircle,
  ovalPoints,
  ringPoints,
  sphereLayers,
  torusLayers,
} from "./index";

/** Ground truth extracted from the reference site's prerendered HTML. */
function rowWidths(points: { x: number; y: number }[], size: number) {
  const widths: number[] = [];
  const r = Math.round((size - 1) / 2);
  for (let y = -r; y <= r; y++) {
    widths.push(points.filter((p) => p.y === y).length);
  }
  return widths;
}

function pattern(points: { x: number; y: number }[], size: number) {
  const rows: string[] = [];
  const r = Math.round((size - 1) / 2);
  for (let y = -r; y <= r; y++) {
    let row = "";
    for (let x = -r; x <= r; x++) {
      row += points.some((p) => p.x === x && p.y === y) ? "#" : ".";
    }
    rows.push(row);
  }
  return rows;
}

describe("outlineCircle — exact match with reference site grids", () => {
  const cases: Record<number, number[]> = {
    7: [3, 2, 2, 2, 2, 2, 3],
    11: [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 5],
    15: [5, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4, 5],
    21: [7, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 4, 7],
  };

  for (const [d, widths] of Object.entries(cases)) {
    it(`d=${d}`, () => {
      const points = outlineCircle(Number(d));
      expect(rowWidths(points, Number(d))).toEqual(widths);
    });
  }

  it("d=15 matches the exact reference pattern", () => {
    const expected = [
      ".....#####.....",
      "...##.....##...",
      "..#.........#..",
      ".#...........#.",
      ".#...........#.",
      "#.............#",
      "#.............#",
      "#.............#",
      "#.............#",
      "#.............#",
      ".#...........#.",
      ".#...........#.",
      "..#.........#..",
      "...##.....##...",
      ".....#####.....",
    ];
    expect(pattern(outlineCircle(15), 15)).toEqual(expected);
    expect(outlineCircle(15)).toHaveLength(40);
  });

  it("d=7 matches the exact reference pattern", () => {
    const expected = [
      "..###..",
      ".#...#.",
      "#.....#",
      "#.....#",
      "#.....#",
      ".#...#.",
      "..###..",
    ];
    expect(pattern(outlineCircle(7), 7)).toEqual(expected);
  });

  it("d=21 matches the exact reference pattern", () => {
    const expected = [
      ".......#######.......",
      ".....##.......##.....",
      "....#...........#....",
      "...#.............#...",
      "..#...............#..",
      ".#.................#.",
      ".#.................#.",
      "#...................#",
      "#...................#",
      "#...................#",
      "#...................#",
      "#...................#",
      "#...................#",
      "#...................#",
      ".#.................#.",
      ".#.................#.",
      "..#...............#..",
      "...#.............#...",
      "....#...........#....",
      ".....##.......##.....",
      ".......#######.......",
    ];
    expect(pattern(outlineCircle(21), 21)).toEqual(expected);
    expect(outlineCircle(21)).toHaveLength(56);
  });
});

describe("chartCircle — the classic Minecraft circle chart", () => {
  it("d=15 chart is the filled disc minus its center column", () => {
    const widths = rowWidths(chartCircle(15), 15);
    expect(widths).toEqual([5, 8, 10, 12, 12, 14, 14, 15, 14, 14, 12, 12, 10, 8, 5]);
    expect(chartCircle(15)).toHaveLength(165);
  });

  it("d=15 filled disc has 177 blocks", () => {
    expect(filledCircle(15)).toHaveLength(177);
    expect(rowWidths(filledCircle(15), 15)).toEqual([5, 9, 11, 13, 13, 15, 15, 15, 15, 15, 13, 13, 11, 9, 5]);
  });
});

describe("canonical chart counts (center-inside convention)", () => {
  // Published Minecraft circle-chart values: a cell is filled when its
  // center lies inside a circle of the stated diameter; the outline is
  // the one-block edge of that disc.
  const cases: Record<number, [number, number]> = {
    5: [12, 21],
    9: [24, 69],
    15: [40, 177],
    21: [56, 349],
    31: [84, 749],
    33: [92, 861],
    41: [112, 1313],
    51: [144, 2053],
    101: [284, 8021],
  };
  for (const [d, [outline, filled]] of Object.entries(cases)) {
    it(`d=${d} outline ${outline} / filled ${filled}`, () => {
      expect(outlineCircle(Number(d))).toHaveLength(outline);
      expect(filledCircle(Number(d))).toHaveLength(filled);
    });
  }

  it("outline is a subset of the filled disc", () => {
    for (const d of [9, 21, 33, 50, 101]) {
      const filled = new Set(filledCircle(d).map((p) => `${p.x},${p.y}`));
      for (const p of outlineCircle(d)) {
        expect(filled.has(`${p.x},${p.y}`)).toBe(true);
      }
    }
  });

  it("even diameters are exactly d blocks wide", () => {
    for (const d of [10, 50, 100]) {
      const filled = filledCircle(d);
      const xs = filled.map((p) => p.x);
      const ys = filled.map((p) => p.y);
      expect(Math.max(...xs) - Math.min(...xs) + 1).toBe(d);
      expect(Math.max(...ys) - Math.min(...ys) + 1).toBe(d);
    }
  });
});

describe("symmetry and bounds", () => {
  for (const d of [9, 15, 21, 33, 51, 101, 255]) {
    it(`circle d=${d} is symmetric and in bounds`, () => {
      const points = circlePoints(d, "outline");
      const set = new Set(points.map((p) => `${p.x},${p.y}`));
      const rr = Math.round((d - 1) / 2);
      for (const p of points) {
        expect(set.has(`${-p.x},${p.y}`)).toBe(true);
        expect(set.has(`${p.x},${-p.y}`)).toBe(true);
        expect(Math.abs(p.x)).toBeLessThanOrEqual(rr);
        expect(Math.abs(p.y)).toBeLessThanOrEqual(rr);
      }
      const widths = rowWidths(points, d);
      expect(widths[0]).toEqual(widths[d - 1]);
    });
  }

  for (const d of [50, 100, 256]) {
    it(`even circle d=${d} renders without crash and stays bounded`, () => {
      const points = circlePoints(d, "outline");
      expect(points.length).toBeGreaterThan(0);
      for (const p of points) {
        expect(Math.abs(p.x)).toBeLessThanOrEqual(d / 2);
        expect(Math.abs(p.y)).toBeLessThanOrEqual(d / 2);
      }
    });
  }

  it("outlineCircle(1) returns the single center cell", () => {
    expect(outlineCircle(1)).toEqual([{ x: 0, y: 0 }]);
  });
});

describe("oval", () => {
  it("15x7 outline is symmetric", () => {
    const points = ovalPoints(15, 7, "outline");
    const set = new Set(points.map((p) => `${p.x},${p.y}`));
    for (const p of points) {
      expect(set.has(`${-p.x},${p.y}`)).toBe(true);
      expect(set.has(`${p.x},${-p.y}`)).toBe(true);
    }
    expect(rowWidths(points, 7)).toHaveLength(7);
  });

  it("filled 25x13 has more blocks than outline", () => {
    expect(filledCircle(25).length).toBeGreaterThan(outlineCircle(25).length);
    expect(ovalPoints(25, 13, "filled").length).toBeGreaterThan(
      ovalPoints(25, 13, "outline").length
    );
  });
});

describe("sphere and dome", () => {
  it("sphere d=15 has 15 layers, center layer = outline(15)", () => {
    const layers = sphereLayers(15);
    expect(layers).toHaveLength(15);
    const center = layers[7];
    expect(center.blockCount).toBe(40);
    expect(center.points.length).toBe(40);
  });

  it("dome d=15 has 8 layers with full ring at the base", () => {
    const layers = domeLayers(15);
    expect(layers).toHaveLength(8);
    expect(layers[0].blockCount).toBe(40);
    expect(layers[7].blockCount).toBe(21);
    const total = layers.reduce((s, l) => s + l.blockCount, 0);
    expect(generateShape({ type: "dome", d: 15 }).totalBlockCount).toBe(total);
  });

  it("sphere layers shrink toward the poles", () => {
    const layers = sphereLayers(21);
    expect(layers[0].blockCount).toBeLessThan(layers[10].blockCount);
  });
});

describe("arc", () => {
  it("span=0 returns an empty list", () => {
    expect(arcPoints(15, 0, 0)).toHaveLength(0);
  });

  it("full 360° arc equals the outline circle", () => {
    expect(arcPoints(15, 30, 360)).toEqual(outlineCircle(15));
  });

  it("90° arc of d=15 has ~10 blocks (quarter of 40)", () => {
    const points = arcPoints(15, 0, 90);
    expect(points.length).toBeGreaterThanOrEqual(9);
    expect(points.length).toBeLessThanOrEqual(11);
  });

  it("full 360° arc equals the outline circle", () => {
    const points = arcPoints(15, 0, 360);
    expect(points.length).toBe(outlineCircle(15).length);
  });

  it("wrap-around arc works (270° to 360°)", () => {
    const points = arcPoints(15, 270, 90);
    expect(points.length).toBeGreaterThanOrEqual(9);
    expect(points.length).toBeLessThanOrEqual(11);
  });
});

describe("generateShape", () => {
  it("defaults to circle d=25 outline", () => {
    const result = generateShape({ type: "circle" });
    expect(result.blockCount).toBe(outlineCircle(25).length);
    expect(result.type).toBe("circle");
  });

  it("sphere reports totalBlockCount across layers", () => {
    const result = generateShape({ type: "sphere", d: 15 });
    expect(result.layers).toHaveLength(15);
    expect(result.totalBlockCount).toBeGreaterThan(result.blockCount);
  });
});

describe("ring thickness", () => {
  it("thicker rings have more blocks and stay in bounds", () => {
    const thin = ringPoints(15, 1);
    const thick = ringPoints(15, 3);
    expect(thick.length).toBeGreaterThan(thin.length);
    for (const p of thick) {
      expect(Math.abs(p.x)).toBeLessThanOrEqual(7);
      expect(Math.abs(p.y)).toBeLessThanOrEqual(7);
    }
  });

  it("thickness 1 equals the thin outline", () => {
    expect(ringPoints(15, 1).length).toBe(outlineCircle(15).length);
  });
});

describe("inner cutout (hollow ring)", () => {
  it("cutting out the center keeps a hollow wall band", () => {
    const hollow = annulusPoints(15, 5);
    expect(hollow.length).toBeGreaterThan(0);
    expect(hollow.length).toBeLessThan(filledCircle(15).length);
    for (const p of hollow) {
      expect(p.x * p.x + p.y * p.y).toBeGreaterThan(2.5 * 2.5);
    }
  });

  it("inner cutout via generateShape", () => {
    const result = generateShape({ type: "circle", d: 15, inner: 5 });
    expect(result.blockCount).toBe(annulusPoints(15, 5).length);
  });
});

describe("torus", () => {
  it("d=41 tube=8 has symmetric layers with a widest equator", () => {
    const layers = torusLayers(41, 8);
    expect(layers.length).toBe(8);
    expect(layers[0].blockCount).toBe(layers[7].blockCount);
    // Closed shell: cap layers carry the most blocks, equator is the
    // inner+outer ring pair.
    expect(layers[0].blockCount).toBe(396);
    expect(layers[3].blockCount).toBe(184);
  });

  it("generateShape torus aggregates layers", () => {
    const result = generateShape({ type: "torus", d: 41, t: 8 });
    expect(result.totalBlockCount).toBeGreaterThan(result.blockCount);
    expect(result.depth).toBe(8);
  });

  it("every torus cell is in the outer bounds", () => {
    const result = generateShape({ type: "torus", d: 41, t: 8 });
    for (const layer of result.layers) {
      for (const p of layer.points) {
        expect(Math.abs(p.x)).toBeLessThanOrEqual(21);
        expect(Math.abs(p.y)).toBeLessThanOrEqual(21);
      }
    }
  });
});

describe("ellipsoid", () => {
  it("25x17x9 has 9 symmetric layers with a widest equator", () => {
    const layers = ellipsoidLayers(25, 17, 9);
    expect(layers.length).toBe(9);
    expect(layers[0].blockCount).toBe(layers[8].blockCount);
    const center = layers[Math.floor(layers.length / 2)];
    expect(center.blockCount).toBe(60); // equator = oval outline 25x17
  });

  it("generateShape ellipsoid reports total across layers", () => {
    const result = generateShape({ type: "ellipsoid", w: 25, h: 17, dp: 9 });
    expect(result.totalBlockCount).toBeGreaterThan(result.blockCount);
    expect(result.depth).toBe(9);
  });

  it("ellipsoid polar layers are filled cap discs, never empty", () => {
    const layers = ellipsoidLayers(25, 13, 13);
    for (const layer of layers) {
      expect(layer.blockCount).toBeGreaterThan(0);
    }
    expect(layers[0].blockCount).toBe(37);
  });
});

describe("algorithm audit invariants (2026-12-22)", () => {
  const total = (layers: { blockCount: number }[]) =>
    layers.reduce((sum, l) => sum + l.blockCount, 0);

  it("sphere shell matches published tables, exact size both parities", () => {
    expect(total(sphereLayers(21))).toBe(1082);
    expect(total(sphereLayers(21, true))).toBe(4945);
    expect(total(sphereLayers(31))).toBe(2382);
    expect(total(sphereLayers(15))).toBe(530);
    expect(sphereLayers(20)).toHaveLength(20);
    expect(total(sphereLayers(20))).toBe(968);
    expect(total(domeLayers(21))).toBe(569);
    expect(domeLayers(20)).toHaveLength(10);
  });

  it("torus shell matches published tables, height = tube", () => {
    expect(total(torusLayers(21, 7))).toBe(724);
    expect(total(torusLayers(21, 7, true))).toBe(1696);
    expect(total(torusLayers(31, 9))).toBe(1564);
    expect(torusLayers(41, 8)).toHaveLength(8);
  });

  it("ellipsoid shell: layers = depth, equator = oval outline", () => {
    expect(ellipsoidLayers(24, 16, 12)).toHaveLength(12);
    expect(total(ellipsoidLayers(25, 17, 13))).toBe(814);
    const layers = ellipsoidLayers(25, 17, 13);
    expect(layers[6].blockCount).toBe(60);
  });

  it("ring thickness 1 is the outline at large diameters too", () => {
    expect(ringPoints(101, 1)).toHaveLength(284);
    expect(ringPoints(101, 2)).toHaveLength(564);
    expect(ringPoints(33, 1)).toHaveLength(outlineCircle(33).length);
  });

  it("oval thickness actually thickens the wall", () => {
    const thin = generateShape({ type: "oval", w: 41, h: 21, style: "outline", thickness: 1 });
    const thick = generateShape({ type: "oval", w: 41, h: 21, style: "outline", thickness: 2 });
    expect(thin.blockCount).toBe(92);
    expect(thick.blockCount).toBe(176);
  });

  it("even-diameter arc quarters are symmetric", () => {
    const counts = [0, 90, 180, 270].map((a) => arcPoints(24, a, 90).length);
    expect(new Set(counts).size).toBe(1);
  });

  it("annulus inner diameter is literal", () => {
    expect(annulusPoints(21, 0)).toHaveLength(349);
    expect(annulusPoints(21, 1)).toHaveLength(348);
  });

  it("filled style works for layered shapes", () => {
    expect(generateShape({ type: "sphere", d: 21, style: "filled" }).totalBlockCount).toBe(4945);
    expect(generateShape({ type: "sphere", d: 21, style: "outline" }).totalBlockCount).toBe(1082);
  });
});
