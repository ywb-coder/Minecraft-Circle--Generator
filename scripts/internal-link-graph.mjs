#!/usr/bin/env node
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const LOCALES = ["en", "de", "es", "fr", "pt", "tr", "it", "ru", "pl", "id", "zh"];
const SHAPES = ["circle", "sphere", "dome", "oval", "torus", "ellipsoid"];
const ROOT = "out";
const SITE = new URL("https://pixelcircle.online");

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
  const rel = relative(ROOT, file).split(sep).join("/");
  if (rel === "index.html") return "/";
  return `/${rel.replace(/\/index\.html$/, "")}/`;
}

function normalizeInternal(value) {
  try {
    const url = new URL(value, SITE);
    return url.origin === SITE.origin ? url.pathname : null;
  } catch {
    return null;
  }
}

const pages = walk(ROOT).map((file) => {
  const html = readFileSync(file, "utf8");
  return {
    file,
    route: routeOf(file),
    links: [
      ...new Set(
        [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)]
          .map((match) => normalizeInternal(match[1]))
          .filter(Boolean)
      ),
    ],
  };
});

const inbound = new Map();
for (const page of pages) {
  for (const target of page.links) {
    if (target === page.route) continue;
    if (!inbound.has(target)) inbound.set(target, new Set());
    inbound.get(target).add(page.route);
  }
}

const hubs = [];
for (const locale of LOCALES) {
  for (const shape of SHAPES) {
    const route = locale === "en" ? `/${shape}/` : `/${locale}/${shape}/`;
    const sources = [...(inbound.get(route) ?? [])].sort();
    hubs.push({ route, locale, shape, inboundCount: sources.length, sources });
  }
}

const result = {
  generatedAt: new Date().toISOString(),
  pages: pages.length,
  hubs,
  orphanHubs: hubs.filter((hub) => hub.inboundCount === 0).map((hub) => hub.route),
};

const outIndex = process.argv.indexOf("--out");
if (outIndex !== -1 && process.argv[outIndex + 1]) {
  writeFileSync(process.argv[outIndex + 1], `${JSON.stringify(result, null, 2)}\n`);
}

console.log(
  `Internal link graph: pages=${result.pages} hubs=${hubs.length} orphanHubs=${result.orphanHubs.length}`
);
for (const hub of hubs) {
  console.log(
    `${hub.route}\t${hub.inboundCount}\t${hub.sources.slice(0, 6).join(", ")}`
  );
}
process.exitCode = result.orphanHubs.length ? 1 : 0;
