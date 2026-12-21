import { describe, expect, it } from "vitest";
import { BLOG_CONTENT } from "./blog-content";
import { getShapeFacts } from "./shape-facts";

describe("shape facts", () => {
  it("keeps flat shape dimensions distinct from layered count semantics", () => {
    const circle = getShapeFacts({ type: "circle", d: 15 });
    const oval = getShapeFacts({ type: "oval", w: 15, h: 7 });
    const ellipsoid = getShapeFacts({ type: "ellipsoid", w: 15, h: 11, dp: 7 });

    expect(circle.dimensions.text).toBe("15x15");
    expect(circle.blockCount).toBe(40);
    expect(circle.outlineBlockCount).toBe(40);
    expect(oval.dimensions.text).toBe("15x7");
    expect(ellipsoid.dimensions.text).toBe("15x11x7");
  });

  it("uses total shell blocks for sphere and dome facts", () => {
    const sphere = getShapeFacts({ type: "sphere", d: 15 });
    const dome = getShapeFacts({ type: "dome", d: 15 });

    expect(sphere.dimensions.text).toBe("15x15");
    expect(sphere.dimensions.depth).toBe(15);
    expect(sphere.layerCount).toBe(15);
    expect(sphere.firstLayerBlockCount).toBe(21);
    expect(sphere.blockCount).toBe(530);
    expect(sphere.outlineBlockCount).toBeNull();

    expect(dome.dimensions.text).toBe("15x15");
    expect(dome.dimensions.depth).toBe(8);
    expect(dome.layerCount).toBe(8);
    expect(dome.blockCount).toBe(285);
  });

  it("keeps torus diameter and tube separate in the dimension string", () => {
    const torus = getShapeFacts({ type: "torus", d: 21, t: 4 });

    expect(torus.dimensions.text).toBe("21x4");
    expect(torus.dimensions.diameter).toBe(21);
    expect(torus.dimensions.tube).toBe(4);
    expect(torus.dimensions.depth).toBe(4);
    expect(torus.layerCount).toBeGreaterThan(0);
    expect(torus.blockCount).toBe(torus.totalBlockCount);
  });

  it("keeps localized blog counts on the same generator facts", () => {
    const sphere = getShapeFacts({ type: "sphere", d: 15 });
    const dome = getShapeFacts({ type: "dome", d: 15 });
    const serialized = JSON.stringify(BLOG_CONTENT);

    expect(serialized).toContain(String(sphere.blockCount));
    expect(serialized).toContain(String(dome.blockCount));
    expect(serialized).not.toContain("1143");
    expect(serialized).not.toContain("570");
  });
});
