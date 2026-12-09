import { SITE_URL, HREFLANG_LOCALES, HREFLANG_MAP } from "./config";
import { defaultLocale } from "./i18n/locales";

export const OVAL_PAIRS = [
  [15, 7],
  [21, 9],
  [25, 13],
  [31, 15],
  [35, 17],
  [41, 21],
  [51, 25],
  [61, 31],
  [71, 35],
  [81, 41],
  [101, 51],
  [121, 61],
] as const;

function oddRange(min: number, max: number): number[] {
  const values: number[] = [];
  for (let n = min; n <= max; n += 2) values.push(n);
  return values;
}

export const circleDiameters = oddRange(5, 255);
export const sphereDiameters = oddRange(5, 127);
export const domeDiameters = oddRange(5, 127);

/** Shape pages that are allowed to be indexed (and listed in the sitemap). */
export const INDEXABLE_SHAPE_PATHS: ReadonlySet<string> = new Set([
  "/circle/7",
  "/circle/9",
  "/circle/11",
  "/circle/15",
  "/circle/21",
  "/circle/25",
  "/circle/31",
  "/circle/33",
  "/circle/41",
  "/circle/49",
  "/circle/51",
  "/circle/65",
  "/circle/101",
  "/sphere/15",
  "/sphere/21",
  "/sphere/31",
  "/sphere/51",
  "/sphere/101",
  "/dome/15",
  "/dome/21",
  "/dome/31",
  "/oval/15/7",
  "/oval/21/9",
  "/oval/31/15",
  "/oval/41/21",
  "/torus/21/4",
  "/torus/33/6",
  "/ellipsoid/15/11/7",
  "/ellipsoid/21/15/9",
]);

export const INDEXABLE_SHAPE_PATH_COUNT = INDEXABLE_SHAPE_PATHS.size;
export const INDEXABLE_SHAPE_PAGE_COUNT =
  INDEXABLE_SHAPE_PATH_COUNT * HREFLANG_LOCALES.length;

export const HUB_SHAPES = [
  "circle",
  "sphere",
  "dome",
  "oval",
  "torus",
  "ellipsoid",
] as const;

export type HubShape = (typeof HUB_SHAPES)[number];

export function isIndexableShapePath(path: string): boolean {
  const normalized = `/${path.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  return INDEXABLE_SHAPE_PATHS.has(normalized);
}

export interface StaticShapeSelection {
  type: string;
  d: number;
  w: number;
  h: number;
  t: number;
  dp: number;
  style: string;
}

/** Canonical static path for an allowlisted generator state, or null. */
export function staticShapePathFor(
  state: StaticShapeSelection
): string | null {
  if (state.style !== "outline") return null;
  const candidate =
    state.type === "oval"
      ? `/oval/${state.w}/${state.h}`
      : state.type === "torus"
        ? `/torus/${state.d}/${state.t}`
        : state.type === "ellipsoid"
          ? `/ellipsoid/${state.w}/${state.h}/${state.dp}`
          : ["circle", "sphere", "dome"].includes(state.type)
            ? `/${state.type}/${state.d}`
            : null;
  return candidate && isIndexableShapePath(candidate) ? candidate : null;
}

/**
 * Indexable shape paths grouped by shape, derived from the allowlist above so
 * the routes, the sitemap and the internal links can never disagree.
 * Every consumer must use these instead of the full diameters/combo arrays —
 * generating a page that is not in the allowlist only wastes crawl budget.
 */
function indexableSegments(prefix: string): number[][] {
  return [...INDEXABLE_SHAPE_PATHS]
    .filter((p) => p.startsWith(`/${prefix}/`))
    .map((p) => p.slice(1).split("/").slice(1).map(Number))
    .filter((parts) => parts.every((n) => Number.isFinite(n)))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

export const indexableCircleDiameters: number[] = indexableSegments("circle").map(
  ([d]) => d
);

export const indexableSphereDiameters: number[] =
  indexableSegments("sphere").map(([d]) => d);

export const indexableDomeDiameters: number[] =
  indexableSegments("dome").map(([d]) => d);

export const indexableOvalPairs: readonly (readonly [number, number])[] =
  indexableSegments("oval").map(([w, h]) => [w, h] as const);

export const indexableTorusCombos: readonly (readonly [number, number])[] =
  indexableSegments("torus").map(([d, t]) => [d, t] as const);

export const indexableEllipsoidCombos: readonly (
  | readonly [number, number, number]
)[] = indexableSegments("ellipsoid").map(
  ([w, h, dp]) => [w, h, dp] as const
);

/** Smallest indexable size at or above `d`, used to keep links on-list. */
export function nearestIndexableDiameter(
  list: readonly number[],
  d: number,
  count = 4
): number[] {
  return [...list]
    .filter((v) => v !== d)
    .sort((a, b) => Math.abs(a - d) - Math.abs(b - d))
    .slice(0, count);
}

export function parsePositiveInt(value: string | undefined): number | null {
  if (value === undefined || !/^\d+$/.test(value)) return null;
  const n = Number.parseInt(value, 10);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}

export const TORUS_COMBOS: readonly (readonly [number, number])[] = [
  [21, 4],
  [25, 4],
  [33, 6],
  [41, 8],
  [49, 8],
  [57, 10],
  [65, 12],
  [73, 12],
  [81, 16],
  [97, 20],
  [113, 20],
  [129, 24],
];

export const ELLIPSOID_COMBOS: readonly (readonly [number, number, number])[] = [
  [15, 11, 7],
  [21, 15, 9],
  [25, 17, 11],
  [33, 21, 13],
  [41, 25, 17],
  [49, 31, 21],
  [57, 37, 25],
  [65, 41, 29],
  [81, 51, 33],
  [97, 61, 41],
  [113, 71, 49],
  [129, 81, 57],
];

export function isOvalPair(w: number, h: number): boolean {
  return OVAL_PAIRS.some(([pw, ph]) => pw === w && ph === h);
}

export function isTorusCombo(d: number, t: number): boolean {
  return TORUS_COMBOS.some(([pd, pt]) => pd === d && pt === t);
}

export function isEllipsoidCombo(w: number, h: number, dp: number): boolean {
  return ELLIPSOID_COMBOS.some(
    ([pw, ph, pd]) => pw === w && ph === h && pd === dp
  );
}

export function nearestOvalPair(d: number): (typeof OVAL_PAIRS)[number] {
  let best: (typeof OVAL_PAIRS)[number] = OVAL_PAIRS[0];
  let bestScore = Infinity;
  for (const pair of OVAL_PAIRS) {
    const score =
      Math.abs(pair[0] - d) + Math.abs(pair[1] - Math.floor(d / 2));
    if (score < bestScore) {
      bestScore = score;
      best = pair;
    }
  }
  return best;
}

export function localizePath(path: string, locale: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  const withSlash = p.endsWith("/") ? p : `${p}/`;
  return locale === defaultLocale ? withSlash : `/${locale}${withSlash}`;
}

export function localizedUrl(path: string, locale: string): string {
  return `${SITE_URL}${localizePath(path, locale)}`;
}

export function hreflangMap(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of HREFLANG_LOCALES) {
    languages[HREFLANG_MAP[locale]] = localizedUrl(path, locale);
  }
  languages["x-default"] = localizedUrl(path, defaultLocale);
  return languages;
}
