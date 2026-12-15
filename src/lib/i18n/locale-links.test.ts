import { describe, expect, it } from "vitest";
import { localeHref } from "./locale-links";

describe("localeHref", () => {
  it("maps English pages to the same path in every locale", () => {
    expect(localeHref("/", "de")).toBe("/de/");
    expect(localeHref("/", "en")).toBe("/");
    expect(localeHref("/circle/15/", "de")).toBe("/de/circle/15/");
    expect(localeHref("/circle/", "zh")).toBe("/zh/circle/");
    expect(localeHref("/ellipsoid/15/11/7/", "ru")).toBe(
      "/ru/ellipsoid/15/11/7/"
    );
  });

  it("maps localized shape pages back to English and siblings", () => {
    expect(localeHref("/de/circle/15/", "en")).toBe("/circle/15/");
    expect(localeHref("/de/circle/15/", "fr")).toBe("/fr/circle/15/");
    expect(localeHref("/zh/sphere/", "es")).toBe("/es/sphere/");
  });

  it("keeps blog links inside existing blog routes", () => {
    expect(localeHref("/blog/minecraft-circle-guide/", "en")).toBe("/blog/");
    expect(localeHref("/blog/minecraft-circle-guide/", "de")).toBe(
      "/de/blog/"
    );
    expect(localeHref("/de/blog/minecraft-circle-guide/", "es")).toBe(
      "/es/blog/"
    );
    // zh has no blog: fall back to the zh home instead of a 404 English link
    expect(localeHref("/blog/minecraft-circle-guide/", "zh")).toBe("/zh/");
  });

  it("sends English-only trust pages to the target locale home", () => {
    expect(localeHref("/about/", "fr")).toBe("/fr/");
    expect(localeHref("/about/", "en")).toBe("/");
    expect(localeHref("/privacy/", "zh")).toBe("/zh/");
  });

  it("ignores query strings and hashes", () => {
    expect(localeHref("/?d=15&t=circle", "de")).toBe("/de/");
    expect(localeHref("/circle/15/#faq", "fr")).toBe("/fr/circle/15/");
  });
});
