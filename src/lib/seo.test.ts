import { describe, expect, it } from "vitest";
import sitemap from "../app/sitemap";
import {
  hreflangMap,
  INDEXABLE_SHAPE_PATHS,
  indexableCircleDiameters,
  indexableDomeDiameters,
  indexableEllipsoidCombos,
  indexableOvalPairs,
  indexableSphereDiameters,
  indexableTorusCombos,
  isIndexableShapePath,
  nearestIndexableDiameter,
} from "./seo";
import { HREFLANG_LOCALES, SITE_URL } from "./config";
import {
  blogHreflang,
  blogIndexPath,
  blogIndexHreflang,
  blogPath,
  BLOG_SLUGS,
} from "./blog-content";

const SHAPE_PREFIXES = [
  "/circle/",
  "/sphere/",
  "/dome/",
  "/oval/",
  "/torus/",
  "/ellipsoid/",
];

/** A size page (`/circle/15/`), not a shape hub (`/circle/`). */
function isShapeUrl(url: string): boolean {
  const pathname = new URL(url).pathname;
  return SHAPE_PREFIXES.some((prefix) =>
    new RegExp(`${prefix.replace(/\//g, "\\/")}[^/]+/`).test(pathname)
  );
}

function stripLocaleAndSlash(pathname: string): string {
  const withoutTrailing = pathname.replace(/\/$/, "");
  const localePrefix = new RegExp(
    `^/(${HREFLANG_LOCALES.join("|")})/`
  );
  return withoutTrailing.replace(localePrefix, "/");
}

describe("hreflangMap", () => {
  it("uses the localized shape URL for x-default", () => {
    expect(hreflangMap("/circle/15")["x-default"]).toBe(
      "https://pixelcircle.online/circle/15/"
    );
  });
});

describe("isIndexableShapePath", () => {
  it("accepts indexable shape paths", () => {
    expect(isIndexableShapePath("/circle/15")).toBe(true);
    expect(isIndexableShapePath("/circle/15/")).toBe(true);
    expect(isIndexableShapePath("circle/15")).toBe(true);
  });

  it("rejects non-indexable shape paths", () => {
    expect(isIndexableShapePath("/circle/14")).toBe(false);
    expect(isIndexableShapePath("/sphere/33")).toBe(false);
  });
});

describe("sitemap", () => {
  const entries = sitemap();
  const shapeUrls = entries.filter((entry) => isShapeUrl(entry.url));
  const uniqueShapePaths = new Set(
    shapeUrls.map((entry) => stripLocaleAndSlash(new URL(entry.url).pathname))
  );

  it("contains only the 29 indexable shape paths", () => {
    expect(uniqueShapePaths.size).toBe(INDEXABLE_SHAPE_PATHS.size);
    expect([...uniqueShapePaths].sort()).toEqual(
      [...INDEXABLE_SHAPE_PATHS].sort()
    );
  });

  it("excludes non-indexable shape pages", () => {
    expect(entries.some((entry) => entry.url.includes("/circle/14/"))).toBe(
      false
    );
    expect(entries.some((entry) => entry.url.includes("/sphere/33/"))).toBe(
      false
    );
  });

  it("has 442 entries", () => {
    expect(entries).toHaveLength(442);
    expect(shapeUrls).toHaveLength(INDEXABLE_SHAPE_PATHS.size * HREFLANG_LOCALES.length);
    expect(entries.every((entry) => entry.url.startsWith(SITE_URL))).toBe(true);

    // multi-language blog expansion (de/fr/pt/ru added in this pass)
    for (const locale of ["de", "fr", "pt", "ru"]) {
      for (const slug of [
        "minecraft-circle-guide",
        "minecraft-circle-sizes",
        "minecraft-sphere-guide",
        "minecraft-dome-guide",
        "minecraft-oval-guide",
        "minecraft-tower-guide",
      ]) {
        expect(
          entries.some((e) => e.url === `${SITE_URL}/${locale}/blog/${slug}/`)
        ).toBe(true);
      }
    }

    const paths = new Set(entries.map((entry) => new URL(entry.url).pathname));
    for (const path of [
      "/blog/minecraft-sphere-guide/",
      "/blog/minecraft-dome-guide/",
      "/blog/minecraft-oval-guide/",
      "/blog/minecraft-tower-guide/",
      "/es/blog/como-hacer-esfera-minecraft/",
      "/es/blog/medidas-circulos-minecraft/",
      "/es/blog/como-hacer-ovalo-minecraft/",
    ]) {
      expect(paths.has(path)).toBe(true);
    }
  });
});

