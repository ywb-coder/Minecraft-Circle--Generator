import { describe, expect, it, vi } from "vitest";
import { arcPoints, chartCircle, generateShape, outlineCircle } from "./shapes";
import { gridLeftX, gridRowY, gridTopY } from "./grid";
import { metadataOverride } from "./metadata-overrides";
import {
  downloadGridPng,
  pointsToCSV,
  pointsToJSON,
  renderGridToCanvas,
  toSVG,
} from "./export";

describe("arc blueprint bounds (browser test 1)", () => {
  it("default arc d25 start0 span90 has 18 blocks inside the d×d grid", () => {
    const shape = generateShape({ type: "arc", d: 25, start: 0, span: 90 });
    expect(shape.width).toBe(25);
    expect(shape.height).toBe(25);
    expect(shape.points.length).toBe(18);
    const left = gridLeftX(shape.width);
    const top = gridTopY(shape.height);
    for (const p of shape.points) {
      expect(p.x).toBeGreaterThanOrEqual(left);
      expect(p.x).toBeLessThan(left + shape.width);
      expect(p.y).toBeLessThanOrEqual(top);
      expect(p.y).toBeGreaterThan(top - shape.height);
    }
  });

  it("every arc angle combination stays inside the diameter grid", () => {
    for (const d of [7, 20, 25, 64, 101]) {
      for (const start of [0, 45, 90, 180, 270, 359]) {
        for (const span of [45, 90, 135, 180, 270]) {
          const pts = arcPoints(d, start, span);
          expect(pts.length).toBeGreaterThan(0);
          for (const p of pts) {
            expect(p.x).toBeGreaterThanOrEqual(gridLeftX(d));
            expect(p.x).toBeLessThan(gridLeftX(d) + d);
            expect(p.y).toBeLessThanOrEqual(gridTopY(d));
            expect(p.y).toBeGreaterThan(gridTopY(d) - d);
          }
        }
      }
    }
  });
});

describe("row counts alignment (browser test 2)", () => {
  it("gridRowY maps display rows to the axis range for both parities", () => {
    expect(gridRowY(20, 0)).toBe(9);
    expect(gridRowY(20, 19)).toBe(-10);
    expect(gridRowY(21, 0)).toBe(10);
    expect(gridRowY(21, 20)).toBe(-10);
    expect(gridRowY(25, 0)).toBe(12);
    expect(gridRowY(25, 24)).toBe(-12);
  });

  it("circle d20 chart row counts sum to the total, bottom row included", () => {
    const pts = chartCircle(20);
    const counts = new Map<number, number>();
    for (const p of pts) counts.set(p.y, (counts.get(p.y) ?? 0) + 1);
    const displayed = Array.from({ length: 20 }, (_, row) =>
      counts.get(gridRowY(20, row)) ?? 0
    );
    expect(displayed[0]).toBe(counts.get(9));
    expect(displayed[19]).toBe(6);
    expect(displayed.reduce((a, b) => a + b, 0)).toBe(pts.length);
    expect(pts.length).toBe(316);
  });
});

describe("size page title counts (browser test 3)", () => {
  const cases: [string, string, number][] = [
    ["en", "/circle/15/", 15],
    ["es", "/circle/15/", 15],
    ["en", "/circle/21/", 21],
    ["en", "/circle/33/", 33],
    ["fr", "/circle/33/", 33],
  ];
  for (const [locale, path, d] of cases) {
    it(`${locale} ${path} title/description count equals engine outline`, () => {
      const override = metadataOverride(locale, path);
      expect(override).not.toBeNull();
      const expected = outlineCircle(d).length;
      const numbers = (override!.title + " " + (override!.description ?? ""))
        .match(/\d+/g)!
        .map(Number)
        .filter((n) => n !== d);
      expect(numbers.length).toBeGreaterThan(0);
      for (const n of numbers) expect(n).toBe(expected);
    });
  }
  it("d33 outline is 92, not 112 (the d41 value)", () => {
    expect(outlineCircle(33).length).toBe(92);
    expect(outlineCircle(41).length).toBe(112);
  });
});

describe("export validity (browser test 9)", () => {
  const pts = outlineCircle(21);

  it("SVG is well-formed with one rect per block plus background", () => {
    const svg = toSVG(pts, "#8a8a8a");
    expect(svg.startsWith("<svg ")).toBe(true);
    expect(svg.endsWith("</svg>")).toBe(true);
    expect(svg.match(/<rect/g)?.length).toBe(pts.length + 1);
    expect(svg).toContain('width="504"');
    expect(svg).toContain('height="504"');
  });

  it("CSV has header plus one row per block, round-trips", () => {
    const csv = pointsToCSV(pts);
    const lines = csv.split("\n");
    expect(lines[0]).toBe("x,y");
    expect(lines.length).toBe(pts.length + 1);
    const parsed = lines.slice(1).map((l) => {
      const [x, y] = l.split(",").map(Number);
      return { x, y };
    });
    expect(parsed).toEqual(pts);
  });

  it("JSON parses and carries meta plus points", () => {
    const json = pointsToJSON(pts, { type: "circle", blockCount: pts.length });
    const parsed = JSON.parse(json);
    expect(parsed.type).toBe("circle");
    expect(parsed.blockCount).toBe(56);
    expect(parsed.points).toEqual(pts);
  });

  it("PNG canvas renders background plus one rect per block and downloads a PNG blob", () => {
    const fillRect = vi.fn();
    const toBlob = vi.fn((cb: (b: Blob | null) => void, type?: string) =>
      cb(new Blob(["png-bytes"], { type: type ?? "image/png" }))
    );
    const canvas = {
      width: 0,
      height: 0,
      getContext: () => ({ fillStyle: "", fillRect }),
      toBlob,
    };
    const anchor = { href: "", download: "", click: vi.fn() };
    vi.stubGlobal("document", {
      createElement: (tag: string) => (tag === "canvas" ? canvas : anchor),
      body: { appendChild: vi.fn(), removeChild: vi.fn() },
    });
    const createObjectURL = vi.fn(() => "blob:mock");
    vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL: vi.fn() });
    try {
      const rendered = renderGridToCanvas(pts, "#8a8a8a");
      expect(rendered.width).toBe(504);
      expect(rendered.height).toBe(504);
      expect(fillRect).toHaveBeenCalledTimes(pts.length + 1);
      downloadGridPng(pts, "#8a8a8a", "circle-21.png");
      expect(toBlob).toHaveBeenCalledWith(expect.any(Function), "image/png");
      expect(anchor.download).toBe("circle-21.png");
      expect(anchor.click).toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
