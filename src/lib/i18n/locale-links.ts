import { defaultLocale, locales, type Locale } from "./locales";

/**
 * Locale-aware internal links for the language switcher.
 *
 * Crawlability matters here: every language must be reachable through a real
 * `<a href>` from every page, not only through the `<head>` hreflang block.
 * Localized shape hubs and size pages exist for all 11 locales; blog indexes
 * exist only for the locales that publish one; English-only trust pages fall
 * back to the localized home page.
 */
const SHAPE_SEGMENTS = new Set([
  "circle",
  "sphere",
  "dome",
  "oval",
  "torus",
  "ellipsoid",
]);

const BLOG_LOCALES = new Set<Locale>(["en", "es", "de", "fr", "pt", "ru"]);

function isSubpathLocale(segment: string): segment is Locale {
  return (
    segment !== defaultLocale && (locales as readonly string[]).includes(segment)
  );
}

/** Split a pathname into its current locale and the locale-less path. */
export function splitLocalePath(pathname: string): {
  locale: Locale;
  rest: string;
} {
  const raw = (pathname.split(/[?#]/)[0] || "/").replace(/\/+$/, "");
  const parts = raw.split("/").filter(Boolean);
  if (parts.length > 0 && isSubpathLocale(parts[0])) {
    const restParts = parts.slice(1);
    return {
      locale: parts[0],
      rest: `/${restParts.join("/")}${restParts.length ? "/" : ""}`,
    };
  }
  return {
    locale: defaultLocale,
    rest: `/${parts.join("/")}${parts.length ? "/" : ""}`,
  };
}

/** Equivalent URL of `pathname` in `target`, always a real built route. */
export function localeHref(pathname: string, target: Locale): string {
  const { rest } = splitLocalePath(pathname);
  const segments = rest.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const prefix = target === defaultLocale ? "" : `/${target}`;

  if (SHAPE_SEGMENTS.has(first)) {
    return `${prefix}/${segments.join("/")}/`;
  }
  if (first === "blog") {
    if (target === defaultLocale) return "/blog/";
    return BLOG_LOCALES.has(target) ? `/${target}/blog/` : `/${target}/`;
  }
  return target === defaultLocale ? "/" : `/${target}/`;
}
