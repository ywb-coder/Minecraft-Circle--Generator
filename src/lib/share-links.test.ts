import { describe, expect, it } from "vitest";
import { staticShapePathFor } from "./seo";

const base = {
  w: 25,
  h: 13,
  t: 8,
  dp: 13,
  style: "outline",
};

describe("staticShapePathFor", () => {
  it("keeps allowlisted static entries", () => {
    expect(staticShapePathFor({ ...base, type: "circle", d: 15 })).toBe(
      "/circle/15"
    );
    expect(staticShapePathFor({ ...base, type: "torus", d: 21, t: 4 })).toBe(
      "/torus/21/4"
    );
  });

  it("does not promise static pages outside the allowlist", () => {
    expect(staticShapePathFor({ ...base, type: "sphere", d: 25 })).toBeNull();
    expect(staticShapePathFor({ ...base, type: "circle", d: 13 })).toBeNull();
    expect(staticShapePathFor({ ...base, type: "torus", d: 41, t: 8 })).toBeNull();
    expect(staticShapePathFor({ ...base, type: "arc", d: 15 })).toBeNull();
  });

  it("excludes non-outline states from static links", () => {
    expect(
      staticShapePathFor({ ...base, type: "circle", d: 15, style: "filled" })
    ).toBeNull();
  });
});