describe("blog localization", () => {
  it("uses Spanish slugs for es", () => {
    expect(blogPath("es", "minecraft-circle-guide")).toBe(
      "/es/blog/como-hacer-circulos-minecraft/"
    );
    expect(blogPath("es", "minecraft-circle-sizes")).toBe(
      "/es/blog/medidas-circulos-minecraft/"
    );
    expect(blogPath("es", "minecraft-tower-guide")).toBe(
      "/es/blog/como-hacer-torre-minecraft/"
    );
  });

  it("keeps the English slug for the translated locales", () => {
    for (const locale of ["de", "fr", "pt", "ru"] as const) {
      expect(blogPath(locale, "minecraft-circle-guide")).toBe(
        `/${locale}/blog/minecraft-circle-guide/`
      );
      expect(blogIndexPath(locale)).toBe(`/${locale}/blog/`);
    }
  });

  it("falls back to English for locales without a blog", () => {
    for (const locale of ["it", "tr", "pl", "id", "zh"] as const) {
      expect(blogPath(locale, "minecraft-circle-guide")).toBe(
        "/blog/minecraft-circle-guide/"
      );
      expect(blogIndexPath(locale)).toBe("/blog/");
    }
  });

  it("builds an hreflang cluster that covers every published locale", () => {
    const cluster = blogHreflang("minecraft-circle-guide");
    expect(cluster["en"]).toBe(`${SITE_URL}/blog/minecraft-circle-guide/`);
    expect(cluster["es"]).toBe(
      `${SITE_URL}/es/blog/como-hacer-circulos-minecraft/`
    );
    expect(cluster["de"]).toBe(`${SITE_URL}/de/blog/minecraft-circle-guide/`);
    expect(cluster["x-default"]).toBe(
      `${SITE_URL}/blog/minecraft-circle-guide/`
    );
    expect(blogIndexHreflang()["es"]).toBe(`${SITE_URL}/es/blog/`);
  });

  it("never points a blog hreflang at a URL missing from the sitemap", () => {
    const entries = sitemap();
    const paths = new Set(entries.map((entry) => new URL(entry.url).pathname));
    for (const entry of entries) {
      const alternates = (entry.alternates?.languages ??
        {}) as Record<string, string | Array<string>>;
      for (const [lang, value] of Object.entries(alternates)) {
        for (const url of Array.isArray(value) ? value : [value]) {
          const pathname = new URL(url).pathname;
          if (!pathname.includes("/blog/")) continue;
          expect(paths.has(pathname), `${lang} -> ${pathname}`).toBe(true);
        }
      }
    }
  });

  it("keeps every published blog slug reachable in every locale", () => {
    const paths = new Set(
      sitemap().map((entry) => new URL(entry.url).pathname)
    );
    for (const slug of BLOG_SLUGS) {
      for (const locale of ["en", "es", "de", "fr", "pt", "ru"] as const) {
        expect(paths.has(blogPath(locale, slug))).toBe(true);
      }
    }
  });
});

describe("indexable shape lists", () => {
  it("derives every list from the allowlist, not the full range", () => {
    const total =
      indexableCircleDiameters.length +
      indexableSphereDiameters.length +
      indexableDomeDiameters.length +
      indexableOvalPairs.length +
      indexableTorusCombos.length +
      indexableEllipsoidCombos.length;
    expect(total).toBe(INDEXABLE_SHAPE_PATHS.size);
    expect(indexableCircleDiameters).toHaveLength(13);
    expect(indexableSphereDiameters).toEqual([15, 21, 31, 51, 101]);
    expect(indexableDomeDiameters).toEqual([15, 21, 31]);
  });

  it("never contains a size that the allowlist rejects", () => {
    for (const d of indexableCircleDiameters) {
      expect(isIndexableShapePath(`/circle/${d}`)).toBe(true);
    }
    for (const [w, h] of indexableOvalPairs) {
      expect(isIndexableShapePath(`/oval/${w}/${h}`)).toBe(true);
    }
    for (const [w, h, dp] of indexableEllipsoidCombos) {
      expect(isIndexableShapePath(`/ellipsoid/${w}/${h}/${dp}`)).toBe(true);
    }
  });

  it("keeps the neighbour picker on indexable sizes only", () => {
    for (const d of indexableCircleDiameters) {
      for (const n of nearestIndexableDiameter(indexableCircleDiameters, d)) {
        expect(isIndexableShapePath(`/circle/${n}`)).toBe(true);
      }
    }
  });
});

describe("shape hubs", () => {
  const entries = sitemap();
  const hubPaths = [
    "/circle/",
    "/sphere/",
    "/dome/",
    "/oval/",
    "/torus/",
    "/ellipsoid/",
  ];

  it("lists six hubs for every locale", () => {
    for (const locale of HREFLANG_LOCALES) {
      for (const path of hubPaths) {
        const url = `${SITE_URL}${locale === "en" ? "" : `/${locale}`}${path}`;
        expect(entries.some((e) => e.url === url)).toBe(true);
      }
    }
  });

  it("points every hub hreflang at a URL that exists in the sitemap", () => {
    const paths = new Set(entries.map((entry) => new URL(entry.url).pathname));
    for (const entry of entries) {
      const alternates = (entry.alternates?.languages ?? {}) as Record<
        string,
        string
      >;
      for (const url of Object.values(alternates)) {
        expect(paths.has(new URL(url).pathname)).toBe(true);
      }
    }
  });
});
