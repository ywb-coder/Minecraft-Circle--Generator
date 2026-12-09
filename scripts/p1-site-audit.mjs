#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
const SITE = new URL("https://pixelcircle.online");
const errors = [];

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "_next") walk(full, files);
    } else if (name === "index.html") {
      files.push(full);
    }
  }
  return files;
}

function routeOf(file) {
  const rel = relative(OUT, file).split(sep).join("/");
  if (rel === "index.html") return "/";
  return `/${rel.replace(/\/index\.html$/, "")}/`;
}

function targetExists(pathname) {
  const rel = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!rel) return existsSync(join(OUT, "index.html"));
  return rel.endsWith("/")
    ? existsSync(join(OUT, rel, "index.html"))
    : existsSync(join(OUT, rel));
}

const titles = new Map();
const descriptions = new Map();
const schemaIds = new Map();
const pages = walk(OUT);
const ignoredRoutes = new Set(["/404/", "/_not-found/"]);
let missingOgUrl = 0;
let missingOgLocale = 0;
let missingOgTitle = 0;
let missingOgDescription = 0;
let missingOgType = 0;
let missingOgImage = 0;
let internalLinks = 0;
let brokenLinks = 0;
let jsonLdBlocks = 0;
let auditedPages = 0;

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const route = routeOf(file);
  if (ignoredRoutes.has(route)) continue;
  auditedPages += 1;
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1] ?? "";
  const description =
    html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  const canonical =
    html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const ogUrl =
    html.match(/<meta property="og:url" content="([^"]*)"/)?.[1] ?? "";
  const ogLocale =
    html.match(/<meta property="og:locale" content="([^"]*)"/)?.[1] ?? "";
  const ogTitle =
    html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? "";
  const ogDescription =
    html.match(/<meta property="og:description" content="([^"]*)"/)?.[1] ?? "";
  const ogType =
    html.match(/<meta property="og:type" content="([^"]*)"/)?.[1] ?? "";
  const ogImage =
    html.match(/<meta property="og:image" content="([^"]*)"/)?.[1] ?? "";

  if (title) titles.set(title, [...(titles.get(title) ?? []), route]);
  if (description) {
    descriptions.set(description, [
      ...(descriptions.get(description) ?? []),
      route,
    ]);
  }
  if (!ogUrl) missingOgUrl += 1;
  if (!ogLocale) missingOgLocale += 1;
  if (!ogTitle) missingOgTitle += 1;
  if (!ogDescription) missingOgDescription += 1;
  if (!ogType) missingOgType += 1;
  if (!ogImage) missingOgImage += 1;
  if (!canonical || canonical !== `${SITE.origin}${route}`) {
    errors.push(`${route}: canonical mismatch (${canonical || "missing"})`);
  }
  if (ogUrl && ogUrl !== canonical) {
    errors.push(`${route}: og:url differs from canonical`);
  }

  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    let url;
    try {
      url = new URL(match[1], SITE);
    } catch {
      errors.push(`${route}: invalid href ${match[1]}`);
      continue;
    }
    if (url.origin !== SITE.origin) continue;
    internalLinks += 1;
    if (!targetExists(url.pathname)) {
      brokenLinks += 1;
      errors.push(`${route}: broken internal link ${url.pathname}`);
    }
  }

  for (const match of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
  )) {
    jsonLdBlocks += 1;
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch (error) {
      errors.push(`${route}: invalid JSON-LD (${error.message})`);
      continue;
    }
    if (data["@id"]) {
      schemaIds.set(data["@id"], [
        ...(schemaIds.get(data["@id"]) ?? []),
        `${route}:${data["@type"] ?? "unknown"}`,
      ]);
    }
  }
}

for (const [title, routes] of titles) {
  if (routes.length > 1) errors.push(`duplicate title: ${title} (${routes.join(", ")})`);
}

if (!pages.length) errors.push("out/ has no HTML pages");
if (brokenLinks) errors.push(`broken internal links: ${brokenLinks}`);

console.log(
  JSON.stringify(
    {
      pages: pages.length,
      auditedPages,
      internalLinks,
      brokenLinks,
      jsonLdBlocks,
      ogUrlCoverage: `${auditedPages - missingOgUrl}/${auditedPages}`,
      ogLocaleCoverage: `${auditedPages - missingOgLocale}/${auditedPages}`,
      ogTitleCoverage: `${auditedPages - missingOgTitle}/${auditedPages}`,
      ogDescriptionCoverage: `${auditedPages - missingOgDescription}/${auditedPages}`,
      ogTypeCoverage: `${auditedPages - missingOgType}/${auditedPages}`,
      ogImageCoverage: `${auditedPages - missingOgImage}/${auditedPages}`,
      duplicateTitleGroups: [...titles.values()].filter((routes) => routes.length > 1).length,
      duplicateDescriptionGroups: [...descriptions.values()].filter(
        (routes) => routes.length > 1
      ).length,
      schemaIdCount: schemaIds.size,
      errors: errors.slice(0, 100),
    },
    null,
    2
  )
);

process.exitCode = errors.length ? 1 : 0;
